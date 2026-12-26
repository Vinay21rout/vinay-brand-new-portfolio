export interface ProjectItem {
  id: string;
  num: string;
  title: string;
  tagline: string;
  category: 'Agentic AI' | 'RAG & Data' | 'Computer Vision' | 'Full-Stack Web';
  stage: 'SHIPPED' | 'DEPLOYED' | 'PRODUCTION' | 'ACTIVE';
  summary: string;
  architecture: string[];
  impact: string[];
  stack: string[];
  githubUrl: string;
  liveUrl?: string;
  accent: 'blue' | 'lime' | 'lavender' | 'ink';
  featured?: boolean;
}

export interface ExperienceItem {
  id: string;
  num: string;
  role: string;
  org: string;
  period: string;
  status: 'ONGOING' | 'COMPLETED' | 'UPCOMING';
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface SkillGroup {
  id: string;
  code: string;
  title: string;
  proficiency: number;
  items: string[];
}

export interface LeetCodeRecent {
  title: string;
  slug: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
}

export const PROFILE = {
  name: 'Vinay Kumar Rout',
  shortMark: 'vinay?',
  handle: 'Vinay21rout',
  headlineLine1: "DON'T JUST PROMPT.",
  headlineLine2: 'ARCHITECT IT.',
  subheadline:
    'GenAI Developer, Agentic AI Engineer & Generative AI Intern. Building autonomous workflows, RAG pipelines, and full-stack AI products that actually ship.',
  location: 'Dhanbad, Jharkhand · Raigarh, CG',
  email: 'vinayrout02@gmail.com',
  phone: '+91-8709265396',
  githubUrl: 'https://github.com/Vinay21rout',
  linkedinUrl: 'https://www.linkedin.com/in/vinay-kumar-rout-4798372a9',
  leetcodeUrl: 'https://leetcode.com/u/Vinay21rout/',
  avatarUrl: 'https://avatars.githubusercontent.com/u/158459792?v=4',
  university: 'O.P. Jindal University, Raigarh',
  degree: 'B.Tech CSE (AI/ML Specialization)',
  gradYear: '2024 – 2028',
  cgpa: '9.1 / 10',
  classXii: '92% · Science PCM (CBSE), Kids Garden Secondary School (2024)',
  manifestoQuote:
    'Most students stop at API wrappers and toy notebooks. I build production-ready multi-agent systems, self-correcting SQL compilers, and real-time vision pipelines.',
  openTo: [
    'Generative AI Development',
    'Agentic AI Engineering',
    'AI / ML Engineering',
    'Business Process Automation',
  ],
};

export const HERO_METRICS = [
  { label: 'PUBLIC REPOS', value: '31', accent: 'lime' as const, detail: 'GitHub @Vinay21rout' },
  { label: 'CGPA (AI/ML)', value: '9.1', accent: 'blue' as const, detail: 'O.P. Jindal University' },
  { label: 'LEETCODE SOLVED', value: '95', accent: 'lime' as const, detail: '27-day streak · 55 active days' },
  { label: 'HACKATHONS', value: '7+', accent: 'lavender' as const, detail: 'SIH 2025 Internal Qualifier' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'recruiter-iq',
    num: '01',
    title: 'RecruiterIQ',
    tagline: 'Autonomous Multi-Agent AI Recruitment Pipeline',
    category: 'Agentic AI',
    stage: 'SHIPPED',
    summary:
      '4 specialized CrewAI agents orchestrating resume parsing, JD keyword extraction, ATS scoring with skill-gap analysis, and automated HR shortlist/hold/rejection emails.',
    architecture: [
      'Parallel + sequential CrewAI agent pipeline with FastAPI endpoints (/parse-resume, /analyze-jd, /analyze-match, /write-email)',
      'Streamlit command center with live agent status cards, phase transitions, and real-time execution logs',
      'Structured ATS rubric scoring and personalized HR email drafting engine',
    ],
    impact: ['End-to-end hiring triage automation', 'Dedicated REST API per agent', 'Live observability in Streamlit'],
    stack: ['CrewAI', 'LangChain', 'FastAPI', 'Streamlit', 'Python', 'LLMs'],
    githubUrl: 'https://github.com/Vinay21rout/RecruiterIQ',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'db-agent',
    num: '02',
    title: 'DB-Agent',
    tagline: 'Natural Language to Self-Correcting SQL Compiler',
    category: 'Agentic AI',
    stage: 'SHIPPED',
    summary:
      'State-driven LangGraph SQL agent that infers schemas across multiple MySQL databases, generates optimized SQL via Groq Llama 3.3 70B, blocks destructive queries, and answers in plain English.',
    architecture: [
      'LangGraph cyclic state workflow for database routing, schema discovery, and query self-correction',
      'SQL safety guardrail blocking DROP, DELETE, and TRUNCATE before execution',
      'SQLAlchemy + MySQL connector paired with a transparent Streamlit query inspector UI',
    ],
    impact: ['Zero SQL knowledge required', 'Multi-database routing (School & Company)', 'Built-in destructive query guard'],
    stack: ['LangGraph', 'LangChain', 'Groq', 'MySQL', 'SQLAlchemy', 'Streamlit'],
    githubUrl: 'https://github.com/Vinay21rout/DB-Agent',
    accent: 'lime',
    featured: true,
  },
  {
    id: 'eda-intelligence-agent',
    num: '03',
    title: 'EDA Intelligence Agent',
    tagline: '10-Agent Automated Data Scientist & DuckDB Analyst',
    category: 'RAG & Data',
    stage: 'SHIPPED',
    summary:
      'Upload any CSV and a 10-agent LangGraph system generates histograms, correlation heatmaps, downloadable Markdown reports, token usage breakdowns, and an NL-to-DuckDB sidebar chatbot.',
    architecture: [
      '10 single-responsibility agents coordinated via LangGraph + Groq llama-3.3-70b-versatile',
      'Per-dataset artifact isolation under GRAPH/<dataset>/ with automated chart generation',
      'Natural language → DuckDB SQL → plain-English insight loop + live token tracking',
    ],
    impact: ['Full Markdown EDA reports in seconds', 'Per-agent LLM token analytics', 'Interactive DuckDB Q&A sidebar'],
    stack: ['LangGraph', 'Groq', 'DuckDB', 'Pandas', 'Streamlit', 'Python'],
    githubUrl: 'https://github.com/Vinay21rout/EDA_intelligence_Agent',
    accent: 'lavender',
    featured: true,
  },
  {
    id: 'rag-chatbot',
    num: '04',
    title: 'RAG Document Intelligence',
    tagline: 'High-Recall Document Q&A with LangSmith Tracing',
    category: 'RAG & Data',
    stage: 'SHIPPED',
    summary:
      'LCEL Retrieval-Augmented Generation engine using local HuggingFace embeddings, FAISS/ChromaDB cosine similarity search, LangSmith evaluation, and a FastAPI bridge for external apps.',
    architecture: [
      'Privacy-first local embeddings via sentence-transformers/all-MiniLM-L6-v2',
      'LangChain 0.3+ LCEL pipeline with tuned chunking + ChromaDB/FAISS vector stores',
      'LangSmith observability for latency, token cost, and retrieval faithfulness',
    ],
    impact: ['Zero-leakage local embedding stage', 'Dual Streamlit Admin UI & FastAPI REST bridge', 'Full LangSmith trace visibility'],
    stack: ['LangChain', 'LangSmith', 'FAISS', 'ChromaDB', 'FastAPI', 'Groq'],
    githubUrl: 'https://github.com/Vinay21rout/RAG-Based-Chatbot',
    accent: 'ink',
    featured: true,
  },
  {
    id: 'ppe-detection',
    num: '05',
    title: 'PPE Smart Alert System',
    tagline: 'Real-Time YOLOv8 Safety Vision & Telegram Bot',
    category: 'Computer Vision',
    stage: 'PRODUCTION',
    summary:
      'Industrial safety pipeline detecting "No Helmet" and "No Vest" violations across images and live video streams with ~91% image accuracy, sending annotated violation snapshots straight to Telegram.',
    architecture: [
      'YOLOv8 + OpenCV frame processing pipeline with violation bounding-box annotation',
      'Automated Telegram Bot API dispatch with full annotated evidence screenshots',
      'Gradio interactive web dashboard supporting both batch images and video streams',
    ],
    impact: ['~91% image / ~81–82% real-time video accuracy', 'Instant Telegram alert loop', 'Agentic-ready detection layer'],
    stack: ['YOLOv8', 'OpenCV', 'Gradio', 'Telegram API', 'Python'],
    githubUrl: 'https://github.com/Vinay21rout/PPE-Detection-System',
    accent: 'blue',
    featured: true,
  },
  {
    id: 'aamantran-restaurant',
    num: '06',
    title: 'Aamantran Restaurant OS',
    tagline: 'Minimal Editorial Dining Experience & Table QR Platform',
    category: 'Full-Stack Web',
    stage: 'DEPLOYED',
    summary:
      'Production Next.js + TypeScript web platform for Aamantran Restaurant (Raigarh) featuring a Smart Digital Menu, Table QR Dine-In Mode, Chef’s Secret Lab dish simulator, and table booking tracker.',
    architecture: [
      'Next.js App Router + TypeScript + Tailwind CSS with Supabase relational booking support',
      'QR-aware /menu?table=T05 dine-in controls (Water, Waiter, Bill, Order Tray)',
      'Interactive /kitchen-lab custom dish simulator and AAM-XXXX reservation tracker',
    ],
    impact: ['Live deployed on Vercel', 'Zero-login QR dine-in UX', 'Complete customer & staff architecture'],
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase', 'QRCode'],
    githubUrl: 'https://github.com/Vinay21rout/aamantran-restaurant',
    liveUrl: 'https://aamantran-restaurant.vercel.app',
    accent: 'lime',
    featured: true,
  },
  {
    id: 'perplexity-browsing-agent',
    num: '07',
    title: 'Perplexity Browsing Agent',
    tagline: 'Real-Time Multi-Engine Agentic Search & Reranking',
    category: 'Agentic AI',
    stage: 'ACTIVE',
    summary:
      'Full-stack JS/TS + Python/FastAPI agentic search system with focus-mode routing (Web, Academic, Reddit, YouTube), SearXNG aggregation, embedding reranking, and cited streaming answers.',
    architecture: [
      'Query rephrasing and specialized Focus Mode agent routing',
      'SearXNG multi-engine retrieval + vector similarity reranking',
      'FastAPI + TypeScript frontend streaming inline [1] citations',
    ],
    impact: ['Multi-source real-time grounding', '4 specialized search sub-agents', 'Full-stack TypeScript + FastAPI'],
    stack: ['TypeScript', 'LangChain', 'FastAPI', 'SearXNG', 'Vector Embeddings'],
    githubUrl: 'https://github.com/Vinay21rout/perplexity-browsing-agent',
    accent: 'lavender',
  },
  {
    id: 'cashflow-copilot',
    num: '08',
    title: 'CashFlow Copilot Pro',
    tagline: 'Privacy-First B2B Reconciliation & MSME Agent',
    category: 'Full-Stack Web',
    stage: 'SHIPPED',
    summary:
      'Zero-install, bilingual (EN/HI) browser software for Indian MSMEs supporting 100 isolated client workspaces, heuristic HDFC/ICICI/SBI/Axis bank statement reconciliation, and HITL controls.',
    architecture: [
      '100-tenant local storage partitioning (cfc_tenant_{id}_*) with zero cloud leakage',
      'Heuristic UPI/IMPS/NEFT remittance matcher with strict Human-in-the-Loop confirmation',
      'Built-in MSMED Act 2006 & Section 43B(h) compliance playbooks + dual fintech themes',
    ],
    impact: ['100% browser-local confidentiality', 'English & Hindi instant switch', 'Multi-bank Indian export parser'],
    stack: ['HTML5', 'JavaScript', 'CSS3', 'FinTech Heuristics', 'HITL UX'],
    githubUrl: 'https://github.com/Vinay21rout/cashflow-copilot',
    accent: 'ink',
  },
  {
    id: 'mcp-chatbot',
    num: '09',
    title: 'Chatbot with MCP',
    tagline: 'LangGraph ReAct Agent over Model Context Protocol',
    category: 'Agentic AI',
    stage: 'SHIPPED',
    summary:
      'Standardized AI chatbot connecting to external MCP servers (such as GitHub) to dynamically discover tools and execute multi-step reasoning via LangGraph ReAct with Groq and Ollama.',
    architecture: [
      'Dynamic MCP tool discovery and schema binding at runtime',
      'LangGraph ReAct reasoning loop with interchangeable Groq cloud or local Ollama LLMs',
    ],
    impact: ['Plug-and-play MCP server interoperability', 'Supports local & cloud inference'],
    stack: ['Python', 'MCP', 'LangGraph', 'Groq', 'Ollama'],
    githubUrl: 'https://github.com/Vinay21rout/Chatbot_with_mcp',
    accent: 'blue',
  },
  {
    id: 'n8n-automation',
    num: '10',
    title: 'n8n AI Workflows Suite',
    tagline: 'Scheduled Scraping, API Chaining & Tool-Calling Bots',
    category: 'Agentic AI',
    stage: 'SHIPPED',
    summary:
      'Collection of self-contained n8n AI automation workflows exported as JSON with Streamlit frontends — covering job scraping, API chaining, automated email alerts, and tool-using chatbots.',
    architecture: [
      'Exported n8n workflow blueprints paired with Streamlit chat and trigger UIs',
      'Webhook orchestration linking LLM reasoning nodes with external APIs and mailers',
    ],
    impact: ['Repeatable business process automation', 'Modular JSON + Streamlit packaging'],
    stack: ['n8n', 'Python', 'Streamlit', 'Webhooks', 'Automation'],
    githubUrl: 'https://github.com/Vinay21rout/N8N-Automation',
    accent: 'lime',
  },
  {
    id: 'highway-vehicle-cv',
    num: '11',
    title: 'Highway Speed & ROI Tracker',
    tagline: 'Polynomial Lane ROI Vehicle Detection in OpenCV',
    category: 'Computer Vision',
    stage: 'SHIPPED',
    summary:
      'OpenCV computer vision system for highway surveillance featuring draggable polynomial ROI boundaries, multi-vehicle tracking, and speed estimation.',
    architecture: [
      'Interactive draggable ROI polygon calibration over live traffic video',
      'Centroid/motion tracking across calibrated lane zones',
    ],
    impact: ['Custom interactive ROI geometry', 'Real-time traffic speed estimation'],
    stack: ['Python', 'OpenCV', 'Computer Vision', 'NumPy'],
    githubUrl: 'https://github.com/Vinay21rout/highway-vehicle-detection-polynomial',
    accent: 'lavender',
  },
  {
    id: 'glamr-salon',
    num: '12',
    title: 'Glamr Beauty & WorkPilot',
    tagline: 'Deployed Web Products & Role-Based AI Workspace',
    category: 'Full-Stack Web',
    stage: 'DEPLOYED',
    summary:
      'Includes the live Glamr Beauty Salon web app on Vercel, CJP Website, and WorkPilot — a role-based manager-employee knowledge & RAG workflow hub.',
    architecture: [
      'Responsive vanilla & modern web architecture deployed on Vercel edge CDN',
      'WorkPilot role-based access design for centralized SOPs and RAG Q&A',
    ],
    impact: ['Multiple live Vercel production URLs', 'Fast, accessible responsive interfaces'],
    stack: ['JavaScript', 'HTML5', 'CSS3', 'Vercel', 'RAG Design'],
    githubUrl: 'https://github.com/Vinay21rout/glamr-beauty-salon-website',
    liveUrl: 'https://glamr-beauty-salon-website.vercel.app',
    accent: 'ink',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'pivot-ai',
    num: '01',
    role: 'Generative AI Intern',
    org: 'Pivot AI',
    period: 'June – July 2026 (2 Months)',
    status: 'COMPLETED',
    location: 'Remote · Applied Generative AI',
    summary:
      'Engineering generative AI applications, agentic workflows, and LLM-powered automation pipelines with production reliability and structured evaluation.',
    highlights: [
      'Designing multi-step LLM and agentic workflows with LangGraph, LangChain, and tool calling',
      'Integrating retrieval pipelines, prompt evaluation, and backend API services for applied AI features',
      'Collaborating on real-world generative AI product iteration and deployment workflows',
    ],
    stack: ['Generative AI', 'LangGraph', 'LangChain', 'Python', 'FastAPI'],
  },
  {
    id: 'inamigos',
    num: '02',
    role: 'Web Development Intern',
    org: 'InAmigos Foundation',
    period: 'May 2026 – June 2026',
    status: 'COMPLETED',
    location: 'Remote',
    summary:
      'Built modern responsive web applications leveraging AI-accelerated development workflows (Antigravity Stitch and Cursor AI), focusing on clean UI systems and API routing.',
    highlights: [
      'Designed responsive interfaces translating user needs into scalable front-end flows',
      'Integrated API routing and modern web tooling for rapid delivery cycles',
    ],
    stack: ['HTML5', 'CSS3', 'JavaScript', 'API Routing', 'AI-Assisted Dev'],
  },
  {
    id: 'edc-iitd',
    num: '03',
    role: 'Campus Ambassador',
    org: 'EDC, IIT Delhi',
    period: 'Dec 2025 – Jan 2026',
    status: 'COMPLETED',
    location: 'O.P. Jindal University',
    summary:
      'Selected through a competitive process to champion entrepreneurship initiatives and coordinate cross-institutional student builder engagement at OPJU.',
    highlights: [
      'Coordinated campus outreach and founder/builder community engagement',
      'Represented Entrepreneurship Development Cell (IIT Delhi) programs on campus',
    ],
    stack: ['Leadership', 'Community Building', 'Cross-Campus Ops'],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'agentic',
    code: 'SYS_01',
    title: 'GenAI & Agentic Orchestration',
    proficiency: 96,
    items: [
      'LangGraph',
      'CrewAI',
      'LangChain (LCEL)',
      'MCP (Model Context Protocol)',
      'LangSmith',
      'Prompt Engineering',
      'Groq / OpenAI / Gemini',
    ],
  },
  {
    id: 'rag',
    code: 'SYS_02',
    title: 'RAG, Vectors & Data',
    proficiency: 90,
    items: [
      'FAISS',
      'ChromaDB',
      'Sentence-Transformers',
      'DuckDB',
      'MySQL',
      'SQLAlchemy',
      'Firebase / Supabase',
    ],
  },
  {
    id: 'automation',
    code: 'SYS_03',
    title: 'Workflow Automation & APIs',
    proficiency: 88,
    items: [
      'n8n Workflows',
      'FastAPI',
      'REST Microservices',
      'Telegram Bot API',
      'Webhooks & Scraping',
      'HITL Guardrails',
    ],
  },
  {
    id: 'mlcv',
    code: 'SYS_04',
    title: 'ML & Computer Vision',
    proficiency: 84,
    items: [
      'Python',
      'YOLOv8',
      'OpenCV',
      'Scikit-Learn',
      'Pandas & NumPy',
      'Matplotlib',
      'Gradio & Streamlit',
    ],
  },
  {
    id: 'web',
    code: 'SYS_05',
    title: 'Web Foundations & Dev Tooling',
    proficiency: 80,
    items: [
      'HTML5 & CSS3',
      'JavaScript',
      'Streamlit & Gradio',
      'FastAPI',
      'Git & GitHub Actions',
      'Docker & Vercel',
      'VS Code & Jupyter',
    ],
  },
];

export const LEETCODE_SNAPSHOT = {
  username: 'Vinay21rout',
  ranking: 1939006,
  streak: 27,
  totalActiveDays: 55,
  totalSolved: 95,
  totalSubmissions: 199,
  easy: { solved: 68, submissions: 143, totalPool: 870 },
  medium: { solved: 25, submissions: 51, totalPool: 1820 },
  hard: { solved: 2, submissions: 5, totalPool: 810 },
  skillTags: ['RAG', 'Backend', 'Prompt Engineering', 'Frontend'],
  recentSolved: [
    { title: 'Linked List Cycle', slug: 'linked-list-cycle', difficulty: 'Easy', topic: 'Two Pointers' },
    { title: 'Valid Anagram', slug: 'valid-anagram', difficulty: 'Easy', topic: 'Hash Map' },
    { title: 'Two Sum', slug: 'two-sum', difficulty: 'Easy', topic: 'Array / Hash' },
    { title: 'Merge Two Sorted Lists', slug: 'merge-two-sorted-lists', difficulty: 'Easy', topic: 'Linked List' },
    { title: 'Valid Palindrome II', slug: 'valid-palindrome-ii', difficulty: 'Easy', topic: 'Two Pointers' },
    { title: 'Squares of a Sorted Array', slug: 'squares-of-a-sorted-array', difficulty: 'Easy', topic: 'Two Pointers' },
    { title: 'Reverse String', slug: 'reverse-string', difficulty: 'Easy', topic: 'In-Place' },
    { title: 'Middle of the Linked List', slug: 'middle-of-the-linked-list', difficulty: 'Easy', topic: 'Fast & Slow' },
  ] as LeetCodeRecent[],
};

export const ACHIEVEMENTS = [
  {
    code: 'SIH_25',
    title: 'Smart India Hackathon (SIH) 2025',
    detail: 'Qualified internal round with applied AI system architecture.',
  },
  {
    code: 'HACK_7+',
    title: '7+ Online AI & Software Hackathons',
    detail: 'Rapidly prototyped and shipped end-to-end GenAI products under tight deadlines.',
  },
  {
    code: '30_DAYS',
    title: '30DaysOfAI & NeetCode Consistency',
    detail: 'Public daily engineering logs on GitHub + 27-day active LeetCode streak.',
  },
  {
    code: 'CERTS',
    title: 'DeepLearning.AI & Intellipaat',
    detail: 'AI For Everyone (DeepLearning.AI, Coursera) & AI Bootcamp (Intellipaat).',
  },
];

export const FAQ_ITEMS = [
  {
    num: '01',
    q: 'What kind of AI systems do you actually build?',
    a: 'Production-minded multi-agent workflows (CrewAI, LangGraph), self-correcting NL-to-SQL compilers with safety guards, local-embedding RAG engines traced via LangSmith, n8n automations, and YOLOv8/OpenCV computer vision pipelines.',
  },
  {
    num: '02',
    q: 'Are you open to internships or freelance product builds right now?',
    a: 'Yes! I am actively open to Generative AI Developer, Agentic AI Engineer, AI/ML Engineering, and Business Process Automation internships—as well as applied AI product builds.',
  },
  {
    num: '03',
    q: 'How do you take AI models beyond notebooks into real products?',
    a: 'An intelligent model trapped in a notebook isn’t a product. I wrap LangGraph, CrewAI, and RAG pipelines with FastAPI backends, interactive Streamlit and Gradio interfaces, n8n workflows, and responsive HTML/CSS/JS frontends.',
  },
  {
    num: '04',
    q: 'What real-world experience do you bring to an AI team?',
    a: 'I completed a 2-month Generative AI internship at Pivot AI (June–July 2026) and a Web Development internship at InAmigos Foundation, qualified for the SIH 2025 internal round, and shipped 7+ hackathon builds alongside a 9.1 CGPA in B.Tech CSE (AI/ML).',
  },
];
