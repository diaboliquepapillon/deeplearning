"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { AnalysisHistory } from "@/components/analysis-history";
import { ResultsCard } from "@/components/results-card";
import { SampleTickets } from "@/components/sample-tickets";
import { TicketInputCard } from "@/components/ticket-input-card";
import { Button } from "@/components/ui/button";
import { PROMPT_EXAMPLES, SAMPLE_TICKETS } from "@/lib/sample-tickets";
import { type HistoryItem, type TicketAnalysis } from "@/lib/types";

export default function DemoPage() {
  const [ticketText, setTicketText] = useState("");
  const [analysis, setAnalysis] = useState<TicketAnalysis | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>("");
  const [sampleIndex, setSampleIndex] = useState(0);

  const currentSamples = useMemo(() => {
    const start = sampleIndex % SAMPLE_TICKETS.length;
    return [
      SAMPLE_TICKETS[start],
      SAMPLE_TICKETS[(start + 1) % SAMPLE_TICKETS.length],
      SAMPLE_TICKETS[(start + 2) % SAMPLE_TICKETS.length]
    ];
  }, [sampleIndex]);

  const handleAnalyse = async () => {
    if (!ticketText.trim()) {
      setError("Please enter a support ticket before running the analysis.");
      return;
    }

    setError("");
    setLoading(true);
    try {
      const res = await fetch("/api/analyse", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ticketText })
      });
      const data = (await res.json()) as { analysis?: TicketAnalysis; error?: string };
      if (!res.ok) {
        setAnalysis(null);
        setError(data.error ?? "Analysis request failed.");
        return;
      }
      if (!data.analysis) {
        setAnalysis(null);
        setError("Unexpected response from server.");
        return;
      }
      const result = data.analysis;
      setAnalysis(result);
      setHistory((prev) => [
        {
          id: crypto.randomUUID(),
          ticketText,
          analysis: result,
          timestamp: new Date().toLocaleString("en-AU")
        },
        ...prev
      ].slice(0, 6));
    } catch {
      setAnalysis(null);
      setError("Network error. Is the dev server running?");
    } finally {
      setLoading(false);
    }
  };

  const loadSampleTicket = () => {
    setTicketText(SAMPLE_TICKETS[Math.floor(Math.random() * SAMPLE_TICKETS.length)]);
    setError("");
  };

  const tryAnotherSample = () => {
    setSampleIndex((prev) => prev + 1);
  };

  const copyResponse = async () => {
    if (!analysis?.suggestedResponse) {
      return;
    }
    await navigator.clipboard.writeText(analysis.suggestedResponse);
  };

  return (
    <main className="min-h-screen bg-background">
      <div className="container py-10 md:py-12">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <h1 className="font-display text-2xl font-medium tracking-tight text-foreground md:text-3xl">
            Demo workspace
          </h1>
          <Button variant="outline" asChild>
            <Link href="/">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to home
            </Link>
          </Button>
        </div>

        <div className="mb-6 rounded-2xl border border-border/90 bg-card p-4 text-sm leading-relaxed text-muted shadow-soft md:p-5">
          Analysis runs on the server via{" "}
          <code className="rounded-md bg-stone-200/60 px-1.5 py-0.5 font-mono text-xs text-foreground">
            POST /api/analyse
          </code>{" "}
          using Transformers.js zero-shot classification (falls back to keyword rules if the model
          fails). Set{" "}
          <code className="rounded-md bg-stone-200/60 px-1.5 py-0.5 font-mono text-xs text-foreground">
            HELP_DESK_USE_RULES_ONLY=1
          </code>{" "}
          to skip the model (e.g. small serverless limits).
        </div>

        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8">
          <div className="space-y-6 lg:col-span-7">
            <TicketInputCard
              value={ticketText}
              onChange={setTicketText}
              onAnalyse={handleAnalyse}
              onLoadSample={loadSampleTicket}
              loading={loading}
              error={error}
            />
            <ResultsCard analysis={analysis} loading={loading} onCopyResponse={copyResponse} />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <SampleTickets
              tickets={currentSamples}
              onSelectTicket={setTicketText}
              onTryAnother={tryAnotherSample}
            />
            <div className="rounded-2xl border border-border/90 bg-card p-5 shadow-soft md:p-6">
              <h3 className="mb-4 font-display text-base font-medium text-foreground">
                Quick prompt ideas
              </h3>
              <ul className="space-y-2 text-sm text-muted">
                {PROMPT_EXAMPLES.map((prompt) => (
                  <li
                    key={prompt}
                    className="rounded-xl border border-border/60 bg-background/80 px-3 py-3 leading-relaxed"
                  >
                    {prompt}
                  </li>
                ))}
              </ul>
            </div>
            <AnalysisHistory
              items={history}
              onSelect={(item) => {
                setTicketText(item.ticketText);
                setAnalysis(item.analysis);
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
