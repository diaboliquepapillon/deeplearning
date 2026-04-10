import { AlertTriangle, Layers3, MessageSquareText } from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from "@/components/ui/card";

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

export function FeatureCards() {
  return (
    <section id="features" className="section-padding pt-0">
      <div className="container">
        <div className="grid gap-5 md:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title}>
              <CardHeader>
                <feature.icon className="mb-3 h-6 w-6 text-slate-700" />
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-sm leading-6">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
