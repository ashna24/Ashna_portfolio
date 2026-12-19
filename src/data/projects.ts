import type { Project } from "@/types";

export const projects: Project[] = [
  {
    id: "enterprise",
    name: "Enterprise Business Process Automation",
    category: "Professional Project | AI Engineering Internship",
    summary:
      "During my internship at Al Rahim Group, I built n8n workflows for task assignment, progress tracking and project reporting. A Gemini agent extracted tasks from project PDFs and suggested employees based on their skills and availability.",
    technologies: ["n8n", "JavaScript", "PostgreSQL", "Gmail API", "Gemini API", "AI agents"],
    visual: "workflow",
    problem: null,
    solution:
      "Managers could approve or reject proposed assignments through Gmail. Only approved assignments appeared on the project dashboard.",
    architecture: [],
    implementation: [
      "Scheduled daily update reminders, weekly project reports and deadline checks, with duplicate reminders suppressed.",
    ],
    results: [
      "Tested five scenarios covering approvals, rejections, reminders and missing responses.",
    ],
    github: { url: null, label: "" },
    demo: { url: null, label: "" },
  },
  {
    id: "lex",
    name: "Lex: AI Legal Document Analyser",
    category: "Natural Language Processing | Generative AI",
    summary:
      "An AI-powered legal document analyser combining OCR, multilingual translation and LLM-based processing.",
    technologies: ["Python", "OCR (PaddleOCR)", "NLLB", "Llama 3.2", "Natural Language Processing", "pytest"],
    visual: "lex",
    problem: null,
    solution:
      "Reads scanned legal documents, splits them into individual clauses, classifies each clause's risk level and can explain the result in plain English or Urdu.",
    architecture: [
      "Scanned document",
      "OCR text extraction",
      "Clause splitting (rule-based NLP)",
      "Risk classification (Llama 3.2)",
      "Plain-English explanation, optional Urdu translation",
    ],
    implementation: [
      "Models were chosen through structured comparison testing at each pipeline stage: OCR, classification and translation.",
      "Translation accuracy was checked with native-speaker verification.",
    ],
    results: ["Validated with 36+ automated tests (pytest)."],
    github: { url: null, label: "GitHub repository" },
    demo: { url: "https://youtu.be/kMNnJH_47DE", label: "Watch Demo" },
    note: "Source code temporarily withheld pending academic assessment.",
  },
  {
    id: "whatsapp",
    name: "WhatsApp AI Assistant",
    category: "AI Engineering | Conversational AI",
    summary:
      "A standalone WhatsApp assistant that lets employees query their tasks and daily updates in natural language, and starts task creation from project documents sent in chat.",
    technologies: ["Python", "FastAPI", "Gemini API", "Neon PostgreSQL", "WhatsApp"],
    visual: "whatsapp",
    problem: null,
    solution:
      "Brings the task and update data to where people already chat: ask a question in natural language and get an answer from the database.",
    architecture: [
      "WhatsApp message",
      "FastAPI service",
      "Gemini API (natural-language understanding)",
      "Neon PostgreSQL (read-only access)",
      "Reply to the employee",
    ],
    implementation: [
      "Integrated with the task-generation workflow through PDF intake: documents sent on WhatsApp trigger automated task creation.",
    ],
    results: [],
    github: { url: null, label: "GitHub repository" },
    demo: { url: null, label: "Live demonstration" },
  },
  {
    id: "rag",
    name: "Student Assistant RAG",
    category: "Generative AI | Retrieval-Augmented Generation",
    summary:
      "A document-based AI assistant that allows users to query uploaded academic material.",
    technologies: ["Python", "Streamlit", "Gemini API", "Embeddings", "NumPy", "pypdf"],
    visual: "rag",
    problem: null,
    solution:
      "Semantic question answering over course PDFs using embedding vectors and cosine-similarity search, with no external vector database.",
    architecture: [
      "Document ingestion (pypdf)",
      "Chunking",
      "Embedding generation (gemini-embedding-001)",
      "Vector retrieval (NumPy cosine similarity)",
      "Contextual answer generation (Gemini)",
    ],
    implementation: [
      "Embeddings are cached to disk so redundant API calls are avoided.",
      "A similarity threshold reroutes low-confidence questions to a fallback response before they reach the language model, reducing hallucinated answers.",
    ],
    results: [],
    github: { url: "https://github.com/ashna24/Student-Assistant-RAG-chatbot", label: "GitHub repository" },
    demo: { url: null, label: "Live demonstration" },
  },
];
