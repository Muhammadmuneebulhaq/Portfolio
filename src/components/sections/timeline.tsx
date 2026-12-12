import { roles } from "@/data/experience";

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
                  {x}
                </li>
              ))}
            </ul>
          ) : (
            <p className="mt-4 max-w-2xl text-muted">{r.summary}</p>
          )}
        </li>
      ))}
    </ol>
  );
}
