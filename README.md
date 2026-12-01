<div align="center">

# Jesús Zeballos — Full-Stack Developer Portfolio

[![React](https://img.shields.io/badge/React-19-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-7-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Netlify Functions](https://img.shields.io/badge/Netlify_Functions-Resend-00C7B7?style=for-the-badge&logo=netlify&logoColor=white)](https://www.netlify.com/)

Personal engineering portfolio built with **React 19**, **TypeScript**, **Vite**, **Tailwind CSS v4**, and **Framer Motion**, featuring a Bento Grid layout, continuous ambient lighting across Light/Dark themes, interactive project case studies, and a serverless contact pipeline via **Netlify Functions + Resend**.

<br />

<img src="./public/portfolio-images/hero.png" alt="Portfolio Hero Bento Grid Preview" width="100%" />

</div>

---

## Preview

| Tech Stack (1:1 Alignment) | Serverless Contact & Direct Channels |
| :---: | :---: |
| <img src="./public/portfolio-images/tecnology.png" alt="Tech Stack Section" width="100%" /> | <img src="./public/portfolio-images/contact.png" alt="Contact Section with Resend Feedback" width="100%" /> |

---

## Highlights

- **Bento Grid & Dual Theme Architecture:** Continuous `page-ambient-glow` atmospheric lighting with seamless Dark (`#09090B`) and Light (`#FAFAFA`) themes managed through `useTheme`.
- **Data-Driven Content (`src/data/`):** All sections (`profile`, `hero`, `skills`, `projects`, `experience`) are strictly typed and centralized in `src/data/` for clean separation between content and presentation.
- **1:1 Skills-to-Projects Coherence:** 24 self-hosted SVG icons (`src/assets/icons/`) mapped directly to real technologies used in production and degree projects.
- **Interactive Case Studies:** Project cards expand into a screenshot gallery and architectural breakdown modal (`VideoDemoModal`) covering problem scope, Clean Architecture layers, and full tech stack.
- **Alternating Work Timeline:** Reverse-chronological career timeline with a damped lerp `scaleY` scroll progress indicator that stays resilient even when OS reduced-motion preferences are active.
- **Serverless Contact Pipeline & Anti-Scraper Protection:** Email address is assembled in memory only upon user interaction (`CopyEmailButton`), paired with a typed contact form backed by `shared/contact.ts` validation and a **Netlify Function** (`netlify/functions/contact.ts`) sending HTML emails through **Resend**.

---

## Project Structure

```text
├── netlify/
│   ├── functions/contact.ts       # Serverless POST /api handler
│   └── lib/                       # Env config, email HTML template & Resend mailer
├── shared/
│   └── contact.ts                 # Shared payload validation & response types
├── public/
│   ├── cv/                        # Downloadable PDF resume
│   ├── photo/                     # Portrait asset
│   └── Proyects/                  # Case study screenshots
└── src/
    ├── assets/icons/              # Self-hosted light/dark SVG skill icons
    ├── components/
    │   ├── layout/                # Navbar & Footer
    │   ├── sections/              # Hero, AboutBento, TechStack, Projects, Experience, Contact
    │   └── ui/                    # BentoCard, ProjectPreviewFrame, Modal, TypewriterText, etc.
    ├── data/                      # Typed portfolio content modules
    ├── hooks/                     # useTheme & useContactForm
    └── services/                  # Contact API client
```

---

## Local Development

### Prerequisites
- Node.js 20+
- `pnpm`

### Installation & Commands

```bash
# Install dependencies
pnpm install

# Start Vite dev server
pnpm run dev

# Type-check TypeScript (app, node & netlify configs)
pnpm run typecheck

# Production build
pnpm run build
```

### Environment Variables (Netlify Functions)

Copy `.env.example` to `.env` when testing the contact endpoint locally with Netlify CLI:

```env
RESEND_API_KEY=re_your_api_key
CONTACT_TO_EMAIL=your-email@gmail.com
CONTACT_FROM_EMAIL=Portafolio <contacto@yourdomain.com>
```

---

## Author

**Jesús Gabriel Zeballos Baldiviezo** — Systems Engineer (UPDS)  
[GitHub](https://github.com/llJandGll) · [LinkedIn](https://www.linkedin.com/in/jesus-zeballos-3b7484288/)
