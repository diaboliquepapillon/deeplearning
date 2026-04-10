import Link from "next/link";
import { Headset } from "lucide-react";

import { Button } from "@/components/ui/button";

export function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-semibold text-slate-900">
          <Headset className="h-5 w-5" />
          <span>AI Helpdesk Assistant</span>
        </Link>
        <nav className="hidden items-center gap-8 text-sm text-slate-600 md:flex">
          <Link href="#features">Features</Link>
          <Link href="#how-it-works">How it works</Link>
          <Link href="#built-with">Built with</Link>
        </nav>
        <Button asChild size="sm">
          <Link href="/demo">Open demo</Link>
        </Button>
      </div>
    </header>
  );
}
