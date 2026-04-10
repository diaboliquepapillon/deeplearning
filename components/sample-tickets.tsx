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
    <div className="space-y-4 rounded-xl border border-slate-200 bg-white p-5 shadow-soft">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-900">Example prompts</h3>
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
            className="flex w-full items-start gap-2 rounded-lg border border-slate-200 p-3 text-left text-sm text-slate-700 transition hover:bg-slate-50"
          >
            <Ticket className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
            <span>{ticket}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
