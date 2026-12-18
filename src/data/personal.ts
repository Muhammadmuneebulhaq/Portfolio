/**
 * Personal, recruiter-facing text that only you should write.
 * Replace each [PLACEHOLDER: ...] string. Anything still starting with
 * "[PLACEHOLDER" is shown on the site with a dashed outline.
 * (The "Why Hire Me?" slides live in ./whyHireMe.ts.)
 */
export const personal = {
  // howIApproachProblems: [
  //   "[PLACEHOLDER: Write about your approach to solving technical problems.]",
  // ],
  projects: {
    autostix: {
      motivation:
  "I wanted to explore how NLP and transformer-based models could make cyber threat intelligence more actionable. Traditional CTI reports contain valuable information, but their unstructured nature makes automated analysis and integration difficult. I was particularly interested in bridging this gap by combining domain-specific language models, relation extraction, knowledge graphs, and LLM-based validation to produce structured, machine-readable threat intelligence.",

learned:
  "Developed a deeper understanding of cybersecurity-focused NLP, including SecureBERT-based named entity recognition, Multi-Sequence Representation for relation extraction, and STIX 2.1 knowledge graph construction. Learned how to combine rule-based and neural extraction methods, design evidence-grounded LLM validation to reduce unsupported relationships, and implement entity fusion, alias resolution, and schema validation. The research also strengthened my understanding of experimental evaluation, benchmark comparisons, and the challenges of translating model performance into reliable real-world CTI systems."
    },
    autosecdev: {
    motivation: "I wanted to explore how AI could help identify and fix software vulnerabilities while understanding how reliable these solutions actually are. I was particularly interested in comparing different transformer architectures for code understanding and generation, and investigating why seemingly impressive model performance can be misleading when datasets and evaluation methods are flawed.",
    learned: "Gained practical experience fine-tuning transformer models (CodeBERT and CodeT5) using LoRA for vulnerability detection and automated code repair. Developed a deeper understanding of dataset construction, data leakage, class imbalance, sequence-to-sequence evaluation, and model validation. Most importantly, learned that rigorous experimental design and honest evaluation are just as important as model performance, particularly in security-critical applications.",
    },
    "agentic-data-analytics": {
      motivation:
  "I wanted to explore how LLMs could move beyond conversational question-answering and perform actual analytical tasks. The idea was to build a platform where users could interact with datasets using natural language, while an AI agent independently determines the required operations, selects tools, executes Python code, and interprets the results. I was particularly interested in understanding agent orchestration, dynamic tool execution, and combining structured data analysis with document retrieval.",

learned:
  "Gained practical experience building agentic AI applications using LangGraph and LangChain, including state management, conditional routing, tool calling, and iterative agent-tool workflows. Learned to integrate LLMs with Python-based analytical environments, implement dynamic code execution, and build data ingestion pipelines using Pandas. Also explored embedding generation, vector databases, semantic search, and Retrieval-Augmented Generation using Sentence Transformers and ChromaDB. The project strengthened my understanding of the engineering challenges involved in building reliable LLM-powered analytical systems.",

evaluation:
  "Evaluated the platform through functional testing using sample datasets, including CSV files. Tested natural-language queries involving dataset inspection, descriptive statistics, aggregations, categorical analysis, and data visualizations. Verified the agent's ability to select appropriate tools, execute generated Python code, interpret execution results, and produce contextual responses. Tested the document retrieval workflow by querying uploaded PDFs and examining the relevance of retrieved text chunks. No formal quantitative benchmarks or systematic accuracy measurements were conducted."
    },
  },
};
