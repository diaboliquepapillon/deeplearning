import { cn } from "@/lib/utils";

interface ProgressProps {
  value: number;
  className?: string;
}

export function Progress({ value, className }: ProgressProps) {
  const normalized = Math.max(0, Math.min(100, value));

  return (
    <div className={cn("h-2 w-full rounded-full bg-stone-200/80", className)}>
      <div
        className="h-full rounded-full bg-primary motion-safe-transition"
        style={{ width: `${normalized}%` }}
      />
    </div>
  );
}
