import Link from "next/link";
import { Headset } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-border/90 bg-card/85 backdrop-blur-md">
      <div className="container flex h-[4.25rem] items-center justify-between">
        <Link
          href="/"
          className="group flex items-center gap-2.5 font-semibold tracking-tight text-foreground motion-safe-transition hover:text-primary"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-accent-muted/60 text-primary ring-1 ring-primary/10 motion-safe-transition group-hover:bg-accent-muted">
            <Headset className="h-[1.125rem] w-[1.125rem]" aria-hidden />
          </span>
          <span className="hidden sm:inline">AI Helpdesk Assistant</span>
          <span className="sm:hidden">Helpdesk</span>
        </Link>
        <nav className="hidden items-center gap-10 text-sm font-medium text-muted md:flex">
          <Link href="#features" className="motion-safe-transition hover:text-foreground">
            Features
          </Link>
          <Link href="#how-it-works" className="motion-safe-transition hover:text-foreground">
            How it works
          </Link>
          <Link href="#built-with" className="motion-safe-transition hover:text-foreground">
            Built with
          </Link>
        </nav>
        <Button asChild size="sm">
          <Link href="/demo">Open demo</Link>
        </Button>
      </div>
    </header>
  );
}
