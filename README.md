# Ashna Faisal: NEURAL portfolio (Stages 1 and 2)

Next.js + React + TypeScript + Tailwind + React Three Fiber / Drei + GSAP + Framer Motion.

## Run
```
npm install
npm run dev      # http://localhost:3000
npm run build && npm run start   # production check
```

## Edit your content (all in src/data)
- `personal.ts`: name, headline, email, phone, LinkedIn, GitHub, CV path, About text, education status
- `projects.ts`: projects (add real `github.url` / `demo.url`; null shows "link coming soon")
- `skills.ts`: technologies (only ones on your resume for now)
- `experience.ts`: experience entries (no dates shown)

Your CV is `public/Ashna_Faisal_Resume.pdf` (replace the file, keep the name, or change `personal.cv`).

## Deploy to Vercel
Push this folder to a GitHub repo, then import it at vercel.com. No environment variables are needed.

## What's in each stage

1. **Hero + intro**: procedural neural sphere (`src/three/objects/NeuralSphere.tsx`), build-up intro, skippable.
2. **Navigation + base sections**: navbar, About, Projects, Skills, Experience, Contact (`src/components/*`).
3. **Data tunnel**: scroll-driven hexagonal tunnel with five checkpoints (`src/components/tunnel`, `src/three/objects/tunnel`, checkpoint text in `src/data/checkpoints.ts`).
4. **Immersive sections**: glass node (About), skill constellation that lights up when you hover a skill chip, experience spine, and the contact core (`src/three/scenes/SectionScenes.tsx`).
5. **Section backgrounds**: 3D scenes sit behind About, Skills, Experience and Contact (`src/three/scenes/SectionScenes.tsx`). Projects has no animation.
6. *(Skipped on purpose)* AI assistant: no backend or external APIs.
7. **Polish**: 3D canvases only render while visible, the tunnel and hero pause off-screen, reduced-motion and no-WebGL fallbacks, mobile has a lighter tunnel.

## Where to edit

- Text and links: `src/data/personal.ts`, `projects.ts` (set `github.url` / `demo.url` to show the buttons), `skills.ts`, `experience.ts`, `checkpoints.ts`.
- Colours: tokens at the top of `src/app/globals.css`.
- Run: `npm install`, `npm run dev`; deploy by importing the folder into Vercel.
