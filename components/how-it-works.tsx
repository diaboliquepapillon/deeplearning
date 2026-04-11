const steps = [
  {
    title: "Paste the ticket",
    description: "Drop in any support request from your queue."
  },
  {
    title: "Run the analysis",
    description: "The model predicts ticket type, urgency, and confidence."
  },
  {
    title: "Take action",
    description: "Use the suggested response and the recommended next step."
  }
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="section-padding bg-stone-200/35">
      <div className="container space-y-12 md:space-y-14">
        <div className="max-w-xl space-y-4">
          <h2 className="font-display text-3xl font-medium tracking-tight text-foreground md:text-4xl">
            How it works
          </h2>
          <p className="text-lg leading-relaxed text-muted">
            A streamlined workflow designed for support teams that need consistent triage decisions.
          </p>
        </div>
        <ol className="grid gap-10 md:grid-cols-3 md:gap-10">
          {steps.map((step, index) => (
            <li key={step.title} className="flex gap-4 md:flex-col md:gap-4">
              <span
                className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-2 border-primary/30 bg-card text-sm font-bold text-primary"
                aria-hidden
              >
                {index + 1}
              </span>
              <div>
                <h3 className="font-display text-xl font-medium tracking-tight text-foreground">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted md:text-[0.9375rem]">
                  {step.description}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
