import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="section-padding">
      <div className="container">
        <div className="mx-auto max-w-3xl space-y-6 text-center">
          <div className="mx-auto flex w-fit items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-1 text-sm text-slate-600">
            <Sparkles className="h-4 w-4" />
            AI-powered support triage
          </div>
          <h1 className="text-4xl font-semibold tracking-tight text-slate-900 md:text-6xl">
            Resolve Helpdesk Tickets Faster with Smart Triage
          </h1>
          <p className="text-lg text-slate-600 md:text-xl">
            Paste a support ticket and instantly see predicted ticket type, urgency, and a
            professional suggested response.
          </p>
          <div className="flex items-center justify-center gap-3">
            <Button asChild size="lg">
              <Link href="/demo">
                Try the demo
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
