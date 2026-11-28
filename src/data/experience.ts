import type { ExperienceItem } from "@/types";

/**
 * Experience entries. Dates are intentionally left out for now. Add `dates: "..."`
 * to an entry and render it in the Experience component when you've confirmed them.
 */
export const experience: ExperienceItem[] = [
  {
    id: "al-rahim",
    role: "AI Engineer Intern",
    organisation: "Al Rahim Group of Industries",
    summary: "Built AI automation for the company's project management dashboard.",
    points: [
      "Built an n8n workflow with PostgreSQL and a Gemini AI agent that extracts requirements from project PDFs, generates tasks, assigns them by employee skills and availability, and adds a Gmail approval step for managers.",
      "Automated daily update reminders, weekly project reports and deadline monitoring.",
      "Built a WhatsApp AI assistant for natural-language task queries, integrated with the task-generation workflow through PDF intake.",
    ],
  },
  {
    id: "denning",
    role: "Vice President",
    organisation: "Denning Beyond Tech Society",
    summary: "Student leadership at Denning Institute.",
    points: [
      "Co-founded the institution's first tech society and organised a 100+ participant coding competition, establishing a recurring annual event.",
    ],
  },
  {
    id: "visabridge",
    role: "Freelance Web Developer",
    organisation: "VisaBridge Global",
    summary: "Website for an immigration consultancy firm.",
    points: [
      "Designed and launched a live business website (visabridge.live) for an immigration consultancy firm, establishing its first online presence using Google AI Studio.",
    ],
  },
];
