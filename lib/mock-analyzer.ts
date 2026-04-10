import { analyseTicketRuleBased } from "@/lib/rule-based-analyser";
import type { TicketAnalysis } from "@/lib/types";

/**
 * Client-side preview path with artificial latency (kept for tests / offline demos).
 * The demo UI calls POST /api/analyse instead.
 */
export async function analyseTicket(ticketText: string): Promise<TicketAnalysis> {
  await new Promise((resolve) => setTimeout(resolve, 1100));
  return analyseTicketRuleBased(ticketText);
}

export { analyseTicketRuleBased };
