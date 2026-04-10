import { CheckCircle2, ClipboardCopy, Layers3, MessageSquareText, Route } from "lucide-react";

import { ConfidenceBars } from "@/components/confidence-bars";
import { UrgencyBadge } from "@/components/urgency-badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { type TicketAnalysis } from "@/lib/types";

interface ResultsCardProps {
  analysis: TicketAnalysis | null;
  loading: boolean;
  onCopyResponse: () => void;
}

export function ResultsCard({ analysis, loading, onCopyResponse }: ResultsCardProps) {
  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Analysis results</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            <div className="h-5 w-2/5 animate-pulse rounded bg-slate-100" />
            <div className="h-5 w-1/3 animate-pulse rounded bg-slate-100" />
            <div className="h-20 w-full animate-pulse rounded bg-slate-100" />
          </div>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Analysis results</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-slate-500">
            Your predictions will appear here after you analyse a ticket.
          </p>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Analysis results</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Layers3 className="h-4 w-4" />
            Predicted category
          </div>
          <p className="text-lg font-semibold text-slate-900">{analysis.category}</p>
        </div>

        <div className="space-y-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <CheckCircle2 className="h-4 w-4" />
            Predicted urgency
          </div>
          <UrgencyBadge urgency={analysis.urgency} />
        </div>

        <div className="space-y-3 rounded-lg border border-slate-200 bg-slate-50 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <MessageSquareText className="h-4 w-4" />
            Suggested response
          </div>
          <p className="text-sm leading-6 text-slate-700">{analysis.suggestedResponse}</p>
          <Button variant="outline" size="sm" onClick={onCopyResponse}>
            <ClipboardCopy className="mr-2 h-4 w-4" />
            Copy suggested response
          </Button>
        </div>

        <div className="space-y-3 rounded-lg border border-slate-200 p-4">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <Route className="h-4 w-4" />
            Recommended next action
          </div>
          <p className="text-sm text-slate-700">{analysis.recommendedNextAction}</p>
        </div>

        {analysis.confidenceScores ? (
          <div className="space-y-3">
            <p className="text-sm font-medium text-slate-900">Confidence scores</p>
            <ConfidenceBars scores={analysis.confidenceScores} />
          </div>
        ) : null}

        <p className="rounded-lg border border-dashed border-slate-300 bg-slate-50 p-3 text-xs text-slate-500">
          Category scores may come from server-side zero-shot inference (Transformers.js) or keyword
          rules as a fallback. Urgency and suggested wording use deterministic heuristics and
          templates.
        </p>
      </CardContent>
    </Card>
  );
}
