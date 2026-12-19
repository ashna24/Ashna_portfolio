/**
 * The five tunnel checkpoints. `scroll` is where along the tunnel scroll (0 to 1) the camera
 * pauses at it; `u` is the matching position along the 3D path. Keep both lists in sync with
 * src/three/objects/tunnel/path.ts if you ever change them.
 */
export interface Checkpoint {
  id: string;
  number: string;
  title: string;
  label: string;
  blurb: string;
  /** DOM section opened by the "Open section" button */
  target: string;
  scroll: number;
}

export const checkpoints: Checkpoint[] = [
  {
    id: "about",
    number: "01",
    title: "ABOUT",
    label: "THE HUMAN BEHIND THE INTELLIGENCE",
    blurb: "A Computer Science graduate focused on AI engineering and machine learning.",
    target: "about",
    scroll: 0.1,
  },
  {
    id: "projects",
    number: "02",
    title: "PROJECTS",
    label: "EXPERIMENTS IN INTELLIGENCE",
    blurb: "Four projects covering business process automation, legal document analysis, a WhatsApp assistant and a RAG study assistant.",
    target: "projects",
    scroll: 0.3,
  },
  {
    id: "skills",
    number: "03",
    title: "SKILLS",
    label: "THE TECHNICAL ARCHITECTURE",
    blurb: "The technologies behind the work, from LLMs and RAG to n8n and FastAPI.",
    target: "skills",
    scroll: 0.5,
  },
  {
    id: "experience",
    number: "04",
    title: "EXPERIENCE",
    label: "ENGINEERING IN PRACTICE",
    blurb: "An AI automation internship, society leadership and freelance web development.",
    target: "experience",
    scroll: 0.7,
  },
  {
    id: "contact",
    number: "05",
    title: "CONTACT",
    label: "ESTABLISH CONNECTION",
    blurb: "Email, phone, LinkedIn and GitHub.",
    target: "contact",
    scroll: 0.9,
  },
];
