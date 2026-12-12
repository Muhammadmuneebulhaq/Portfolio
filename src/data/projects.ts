import { personal } from "./personal";

export type ProjectSlug = "autostix" | "autosecdev" | "agentic-data-analytics";

export type Block = { heading?: string; text?: string; list?: string[] };

export type Project = {
  slug: ProjectSlug;
  name: string;
  title: string;
  category: string;
  summary: string;
  technologies: string[];
  repo?: string; // Leave empty to show "Repository link to be added".
  overview: string[];
  problem: string;
  motivation: string;
  approach: Block[];
  architectureNote: string;
  methodology: Block[];
  experiments: Block[];
  results: { label: string; value: string }[];
  resultsNote: string;
  challenges: string[];
  learned: string;
};

export const projects: Project[] = [
  {
    slug: "autostix",
    name: "AutoSTIX",
    title: "AutoSTIX — Automated Cyber Threat Intelligence Extraction",
    category: "Cybersecurity / NLP / Research",
    summary:
      "A hybrid NLP pipeline designed to transform unstructured cyber threat intelligence reports into structured STIX 2.1 bundles.",
    technologies: ["SecureBERT", "NLP", "STIX 2.1", "Knowledge Graphs"],
    repo: "https://github.com/Muhammadmuneebulhaq/FYP_CTI",
    overview: [
      "Designed and authored a research paper on a hybrid NLP pipeline that converts unstructured cyber threat intelligence reports into validated STIX 2.1 bundles.",
    ],
    problem:
      "Cyber threat intelligence is often published as unstructured prose reports. Tools such as SIEM platforms need it in a structured, machine-readable form like STIX 2.1.",
    motivation: personal.projects.autostix.motivation,
    approach: [
      {
        text: "The pipeline combines four complementary stages:",
        list: [
          "Rule-based Indicator of Compromise (IOC) extraction.",
          "SecureBERT-based Named Entity Recognition.",
          "Machine-learning-based relation extraction.",
          "LLM-based hallucination checking.",
        ],
      },
    ],
    architectureNote: "End-to-end flow from raw report to a schema-validated STIX bundle.",
    methodology: [
      { heading: "Extraction", text: "Indicators are extracted with rules, while SecureBERT identifies named entities in the report text." },
      { heading: "Relations", text: "A machine-learning relation extraction stage links the extracted entities." },
      { heading: "Checking and output", text: "An LLM stage checks for hallucinations before the STIX 2.1 bundle is generated and validated against the schema." },
    ],
    experiments: [
      { heading: "Benchmark", text: "Evaluated on a benchmark of 370,120 samples and compared against STIXnet, TIRE, and TIKG." },
      { heading: "Case study", text: "Validated on a real-world Volt Typhoon case study that processed 1,247 source sentences." },
    ],
    results: [
      { label: "Weighted NER F1", value: "0.94" },
      { label: "Relation extraction F1", value: "0.9957" },
      { label: "Relation extraction accuracy", value: "0.9956" },
      { label: "Benchmark samples", value: "370,120" },
      { label: "STIX objects in case-study bundle", value: "40" },
      { label: "Schema-validation errors", value: "0" },
    ],
    resultsNote: "Reported experimental results.",
    challenges: [
      "Understanding the content of threat intelligence reports.",
      "Finding appropriate data for the model.",
    ],
    learned: personal.projects.autostix.learned,
  },
  {
    slug: "autosecdev",
    name: "AutoSecDev",
    title: "AutoSecDev — Automated Vulnerability Detection and Code Repair",
    category: "AI / Cybersecurity / Software Security",
    summary:
      "An exploration of automated vulnerability detection and code repair using agentic workflows, static analysis, retrieval-augmented generation, and fine-tuned code models.",
    technologies: ["CodeBERT", "CodeT5", "LoRA", "RAG"],
    repo: "https://github.com/Muhammadmuneebulhaq/AutoSecDev",
    overview: ["Built and compared two independent approaches to automated vulnerability detection and patching."],
    problem: "Finding security vulnerabilities in source code and producing fixes for them automatically.",
    motivation: personal.projects.autosecdev.motivation,
    approach: [
      { heading: "Approach A — Agentic pipeline", text: "An agentic pipeline using static-analysis tools and RAG-guided patch generation." },
      { heading: "Approach B — Fine-tuned models", text: "CodeBERT and CodeT5 fine-tuned with LoRA for classification and sequence-to-sequence code repair." },
    ],
    architectureNote: "The two approaches are independent and were compared with each other.",
    methodology: [
      { heading: "Static analysis and agents", text: "A SAST agent combines Bandit and Semgrep with LLM reasoning, a patch agent uses retrieval-augmented patching with self-verification, and a report agent produces a Markdown report." },
      { heading: "Fine-tuning", text: "CodeBERT is used for vulnerability detection and CodeT5 for patch generation, each adapted with LoRA." },
      { heading: "Data hygiene", text: "Baselines were re-established on a deduplicated, stratified dataset containing 32K samples." },
    ],
    experiments: [
      {
        heading: "Data leakage and evaluation flaws",
        text: "Initial metrics reached F1 = 0.9999. Five data leakage and evaluation flaws that inflated them were identified and corrected. The inflated score is not treated as a result.",
      },
      {
        heading: "Honest baselines",
        text: "Models were then measured on the deduplicated, stratified 32K-sample dataset: F1 for detection, Exact Match for repair.",
      },
    ],
    results: [
      { label: "CodeBERT F1 (detection)", value: "0.72" },
      { label: "CodeT5 Exact Match (repair)", value: "0.28" },
    ],
    resultsNote: "Reported results on the deduplicated, stratified 32K-sample dataset.",
    challenges: [
      "Data leakage and flawed evaluation can make a model look near-perfect (F1 = 0.9999) when it is not.",
      "Under the corrected evaluation, automated repair remains difficult: CodeT5 Exact Match was 0.28.",
    ],
    learned: personal.projects.autosecdev.learned,
  },
  {
    slug: "agentic-data-analytics",
    name: "Agentic Data Analytics Platform",
    title: "Agentic AI Data Analytics Platform",
    category: "Agentic AI / Data Analytics",
    summary:
      "An LLM-powered analytics agent that enables users to interact with datasets through natural language, combining agentic workflows, Python execution, and retrieval-augmented generation.",
    technologies: ["Python", "LangGraph", "LangChain", "OpenAI", "Streamlit", "Pandas", "ChromaDB"],
    repo: "https://github.com/Muhammadmuneebulhaq/Opensource_Agentic_DataAnalytics",
    overview: ["Developed an LLM-powered data analytics agent that enables users to analyze datasets through natural-language queries."],
    problem: "Analyzing a dataset usually requires writing code. This platform lets users ask questions about their data in natural language.",
    motivation: personal.projects["agentic-data-analytics"].motivation,
    approach: [
      {
        list: [
          "LangGraph-based agentic workflows with dynamic tool selection.",
          "Python code generation and execution.",
          "CSV, Excel, JSON, PDF, and SQL data sources.",
          "Statistical summaries and data visualizations.",
          "Retrieval-Augmented Generation with Sentence Transformers.",
          "ChromaDB-based semantic search over uploaded PDF documents.",
        ],
      },
    ],
    architectureNote: "The main agent loop, plus the retrieval workflow used for PDF documents.",
    methodology: [
      { heading: "Agent loop", text: "A LangGraph state graph alternates between an agent node, which decides which tool to call, and a tool node, which runs it." },
      { heading: "Ingestion", text: "Tabular files and SQL tables are loaded into Pandas DataFrames. PDF text is extracted for indexing." },
      { heading: "Retrieval", text: "PDF text is split into chunks, embedded with a Sentence Transformers model, and stored in ChromaDB for semantic search." },
    ],
    experiments: [{ text: personal.projects["agentic-data-analytics"].evaluation }],
    results: [],
    resultsNote: "No quantitative results are reported for this project.",
    challenges: [
      "The agent is bounded by the model's context limits.",
      "Database connections currently load only the first table.",
      "PDF search works with text-based PDFs, not scanned images.",
      "An internet connection is needed for LLM calls and model downloads.",
    ],
    learned: personal.projects["agentic-data-analytics"].learned,
  },
];

export const getProject = (slug: ProjectSlug) => projects.find((p) => p.slug === slug)!;
