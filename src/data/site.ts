export const site = {
  name: "Prerna Divakar",
  email: "TODO_your_email@example.com", // <- put your real email
  location: "Mumbai, India",
  links: {
    github: "https://github.com/Prernadivakar03",
    linkedin: "https://www.linkedin.com/in/prerna-d-130045283/",
    kaggle: "https://www.kaggle.com/predivakar",
  },
  resume: "/resume.pdf",
};

export type Level = "Professional" | "Project-built" | "Exploring";

export const domains = [
  {
    id: "ai",
    title: "AI & Machine Learning",
    icon: "brain",
    summary: "Modelling, evaluation and causal thinking, built on a data science degree.",
    tech: [
      { name: "Python", level: "Professional" },
      { name: "Pandas", level: "Project-built" },
      { name: "Scikit-learn", level: "Project-built" },
      { name: "NLP", level: "Project-built" },
      { name: "Model Evaluation", level: "Project-built" },
      { name: "Causal Inference", level: "Project-built" },
      { name: "Machine Learning", level: "Project-built" },
    ],
    projects: ["DRRAS", "Scientific Article Classifier", "CyberDelay"],
  },
  {
    id: "fullstack",
    title: "Full Stack Engineering",
    icon: "code",
    summary: "My day job: shipping React, Node, Django and MySQL applications.",
    tech: [
      { name: "React", level: "Professional" },
      { name: "Node.js", level: "Professional" },
      { name: "Django", level: "Professional" },
      { name: "MySQL", level: "Professional" },
      { name: "FastAPI", level: "Project-built" },
      { name: "PostgreSQL", level: "Project-built" },
      { name: "REST APIs", level: "Professional" },
      { name: "Next.js", level: "Exploring" },
    ],
    projects: ["ExperimentX", "Governed Analytics Copilot", "DRRAS"],
  },
  {
    id: "applied",
    title: "Applied AI",
    icon: "bot",
    summary: "Where LLMs meet real products: grounding, tools and evaluation.",
    tech: [
      { name: "LLMs", level: "Exploring" },
      { name: "RAG", level: "Exploring" },
      { name: "Embeddings", level: "Exploring" },
      { name: "AI Agents", level: "Exploring" },
      { name: "Tool Calling", level: "Project-built" },
      { name: "Semantic Layers", level: "Project-built" },
      { name: "Hallucination Evaluation", level: "Project-built" },
    ],
    projects: ["Governed Analytics Copilot"],
  },
  {
    id: "data",
    title: "Data & Analytics",
    icon: "database",
    summary: "Turning raw data into decisions: queries, statistics, visuals.",
    tech: [
      { name: "SQL", level: "Professional" },
      { name: "Data Visualization", level: "Project-built" },
      { name: "Exploratory Data Analysis", level: "Project-built" },
      { name: "Statistical Analysis", level: "Project-built" },
      { name: "Optimization", level: "Project-built" },
      { name: "Power BI", level: "Exploring" },
    ],
    projects: ["ExperimentX", "CyberDelay", "DRRAS"],
  },
] as { id: string; title: string; icon: string; summary: string; tech: { name: string; level: Level }[]; projects: string[] }[];

export const projects = [
  {
    title: "ExperimentX",
    category: "AI / Product Engineering",
    problem: "Teams need a trustworthy way to run and read A/B tests.",
    summary:
      "An AI-powered A/B testing and experimentation SaaS: feature flags, holdouts, mutual exclusion, Bayesian analysis, CUPED, multi-armed bandits and ML insights.",
    stack: ["FastAPI", "React", "Vite", "Tailwind CSS", "PostgreSQL", "SQLAlchemy", "Alembic"],
    github: null as string | null, // TODO: paste repo URL
    live: null as string | null,
  },
  {
    title: "Governed Analytics Copilot",
    category: "Applied AI",
    problem: "Natural-language analytics is risky when answers can't be traced or trusted.",
    summary:
      "A copilot with a semantic layer, SQL/Python generation, sandboxed execution, validation, citations and lineage, permission-aware access and hallucination audits.",
    stack: ["React", "FastAPI", "Python", "SQL", "PostgreSQL"],
    github: null,
    live: null,
  },
  {
    title: "CyberDelay",
    category: "Data Science",
    problem: "How much does a slow detection of a cyberattack actually cost?",
    summary:
      "A detection-delay impact analyzer with counterfactual comparisons and risk visualisation. It uses a static scoring approach, not a trained ML model.",
    stack: ["Python", "Django", "Causal Inference", "Chart.js", "SQLite"],
    github: "https://github.com/Prernadivakar03/cyberdelay",
    live: "https://cyberdelay.onrender.com",
  },
  {
    title: "DRRAS",
    category: "ML / Optimization",
    problem: "Relief resources in Maharashtra must reach the highest-risk areas first.",
    summary:
      "Disaster Relief Resource Allocation System: K-Means clusters regions by risk, then PuLP linear programming allocates limited resources across those clusters.",
    stack: ["Python", "Django REST", "React", "PostgreSQL", "Scikit-learn", "K-Means", "PuLP"],
    github: null,
    live: null,
  },
  {
    title: "Scientific Article Classifier",
    category: "NLP",
    problem: "Long scientific texts overflow typical short-context models.",
    summary:
      "Self-attention networks with long-context representation learning, compared against TF-IDF with Naive Bayes and Logistic Regression baselines.",
    stack: ["Python", "Transformers", "TF-IDF", "Naive Bayes", "Logistic Regression", "Streamlit"],
    github: "https://github.com/Prernadivakar03/sci-article-classifier",
    live: "https://sci-article-classifier-3.streamlit.app",
  },
];

export const timeline = [
  { when: "2022 – 2025", what: "B.Sc. Data Science", where: "KES Shroff College, University of Mumbai · CGPA 8.77/10" },
  { when: "2025 – 2027", what: "M.Sc. Data Science", where: "KES Shroff College, University of Mumbai · in progress" },
  { when: "2026 – Present", what: "Full Stack Developer", where: "React · Node.js · Python · Django · MySQL" }, // TODO: add company/dates if you want
];