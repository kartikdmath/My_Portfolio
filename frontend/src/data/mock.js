export const personalInfo = {
  name: "Karthik",
  title: "Generative AI Engineer",
  tagline: "Building intelligent systems that automate, reason, and scale.",
  subTagline: "5+ years of engineering experience. Specialized in LLM applications, agentic systems, RAG pipelines, and AI-powered automation.",
  email: "kartikdmath@gmail.com",
  github: "https://github.com/kartikdmath",
};

export const aboutMe = {
  paragraphs: [
    "I'm a Generative AI Engineer with 5+ years of experience building systems where AI does the heavy lifting. My work sits at the intersection of large language models, enterprise automation, and intelligent data pipelines.",
    "I've designed and shipped production-grade GenAI systems - from semantic search engines over enterprise test repositories to self-healing automation frameworks powered by LLMs. I work across the full stack: prompt engineering, vector databases, RAG architecture, Python, and cloud-connected data platforms like SAP HANA and Databricks.",
    "I believe the best AI systems are invisible - they just make everything around them work better."
  ]
};

export const skills = [
  {
    category: "LLMs & Generative AI",
    items: ["LLM Models", "Agentic AI", "Prompt Engineering", "RAG Pipelines", "Embeddings", "Fine-tuning Concepts", "LLM Orchestration"]
  },
  {
    category: "Vector & Data",
    items: ["SAP HANA Vector Store", "Pinecone", "Databricks", "MLflow", "Unity Catalog", "Delta Live Tables"]
  },
  {
    category: "AI Applications",
    items: ["Python", "Streamlit", "Whisper", "YOLO", "Computer Vision"]
  },
  {
    category: "Engineering & DevOps",
    items: ["GitHub Enterprise", "Jenkins CI/CD", "Robot Framework", "Playwright" "Selenium", "REST APIs"]
  }
];

export const projects = [
  {
    id: 1,
    title: "Semantic Test Search Engine",
    description: "An enterprise RAG system that lets teams search 350+ test cases using natural language. Built on OpenAI embeddings stored in SAP HANA, with keyword dependency mapping and recursive ingestion pipelines. Reduced test discovery time dramatically.",
    tags: ["RAG", "OpenAI", "SAP HANA", "NLP"]
  },
  {
    id: 2,
    title: "LLM-Powered Self-Healing Test Framework",
    description: "A GenAI system that auto-generates and auto-heals test scripts using a custom-deployed GPT model. Understands UI context, selects intelligent locators, and adapts to application changes without human intervention.",
    tags: ["Agentic AI", "GPT", "Test Automation", "Self-Healing", "GenAI"]
  },
  {
    id: 3,
    title: "AI Retail Intelligence Platform",
    description: "An end-to-end computer vision prototype for retail analytics — foot traffic heatmaps, shelf placement recommendations, and real-time alerts. Built with YOLO, Python, and a live Streamlit dashboard.",
    tags: ["YOLO", "Computer Vision", "Streamlit", "Analytics"]
  },
  {
    id: 4,
    title: "AI Memory Assistant",
    description: "A multimodal personal assistant combining Whisper (speech), GPT-4 (reasoning), YOLO (vision), and Pinecone (memory) — with WhatsApp notifications and calendar integration.",
    tags: ["Whisper", "GPT-4", "Pinecone", "Multimodal"]
  },
  {
    id: 5,
    title: "LLM Documentation Generator",
    description: "A Streamlit app that auto-generates structured documentation with AI-written metadata, screenshot embedding, step grouping, and Word/PDF export with branded headers.",
    tags: ["LLM", "Streamlit", "Automation", "Documentation"]
  }
];
