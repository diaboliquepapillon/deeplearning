import { AlertTriangle, Layers3, MessageSquareText } from "lucide-react";

const features = [
  {
    title: "Classify ticket type",
    description: "Identify issue categories like VPN, login, permissions, or printing in seconds.",
    icon: Layers3
  },
  {
    title: "Predict urgency",
    description: "Prioritise high-impact issues quickly so teams can route work with confidence.",
    icon: AlertTriangle
  },
  {
    title: "Suggest response",
    description: "Generate concise, professional replies that accelerate first-response time.",
    icon: MessageSquareText
  }
];

/**
 * Surfaces instead of stacked cards-on-cards (Impeccable: avoid nested card noise).
 */
export function FeatureCards() {
  return (
    <section id="features" className="section-padding border-t border-border/60 bg-background pt-12 md:pt-16">
      <div className="container">
        <div className="grid gap-6 md:grid-cols-3 md:gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="motion-safe-transition rounded-2xl border border-border/90 bg-card p-7 shadow-soft hover:-translate-y-0.5 hover:shadow-lift motion-reduce:hover:translate-y-0"
            >
              <div className="mb-5 inline-flex rounded-xl bg-accent-muted/50 p-3 text-primary ring-1 ring-primary/10">
                <feature.icon className="h-6 w-6" aria-hidden />
              </div>
              <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                {feature.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-muted md:text-[0.9375rem]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
