import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/button";
import { HighlightedText } from "@/components/ui/highlighted-text";
import { Tags } from "@/components/ui/section";
import { projects, type Block, type Project } from "@/data/projects";
import { ArchitectureDiagram } from "./diagrams";

function Blocks({ blocks, highlights = [] }: { blocks: Block[]; highlights?: string[] }) {
  return (
    <div className="space-y-6">
      {blocks.map((b, i) => (
        <div key={i}>
          {b.heading && (
            <h3 className="mb-2 font-medium text-ink">
              <HighlightedText text={b.heading} highlights={highlights} />
            </h3>
          )}
          {b.text && (
            <p>
              <HighlightedText text={b.text} highlights={highlights} />
            </p>
          )}
          {b.list && <List items={b.list} />}
        </div>
      ))}
    </div>
  );
}

function List({ items, highlights = [] }: { items: string[]; highlights?: string[] }) {
  return (
    <ul className="mt-3 space-y-2">
      {items.map((t) => (
        <li key={t} className="relative pl-6 before:absolute before:top-[0.85em] before:left-0 before:h-px before:w-3 before:bg-accent">
          <HighlightedText text={t} highlights={highlights} />
        </li>
      ))}
    </ul>
  );
}

export function CaseStudy({ project: p }: { project: Project }) {
  const projectHighlights = [
    // ...p.technologies,
    // p.name,
    // p.category,
    // "STIX 2.1",
    // "RAG",
    // "LoRA",
    // "CodeBERT",
    // "CodeT5",
    // "LangGraph",
    // "NLP",
    // "LLM",
    // "LLMs",
    // "data leakage",
    // "data quality",
    // "evaluation",
    "muneebsiddiqui",
  ];
  const sections: [string, string, ReactNode][] = [
    ["overview", "Project overview", p.overview.map((t) => <p key={t}><HighlightedText text={t} highlights={projectHighlights} /></p>)],
    ["problem", "Problem statement", <p key="p"><HighlightedText text={p.problem} highlights={projectHighlights} /></p>],
    ["motivation", "Motivation", <p key="m"><HighlightedText text={p.motivation} highlights={projectHighlights} /></p>],
    ["approach", "Proposed approach", <Blocks key="a" blocks={p.approach} highlights={projectHighlights} />],
    [
      "architecture",
      "System architecture",
      <div key="s">
        <p className="mb-6"><HighlightedText text={p.architectureNote} highlights={projectHighlights} /></p>
        <ArchitectureDiagram slug={p.slug} />
      </div>,
    ],
    ["technologies", "Technologies", <Tags key="t" items={p.technologies} />],
    ["methodology", "Methodology", <Blocks key="me" blocks={p.methodology} highlights={projectHighlights} />],
    ["evaluation", "Experiments and evaluation", <Blocks key="e" blocks={p.experiments} highlights={projectHighlights} />],
    [
      "results",
      "Results",
      <div key="r">
        <p className="eyebrow mb-4"><HighlightedText text={p.resultsNote} highlights={projectHighlights} /></p>
        {p.results.length > 0 && (
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line">
            {p.results.map((r) => (
              <div key={r.label} className="flex flex-col-reverse justify-end bg-card p-5">
                <dt className="mt-1 text-sm text-muted">{r.label}</dt>
                <dd className="font-mono text-2xl text-ink sm:text-3xl">{r.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>,
    ],
    ["challenges", "Challenges and limitations", <List key="c" items={p.challenges} highlights={projectHighlights} />],
    ["learned", "What I learned", <p key="l"><HighlightedText text={p.learned} highlights={projectHighlights} /></p>],
    [
      "repository",
      "GitHub repository",
      p.repo ? (
        <a key="g" href={p.repo} target="_blank" rel="noopener noreferrer" className={`${buttonClass("outline")} max-w-full`}>
          View repository <ArrowUpRight aria-hidden className="size-4" />
        </a>
      ) : (
        <p key="g">Repository link to be added.</p>
      ),
    ],
    [
      "related",
      "Related projects",
      <ul key="rel" className="grid gap-3 sm:grid-cols-2">
        {projects
          .filter((o) => o.slug !== p.slug)
          .map((o) => (
            <li key={o.slug}>
              <Link href={`/projects/${o.slug}`} className="group flex h-full flex-col rounded-2xl border border-line bg-card p-5 transition-colors hover:border-accent/40">
                <span className="eyebrow">{o.category}</span>
                <span className="mt-3 flex items-center gap-2 text-lg text-ink">
                  {o.name} <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
      </ul>,
    ],
  ];

  return (
    <article>
      <header className="wrap enter pt-12 pb-8 sm:pt-20">
        <Link href="/projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
          <ArrowLeft aria-hidden className="size-4" /> All projects
        </Link>
        <p className="eyebrow mt-10">{p.category}</p>
        <h1 className="mt-5 max-w-4xl text-3xl font-medium tracking-tight text-balance sm:text-5xl">{p.title}</h1>
        <p className="mt-6 max-w-2xl text-lg text-muted"><HighlightedText text={p.summary} highlights={projectHighlights} /></p>
      </header>
      <div className="wrap grid gap-12 py-8 lg:grid-cols-[14rem_minmax(0,1fr)]">
        <nav aria-label="On this page" className="hidden lg:block">
          <ol className="sticky top-24 space-y-2 border-l border-line pl-4 text-sm">
            {sections.map(([id, title]) => (
              <li key={id}>
                <a href={`#${id}`} className="text-muted hover:text-accent">{title}</a>
              </li>
            ))}
          </ol>
        </nav>
        <div className="max-w-3xl min-w-0">
          {sections.map(([id, title, body], i) => (
            <section key={id} id={id} className="scroll-mt-24 border-t border-line py-10 first:border-t-0 first:pt-0">
              <h2 className="mb-5 flex items-baseline gap-4 text-2xl font-medium tracking-tight">
                <span aria-hidden className="font-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                {title}
              </h2>
              <div className="leading-relaxed text-muted">{body}</div>
            </section>
          ))}
        </div>
      </div>
    </article>
  );
}
