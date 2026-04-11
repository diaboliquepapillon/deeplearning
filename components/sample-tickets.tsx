import { Shuffle, Ticket } from "lucide-react";

import { Button } from "@/components/ui/button";

interface SampleTicketsProps {
  tickets: string[];
  onSelectTicket: (ticket: string) => void;
  onTryAnother: () => void;
}

export function SampleTickets({
  tickets,
  onSelectTicket,
  onTryAnother
}: SampleTicketsProps) {
  return (
    <div className="space-y-4 rounded-2xl border border-border/90 bg-card p-5 shadow-soft md:p-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h3 className="font-display text-base font-medium text-foreground">Example prompts</h3>
        <Button size="sm" variant="secondary" onClick={onTryAnother}>
          <Shuffle className="mr-2 h-4 w-4" />
          Try another sample
        </Button>
      </div>
      <div className="space-y-2">
        {tickets.map((ticket) => (
          <button
            key={ticket}
            type="button"
            onClick={() => onSelectTicket(ticket)}
            className="motion-safe-transition flex w-full items-start gap-2 rounded-xl border border-border/80 bg-background/60 p-3 text-left text-sm text-foreground hover:border-primary/20 hover:bg-accent-muted/20"
          >
            <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-primary/70" aria-hidden />
            <span className="leading-relaxed">{ticket}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
