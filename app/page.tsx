import Link from "next/link";

import { FeatureCards } from "@/components/feature-cards";
import { Footer } from "@/components/footer";
import { HeroSection } from "@/components/hero-section";
import { HowItWorks } from "@/components/how-it-works";
import { Navbar } from "@/components/navbar";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <section className="border-t border-border/60 bg-background pb-16 pt-12 md:pb-20 md:pt-16">
        <div className="container max-w-2xl text-center">
          <p className="text-lg leading-relaxed text-muted md:text-xl">
            AI Helpdesk Assistant is a triage-focused web app that categorises incoming support
            tickets, predicts urgency, and drafts a realistic first response for helpdesk teams.
          </p>
        </div>
      </section>
      <FeatureCards />
      <HowItWorks />
      <section id="built-with" className="section-padding border-t border-border/60 bg-card/40">
        <div className="container max-w-2xl space-y-8 text-center">
          <h2 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            Built with
          </h2>
          <ul className="flex flex-wrap items-center justify-center gap-3">
            {["Next.js 14", "TypeScript", "Tailwind CSS", "AI-ready architecture"].map((item) => (
              <li key={item}>
                <span className="inline-block rounded-full border border-border bg-background px-5 py-2 text-sm font-medium text-foreground shadow-sm">
                  {item}
                </span>
              </li>
            ))}
          </ul>
          <Button asChild size="lg">
            <Link href="/demo">Go to demo</Link>
          </Button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
