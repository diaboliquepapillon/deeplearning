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
    <section id="how-it-works" className="section-padding bg-slate-50">
      <div className="container space-y-10">
        <div className="max-w-2xl space-y-3">
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900">How it works</h2>
          <p className="text-slate-600">
            A streamlined workflow designed for support teams that need consistent triage decisions.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <div key={step.title} className="rounded-xl border border-slate-200 bg-white p-6">
              <p className="mb-3 text-sm font-semibold text-slate-500">Step {index + 1}</p>
              <h3 className="mb-2 text-lg font-semibold text-slate-900">{step.title}</h3>
              <p className="text-sm text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
