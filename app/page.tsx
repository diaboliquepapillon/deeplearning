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
      <section className="pb-14">
        <div className="container max-w-3xl text-center">
          <p className="text-lg text-slate-600">
            AI Helpdesk Assistant is a triage-focused web app that categorises incoming support
            tickets, predicts urgency, and drafts a realistic first response for helpdesk teams.
          </p>
        </div>
      </section>
      <FeatureCards />
      <HowItWorks />
      <section id="built-with" className="section-padding">
        <div className="container max-w-3xl space-y-6 text-center">
          <h2 className="text-3xl font-semibold text-slate-900">Built with</h2>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {["Next.js 14", "TypeScript", "Tailwind CSS", "AI/NLP-ready architecture"].map(
              (item) => (
                <span
                  key={item}
                  className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700"
                >
                  {item}
                </span>
              )
            )}
          </div>
          <Button asChild size="lg">
            <Link href="/demo">Go to demo</Link>
          </Button>
        </div>
      </section>
      <Footer />
    </main>
  );
}
