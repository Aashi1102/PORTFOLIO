export type ProjectCategory =
  | 'All'
  | 'GenAI & MCP'
  | 'Machine Learning'
  | 'Deployed Apps';

export type ProjectVisualId =
  | 'bhojpath'
  | 'hr-assist-mcp'
  | 'shopmate-ai'
  | 'credit-risk'
  | 'tenderlive'
  | 'telco-churn';

export interface ProjectItem {
  id: ProjectVisualId;
  title: string;
  metricBadge: string;
  categories: Exclude<ProjectCategory, 'All'>[];
  description: string;
  tags: string[];
  githubUrl: string;
  liveUrl?: string;
  workflowSteps: string[];
  engineeringHighlights: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  period?: string;
  trackLabel: string;
  highlights: string[];
  certificateImageUrl?: string;
  certificateTitle?: string;
  certificateSubtitle?: string;
}

export interface SkillItem {
  name: string;
  deviconClass?: string;
  customIcon?:
    | 'sql'
    | 'mcp'
    | 'langchain'
    | 'langgraph'
    | 'crewai'
    | 'chromadb'
    | 'groq'
    | 'router'
    | 'xgboost'
    | 'optuna'
    | 'statsmodels'
    | 'powerbi'
    | 'pydantic'
    | 'mlflow';
}

export interface SkillGroup {
  id: string;
  title: string;
  subtitle: string;
  skills: SkillItem[];
}

export interface HackathonItem {
  id: string;
  name: string;
  achievement: string;
  recognition: string;
  projectLabel: string;
  projectTitle: string;
  year: string;
  variant: 'award' | 'builder';
}

export interface CertificationItem {
  title: string;
  credentialType?: string;
  issuer: string;
  description?: string;
  year?: string;
  url: string;
  imageUrl?: string;
}

export const SOCIAL_LINKS = {
  email: 'tomarashi1102@gmail.com',
  github: 'https://github.com/Aashi1102',
  linkedin: 'https://www.linkedin.com/in/aashitomar/',
  leetcode: 'https://leetcode.com/u/Aashi_Tomar11',
  resumePath: '/assets/aistudio/Aashi_Tomar_Resume_Updated_c9f6327e.pdf',
};

export const HERO_POSTER_PATH =
  '/src/assets/images/hero_neural_backdrop_1796145807659.jpg';

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  'All',
  'GenAI & MCP',
  'Machine Learning',
  'Deployed Apps',
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bhojpath',
    title: 'BhojPath — Food Delivery Time Prediction',
    metricBadge: 'R² 0.83 • RMSE 3.91 min',
    categories: ['Machine Learning', 'Deployed Apps'],
    description:
      'End-to-end ML web app trained on 45,593 orders using Haversine distance engineering and Tuned XGBoost Regression, served via a Flask REST API and deployed live on Render.',
    tags: ['Python', 'XGBoost', 'Flask', 'Scikit-learn', 'Render'],
    githubUrl: 'https://github.com/Aashi1102/BhojPath-AI-Powered-Food-Delivery-Prediction',
    liveUrl: 'https://fooddelivery-timeai.onrender.com',
    workflowSteps: [
      'Cleaned 45,593 delivery records and engineered Haversine geospatial distances, traffic, and weather features',
      'Trained and hyperparameter-tuned XGBoost Regression reaching R² 0.83 and RMSE 3.91 min',
      'Served inference via a Flask REST API and deployed the full web application live on Render',
    ],
    engineeringHighlights: [
      'Geospatial Haversine distance engineering significantly reducing ETA prediction error',
      'Leakage-free Scikit-learn preprocessing pipeline serialized for real-time Flask inference',
      'Production deployment live on Render with responsive user-facing ETA calculator',
    ],
  },
  {
    id: 'hr-assist-mcp',
    title: 'HR Assist — MCP Server for HR Operations',
    metricBadge: '12 MCP Tools • Pydantic v2',
    categories: ['GenAI & MCP'],
    description:
      'Model Context Protocol server enabling Claude Desktop to automate employee onboarding, leave tracking, conflict-aware meeting scheduling, IT tickets, and Gmail SMTP emails via natural language.',
    tags: ['Python', 'MCP SDK', 'Pydantic v2', 'uv', 'Gmail SMTP'],
    githubUrl: 'https://github.com/Aashi1102/hr-ops-automation-mcp',
    workflowSteps: [
      'Registered 12 typed MCP tools covering onboarding, leave balances, conflict-aware scheduling, and IT ticketing',
      'Validated every tool payload and output contract strictly with Pydantic v2 models',
      'Integrated Gmail SMTP automation and packaged the server cleanly with uv for Claude Desktop',
    ],
    engineeringHighlights: [
      'Conflict-aware calendar scheduling preventing double-booked HR interviews and reviews',
      'Strict Pydantic v2 schemas ensuring safe, deterministic tool calls from Claude Desktop',
      'End-to-end natural-language HR automation spanning email notifications and ticket creation',
    ],
  },
  {
    id: 'shopmate-ai',
    title: 'ShopMate AI — E-commerce Chatbot',
    metricBadge: 'Semantic Router • 903 Products',
    categories: ['GenAI & MCP', 'Deployed Apps'],
    description:
      'Hybrid shopping assistant using all-MiniLM-L6-v2 intent routing to send product queries to a Text-to-SQL pipeline (SQLite) and policy questions to a grounded ChromaDB RAG pipeline on Groq LLMs.',
    tags: ['Streamlit', 'Groq LLM', 'ChromaDB', 'SQLite', 'Semantic Router'],
    githubUrl: 'https://github.com/Aashi1102/GenAIEcommerceChatbot',
    workflowSteps: [
      'Classified user intent via all-MiniLM-L6-v2 semantic routing before invoking specialized pipelines',
      'Routed structured catalog queries (903 products) through Text-to-SQL over SQLite',
      'Grounded policy & FAQ answers in ChromaDB RAG served with low-latency Groq LLMs in Streamlit',
    ],
    engineeringHighlights: [
      'Hybrid architecture avoiding SQL hallucinations on policy questions and RAG errors on numeric filters',
      'Fast semantic intent routing with all-MiniLM-L6-v2 embeddings and sub-second Groq inference',
      'Clean interactive Streamlit shopping interface with transparent answers',
    ],
  },
  {
    id: 'credit-risk',
    title: 'Credit Risk Modeling',
    metricBadge: '0.98 AUC-ROC • 0.96 Gini',
    categories: ['Machine Learning'],
    description:
      'Leakage-free credit scorecard pipeline built on customer, loan, and bureau datasets using VIF, WOE/IV feature selection, SMOTETomek, and Optuna-tuned Logistic Regression with decile rank-ordering validation.',
    tags: ['Python', 'Scikit-learn', 'Optuna', 'SMOTETomek', 'Statsmodels'],
    githubUrl: 'https://github.com/Aashi1102/Credit-Risk-Modelling',
    workflowSteps: [
      'Merged customer, loan, and credit bureau tables while applying VIF and WOE/IV feature selection',
      'Balanced default classes using SMOTETomek and tuned Logistic Regression with Optuna',
      'Validated scorecard performance achieving 0.98 AUC-ROC, 0.96 Gini, and monotonic decile rank-ordering',
    ],
    engineeringHighlights: [
      'Strict leakage-free train/test transformation and multicollinearity pruning via VIF',
      'Interpretable credit scorecard calibration backed by Statsmodels and WOE/IV diagnostics',
      'Decile rank-ordering and KS/Gini validation aligned with real banking risk standards',
    ],
  },
  {
    id: 'tenderlive',
    title: 'TenderLiveAI — Procurement Intelligence Platform',
    metricBadge: 'GeM & CPPP Scrapers • Full-Stack',
    categories: ['GenAI & MCP', 'Deployed Apps'],
    description:
      'Web-based government tender compliance prototype combining GeM/CPPP scrapers, a bidder verification workbench (GSTN, Udyam, MCA21 checks), discrepancy tracking, and exportable audit trails.',
    tags: ['React 19', 'TypeScript', 'Node.js', 'Express', 'Python'],
    githubUrl: 'https://github.com/Aashi1102/TenderLiveAI',
    workflowSteps: [
      'Built automated Python scrapers ingesting public procurement listings from GeM and CPPP portals',
      'Developed an Express + React 19 TypeScript workbench for GSTN, Udyam, and MCA21 bidder checks',
      'Added discrepancy tracking logs and exportable compliance audit trails for procurement reviewers',
    ],
    engineeringHighlights: [
      'Full-stack architecture uniting Python scraping pipelines with a typed React 19 + Node.js app',
      'Structured bidder compliance verification workbench surfacing document mismatches quickly',
      'Exportable audit trail reports designed for transparent government tender evaluation',
    ],
  },
  {
    id: 'telco-churn',
    title: 'Telco Customer Churn Prediction',
    metricBadge: '0.61 F1 (+6.4% vs Baseline)',
    categories: ['Machine Learning', 'Deployed Apps'],
    description:
      'Telecom churn classifier on 7,043 records combining domain feature engineering, SMOTE, threshold tuning (0.30), and a Stacking Ensemble (RF + Tuned XGBoost + Logistic Regression) with a Streamlit UI.',
    tags: ['Python', 'XGBoost', 'SMOTE', 'Scikit-learn', 'Streamlit'],
    githubUrl: 'https://github.com/Aashi1102/Customer_Churn_Prediction',
    workflowSteps: [
      'Engineered telecom tenure, contract, and charge ratio features across 7,043 customer records',
      'Applied SMOTE and trained a Stacking Ensemble (Random Forest + Tuned XGBoost + Logistic Regression)',
      'Optimized probability threshold to 0.30 lifting F1 to 0.61 (+6.4% vs baseline) inside a Streamlit UI',
    ],
    engineeringHighlights: [
      'Stacking Ensemble outperforming single baseline estimators on imbalanced churn detection',
      'Custom 0.30 decision threshold calibrated around retention campaign recall goals',
      'Interactive Streamlit frontend enabling instant customer risk scoring for retention teams',
    ],
  },
];

export const ALSO_BUILT_PROJECTS = [
  'Support Ticket Classification',
  'SmileSense (OpenCV)',
  'Sales Forecasting',
  'House Price Prediction (FastAPI + Docker)',
  'HR Analytics (Power BI)',
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'techsimplus-intern',
    role: 'Data Science & Image Processing Intern',
    organization: 'TechSimPlus Learnings, OIST Bhopal',
    period: 'Jan 2026',
    trackLabel: 'Internship',
    highlights: [
      'Built a real-time Python/OpenCV webcam prototype using Haar Cascade detection for faces, eyes, and smiles.',
      'Published the SmileSense real-time computer vision project.',
    ],
  },
  {
    id: 'editorial-ai-club',
    role: 'Editorial Team Member',
    organization: 'AI Club, OIST Bhopal',
    trackLabel: 'Community',
    highlights: [
      'Creating technical and promotional content, event communications, and community announcements.',
      'Supporting outreach, student engagement, and overall visibility of the AI Club on campus.',
    ],
  },
  {
    id: 'volunteer-cypher',
    role: 'Volunteer',
    organization: 'CYPHER 30 4.0 — AI Club & Dept. of CSE-AIML, OIST Bhopal',
    period: 'May – Jun 2026',
    trackLabel: 'Event Contribution',
    highlights: [
      'Supported coordination and smooth execution of the 30-Days Coding Challenge alongside faculty and club leads.',
    ],
    certificateImageUrl: '/assets/aistudio/cypher30.04_6c337b31.png',
    certificateTitle: 'CYPHER 30 4.0',
    certificateSubtitle:
      'Certificate of Recognition · AI Club & Dept. of CSE-AIML, OIST Bhopal',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages-db',
    title: 'Languages & Databases',
    subtitle: 'Core programming, typed frontend development, and relational data stores',
    skills: [
      { name: 'Python', deviconClass: 'devicon-python-plain colored' },
      { name: 'SQL', customIcon: 'sql' },
      { name: 'MySQL', deviconClass: 'devicon-mysql-plain colored' },
      { name: 'SQLite', deviconClass: 'devicon-sqlite-plain colored' },
      { name: 'TypeScript', deviconClass: 'devicon-typescript-plain colored' },
    ],
  },
  {
    id: 'genai-mcp-rag',
    title: 'Generative AI, MCP & RAG',
    subtitle: 'Model Context Protocol servers, intent routing, agents, and vector retrieval',
    skills: [
      { name: 'MCP SDK', customIcon: 'mcp' },
      { name: 'LangChain', customIcon: 'langchain' },
      { name: 'LangGraph', customIcon: 'langgraph' },
      { name: 'CrewAI', customIcon: 'crewai' },
      { name: 'ChromaDB', customIcon: 'chromadb' },
      { name: 'Groq API', customIcon: 'groq' },
      { name: 'Semantic Router', customIcon: 'router' },
    ],
  },
  {
    id: 'ml-tuning-analytics',
    title: 'ML, Tuning & Analytics',
    subtitle: 'Ensembles, hyperparameter optimization, deep learning, vision, and BI',
    skills: [
      { name: 'Scikit-learn', deviconClass: 'devicon-scikitlearn-plain colored' },
      { name: 'XGBoost', customIcon: 'xgboost' },
      { name: 'Optuna', customIcon: 'optuna' },
      { name: 'PyTorch', deviconClass: 'devicon-pytorch-original colored' },
      { name: 'Pandas', deviconClass: 'devicon-pandas-plain colored' },
      { name: 'NumPy', deviconClass: 'devicon-numpy-plain colored' },
      { name: 'Statsmodels', customIcon: 'statsmodels' },
      { name: 'OpenCV', deviconClass: 'devicon-opencv-plain colored' },
      { name: 'Power BI', customIcon: 'powerbi' },
    ],
  },
  {
    id: 'deployment-web-tools',
    title: 'Deployment, Web & Tools',
    subtitle: 'REST APIs, full-stack interfaces, scraping, containers, and experiment tracking',
    skills: [
      { name: 'FastAPI', deviconClass: 'devicon-fastapi-plain colored' },
      { name: 'Flask', deviconClass: 'devicon-flask-original' },
      { name: 'Streamlit', deviconClass: 'devicon-streamlit-plain colored' },
      { name: 'React', deviconClass: 'devicon-react-original colored' },
      { name: 'Docker', deviconClass: 'devicon-docker-plain colored' },
      { name: 'Pydantic', customIcon: 'pydantic' },
      { name: 'Selenium', deviconClass: 'devicon-selenium-original colored' },
      { name: 'MLflow', customIcon: 'mlflow' },
      { name: 'Git & GitHub', deviconClass: 'devicon-git-plain colored' },
    ],
  },
];

export const HACKATHONS: HackathonItem[] = [
  {
    id: 'sih-2025',
    name: 'Smart India Hackathon 2025',
    achievement: 'Won the internal selection round',
    recognition: 'Selected for the next stage of SIH 2025',
    projectLabel: 'Project',
    projectTitle: 'GeM VerifyAI (TenderLiveAI)',
    year: '2025',
    variant: 'award',
  },
  {
    id: 'techsprint-2025',
    name: 'TechSprint 2K25',
    achievement: 'Secured 2nd Runner-Up',
    recognition: 'Institute-level hackathon at OIST Bhopal',
    projectLabel: 'Track',
    projectTitle: 'Applied Engineering Sprint',
    year: '2025',
    variant: 'award',
  },
  {
    id: 'mumbaihacks-2025',
    name: 'MumbaiHacks 2025',
    achievement: 'Participant & Builder',
    recognition: 'Contributed to building an innovative technology solution',
    projectLabel: 'Role',
    projectTitle: 'Hackathon Prototype Builder',
    year: '2025',
    variant: 'builder',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Python for Data Science & AI: Hands-On Development',
    issuer: 'IBM · Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/J21ATIXMUNZG',
  },
  {
    title: 'Databases and SQL for Data Science with Python',
    issuer: 'IBM · Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/0073D1BVZSNQ',
  },
  {
    title: 'Docker for AI/ML',
    issuer: 'Packt · Coursera',
    url: 'https://www.coursera.org/account/accomplishments/verify/QIQJ5T4Y0VS1',
  },
  {
    title: 'Microsoft AI Skills Fest 2026 Digital Badge',
    issuer: 'Microsoft',
    year: '2026',
    url: 'https://www.credly.com/badges/a85a8c37-f2ce-4a9a-a1bf-844819a7c58a/public_url',
  },
  {
    title: 'CYPHER 30 4.0',
    credentialType: 'Certificate of Recognition',
    issuer: 'AI Club · OIST Bhopal',
    description: 'Recognized for volunteering in the 30-Day Coding Challenge.',
    year: '2026',
    url: '/assets/aistudio/cypher30.04_6c337b31.png',
    imageUrl: '/assets/aistudio/cypher30.04_6c337b31.png',
  },
];
