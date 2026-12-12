import type { ReactNode } from "react";

export function Section({
  id,
  eyebrow,
  title,
  subtitle,
  children,
  action,
}: {
  id?: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  action?: ReactNode;
}) {
  return (
    <section id={id} aria-label={title} className="wrap scroll-mt-24 py-20 sm:py-28">
      <div className="reveal mb-12 flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="mt-4 text-3xl font-medium tracking-tight sm:text-5xl">{title}</h2>
          {subtitle && <p className="mt-4 text-lg text-muted">{subtitle}</p>}
        </div>
        {action}
      </div>
      {children}
    </section>
  );
}

export function PageHeader({ eyebrow, title, lead }: { eyebrow: string; title: string; lead?: string }) {
  return (
    <header className="wrap enter pt-16 pb-8 sm:pt-24">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 max-w-4xl text-4xl font-medium tracking-tight text-balance sm:text-6xl">{title}</h1>
      {lead && <p className="mt-6 max-w-2xl text-lg text-muted">{lead}</p>}
    </header>
  );
}

export function Tags({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
          {t}
        </li>
      ))}
    </ul>
  );
}
