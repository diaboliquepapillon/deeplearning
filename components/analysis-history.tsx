import { Clock3 } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type HistoryItem } from "@/lib/types";

interface AnalysisHistoryProps {
  items: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
}

export function AnalysisHistory({ items, onSelect }: AnalysisHistoryProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Recent analyses</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.length === 0 ? (
          <p className="text-sm leading-relaxed text-muted">
            No analyses yet. Run an analysis to build your history.
          </p>
        ) : (
          items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelect(item)}
              className="motion-safe-transition w-full rounded-xl border border-border/80 p-3 text-left hover:border-primary/20 hover:bg-accent-muted/15"
            >
              <p className="line-clamp-2 text-sm leading-relaxed text-foreground">{item.ticketText}</p>
              <div className="mt-2 flex items-center gap-2 text-xs text-muted">
                <Clock3 className="h-3.5 w-3.5" aria-hidden />
                {item.timestamp}
              </div>
            </button>
          ))
        )}
      </CardContent>
    </Card>
  );
}
