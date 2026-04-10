export const TICKET_CATEGORIES = [
  "Login Issue",
  "VPN",
  "Network/Wi-Fi",
  "Software Installation",
  "Hardware",
  "Email Access",
  "Printing",
  "Permissions"
] as const;

export const URGENCY_LEVELS = ["Low", "Medium", "High"] as const;

export type TicketCategory = (typeof TICKET_CATEGORIES)[number];
export type UrgencyLevel = (typeof URGENCY_LEVELS)[number];

export interface ConfidenceScore {
  label: string;
  value: number;
}

export interface TicketAnalysis {
  category: TicketCategory;
  urgency: UrgencyLevel;
  suggestedResponse: string;
  recommendedNextAction?: string;
  confidenceScores?: ConfidenceScore[];
}

export interface HistoryItem {
  id: string;
  ticketText: string;
  analysis: TicketAnalysis;
  timestamp: string;
}
