import { ArrowDown } from "lucide-react";
import type { ProjectSlug } from "@/data/projects";

function Flow({ steps, label }: { steps: string[]; label: string }) {
  return (
    <ol aria-label={label} className="mx-auto flex w-full max-w-sm flex-col items-center">
      {steps.map((s, i) => (
        <li key={s} className="flex w-full flex-col items-center">
          {i > 0 && <ArrowDown aria-hidden className="my-1.5 size-4 text-accent/70" />}
          <span className="w-full rounded-xl border border-line bg-card px-4 py-3 text-center text-sm">{s}</span>
        </li>
      ))}
    </ol>
  );
}

function Panel({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-3xl border border-line bg-surface p-5 sm:p-8">
      <figcaption className="eyebrow mb-6 text-center">{title}</figcaption>
      {children}
    </figure>
  );
}

export function ArchitectureDiagram({ slug }: { slug: ProjectSlug }) {
  if (slug === "autostix") {
    return (
      <Panel title="AutoSTIX pipeline">
        <Flow
          label="AutoSTIX pipeline stages"
          steps={["Threat Intelligence Reports", "Preprocessing", "Rule-based IOC Extraction", "SecureBERT NER", "Relation Extraction", "LLM Hallucination Checking", "STIX 2.1 Bundle Generation", "Schema Validation"]}
        />
      </Panel>
    );
  }
  if (slug === "autosecdev") {
    return (
      <div className="grid gap-4 md:grid-cols-2">
        <Panel title="Approach A · Agentic">
          <Flow label="Approach A stages" steps={["Source code", "Static analysis tools", "RAG-guided patch generation", "Patched code and report"]} />
        </Panel>
        <Panel title="Approach B · Fine-tuned">
          <Flow label="Approach B stages" steps={["Source code", "CodeBERT + LoRA (classification)", "CodeT5 + LoRA (seq2seq repair)", "Repaired code"]} />
        </Panel>
      </div>
    );
  }
  return (
    <div className="grid gap-4 md:grid-cols-2">
      <Panel title="Agent workflow">
        <Flow label="Agent workflow stages" steps={["User Query", "Agent / LangGraph", "Tool Selection", "Data Analysis Tools", "Python Execution", "Results / Visualizations"]} />
      </Panel>
      <Panel title="RAG workflow · PDF documents">
        <Flow label="PDF retrieval stages" steps={["PDF upload", "Text extraction", "Chunking", "Sentence Transformers embeddings", "ChromaDB semantic search", "Passages returned to the agent"]} />
      </Panel>
    </div>
  );
}
