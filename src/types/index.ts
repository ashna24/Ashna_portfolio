export type ProjectVisual = "lex" | "workflow" | "whatsapp" | "rag";

export interface ProjectLink {
  /** Set to a real URL to show the button. `null` shows a disabled "coming soon" state. */
  url: string | null;
  label: string;
}

export interface Project {
  id: string;
  name: string;
  category: string;
  summary: string;
  technologies: string[];
  visual: ProjectVisual;
  /** Detail fields. Leave `null` (or an empty array) to hide a section until you have verified content. */
  problem: string | null;
  solution: string | null;
  architecture: string[];
  implementation: string[];
  results: string[];
  github: ProjectLink;
  demo: ProjectLink;
}

export interface Skill {
  name: string;
  description: string;
  /** Project ids where this technology was used. */
  usedIn: string[];
}

export interface SkillGroup {
  id: string;
  label: string;
  skills: Skill[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  organisation: string;
  summary: string;
  points: string[];
  /** Optional. Intentionally not shown right now. */
  dates?: string;
}

export interface Education {
  degree: string;
  institution: string;
  delivery: string;
  /** Edit this when your graduation status changes. */
  status: string;
}
