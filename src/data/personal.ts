import type { Education } from "@/types";

/**
 * Central personal details. Edit here and the whole site updates.
 */
export const personal = {
  name: "Ashna Faisal",
  positioning: "AI Engineering | Machine Learning | Intelligent Systems",
  headline: ["Building Intelligence.", "Engineering Possibilities."],
  intro:
    "I build intelligent systems that turn complex problems into practical solutions.",
  introLong:
    "I build intelligent systems that turn complex problems into practical solutions, exploring the intersection of machine learning, AI engineering and automation.",

  // Contact (direct details only: no form, no third-party services)
  email: "ashnahfaisal@gmail.com",
  phone: "+92 333 7999894",
  location: "Karachi, Pakistan",
  linkedin: "https://www.linkedin.com/in/ashna-faisal/",
  github: "https://github.com/ashna24",
  /** Place your CV in /public and update this path if the file name changes. */
  cv: "/Ashna_Faisal_Resume.pdf",
} as const;

export const about = {
  paragraphs: [
    "I'm a Computer Science graduate with a growing focus on AI Engineering and Machine Learning.",
    "I enjoy exploring how intelligent systems work and turning technical concepts into practical applications.",
    "My work spans machine learning, natural language processing, retrieval-augmented generation, AI-powered automation and intelligent applications.",
    "I'm particularly interested in building systems that combine technical depth with real-world usefulness.",
  ],
  timeline: [
    { label: "Computer Science foundation", detail: "BSc Computer Science" },
    { label: "Machine Learning exploration", detail: "Models, evaluation and NLP" },
    { label: "AI Engineering and automation", detail: "Agents, workflows and LLM applications" },
    { label: "Continued development", detail: "Intelligent systems" },
  ],
} as const;

export const education: Education = {
  degree: "BSc Computer Science",
  institution: "Goldsmiths, University of London",
  delivery: "Delivered through Denning, Pakistan",
  status: "Graduate",
};
