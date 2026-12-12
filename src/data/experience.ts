export type Role = {
  title: string;
  company: string;
  period: string;
  summary: string;
  responsibilities: string[];
};

export const roles: Role[] = [
  {
    title: "Machine Learning Engineer",
    company: "Green Rock",
    period: "September 2026 – Present",
    summary:
      "ML research and development for financial market regime detection, generative time-series modeling and NLP topic extraction.",
    responsibilities: [
      "Researched and developed ML solutions for financial market regime detection and event-driven analysis.",
      "Experimented with LightGBM, XGBoost, CNNs, LSTMs, TCNs, and Hidden Markov Models.",
      "Researched GANs, conditional GANs, diffusion, and conditional diffusion models.",
      "Evaluated generated data using statistical and time-series metrics.",
      "Developed NLP pipelines for industry-related topic extraction from bank annual reports.",
      "Conducted EDA, feature engineering, model experimentation, and evaluation.",
    ],
  },
  {
    title: "Software Engineering Fellow",
    company: "Headstarter",
    period: "June 2024 – September 2024",
    summary: "Built full-stack AI-driven applications with React, Firebase and LLM APIs.",
    responsibilities: [
      "Built 4+ full-stack AI-driven applications.",
      "Worked with React, Firebase, and LLM APIs.",
      "Developed responsive interfaces and backend inference pipelines.",
      "Worked on cloud-based systems and data persistence.",
    ],
  },
];

export const education = {
  degree: "BS Computer Science",
  school: "FAST – National University of Computer and Emerging Sciences, Islamabad",
  period: "2022 – 2026",
};
