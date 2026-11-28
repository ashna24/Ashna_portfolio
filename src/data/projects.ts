import type { Project } from "@/types";

/**
 * Central project data. Everything on the Projects section comes from here.
 * - Leave `problem`, `solution`, `results` as null (or arrays empty) to hide them until verified.
 * - Add real repository / demo URLs to `github.url` and `demo.url`. A null url shows a disabled button.
 * Only facts from my resume are filled in. Do not add metrics that haven't been measured.
 */
export const projects: Project[] = [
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
    demo: { url: null, label: "Live demonstration" },
  },
  {
    id: "alrahim",
    name: "AI Project Management Automation for Al Rahim Group",
    category: "AI Engineering | Workflow Automation",
    summary:
      "An AI-powered project management automation system that extracts tasks from project documents, generates assignments based on employee skills and availability, and incorporates manager approval workflows.",
    technologies: ["n8n", "PostgreSQL", "Gemini API", "AI agents", "Gmail integration"],
    visual: "workflow",
    problem: null,
    solution:
      "Automates the project management dashboard: project documents become tasks, tasks are matched to employees, and managers approve or reject before anything is submitted.",
    architecture: [
      "Document intake (project PDFs)",
      "AI task extraction (Gemini agent)",
      "Employee matching by skills and availability",
      "Manager approval over Gmail (human-in-the-loop)",
      "Task assignment on the dashboard",
    ],
    implementation: [
      "Automated daily update reminders, weekly project reports and deadline monitoring using n8n and PostgreSQL, with duplicate-reminder prevention.",
    ],
    results: [
      "Tested across five scenarios, including approvals, rejections, reminders and non-responses.",
    ],
    github: { url: null, label: "GitHub repository" },
    demo: { url: null, label: "Live demonstration" },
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
    github: { url: null, label: "GitHub repository" },
    demo: { url: null, label: "Live demonstration" },
  },
];
