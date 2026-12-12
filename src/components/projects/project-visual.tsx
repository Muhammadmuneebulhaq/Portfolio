import type { ProjectSlug } from "@/data/projects";

const box = (x: number, y: number, w: number, label: string, accent = false) => (
  <g key={`${x}-${y}-${label}`}>
    <rect x={x} y={y} width={w} height={34} rx={9} fill="#14191F" stroke={accent ? "#76A9FA" : "#2f3742"} />
    <text x={x + w / 2} y={y + 21} textAnchor="middle" fontSize="11" fill={accent ? "#E8EDF2" : "#929BA7"} fontFamily="var(--font-mono)">
      {label}
    </text>
  </g>
);
const line = (d: string) => <path key={d} d={d} fill="none" stroke="#76A9FA" strokeOpacity="0.55" strokeWidth="1.25" />;

const visuals: Record<ProjectSlug, { alt: string; art: React.ReactNode }> = {
  autostix: {
    alt: "Pipeline: report to indicator and entity extraction, relation extraction, checking, then a STIX bundle.",
    art: (
      <>
        {line("M110 110H130M130 110V67H150M130 110V153H150M250 67H270V110H290M250 153H270V110")}
        {box(20, 93, 90, "Report")}
        {box(150, 50, 100, "IOC rules")}
        {box(150, 136, 100, "SecureBERT")}
        {box(290, 93, 90, "Relations")}
        {box(150, 193, 110, "LLM check")}
        {line("M335 127V210H260M150 210H112")}
        {box(20, 193, 92, "STIX 2.1", true)}
      </>
    ),
  },
  autosecdev: {
    alt: "Comparison: an agentic static-analysis approach beside a fine-tuned model approach, both starting from source code.",
    art: (
      <>
        {line("M200 54V70M200 70H105V88M200 70H295V88M105 122V142M295 122V142M105 176V192H200M295 176V192H200V202")}
        {box(150, 20, 100, "Code")}
        {box(40, 88, 130, "A · SAST tools")}
        {box(230, 88, 130, "B · CodeBERT")}
        {box(40, 142, 130, "RAG patching")}
        {box(230, 142, 130, "CodeT5 + LoRA")}
        {box(145, 202, 110, "Compare", true)}
      </>
    ),
  },
  "agentic-data-analytics": {
    alt: "Agent architecture: a query goes to a LangGraph agent which selects code execution, data or document search tools.",
    art: (
      <>
        {line("M200 54V92M200 126V150M200 150H75V170M200 150V170M200 150H325V170")}
        {box(150, 20, 100, "Query")}
        {box(130, 92, 140, "LangGraph agent", true)}
        {box(25, 170, 100, "Pandas")}
        {box(150, 170, 100, "Python exec")}
        {box(275, 170, 100, "ChromaDB")}
      </>
    ),
  },
};

export function ProjectVisual({ slug }: { slug: ProjectSlug }) {
  const v = visuals[slug];
  return (
    <svg viewBox="0 0 400 250" role="img" aria-label={v.alt} className="h-auto w-full">
      {v.art}
    </svg>
  );
}
