import type { SkillGroup } from "@/types";

/**
 * Only technologies listed on my resume are included. To add one (e.g. Scikit-learn, TensorFlow),
 * add an entry here once it's genuinely part of my toolkit. No proficiency percentages on purpose.
 */
export const skillGroups: SkillGroup[] = [
  {
    id: "programming",
    label: "Programming",
    skills: [
      { name: "Python", description: "Primary language for AI, NLP and backend work.", usedIn: ["lex", "whatsapp", "rag"] },
      { name: "JavaScript", description: "Scripting and data handling inside automations.", usedIn: [] },
    ],
  },
  {
    id: "ml",
    label: "Machine Learning & NLP",
    skills: [
      { name: "Natural Language Processing", description: "Text extraction, clause splitting and classification.", usedIn: ["lex"] },
      { name: "Hugging Face Transformers", description: "Pre-trained transformer models for NLP tasks.", usedIn: ["lex"] },
      { name: "OCR (PaddleOCR)", description: "Extracting text from scanned documents.", usedIn: ["lex"] },
      { name: "Model Evaluation", description: "Structured side-by-side comparison of models and automated tests.", usedIn: ["lex"] },
    ],
  },
  {
    id: "genai",
    label: "Generative AI",
    skills: [
      { name: "LLMs", description: "Large language models for reasoning, extraction and generation.", usedIn: ["lex", "alrahim", "whatsapp", "rag"] },
      { name: "RAG", description: "Retrieval-augmented generation over private documents.", usedIn: ["rag"] },
      { name: "Embeddings", description: "Vector representations used for semantic search.", usedIn: ["rag"] },
      { name: "Prompt Engineering", description: "Designing prompts for reliable model output.", usedIn: [] },
      { name: "LangChain", description: "Framework for building LLM applications.", usedIn: [] },
    ],
  },
  {
    id: "engineering",
    label: "AI Engineering",
    skills: [
      { name: "Gemini API", description: "Google's Gemini models for agents and embeddings.", usedIn: ["alrahim", "whatsapp", "rag"] },
      { name: "Llama (Ollama)", description: "Running Llama models locally through Ollama.", usedIn: ["lex"] },
      { name: "AI agents", description: "Multi-step agents that act on documents and data.", usedIn: ["alrahim"] },
      { name: "FastAPI", description: "Python framework for building APIs and services.", usedIn: ["whatsapp"] },
      { name: "n8n", description: "Workflow automation platform for connecting systems.", usedIn: ["alrahim"] },
    ],
  },
  {
    id: "data",
    label: "Data",
    skills: [
      { name: "PostgreSQL", description: "Relational database, including Neon-hosted PostgreSQL.", usedIn: ["alrahim", "whatsapp"] },
      { name: "NumPy", description: "Numerical computing and cosine-similarity search.", usedIn: ["rag"] },
      { name: "MySQL", description: "Relational database.", usedIn: [] },
      { name: "ChromaDB", description: "Vector database.", usedIn: [] },
    ],
  },
  {
    id: "tools",
    label: "Tools",
    skills: [
      { name: "Git", description: "Version control for iterative development.", usedIn: ["lex"] },
      { name: "Docker", description: "Containerised, self-hosted environments.", usedIn: [] },
      { name: "pytest", description: "Automated testing for Python.", usedIn: ["lex"] },
    ],
  },
];

export const allSkillNames: string[] = skillGroups.flatMap((g) => g.skills.map((s) => s.name));
