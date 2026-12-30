# LogicLens

> **Don't just fix your code. Understand your thinking.**

LogicLens is an AI programming investigation lab that decodes why your code went wrong, detects underlying misconceptions, traces execution step by step, and builds personalised practice around them.

Built with **React 18**, **TypeScript**, **Vite**, **Tailwind CSS**, **Lucide Icons**, and **Recharts**.

---

## Features

- **Public Landing Page (`/`)**: Hero section with animated code-scanning preview, *One Mistake. Different Minds.* comparison, four-layer feature grid, investigation loop walkthrough, Logic Lab preview, and footer.
- **Auth Flow (`/login`, `/register`, `/forgot-password`)**: Demo sign-in, account creation with experience/language/goal preferences, and password reset view.
- **My Logic Space (`/dashboard`)**: KPI cards (Code Analyses, Concepts Mastered, Needs Improvement, Learning Streak), Quick Access grid, Weekly Logic Challenge & Academy progress cards, SVG Logic Score radial gauge, 10-concept Skill Map, recent investigations, and recommendations.
- **Investigate My Code (`/investigate`)**:
  - Editable dark code window with line numbers for **Python**, **C**, and **Java**.
  - 7 clickable broken sample programs.
  - Real step interpreter for supported Python `while` loops + static misconception detector for off-by-one boundaries, uninitialized accumulators, multiplicative identity errors, missing returns, `=` vs `==`, and boundary checks.
  - Full 5-stage report (Code scanning → Execution investigation → Misconception detection → AI explanation → Personalised correction) with trace table and patched code.
- **Learning Academy (`/academy` & `/academy/:chapterId`)**: 6 structured modules containing **31 chapters**, each with key takeaways, **Python / C / Java** worked examples, interactive *Try it yourself* exercise, chapter quiz, and completion gating.
- **Weekly Logic Challenge (`/challenge` & `/challenge/:id`)**: Upload study material PDFs (stored in metadata locally), print-to-PDF support, pending challenge alerts, and a timed 10-question runner with countdown clock and numbered stepper.
- **Logic Lab (`/lab`)**: 3 interactive exercise modes — *Predict Before You Run*, *Find the Hidden Mistake*, and *Change One Line*.
- **My Progress (`/progress`)**: Analytics dashboard with Recharts weekly performance bar chart, quiz score history line chart, strongest / needs-work concept summary, and 6 unlockable achievements with point values.
- **My Profile (`/profile`)**: Update display name, experience level, preferred language, and learning goal, sign out, or reset local progress.

---

## Getting Started

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and build for production
npm run build

# Preview production build
npm run preview


```
##Live Demo Link
https://logic-lens-path.base44.app

---

## Uploading to GitHub

```bash
git init
git add .
git commit -m "Initial commit: LogicLens"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

---

## Project Structure

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── AppShell.tsx          # Desktop sidebar, notifications popover & mobile drawer
│   │   ├── BrandLogo.tsx         # LogicLens mark & wordmark
│   │   ├── DarkCodeWindow.tsx    # Dark macOS-dot code viewer/editor with scan animation
│   │   ├── PublicNavbar.tsx      # Floating glass navbar for landing page
│   │   └── ui.tsx                # StatCard, LogicScoreGauge, SkillProgressCard, Toaster
│   ├── context/
│   │   └── LogicLensContext.tsx  # Local state & localStorage persistence
│   ├── data/
│   │   └── samples.ts            # Sample programs, 31 chapters, challenge, lab & badges
│   ├── lib/
│   │   ├── analyzer.ts           # Python while-loop interpreter & misconception detector
│   │   └── utils.ts              # Shared helpers
│   ├── pages/                    # Landing, Auth, Dashboard, Investigate, Academy, Lab, etc.
│   ├── types/
│   │   └── index.ts              # TypeScript interfaces
│   ├── App.tsx
│   ├── index.css                 # Violet/cyan design tokens & mesh background
│   └── main.tsx
├── index.html
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── vite.config.ts
```

## Notes

- All data is stored locally in your browser (`localStorage`) using generic sample profiles — zero personal info, API keys, or backend secrets are included.
- To wire up a real backend (Supabase, Firebase, or an LLM API), swap the persistence and analyzer hooks inside `src/context/LogicLensContext.tsx` and `src/lib/analyzer.ts`.
