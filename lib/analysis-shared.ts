import {
  type ConfidenceScore,
  type TicketAnalysis,
  type TicketCategory,
  type UrgencyLevel
} from "@/lib/types";

const highUrgencySignals = [
  "urgent",
  "asap",
  "entire team",
  "system down",
  "meeting in 5 minutes",
  "cannot work",
  "blocked",
  "production down"
];

const lowUrgencySignals = [
  "when possible",
  "no rush",
  "general question",
  "install",
  "can you help me with"
];

export function detectUrgency(text: string): UrgencyLevel {
  const t = text.toLowerCase();
  if (highUrgencySignals.some((signal) => t.includes(signal))) {
    return "High";
  }
  if (lowUrgencySignals.some((signal) => t.includes(signal))) {
    return "Low";
  }
  return "Medium";
}

export function createSuggestedResponse(category: TicketCategory, urgency: UrgencyLevel): string {
  const urgencyPrefix =
    urgency === "High"
      ? "Thanks for flagging this as urgent."
      : urgency === "Medium"
        ? "Thanks for reporting this issue."
        : "Thanks for reaching out.";

  const templateByCategory: Record<TicketCategory, string> = {
    "Login Issue":
      "Please try a password reset and confirm whether MFA prompts complete successfully.",
    VPN: "Please re-authenticate in the VPN client and confirm your network is stable.",
    "Network/Wi-Fi":
      "Please reconnect to your Wi-Fi network and run a quick speed test so we can isolate the issue.",
    "Software Installation":
      "We can proceed with the install request after verifying your device compliance and required licence.",
    Hardware:
      "Please share your device asset tag so desktop support can run diagnostics and schedule assistance.",
    "Email Access":
      "Please confirm whether access fails on webmail and Outlook so we can isolate account vs client issues.",
    Printing:
      "Please verify the selected printer queue and restart the print spooler service before retrying.",
    Permissions:
      "Please provide the exact path and required role so we can review and grant the right access level."
  };

  return `${urgencyPrefix} ${templateByCategory[category]}`;
}

export function createRecommendedNextAction(category: TicketCategory): string {
  const nextActions: Record<TicketCategory, string> = {
    "Login Issue": "Reset credentials and verify MFA enrolment status.",
    VPN: "Check VPN client version and validate remote access policy.",
    "Network/Wi-Fi": "Escalate to network team with affected location and timestamps.",
    "Software Installation": "Validate software approval and deploy via endpoint management.",
    Hardware: "Contact desktop support for hardware diagnostics.",
    "Email Access": "Check mailbox status and OAuth token validity.",
    Printing: "Restart print services and verify queue mapping.",
    Permissions: "Review AD group membership and shared resource ACLs."
  };
  return nextActions[category];
}

export function generateConfidenceScores(
  category: TicketCategory,
  urgency: UrgencyLevel,
  categoryModelScorePercent?: number
): ConfidenceScore[] {
  const catPct = categoryModelScorePercent ?? 86;
  return [
    { label: `${category} confidence`, value: Math.min(99, Math.max(1, Math.round(catPct))) },
    { label: `${urgency} urgency confidence`, value: urgency === "High" ? 82 : 78 },
    { label: "Suggested response confidence", value: 74 }
  ];
}

export function buildTicketAnalysis(
  category: TicketCategory,
  urgency: UrgencyLevel,
  options?: { categoryModelScorePercent?: number }
): TicketAnalysis {
  return {
    category,
    urgency,
    suggestedResponse: createSuggestedResponse(category, urgency),
    recommendedNextAction: createRecommendedNextAction(category),
    confidenceScores: generateConfidenceScores(category, urgency, options?.categoryModelScorePercent)
  };
}
