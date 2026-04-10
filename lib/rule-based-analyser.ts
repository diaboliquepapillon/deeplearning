import { buildTicketAnalysis, detectUrgency } from "@/lib/analysis-shared";
import { type TicketAnalysis, type TicketCategory } from "@/lib/types";

const categoryRules: { category: TicketCategory; keywords: string[] }[] = [
  { category: "VPN", keywords: ["vpn", "remote access", "cannot connect", "disconnecting"] },
  {
    category: "Login Issue",
    keywords: ["password", "login", "sign in", "locked out", "mfa"]
  },
  { category: "Network/Wi-Fi", keywords: ["wifi", "internet", "network", "latency"] },
  { category: "Printing", keywords: ["printer", "printing", "print"] },
  { category: "Email Access", keywords: ["outlook", "email", "mailbox"] },
  {
    category: "Software Installation",
    keywords: ["install", "software", "application", "setup"]
  },
  { category: "Hardware", keywords: ["screen", "laptop", "keyboard", "hardware", "monitor"] },
  {
    category: "Permissions",
    keywords: ["permission", "access denied", "shared drive", "folder access"]
  }
];

/** Classify from already lowercased text (avoids duplicate `toLowerCase` in hot paths). */
export function detectCategoryFromNormalized(normalized: string): TicketCategory {
  for (const rule of categoryRules) {
    if (rule.keywords.some((keyword) => normalized.includes(keyword))) {
      return rule.category;
    }
  }
  return "Login Issue";
}

export function detectCategoryRuleBased(text: string): TicketCategory {
  return detectCategoryFromNormalized(text.toLowerCase());
}

export function analyseTicketRuleBased(ticketText: string): TicketAnalysis {
  const normalized = ticketText.toLowerCase();
  const category = detectCategoryFromNormalized(normalized);
  const urgency = detectUrgency(normalized);
  return buildTicketAnalysis(category, urgency);
}
