import { Loader2 } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Textarea } from "@/components/ui/textarea";

interface TicketInputCardProps {
  value: string;
  onChange: (value: string) => void;
  onAnalyse: () => void;
  onLoadSample: () => void;
  loading: boolean;
  error?: string;
}

export function TicketInputCard({
  value,
  onChange,
  onAnalyse,
  onLoadSample,
  loading,
  error
}: TicketInputCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Ticket input</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <Textarea
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder="Paste a helpdesk ticket here…"
          className="min-h-40"
        />
        {error ? <p className="text-sm text-rose-600">{error}</p> : null}
        <div className="flex flex-wrap gap-3">
          <Button onClick={onAnalyse} disabled={loading}>
            {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Analyse ticket
          </Button>
          <Button variant="outline" onClick={onLoadSample} disabled={loading}>
            Load sample ticket
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
