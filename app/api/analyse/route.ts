import { NextResponse } from "next/server";

import { analyseTicketRuleBased } from "@/lib/rule-based-analyser";
import { analyseTicketWithZeroShot } from "@/lib/ml-analyser";
import type { TicketAnalysis } from "@/lib/types";

export const runtime = "nodejs";
export const maxDuration = 60;

type AnalyseBody = { ticketText?: string };

function jsonError(message: string, status: number) {
  return NextResponse.json({ error: message }, { status });
}

async function runAnalysis(ticketText: string): Promise<TicketAnalysis> {
  if (process.env.HELP_DESK_USE_RULES_ONLY === "1") {
    return analyseTicketRuleBased(ticketText);
  }
  try {
    return await analyseTicketWithZeroShot(ticketText);
  } catch (err) {
    console.error("[api/analyse] ML path failed, falling back to rules:", err);
    return analyseTicketRuleBased(ticketText);
  }
}

export async function POST(request: Request) {
  let body: AnalyseBody;
  try {
    body = (await request.json()) as AnalyseBody;
  } catch {
    return jsonError("Invalid JSON body", 400);
  }

  const ticketText = typeof body.ticketText === "string" ? body.ticketText.trim() : "";
  if (!ticketText) {
    return jsonError("ticketText is required and must be a non-empty string", 400);
  }

  const analysis = await runAnalysis(ticketText);
  return NextResponse.json({ analysis });
}
