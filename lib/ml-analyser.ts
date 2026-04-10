import { buildTicketAnalysis, detectUrgency } from "@/lib/analysis-shared";
import { TICKET_CATEGORIES, type TicketAnalysis, type TicketCategory } from "@/lib/types";

/**
 * Character cap before the zero-shot model (MobileBERT MNLI = 512 token positions).
 * 2000+ chars was observed to tokenise past 512 and crash ONNX with a broadcast error.
 */
export const MAX_TICKET_CHARS_FOR_MODEL = 480;

function isTicketCategory(label: string): label is TicketCategory {
  return (TICKET_CATEGORIES as readonly string[]).includes(label);
}

type ZeroShotOutput = { labels: string[]; scores: number[] };

type ZeroShotClassifier = (
  text: string,
  labels: string[],
  options: { multi_label: boolean }
) => Promise<ZeroShotOutput | ZeroShotOutput[]>;

/**
 * Reuse one Transformers.js pipeline for the lifetime of the Node process.
 * Creating `pipeline()` on every request reloads ONNX/session state and was the main latency bug.
 */
let classifierPromise: Promise<ZeroShotClassifier> | null = null;

function getZeroShotClassifier(): Promise<ZeroShotClassifier> {
  if (!classifierPromise) {
    classifierPromise = (async () => {
      const { pipeline } = await import("@xenova/transformers");
      const clf = await pipeline("zero-shot-classification", "Xenova/mobilebert-uncased-mnli");
      return clf as ZeroShotClassifier;
    })();
  }
  return classifierPromise;
}

/** Clears cached classifier (for benchmarks/tests only). */
export function clearMlClassifierCacheForTests(): void {
  classifierPromise = null;
}

/**
 * Zero-shot ticket classification using Transformers.js (ONNX runtime).
 * First call in a process downloads and loads model weights; later calls reuse the same pipeline.
 */
export async function analyseTicketWithZeroShot(ticketText: string): Promise<TicketAnalysis> {
  const forModel =
    ticketText.length > MAX_TICKET_CHARS_FOR_MODEL
      ? ticketText.slice(0, MAX_TICKET_CHARS_FOR_MODEL)
      : ticketText;

  const classifier = await getZeroShotClassifier();
  const labels = [...TICKET_CATEGORIES];
  const raw = await classifier(forModel, labels, { multi_label: false });
  const result = Array.isArray(raw) ? raw[0] : raw;

  const topLabel = result.labels[0] as string;
  const topScore = result.scores[0] as number;

  const category: TicketCategory = isTicketCategory(topLabel) ? topLabel : "Login Issue";
  const urgency = detectUrgency(ticketText.toLowerCase());
  const categoryPct = Math.round(topScore * 100);

  return buildTicketAnalysis(category, urgency, { categoryModelScorePercent: categoryPct });
}
