# Abdul Kadir Khan — Developer Portfolio

Personal portfolio built with Next.js 16 (App Router), React 19, CSS Modules, an AI portfolio assistant, and a Resend-powered contact API.

[![Next.js](https://img.shields.io/badge/Next.js-16.5.0-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-19.2.4-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![Styling](https://img.shields.io/badge/Styling-CSS%20Modules-1572B6?style=flat-square&logo=css3&logoColor=white)](app/globals.css)
[![Deploy with Vercel](https://img.shields.io/badge/Deploy-Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://vercel.com/new/clone?repository-url=https://github.com/khankadir193/abdul-kadir-khan-portfolio)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=flat-square)](LICENSE)

[Live Demo](https://abdulkadir-khan.vercel.app) · [GitHub Repository](https://github.com/khankadir193/abdul-kadir-khan-portfolio) · [Resume (PDF)](public/cv/Kadir-CV.pdf)

<!-- TODO: confirm the live production URL in app/layout.js (SITE_URL) matches your active Vercel deployment -->

## Preview

<!-- TODO: add desktop screenshot or GIF, e.g. ![Desktop Preview](public/preview-desktop.png) -->
<!-- TODO: add mobile screenshot or GIF, e.g. ![Mobile Preview](public/preview-mobile.png) -->

## About

A production portfolio application for **Abdul Kadir Khan**, a Frontend Developer with 4+ years of experience shipping React, Next.js, and full-stack web applications. It gives recruiters and engineering teams a fast, structured overview of work history, shipped projects, technical skills, education, a downloadable resume, an interactive AI assistant, and a direct contact form.

## Key Features

### UI, Theme & Motion
- **Dark & Light Themes**: CSS custom properties under `[data-theme="dark"]` and `[data-theme="light"]` in [`app/globals.css`](app/globals.css), toggled via a navbar button with `localStorage` persistence (`portfolio-theme`).
- **Zero-Flash & SSR-Safe Hydration**: An inline `<head>` script in [`app/layout.js`](app/layout.js) applies the saved or `prefers-color-scheme` theme before paint, paired with `useSyncExternalStore` in [`app/components/ThemeProvider.jsx`](app/components/ThemeProvider.jsx).
- **Reduced-Motion Support**: Section entrance animations via Framer Motion (`MotionSection`) wrapped in `<MotionConfig reducedMotion="user">` alongside `@media (prefers-reduced-motion: reduce)` CSS rules.

### Responsive Layout & Navigation
- **Sticky Glassmorphic Navbar**: Tracks the active section with `IntersectionObserver`, supports smooth scrolling, and collapses into a mobile drawer with `Escape`-key dismissal and ref-counted body scroll locking ([`app/utils/scrollLock.js`](app/utils/scrollLock.js)).
- **Resume Access**: Direct download links for [`public/cv/Kadir-CV.pdf`](public/cv/Kadir-CV.pdf) across the navbar (desktop and mobile), hero, and contact sections.

### AI Portfolio Assistant
- **Grounded Q&A Dialog**: Accessible floating chat dialog (`role="dialog"`, focus trap, `Escape` handling, starter suggestion chips, and a 500-character input guard) in [`app/components/AIAssistant/AIAssistant.jsx`](app/components/AIAssistant/AIAssistant.jsx).
- **Server-Side Groq API Route**: [`app/api/assistant/route.js`](app/api/assistant/route.js) calls `groq-sdk` (`openai/gpt-oss-120b`) with verified portfolio context and an in-memory per-IP rate limiter (20 requests per 10 minutes).

### Contact Form
- **Validated Email Delivery**: [`app/sections/ContactSection.js`](app/sections/ContactSection.js) and [`app/api/contact/route.js`](app/api/contact/route.js) validate name, email, and message on both client and server before sending via `resend`.

### Performance, Security & SEO
- **Server-First App Router Architecture**: Static sections render as React Server Components; interactive widgets are isolated in Client Components, with React Compiler (`reactCompiler: true`), `optimizeCss: true`, `next/font/google` (`Geist`, `Geist_Mono`), and `next/image` (WebP/AVIF).
- **Security Headers**: Configured in [`next.config.mjs`](next.config.mjs) (`Content-Security-Policy`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy`, `Cross-Origin-Opener-Policy`, and `Cross-Origin-Embedder-Policy`).
- **SEO & Accessibility**: Metadata API (Open Graph, Twitter cards, robots directives) in [`app/layout.js`](app/layout.js), semantic landmarks, `:focus-visible` outlines, and ARIA attributes across interactive controls.

## Sections Overview

| Section | Component | Summary |
| --- | --- | --- |
| **Hero / About** | [`app/About.js`](app/About.js) | Availability badge, role headline, CTAs (View Projects, Download Resume), social links, portrait, and 4 career highlights. |
| **Projects** | [`app/sections/ProjectsSection.js`](app/sections/ProjectsSection.js) | Featured project spotlight (`AI SaaS Dashboard`) with highlights plus 4 compact project cards with live and GitHub links. |
| **Experience** | [`app/sections/ExperienceSection.js`](app/sections/ExperienceSection.js) | Chronological timeline across 4 roles (`Independent Product Work`, `FugetronCorp`, `Melot Technologies Pvt. Ltd.`, `Unifo Private Limited`). |
| **Skills** | [`app/sections/SkillsSection.js`](app/sections/SkillsSection.js) | Three categorized skill cards covering Frontend, Backend, and Tools. |
| **Education** | [`app/sections/EducationSection.js`](app/sections/EducationSection.js) | MCA (Vellore Institute of Technology) and BCA (Makhanlal Chaturvedi National University) credentials. |
| **Contact** | [`app/sections/ContactSection.js`](app/sections/ContactSection.js) | Direct contact links (email, LinkedIn, GitHub), location summary, resume download, and Resend contact form. |

## Tech Stack

| Category | Technology |
| --- | --- |
| Framework | Next.js `16.5.0` (App Router, Turbopack) |
| UI Library | React `19.2.4`, React DOM `19.2.4` |
| Styling | CSS Modules, CSS Custom Properties, `critters` |
| Animations | `framer-motion` `^15.0.1` |
| Icons | `lucide-react` `^1.88.0`, custom SVG icons |
| Fonts | `next/font/google` (`Geist`, `Geist_Mono`) |
| AI Assistant | `groq-sdk` `^1.6.0` |
| Email Delivery | `resend` `^6.26.0` |
| Compiler & Linting | `babel-plugin-react-compiler` `^1.0.0`, `eslint` `^9`, `eslint-config-next` `16.5.0` |

## Project Structure

```text
abdul-kadir-khan-portfolio/
├── app/
│   ├── api/                 # Server route handlers (/api/assistant, /api/contact)
│   ├── components/          # Shared UI, ThemeProvider, MotionSection, and AIAssistant
│   ├── data/                # Structured portfolio content (projects, experience, skills, education)
│   ├── sections/            # Page section components and scoped CSS Modules
│   ├── utils/               # Browser utilities (ref-counted scrollLock)
│   ├── About.js             # Hero/About section
│   ├── ClientProviders.jsx  # Client context wrappers (ThemeProvider, MotionConfig, AIAssistant)
│   ├── Footer.js            # Site footer with navigation and social links
│   ├── Navbar.js            # Sticky navigation bar, theme toggle, and mobile drawer
│   ├── globals.css          # Theme tokens ([data-theme="dark" | "light"]) and global styles
│   ├── layout.js            # Root layout, metadata, fonts, and pre-paint theme script
│   └── page.js              # Home page composition
├── docs/                    # Project documentation and optimization notes
├── public/
│   └── cv/                  # Downloadable resume PDF (Kadir-CV.pdf)
├── eslint.config.mjs        # ESLint configuration
├── jsconfig.json            # Path alias configuration (@/*)
├── next.config.mjs          # Next.js config, image formats, compiler options, security headers
├── package.json             # Dependencies and npm scripts
└── LICENSE                  # MIT license
```

## Getting Started

### Prerequisites

- **Node.js**: `>= 20.9.0` (required by Next.js `16.5.0`)
- **npm**: bundled with Node.js

### Installation & Local Development

1. **Clone the repository**

   ```bash
   git clone https://github.com/khankadir193/abdul-kadir-khan-portfolio.git
   cd abdul-kadir-khan-portfolio
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Configure environment variables**

   Create a `.env.local` file in the project root (no `.env.example` is tracked in the repository):

   ```env
   GROQ_API_KEY=your_groq_api_key
   RESEND_API_KEY=your_resend_api_key
   ```

4. **Start the development server**

   ```bash
   npm run dev
   ```

   Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Starts the Next.js development server. |
| `npm run build` | Creates an optimized production build. |
| `npm start` | Runs the production server (after `npm run build`). |
| `npm run lint` | Runs ESLint (`eslint-config-next/core-web-vitals`). |

## Environment Variables

| Name | Purpose | Required |
| --- | --- | --- |
| `GROQ_API_KEY` | Authenticates `groq-sdk` requests in `POST /api/assistant`. | Required for AI Assistant (`503` if missing) |
| `RESEND_API_KEY` | Authenticates `resend` email sending in `POST /api/contact`. | Required for Contact Form (`503` if missing) |

> Never commit `.env.local` or secret keys. Both variables are read exclusively on the server inside [`app/api/`](app/api/).

## Deployment (Vercel)

1. Push the repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/new) (framework preset: **Next.js**).
3. Add `GROQ_API_KEY` and `RESEND_API_KEY` under **Project Settings → Environment Variables**.
4. Deploy. For production contact emails from your own domain, update the `from` address in [`app/api/contact/route.js`](app/api/contact/route.js) to a domain verified in your Resend account.

## Customization

- **Portfolio Content**: Edit [`app/data/projectsData.js`](app/data/projectsData.js), [`app/data/experiencesData.js`](app/data/experiencesData.js), [`app/data/skillsData.js`](app/data/skillsData.js), [`app/data/educationData.js`](app/data/educationData.js), and [`app/About.js`](app/About.js). Keep `PORTFOLIO_CONTEXT` in [`app/api/assistant/route.js`](app/api/assistant/route.js) in sync so the AI assistant reflects any updates.
- **Theme Tokens**: Adjust colors, spacing, typography, and radii in `:root`, `[data-theme="dark"]`, and `[data-theme="light"]` inside [`app/globals.css`](app/globals.css).
- **Resume PDF**: Replace [`public/cv/Kadir-CV.pdf`](public/cv/Kadir-CV.pdf) (or update the `href` / `download` paths in [`app/Navbar.js`](app/Navbar.js), [`app/About.js`](app/About.js), and [`app/sections/ContactSection.js`](app/sections/ContactSection.js) if renaming the file).
- **Site URL & Metadata**: Update `SITE_URL` and metadata fields in [`app/layout.js`](app/layout.js).

## Author & Contact

**Abdul Kadir Khan** — Frontend Developer

- **LinkedIn**: [linkedin.com/in/abdul-kadir-pathan5439](https://www.linkedin.com/in/abdul-kadir-pathan5439/)
- **GitHub**: [github.com/khankadir193](https://github.com/khankadir193)
- **Email**: [abdulkadirk059@gmail.com](mailto:abdulkadirk059@gmail.com)

## License

Licensed under the [MIT License](LICENSE).
