# Aayush Srivastava — Cinematic Developer Portfolio

A dark obsidian, editorial developer portfolio engineered with React, TypeScript, Tailwind CSS, Framer Motion, a custom native WebGL Particle Agent, and a live Google Sheets contact form pipeline.

---

## Design Language

- **Obsidian Palette:** `#050505` primary canvas · `#0A0A0A` secondary surface · `#111111` elevated panels · `rgba(255,255,255,0.10)` hairline borders · `#F5F5F5` / `#929292` typography · restrained `#8B5CF6` / `#A78BFA` violet lighting
- **Typography:** `Barlow Condensed` (oversized display headings & navigation) · `Inter` (clean editorial prose) · `JetBrains Mono` (technical metadata & indices)

---

## Key Features

- **Native WebGL Particle Agent (`src/components/ui/particle-agent.tsx`)** — Custom GLSL vertex & fragment shaders rendering a 6,800-particle faceless human bust with orbital halo (`2,800` on mobile), supporting 13 interactive states (`idle`, `listening`, `thinking`, `research`, `review`, `analyse`, `voice`, `reading`, `halo`, `speaking`, `error`, `asleep`, `streaming`), cursor tracking, `ResizeObserver`, `IntersectionObserver` off-screen pause, full WebGL disposal, and SVG fallback.
- **3D Container Scroll Workspace (`src/components/ui/container-scroll-animation.tsx`)** — Scroll-linked `rotateX`, `scale`, and `translateY` viewport showcasing representative modules from `rag_pipeline.py`, `SecurityConfig.java`, and `licenseGuard.ts`.
- **Slide-Over Architectural Navbar (`src/components/layout/Navbar.tsx`)** — Fixed minimal header with scroll progress hairline and a right-anchored navigation drawer featuring violet geometric rings, diagonal grid hairlines, animated `#F5F5F5` active-row highlight, circular arrow badge, keyboard navigation (`Arrows`, `Enter`, `Esc`), and zero-shift scroll locking.
- **Kinetic Editorial Typography (`src/components/ui/AnimatedText.tsx`)** — Reduced-motion-safe `MaskedWordReveal`, `BlurWordReveal`, `ScrambleLabel`, and slow specular `.editorial-sheen` highlights.
- **9 Verified Working Projects** — Pulled directly from [@AayushSrivastava15](https://github.com/AayushSrivastava15), combining 3 alternating featured showcases (*RAG Intelligence Platform*, *People Journey*, *AegisFlow*) with a 6-project hairline grid (*QueryMind AI*, *Rightful*, *Zentro*, *Multi-Agent AI Researcher*, *MedVault*, *AI Notification Router*) and full Case Study modals.
- **Print-Ready Resume Sheet (`src/components/ui/ResumeSheetModal.tsx`)** — One-click print-to-PDF and plain-text `.txt` export, plus automatic direct PDF opening if a PDF is linked in `src/data/portfolio.ts`.
- **Live Google Sheets Contact Form (`src/components/sections/Contact.tsx`)** — Validates Name, Email, Subject, and Message with honeypot anti-spam protection, CORS-safe POST submission to a Google Apps Script Web App (`google-apps-script/Code.gs`), real loading/success/error feedback, and a pre-filled `mailto:` fallback.

---

## Tech Stack

- **Frontend:** React 18, TypeScript, Vite 6, Tailwind CSS 3
- **Motion & UI:** Framer Motion 11, Lucide React, `clsx`, `tailwind-merge`
- **Graphics:** Native WebGL + custom GLSL shaders (zero heavy 3D bundle overhead)
- **Custom Artwork:** 4 bespoke 1600×900 obsidian vector artworks in `public/assets/`
- **Backend Form Integration:** Google Apps Script Web App → Google Sheets (`Messages` tab)

---

## Project Structure

```text
aayush-portfolio/
├── google-apps-script/
│   └── Code.gs                     # Apps Script receiver bound to Google Sheets
├── public/
│   └── assets/                     # Bespoke 1600×900 obsidian SVG artworks
├── src/
│   ├── components/
│   │   ├── layout/                 # Navbar.tsx, Footer.tsx
│   │   ├── sections/               # Hero, WorkspaceShowcase, About, Projects,
│   │   │                           # Experience, Skills, Research, Contact
│   │   └── ui/                     # particle-agent, container-scroll-animation,
│   │                               # AnimatedText, MagneticButton, ProjectModal, ResumeSheetModal
│   ├── data/
│   │   └── portfolio.ts            # Single source of truth (profile, projects, skills, credentials)
│   ├── hooks/                      # useActiveSection, useReducedMotionSafe
│   ├── lib/                        # utils.ts (cn helper)
│   ├── pages/                      # Home.tsx
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── index.html
├── tailwind.config.ts
└── vite.config.ts
```

---

## Local Setup

```bash
git clone https://github.com/AayushSrivastava15/aayush-portfolio.git
cd aayush-portfolio
npm install
npm run dev
```

*(On Windows PowerShell where `npm.ps1` execution is restricted, use `npm.cmd install`, `npm.cmd run dev`, and `npm.cmd run build`.)*

### Typecheck & Production Build

```bash
npx tsc --noEmit
npm run build
npm run preview
```

---

## Contact Form → Google Sheets Setup

1. Create a private Google Sheet with a tab named **`Messages`** and header row:
   `Timestamp | Name | Email | Subject | Message | Source`
2. Open **Extensions → Apps Script**, paste `google-apps-script/Code.gs`, and set your `SPREADSHEET_ID`.
3. Click **Deploy → New deployment → Web app**:
   - **Execute as:** `Me`
   - **Who has access:** `Anyone`
4. Copy the generated `/exec` URL into `.env.local` (see `.env.example`):

```env
VITE_GOOGLE_SHEET_WEBHOOK_URL=https://script.google.com/macros/s/<DEPLOYMENT_ID>/exec
```

5. Restart `npm run dev` or redeploy. Keep `.env.local` out of git (ignored via `.gitignore`).

---

## Deployment (Vercel / Netlify)

1. Import `AayushSrivastava15/aayush-portfolio`.
2. Build command: `npm run build` · Output directory: `dist`.
3. Add environment variable **`VITE_GOOGLE_SHEET_WEBHOOK_URL`** in your hosting dashboard before deploying.

---

## Author

**Aayush Srivastava** — Full Stack Developer · Backend Engineer · AI Enthusiast

- GitHub: [github.com/AayushSrivastava15](https://github.com/AayushSrivastava15)
- LinkedIn: [linkedin.com/in/aayush-srivastava-a50692290](https://www.linkedin.com/in/aayush-srivastava-a50692290/)
- Email: [aayushsrivastava200315@gmail.com](mailto:aayushsrivastava200315@gmail.com)
