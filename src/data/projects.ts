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
    title: "AutoSTIX — Automated Extraction and Structured Representation of Cyber Threat Intelligence",
    category: "Cybersecurity / NLP / Research",
    summary:
      "A hybrid NLP and graph-driven framework that transforms unstructured cyber threat intelligence reports into evidence-supported, schema-validated STIX 2.1 bundles using domain-specific entity recognition, relation extraction, and constrained LLM validation.",
    technologies: [
      "SecureBERT 2.0",
      "Multi-Sequence Representation (MSR)",
      "NLP",
      "LLMs",
      "STIX 2.1",
      "Knowledge Graphs",
      "Hugging Face Transformers",
      "Python"
    ],
    repo: "https://github.com/Muhammadmuneebulhaq/FYP_CTI",

    overview: [
      "Designed and co-authored a research paper proposing AutoSTIX, an evidence-grounded framework for converting unstructured cyber threat intelligence reports into validated STIX 2.1 bundles.",
      "Developed a hybrid extraction architecture combining rule-based IoC detection, SecureBERT-based named entity recognition, Multi-Sequence Representation relation extraction, and LLM-assisted semantic validation.",
      "Introduced a Joint Fusion Engine to consolidate heterogeneous extraction outputs, resolve entity aliases, eliminate duplicates, and construct a STIX-compliant threat knowledge graph."
    ],

    problem:
      "Cyber Threat Intelligence (CTI) reports contain valuable information about threat actors, malware, vulnerabilities, attack techniques, campaigns, and indicators of compromise. However, much of this intelligence is published in unstructured formats that are difficult to integrate into automated security systems. Existing approaches often address individual extraction tasks without providing a complete, evidence-grounded transformation into validated STIX 2.1 intelligence.",

    motivation: personal.projects.autostix.motivation,

    approach: [
      {
        text: "The framework implements an integrated CTI-to-STIX pipeline consisting of the following stages:",
        list: [
          "Document ingestion and preprocessing: Extracts content from PDF, HTML, and plain-text reports, using OCR where necessary, followed by sentence segmentation.",
          "Rule-based IoC extraction: Uses deterministic pattern matching to identify IP addresses, domains, URLs, file hashes, CVE identifiers, and Windows registry keys.",
          "SecureBERT-based Named Entity Recognition: Identifies context-dependent cybersecurity entities, including threat actors, malware families, campaigns, tools, and attack techniques.",
          "MSR-based relation extraction: Uses Multi-Sequence Representation with entity masks and entity-type features to identify STIX-compatible relationships between candidate entities.",
          "Evidence-grounded LLM validation: Checks relationship semantics and requires supporting verbatim evidence from the original CTI report to filter unsupported relationships.",
          "Joint Fusion Engine: Combines extraction outputs, resolves aliases, deduplicates entities and relationships, and constructs a unified threat knowledge graph.",
          "STIX 2.1 generation: Maps the validated graph into STIX Domain Objects, Cyber-observable Objects, and Relationship Objects, followed by schema validation."
        ]
      }
    ],

    architectureNote:
      "End-to-end architecture connecting document ingestion, hybrid entity extraction, MSR-based relation extraction, evidence-grounded LLM validation, joint graph fusion, and STIX 2.1 bundle generation.",

    methodology: [
      {
        heading: "Hybrid Entity Extraction",
        text: "Combines deterministic rule-based extraction for explicit Indicators of Compromise with SecureBERT-based NER for contextual cybersecurity entities. The SecureBERT model uses a multi-head attention mechanism to capture contextual dependencies and identify entities whose classifications depend on surrounding text."
      },
      {
        heading: "Multi-Sequence Relation Extraction",
        text: "Applies a Multi-Sequence Representation (MSR) strategy to candidate entity pairs. Entity Mask and Entity Type features provide positional and semantic information, while the STIX 2.1 relationship matrix constrains candidate pairs to compatible entity and relationship types."
      },
      {
        heading: "Evidence-Grounded LLM Validation",
        text: "Uses an LLM as a constrained validation component rather than a primary information extractor. Candidate relationships undergo semantic consistency checks and must be accompanied by verbatim supporting text from the original report. Unsupported relationships are rejected."
      },
      {
        heading: "Joint Fusion and Graph Construction",
        text: "Aggregates rule-based IoCs, transformer-extracted entities, and validated relationship triples using confidence-based fusion. Fuzzy string matching and STIX type compatibility checks support alias resolution, entity deduplication, and relationship consolidation."
      },
      {
        heading: "STIX 2.1 Mapping and Validation",
        text: "Transforms the fused entity-relation graph into STIX 2.1 JSON objects and relationships, preserving provenance information. The resulting bundle undergoes schema validation before being returned as structured CTI."
      }
    ],

    experiments: [
      {
        heading: "Benchmark Evaluation",
        text: "Evaluated the extraction components using cybersecurity datasets, including the STIXnet dataset, DNRTI-AUG-STIX2-JE, and a custom STIX 2.1-aligned dataset. The evaluation included comparisons with STIXnet, TIRE, and TIKG-based configurations using precision, recall, and F1-score."
      },
      {
        heading: "STIX-Aligned Relation Extraction",
        text: "Evaluated the SecureBERT 2.0-based TIKG configuration on 370,120 STIX 2.1-aligned relation samples, achieving a weighted relation extraction F1-score of 0.9957."
      },
      {
        heading: "Volt Typhoon Case Study",
        text: "Applied the pipeline to three publicly available CTI documents concerning the Volt Typhoon campaign. Processed 1,247 sentences, identifying 25 distinct entity candidates across 12 STIX object types and generating 17 candidate relationships for evidence-grounded validation."
      },
      {
        heading: "Evidence Validation and Graph Generation",
        text: "The LLM validation stage rejected two unsupported relationships, retaining 15 evidence-supported relationships. The Joint Fusion Engine consolidated the extracted intelligence into a threat graph and generated a validated STIX 2.1 bundle."
      }
    ],

    results: [
      { label: "Weighted NER F1", value: "0.94" },
      { label: "Weighted Relation Extraction F1", value: "0.9957" },
      { label: "Relation Extraction Accuracy", value: "0.9956" },
      { label: "Relation Evaluation Samples", value: "370,120" },
      { label: "Volt Typhoon Source Sentences", value: "1,247" },
      { label: "Entity Candidates", value: "25" },
      { label: "STIX Object Types", value: "12" },
      { label: "Validated Relationships", value: "15" },
      { label: "Generated STIX Bundle Objects", value: "40" },
      { label: "STIX Schema Validation Errors", value: "0" }
    ],

    resultsNote:
      "Reported experimental results. The NER and relation extraction metrics originate from the STIX-aligned benchmark evaluation, while the entity, relationship, and bundle statistics originate from the Volt Typhoon case study.",

    challenges: [
      "Distinguishing context-dependent cybersecurity entities, particularly organizations, threat actors, tools, and attack purposes.",
      "Preventing unsupported or hallucinated relationships when using LLMs for structured threat intelligence extraction.",
      "Resolving entity aliases, repeated mentions, and overlapping extraction outputs while maintaining graph consistency.",
      "Handling class imbalance and semantic overlap across different entity and relationship categories.",
      "Ensuring that high extraction performance translates into semantically meaningful and structurally valid STIX 2.1 representations.",
      "Generalizing extraction performance across heterogeneous CTI sources beyond curated benchmark datasets."
    ],

    learned: personal.projects.autostix.learned
},


{
  slug: "autosecdev",
  name: "AutoSecDev",
  title: "AutoSecDev — Automated Vulnerability Detection and Patching in Python Code",
  category: "AI / Cybersecurity / Software Security",
  summary:
    "A comparative empirical study of CodeBERT and CodeT5 for automated vulnerability detection and code patch generation, with a focus on data quality, leakage prevention, and rigorous evaluation methodology.",
  technologies: ["CodeBERT", "CodeT5", "LoRA", "PyTorch", "Transformers"],
  repo: "https://github.com/Muhammadmuneebulhaq/AutoSecDev",
  overview: [
    "Implemented and evaluated two complementary approaches to automated software vulnerability detection and patch generation, using encoder-only and encoder-decoder architectures.",
    "Investigated five critical data quality and evaluation issues that inflated initial model performance, establishing more realistic baselines through corrected dataset construction and evaluation protocols."
  ],
  problem: "Automated vulnerability detection and code repair are challenging software security tasks. However, data leakage, unrealistic class distributions, structural similarities, and flawed evaluation methods can produce misleadingly high model performance, making it difficult to assess real-world effectiveness.",
  motivation: personal.projects.autosecdev.motivation,
  approach: [
    {
      heading: "Part A — Vulnerability Detection",
      text: "Fine-tuned CodeBERT, an encoder-only transformer, using LoRA for binary classification of source code into vulnerable and non-vulnerable categories."
    },
    {
      heading: "Part B — Automated Code Patching",
      text: "Fine-tuned CodeT5, an encoder-decoder transformer, using LoRA to generate corrected code from vulnerable source code through sequence-to-sequence learning."
    }
  ],
  architectureNote: "The study evaluates two independent tasks using different transformer architectures: CodeBERT for vulnerability classification and CodeT5 for vulnerability patch generation. And then compares with static analysis tools and existing approaches.",
  methodology: [
    {
      heading: "Dataset Construction",
      text: "Worked with the Kaggle Vulnerability Fix Dataset, removing duplicates and constructing a dataset of 32,223 valid samples. Applied stratified train-validation-test splitting and verified dataset independence to reduce data leakage."
    },
    {
      heading: "Model Fine-Tuning",
      text: "Adapted CodeBERT and CodeT5 using Low-Rank Adaptation (LoRA), with rank 8 and alpha 16. CodeBERT was evaluated using F1 and ROC-AUC, while CodeT5 used actual sequence generation with beam search for patch generation."
    },
    {
      heading: "Evaluation Methodology",
      text: "Investigated five critical issues: paired vulnerability-fix data leakage, unrealistic class distribution, structural similarity across dataset splits, incorrect sequence-to-sequence metric computation, and insufficient early stopping."
    },
    {
      heading: "Corrected Evaluation",
      text: "Established corrected evaluation protocols using independent, deduplicated, stratified datasets, actual generated sequences, frequent validation, early stopping, and confidence intervals."
    }
  ],
  experiments: [
    {
      heading: "Identifying Evaluation Flaws",
      text: "Initial experiments produced suspiciously high metrics, including CodeBERT F1 = 0.9999 and CodeT5 Exact Match = 1.0000. Root cause analysis identified five data quality and evaluation issues responsible for misleading results."
    },
    {
      heading: "Corrected Model Evaluation",
      text: "Re-evaluated both models using corrected data construction and evaluation procedures. CodeBERT achieved an F1 score of 0.72 for vulnerability detection, while CodeT5 achieved an Exact Match score of 0.28 for patch generation."
    },
    {
      heading: "Baseline Comparison",
      text: "Compared the corrected models against traditional static analysis tools and existing vulnerability detection and program repair approaches, examining their performance and practical applicability."
    }
  ],
  results: [
    { label: "CodeBERT F1 (detection)", value: "0.72" },
    { label: "CodeBERT ROC-AUC", value: "0.82" },
    { label: "CodeT5 Exact Match (patching)", value: "0.28" },
    { label: "CodeT5 Token Similarity", value: "0.52" },
    { label: "CodeT5 BLEU Score", value: "0.41" },
    { label: "Dataset Size", value: "32,223 samples" }
  ],
  resultsNote: "Results obtained using corrected evaluation methodology. CodeBERT achieved an F1 score of 0.72, while CodeT5 achieved 0.28 Exact Match, with a 95% confidence interval of [0.26–0.30]. Initial inflated metrics are excluded from reported model performance.",
  challenges: [
    "Identifying hidden data leakage caused by pairing vulnerable and fixed code originating from the same CVE.",
    "Addressing unrealistic class distributions, where the dataset's 50-50 vulnerable/non-vulnerable split differs significantly from real-world vulnerability distributions.",
    "Detecting structural similarities across training, validation, and test datasets that compromised evaluation independence.",
    "Correcting sequence-to-sequence evaluation errors caused by using model logits instead of actual generated patches.",
    "Establishing reliable training procedures with frequent evaluation and early stopping to reduce overfitting."
  ],
  learned: personal.projects.autosecdev.learned,
},
{
    slug: "agentic-data-analytics",
    name: "Agentic Data Analytics Platform",
    title: "Agentic AI Data Analytics Platform",
    category: "Agentic AI / Data Analytics",

    summary:
      "An LLM-powered data analytics platform that enables users to explore and analyze datasets through natural-language queries. Built with LangGraph, it combines agentic workflow orchestration, dynamic Python code execution, automated statistical analysis, and Retrieval-Augmented Generation for document-based insights.",

    technologies: [
      "Python",
      "LangGraph",
      "LangChain",
      "OpenAI",
      "Streamlit",
      "Pandas",
      "NumPy",
      "ChromaDB",
      "Sentence Transformers",
      "Matplotlib"
    ],

    repo: "https://github.com/Muhammadmuneebulhaq/Opensource_Agentic_DataAnalytics",

    overview: [
      "Developed an LLM-powered data analytics platform that allows users to interact with datasets and perform analytical operations using natural-language queries.",
      "Implemented a LangGraph-based agent capable of understanding user intent, dynamically selecting analytical tools, generating Python code, and executing data analysis workflows.",
      "Integrated automated statistical analysis and visualization capabilities alongside a conversational interface for exploring datasets."
    ],

    problem:
      "Traditional data analysis often requires programming knowledge, familiarity with analytical libraries, and manual execution of queries. This platform simplifies the process by allowing users to interact with their datasets through natural language, while an AI agent translates analytical requests into executable operations and interpretable results.",

    motivation: personal.projects["agentic-data-analytics"].motivation,

    approach: [
      {
        list: [
          "Designed a LangGraph-based agentic workflow with conditional routing, dynamic tool selection, and iterative agent-tool execution.",
          "Integrated OpenAI LLMs with LangChain tool calling to interpret natural-language queries and determine appropriate analytical operations.",
          "Implemented dynamic Python code generation and execution using Pandas, NumPy, and Matplotlib for dataset analysis and visualization.",
          "Developed data ingestion capabilities for CSV, Excel, JSON, and SQL sources, with support for PDF document ingestion and retrieval.",
          "Built automated statistical analysis capabilities covering descriptive statistics, missing values, duplicate detection, correlations, and categorical distributions.",
          "Implemented a Retrieval-Augmented Generation pipeline using Sentence Transformers and ChromaDB for semantic search over uploaded PDF documents.",
          "Developed a Streamlit interface with separate views for data ingestion, conversational analytics, and automated KPI dashboards."
        ],
      },
    ],

    architectureNote:
      "The architecture centers on a LangGraph agent-tool execution loop, supported by analytical tools, a Python execution environment, and a separate document retrieval pipeline for PDF-based knowledge retrieval.",

    methodology: [
      {
        heading: "Agent orchestration",
        text: "Implemented a LangGraph state graph consisting of an agent node and a tool execution node. The agent interprets user queries, determines whether additional tools are required, and dynamically routes execution based on LLM-generated tool calls. Tool results are returned to the agent for further reasoning and response generation."
      },
      {
        heading: "Dynamic data analysis",
        text: "Developed analytical tools for dataset inspection, ingestion, and Python code execution. The agent generates Python operations using Pandas, NumPy, and Matplotlib to perform calculations, explore data, and generate visualizations based on user requests."
      },
      {
        heading: "Data ingestion and processing",
        text: "Implemented ingestion workflows for CSV, Excel, JSON, and SQL data sources, loading tabular data into Pandas DataFrames. PDF documents are processed separately for text extraction and retrieval."
      },
      {
        heading: "Automated analytics",
        text: "Developed a KPI dashboard that automatically generates descriptive statistical summaries, missing-value analysis, duplicate detection, correlation analysis, categorical distributions, and time-series visualizations without requiring conversational agent interaction."
      },
      {
        heading: "Retrieval-Augmented Generation",
        text: "Implemented a document retrieval pipeline that extracts text from PDFs, splits documents into overlapping chunks, generates embeddings using the all-MiniLM-L6-v2 Sentence Transformers model, and stores them in ChromaDB. Semantic similarity search retrieves relevant document chunks to provide contextual information for LLM responses."
      }
    ],

    experiments: [
      {
        text: personal.projects["agentic-data-analytics"].evaluation
      }
    ],

    results: [],

    resultsNote:
      "The project demonstrates an integrated agentic analytics workflow combining natural-language interaction, dynamic Python execution, automated statistical analysis, and document retrieval. No quantitative performance benchmarks or formal evaluation metrics have been reported.",

    challenges: [
      "Maintaining consistent session state between Streamlit sessions and LangGraph tool execution.",
      "Managing the security implications of dynamically executing LLM-generated Python code.",
      "Handling context-window limitations when analyzing large datasets and processing extended conversations.",
      "Supporting multiple database tables and more sophisticated relational queries beyond the current first-table ingestion approach.",
      "PDF retrieval is designed for text-based documents and does not currently include OCR-based processing for scanned documents.",
      "Maintaining consistency between structured analytical results, generated visualizations, and conversational responses."
    ],

    learned: personal.projects["agentic-data-analytics"].learned,
},
];

export const getProject = (slug: ProjectSlug) => projects.find((p) => p.slug === slug)!;
