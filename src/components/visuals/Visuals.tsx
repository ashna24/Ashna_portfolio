"use client";

import dynamic from "next/dynamic";

/** Client-side loaders for every 3D visual, so none of them is part of the initial page weight. */
export const AboutVisual = dynamic(() => import("@/three/scenes/SectionScenes").then((m) => m.AboutScene), { ssr: false });
export const ContactVisual = dynamic(() => import("@/three/scenes/SectionScenes").then((m) => m.ContactScene), { ssr: false });
export const SkillsVisual = dynamic(() => import("@/three/scenes/SectionScenes").then((m) => m.SkillsScene), { ssr: false });
export const ExperienceVisual = dynamic(() => import("@/three/scenes/SectionScenes").then((m) => m.ExperienceScene), { ssr: false });
