import { Badge } from "@/components/ui/badge";
import { type UrgencyLevel } from "@/lib/types";

interface UrgencyBadgeProps {
  urgency: UrgencyLevel;
}

export function UrgencyBadge({ urgency }: UrgencyBadgeProps) {
  const variant = urgency.toLowerCase() as "low" | "medium" | "high";
  return <Badge variant={variant}>{urgency}</Badge>;
}
