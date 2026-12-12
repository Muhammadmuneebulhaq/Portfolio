export type VisualType = "orbit" | "layers" | "graph" | "wave" | "grid";

export type Slide = {
  id: string;
  heading: string;
  description: string;
  supportingPoints: string[];
  visualType: VisualType;
};

/** Autoplay stays off unless you set `autoplay: true`. */
export const slideshowConfig = {
  autoplay: true,
  autoplayIntervalMs: 7000,
};

/** Add, remove, reorder or edit slides here. Each `id` must be unique. */
export const slides: Slide[] = [
  {
    id: "applied-ml",
    heading: "I turn machine learning concepts into practical solutions.",
    description:
      "I have hands-on experience researching, developing, and evaluating machine learning models for real-world problems, particularly in financial time-series analysis.",
    supportingPoints: [
      "Developed solutions for financial market regime detection and event-driven analysis.",
      "Experimented with LightGBM, XGBoost, CNNs, LSTMs, TCNs, and Hidden Markov Models.",
      "Worked across numerical, financial time-series, and textual datasets.",
    ],
    visualType: "orbit",
  },
  {
    id: "research-driven",
    heading: "I approach problems with a research-driven mindset.",
    description:
      "I don't limit myself to applying existing tools. I explore research, investigate alternative architectures, reproduce methodologies, and evaluate their suitability for practical applications.",
    supportingPoints: [
      "Researched and reproduced academic methodologies.",
      "Explored GANs, conditional GANs, diffusion, and conditional diffusion for synthetic financial data generation.",
      "Experimented with different architectures, configurations, and evaluation methods.",
    ],
    visualType: "layers",
  },
  {
    id: "end-to-end-ai",
    heading: "I build beyond individual models.",
    description:
      "My project experience extends across complete AI workflows, from processing unstructured data and building intelligent pipelines to integrating retrieval, agents, and automated analysis.",
    supportingPoints: [
      "Built an agentic data analytics platform using LangGraph and LLMs.",
      "Developed a hybrid NLP pipeline that converts cyber threat intelligence reports into STIX 2.1 bundles.",
      "Integrated RAG, semantic search, Python execution, and automated data analysis into AI applications.",
    ],
    visualType: "graph",
  },
  {
    id: "evaluation",
    heading: "I care about whether a solution actually works.",
    description:
      "I believe model performance should be established through meaningful evaluation, not just impressive-looking metrics. I investigate data quality, evaluation methodology, and the limitations of different approaches.",
    supportingPoints: [
      "Evaluated synthetic financial data using EMD, ACF, and other statistical measures.",
      "Identified and corrected five data-leakage and evaluation flaws in an automated vulnerability detection project.",
      "Established more reliable baselines using a deduplicated, stratified dataset.",
    ],
    visualType: "wave",
  },
  {
    id: "versatile-engineer",
    heading: "I bring an interdisciplinary approach to AI engineering.",
    description:
      "My experience spans machine learning, NLP, generative models, cybersecurity, and agentic AI. This allows me to approach unfamiliar problems from different technical perspectives and explore solutions beyond a single domain.",
    supportingPoints: [
      "Financial ML: market regime detection and synthetic time-series generation.",
      "NLP: information extraction, topic modeling, and knowledge representation.",
      "AI engineering: LLM applications, RAG pipelines, and agentic workflows.",
    ],
    visualType: "grid",
  },
];
