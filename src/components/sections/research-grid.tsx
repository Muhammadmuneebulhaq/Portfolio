import { Braces, ChartLine, FlaskConical, Network, ShieldCheck, Sparkles } from "lucide-react";
import { researchAreas } from "@/data/research";

const icons = [Sparkles, ChartLine, Braces, ShieldCheck, Network, FlaskConical];

export function ResearchGrid() {
  return (
    <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
      {researchAreas.map((area, i) => {
        const Icon = icons[i % icons.length];
        return (
          <li key={area} className="group flex min-h-44 flex-col justify-between bg-bg p-7 transition-colors hover:bg-surface">
            <div className="flex items-center justify-between">
              <Icon aria-hidden strokeWidth={1.25} className="size-6 text-muted transition-colors group-hover:text-accent" />
              <span aria-hidden className="font-mono text-xs text-muted">{String(i + 1).padStart(2, "0")}</span>
            </div>
            <h3 className="mt-8 text-lg font-medium">{area}</h3>
          </li>
        );
      })}
    </ul>
  );
}
