import { roles } from "@/data/experience";
import { HighlightedText } from "@/components/ui/highlighted-text";

const experienceHighlights = [
  "market regime detection",
  "event-driven analysis",
  "LightGBM",
  "XGBoost",
  "CNNs",
  "LSTMs",
  "TCNs",
  "Hidden Markov Models",
  "GANs",
  "conditional GANs",
  "diffusion",
  "conditional diffusion",
  "NLP",
  "EDA",
  "feature engineering",
  "4+",
  "React",
  "Firebase",
  "LLM APIs",
  "cloud-based systems",
];

export function Timeline({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className="relative border-l border-line">
      {roles.map((r, i) => (
        <li key={r.company} className="reveal relative pb-12 pl-8 last:pb-0 sm:pl-12">
          <span aria-hidden className={`absolute top-2 -left-[5px] size-2.5 rounded-full ${i === 0 ? "bg-accent" : "bg-line"}`} />
          <p className="eyebrow">{r.period}</p>
          <h3 className="mt-3 text-xl font-medium sm:text-2xl">{r.title}</h3>
          <p className="text-accent">{r.company}</p>
          {detailed ? (
            <ul className="mt-5 max-w-3xl space-y-2 text-muted">
              {r.responsibilities.map((x) => (
                <li key={x} className="relative pl-6 before:absolute before:top-[0.8em] before:left-0 before:h-px before:w-3 before:bg-muted">
                  <HighlightedText text={x} highlights={[...experienceHighlights, r.title, r.company]} />
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-2xl text-muted">
              <HighlightedText text={r.summary} highlights={[...experienceHighlights, r.title, r.company]} />
            </p>
          )}
        </li>
      ))}
    </ol>
  );
}
