import { Progress } from "@/components/ui/progress";
import { type ConfidenceScore } from "@/lib/types";

interface ConfidenceBarsProps {
  scores: ConfidenceScore[];
}

export function ConfidenceBars({ scores }: ConfidenceBarsProps) {
  return (
    <div className="space-y-4">
      {scores.map((score) => (
        <div key={score.label} className="space-y-2">
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-600">{score.label}</span>
            <span className="font-medium text-slate-800">{score.value}%</span>
          </div>
          <Progress value={score.value} />
        </div>
      ))}
    </div>
  );
}
