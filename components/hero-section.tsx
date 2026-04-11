import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";

export function HeroSection() {
  return (
    <section className="hero-backdrop section-padding pb-20 md:pb-28">
      <div className="container">
        <div className="mx-auto max-w-[40rem] space-y-8 text-center md:max-w-[44rem]">
          <p className="mx-auto inline-flex items-center gap-2 rounded-full border border-primary/15 bg-card/90 px-4 py-1.5 text-sm font-medium text-primary shadow-soft backdrop-blur-sm">
            <Sparkles className="h-4 w-4 shrink-0 opacity-90" aria-hidden />
            AI-powered support triage
          </p>
          <h1 className="font-display text-[2.125rem] font-medium leading-[1.12] tracking-tight text-foreground md:text-5xl lg:text-[3.25rem]">
            Resolve helpdesk tickets faster with calm, clear triage
          </h1>
          <p className="mx-auto max-w-xl text-lg leading-relaxed text-muted md:text-xl">
            Paste a support ticket and see predicted type, urgency, and a professional suggested
            response, without the noise.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
            <Button asChild size="lg">
              <Link href="/demo">
                Try the demo
                <ArrowRight className="ml-2 h-4 w-4" aria-hidden />
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
