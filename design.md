# Project Design: pkkarn-portfolio (Prashant Kumar)

This design document outlines the visual system, technical stack, content copy, and component breakdown for Prashant Kumar's interactive, AI-era portfolio.

---

## 1. Visual Theme & Brand Identity

* **Headline Concept**: **"Language-Agnostic. Systems-Driven. AI-Native."**
  * Emphasizes Prashant's transition from MERN/MEVN foundations into deep AI integration, Pinecone, FastAPI, Supabase Edge Functions, and robust microservices.
* **Color Palette**:
  * Core Space Background: `#06060c` (Very dark, deep navy-black).
  * Panel Surface: `rgba(13, 13, 23, 0.6)` with `backdrop-filter: blur(20px)`.
  * Accents: Cyber Cyan (`#00f0ff`) for tech skills/data flows, Purple/Magenta (`#b500ff`) for user-facing experiences/auth/Stripe.
  * Border Accent: Semi-transparent neon outlines (`rgba(0, 240, 255, 0.15)`).
* **Typography**:
  * Titles: `Outfit` or `Space Grotesk` (clean, geometric, tech-forward).
  * Monospace: `Space Mono` or `Fira Code` (for CLI prompts and code highlights).

---

## 2. Technical Stack & Architecture

* **Framework**: React via **Vite** (fast build cycle, highly modular client state, easy deployment).
* **Styling**: Vanilla CSS (CSS Grid, Flexbox, Custom CSS Properties, hardware-accelerated animations).
* **Key Libraries**:
  * `gsap` & `@gsap/react` for pinning sections and fluid scroll triggers.
  * `lenis` for smooth, momentum-based scrolling.
  * `lucide-react` for responsive icon rendering.

---

## 3. Immersive User Experience (UX) Highlights

### A. Ambient Stars Canvas Background
* A custom WebGL-like 2D HTML5 canvas rendering thousands of micro-stars.
* Stars drift ambiently and warp dynamically in response to mouse movement speed (cursor drag/velocity vectors).

### B. Interactive Holo-Terminal (Command Console)
* A overlay floating prompt container accessible via a glowing toggle or hotkey `Cmd+K`.
* Provides a quick interactive interface where the user can query:
  * `/about` — prints Prashant's professional summary with a digital typewriter effect.
  * `/skills` — outputs an interactive visual grid of the tech stack.
  * `/rag` — prints details about the **LogChit RAG Backend** architecture.
  * `/extension` — prints details about the **Karma Yog** Extension stack.
  * `/linkedin` or `/github` — direct links.

### C. Scroll-Linked Feature Spotlights
* As the user scrolls, key projects slide into focal view, utilizing GSAP's scroll tracking.
* **Spotlight 1: LogChit RAG Backend (Python/FastAPI)**
  * Highlights: FastAPI, Pinecone, AWS SQS, Upstash Semantic Caching, Supabase PostgreSQL.
  * Visual: An interactive nodes diagram showing data ingestion to vector databases.
* **Spotlight 2: Karma Yog Chrome Extension (Vite/React/Supabase/Stripe)**
  * Highlights: Auth, RLS, Stripe subscriptions, Database-level OpenAI evaluations, Chrome API.
  * Visual: Embedded video/screenshots of the extension interface.
* **Spotlight 3: ThoughtJumper UI (Vue.js/WebSockets)**
  * Highlights: 20+ frontend components, interactive graph canvas, real-time node edits.

---

## 4. Source Directory Structure (Vite React App)

```
pkkarn-portfolio/
├── index.html
├── package.json
├── vite.config.js
├── src/
│   ├── main.jsx
│   ├── index.css
│   ├── App.jsx
│   ├── assets/              <-- Local media/icons
│   ├── components/
│   │   ├── CustomCursor.jsx
│   │   ├── ParticleBackground.jsx
│   │   ├── CommandConsole.jsx
│   │   ├── MagneticButton.jsx
│   │   └── ProjectCard.jsx
│   ├── sections/
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Experience.jsx
│   │   ├── Projects.jsx
│   │   └── Contact.jsx
│   └── utils/
│       └── consoleCommands.js
```

---

## 5. Next Step: Verification and Start Signal
* This architecture balances ultra-fast loads (leveraging native Canvas rendering instead of bulky WebGL dependencies) with premium, fluid visual design.
* I will present this updated plan in chat, and once approved, we will begin implementation.
