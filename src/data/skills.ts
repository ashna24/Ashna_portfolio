import type { SkillGroup } from "@/types";

export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    skills: [
      { name: "Python", description: "Primary language for AI, NLP and backend development.", usedIn: ["lex", "whatsapp", "rag"] },
      { name: "JavaScript", description: "Scripting and data transformation within automated workflows.", usedIn: [] },
      { name: "SQL", description: "Database querying, filtering, aggregation and relational data retrieval.", usedIn: ["enterprise", "whatsapp"] },
    ],
  },
  {
    id: "ml",
    label: "Machine Learning & NLP",
    skills: [
      { name: "Natural Language Processing", description: "Text processing, clause splitting and classification.", usedIn: ["lex"] },
      { name: "Hugging Face Transformers", description: "Pre-trained transformer models for NLP and multilingual processing.", usedIn: ["lex"] },
      { name: "OCR (PaddleOCR)", description: "Extracting text from scanned documents.", usedIn: ["lex"] },
      { name: "Model Evaluation", description: "Structured model comparison, validation and performance testing.", usedIn: ["lex"] },
      { name: "Scikit-learn", description: "Classical machine learning, classification and model evaluation.", usedIn: [] },
      { name: "TensorFlow / Keras", description: "Building, training and evaluating neural networks.", usedIn: [] },
    ],
  },
  {
    id: "genai",
    label: "Generative AI",
    skills: [
      { name: "LLMs", description: "Large language models for reasoning, extraction and generation.", usedIn: ["lex", "enterprise", "whatsapp", "rag"] },
      { name: "RAG", description: "Retrieval-augmented generation over private documents.", usedIn: ["rag"] },
      { name: "Embeddings", description: "Vector representations for semantic search and contextual retrieval.", usedIn: ["rag"] },
      { name: "Prompt Engineering", description: "Designing structured prompts for reliable model outputs.", usedIn: ["enterprise", "whatsapp", "rag"] },
      { name: "LangChain", description: "Framework for building LLM-powered applications.", usedIn: [] },
    ],
  },
  {
    id: "engineering",
    label: "AI Engineering",
    skills: [
      { name: "Gemini API", description: "Integrating Gemini models for agents, generation and embeddings.", usedIn: ["enterprise", "whatsapp", "rag"] },
      { name: "Claude API", description: "Integrating Anthropic language models into AI applications.", usedIn: [] },
      { name: "Llama (Ollama)", description: "Running Llama models locally through Ollama.", usedIn: ["lex"] },
      { name: "AI Agents", description: "Building tool-enabled agents for document processing and workflow automation.", usedIn: ["enterprise", "whatsapp"] },
      { name: "FastAPI", description: "Building Python backend services and REST API endpoints.", usedIn: ["whatsapp"] },
      { name: "n8n", description: "Designing automated workflows, AI agents and human-in-the-loop systems.", usedIn: ["enterprise", "whatsapp"] },
      { name: "MCP", description: "Connecting remote Model Context Protocol servers to AI clients, configuring authentication and executing external tools.", usedIn: [] },
      { name: "REST APIs", description: "Integrating external services and implementing API endpoints.", usedIn: ["whatsapp", "rag", "enterprise"] },
      { name: "Webhooks", description: "Event-driven integrations between APIs and automated workflows.", usedIn: ["whatsapp", "enterprise"] },
    ],
  },
  {
    id: "data",
    label: "Data & Databases",
    skills: [
      { name: "PostgreSQL", description: "Relational database integration, including Neon-hosted PostgreSQL.", usedIn: ["enterprise", "whatsapp"] },
      { name: "NumPy", description: "Numerical computing, vector operations and cosine-similarity search.", usedIn: ["rag"] },
      { name: "Pandas", description: "Data preprocessing, manipulation and exploratory analysis.", usedIn: [] },
      { name: "MySQL", description: "Relational database management and SQL queries.", usedIn: [] },
      { name: "ChromaDB", description: "Vector storage and semantic retrieval.", usedIn: [] },
    ],
  },
  {
    id: "tools",
    label: "Development Tools",
    skills: [
      { name: "Git", description: "Version control for iterative software development.", usedIn: ["lex"] },
      { name: "Docker", description: "Containerised development and self-hosted services.", usedIn: ["enterprise"] },
      { name: "pytest", description: "Automated testing and validation for Python applications.", usedIn: ["lex"] },
      { name: "Claude Code", description: "AI-assisted software development, debugging and codebase analysis.", usedIn: ["lex"] },
      { name: "OpenAI Codex", description: "AI-assisted development, MCP server configuration and external tool execution through the CLI.", usedIn: [] },
      { name: "Uvicorn", description: "ASGI server for running FastAPI backend services.", usedIn: ["whatsapp"] },
      { name: "ngrok", description: "Secure tunnelling for local API and webhook testing.", usedIn: ["whatsapp"] },
      { name: "Streamlit", description: "Building interactive interfaces for Python AI applications.", usedIn: ["rag"] },
    ],
  },
];
export const allSkillNames = skillGroups.flatMap(
  (group) => group.skills.map((skill) => skill.name)
);