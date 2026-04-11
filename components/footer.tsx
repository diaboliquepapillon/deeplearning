export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container py-12 text-sm leading-relaxed text-muted">
        <p className="font-medium text-foreground">AI Helpdesk Assistant</p>
        <p className="mt-2 max-w-lg">
          Server-side analysis with optional Transformers.js; keyword fallback when needed.
          Architecture is ready for a dedicated Python or FastAPI model service.
        </p>
        <p className="mt-6 text-xs text-muted/90">
          UI direction informed by{" "}
          <a
            href="https://github.com/pbakaus/impeccable"
            className="underline decoration-primary/40 underline-offset-2 motion-safe-transition hover:decoration-primary"
          >
            Impeccable
          </a>{" "}
          (distinctive type, tinted neutrals, less generic card chrome).
        </p>
      </div>
    </footer>
  );
}
