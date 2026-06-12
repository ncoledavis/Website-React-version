# Cole Davis Portfolio Website

A personal portfolio and blog built with React (Vite) on the frontend and Express + SQLite on the backend.

---

## Table of Contents

1. [Project Setup & Homepage](#1-project-setup--homepage)
2. [GitHub Page](#2-github-page)
3. [Global Light Color Palette](#3-global-light-color-palette)
4. [Global Spacing & Sizing System](#4-global-spacing--sizing-system)
5. [About Me Page](#5-about-me-page)
6. [Shared Header Component](#6-shared-header-component)
7. [Expertise Carousel (Homepage)](#7-expertise-carousel-homepage)
8. [Blog Page](#8-blog-page)
9. [Backend API & Database](#9-backend-api--database)
10. [Blog Authentication (Login & Sign Up)](#10-blog-authentication-login--sign-up)
11. [Seed Users](#11-seed-users)
12. [Blog Subtitle Update](#12-blog-subtitle-update)
13. [Resume Download (About Me)](#13-resume-download-about-me)
14. [Homepage Hero Full-Page Layout](#14-homepage-hero-full-page-layout)
15. [Global Visual Style Overhaul](#15-global-visual-style-overhaul)

---

## 1. Project Setup & Homepage

**What:** Scaffolded a React + Vite project and built the homepage with a hero section, expertise cards, contact section, and footer.

**Files created:**
- `package.json` — project dependencies and scripts
- `index.html` — HTML entry point
- `vite.config.js` — Vite configuration
- `src/main.jsx` — React entry point
- `src/App.jsx` — root component with routing
- `src/index.css` — global styles and CSS variables
- `src/pages/HomePage.jsx` — homepage component
- `src/pages/HomePage.css` — homepage styles
- `public/vite.svg` — favicon placeholder

---

## 2. GitHub Page

**What:** Created a dedicated GitHub page pulling info from the profile at https://github.com/ncoledavis. Displays avatar, stats (55 repos, 224+ contributions), pinned repositories, and activity summary. Added `react-router-dom` for client-side routing.

**Files created:**
- `src/pages/GitHubPage.jsx` — GitHub page component
- `src/pages/GitHubPage.css` — GitHub page styles

**Files modified:**
- `src/App.jsx` — added route for `/github`
- `package.json` — added `react-router-dom` dependency

---

## 3. Global Light Color Palette

**What:** Switched the entire site from a dark theme to a clean light palette with blue accent colors.

**Files modified:**
- `src/index.css` — updated `:root` CSS variables (backgrounds, text, borders, highlight)
- `src/pages/HomePage.css` — replaced hard-coded dark colors with variables
- `src/pages/GitHubPage.css` — replaced hard-coded dark colors with variables

---

## 4. Global Spacing & Sizing System

**What:** Added a full design token system to `:root` covering typography scale, spacing scale, max-widths, border radii, and shadows. Refactored all page CSS to use these tokens instead of magic numbers.

**Files modified:**
- `src/index.css` — added `--space-*`, `--text-*`, `--max-width-*`, `--radius-*`, `--shadow-*` variables
- `src/pages/HomePage.css` — refactored to use tokens
- `src/pages/GitHubPage.css` — refactored to use tokens

---

## 5. About Me Page

**What:** Created a full About Me page from resume content including professional summary, core competencies, technical skills, professional experience (rotating carousel + show-all list view), social media links (GitHub & LinkedIn), and education section.

**Files created:**
- `src/pages/AboutPage.jsx` — About Me page component with carousel state management
- `src/pages/AboutPage.css` — About Me page styles

**Files modified:**
- `src/App.jsx` — added route for `/about`
- `src/pages/HomePage.jsx` — removed inline about section, updated nav link to "About Me"

---

## 6. Shared Header Component

**What:** Extracted navigation into a single shared `Header` component used across all pages. Styled with a blue gradient background, sticky positioning, and active-page highlighting. Removed duplicate per-page nav code.

**Files created:**
- `src/components/Header.jsx` — shared header component
- `src/components/Header.css` — header styles (gradient, sticky, responsive)

**Files modified:**
- `src/App.jsx` — renders `<Header />` above routes
- `src/pages/HomePage.jsx` — removed inline header
- `src/pages/AboutPage.jsx` — removed inline header
- `src/pages/GitHubPage.jsx` — removed inline header
- `src/pages/HomePage.css` — removed nav-specific styles
- `src/pages/AboutPage.css` — removed nav-specific styles
- `src/pages/GitHubPage.css` — removed nav-specific styles

---

## 7. Expertise Carousel (Homepage)

**What:** Added a rotating carousel below the expertise grid on the homepage. Shows one expertise card at a time with prev/next arrows and dot indicators. Responsive — carousel shows on mobile, grid shows on desktop.

**Files modified:**
- `src/pages/HomePage.jsx` — added `useState`, carousel logic, and carousel JSX
- `src/pages/HomePage.css` — added carousel styles and responsive media queries

---

## 8. Blog Page

**What:** Created a blog page where users can write posts and leave comments. Initially used React state (no persistence).

**Files created:**
- `src/pages/BlogPage.jsx` — blog page component
- `src/pages/BlogPage.css` — blog page styles

**Files modified:**
- `src/App.jsx` — added route for `/blog`
- `src/components/Header.jsx` — added "Blog" to nav items

---

## 9. Backend API & Database

**What:** Built an Express API server with SQLite (via `better-sqlite3`) to persist blog posts and comments. The database auto-creates on first run and seeds a welcome post.

**Files created:**
- `server/package.json` — server dependencies (express, better-sqlite3, cors)
- `server/server.js` — Express API with CRUD routes for posts and comments
- `server/db.js` — SQLite database setup, schema creation, and seeding
- `.gitignore` — ignores `node_modules`, `dist`, and `server/blog.db`

**Files modified:**
- `src/pages/BlogPage.jsx` — refactored to fetch from API instead of local state

**API Endpoints:**
- `GET /api/posts` — all posts with comments
- `POST /api/posts` — create post (auth required)
- `DELETE /api/posts/:id` — delete post (auth required, owner only)
- `POST /api/posts/:id/comments` — add comment
- `DELETE /api/comments/:id` — delete comment (auth required, owner only)

---

## 10. Blog Authentication (Login & Sign Up)

**What:** Added user authentication to the blog with signup, login, JWT sessions, and inline form validation. Posts require login; the signup form validates username availability, email format, password strength (8+ chars, number, special char), and password confirmation — all with real-time red inline error flags on blur.

**Files created/modified:**
- `server/server.js` — added auth routes (`/api/auth/signup`, `/api/auth/login`, `/api/auth/me`, `/api/auth/check-username`), JWT middleware, bcrypt hashing
- `server/db.js` — added `users` table to schema
- `server/package.json` — added `bcryptjs` and `jsonwebtoken` dependencies
- `src/pages/BlogPage.jsx` — added auth modal (login/signup), token management via localStorage, inline field validation with `onBlur`, field error state
- `src/pages/BlogPage.css` — added modal, auth bar, field error, and inline validation styles

---

## 11. Seed Users

**What:** Created a seed script that inserts 40 example users into the database for testing purposes. All share the password `Password1!`.

**Files created:**
- `server/seed-users.js` — script to bulk-insert 40 users with hashed passwords

---

## 12. Blog Subtitle Update

**What:** Updated the blog page subtitle to read "A place to ask questions about me, work, hobbies, or other interests you have!" to better reflect the page's purpose.

**Files modified:**
- `src/pages/BlogPage.jsx` — changed subtitle text

---

## 13. Resume Download (About Me)

**What:** Added a resume download section to the About Me page between the Education section and the footer. Includes a download icon and button that serves the `.docx` resume file from the public folder.

**Files modified:**
- `src/pages/AboutPage.jsx` — added resume download section with SVG icon and download link
- `src/pages/AboutPage.css` — added resume section styles (dark gradient background, white button)

**Files created:**
- `public/Nathaniel-Cole-Davis-Resume.docx` — placeholder for the actual resume file

---

## 14. Homepage Hero Full-Page Layout

**What:** Made the homepage hero section fill the entire viewport and centered all content. Increased font sizes for the greeting, name, title, and description. Centered the CTA buttons. Reduced spacing between hero and expertise sections.

**Files modified:**
- `src/pages/HomePage.css` — set `min-height: 100vh`, expanded `max-width` to `xl`, scaled up typography, centered layout, tightened expertise padding

---

## 15. Global Visual Style Overhaul

**What:** Added depth, gradients, and layered visuals across all pages to eliminate the flat look. Established a global design language with gradient tokens, colored shadows, decorative radial orbs, card accent bars, and text gradients. Applied consistently to Home, About Me, GitHub, and Blog pages.

**Global tokens added to `src/index.css`:**
- `--gradient-hero` — page hero backgrounds (light blue → white → light purple)
- `--gradient-section` — alternating section backgrounds
- `--gradient-dark` — dark accent sections (navy → blue)
- `--gradient-accent` — button gradients
- `--gradient-text` — heading text gradient (dark → navy → blue)
- `--gradient-card-accent` — card top bar (blue → purple)
- `--color-highlight-dark`, `--color-purple` — additional accent colors
- `--shadow-blue`, `--shadow-blue-lg` — blue-tinted elevation shadows
- Global `.btn`, `.btn-primary`, `.btn-outline`, `.section-title`, `.container`, `.footer` styles

**Files modified:**
- `src/index.css` — added gradient/shadow tokens, moved button and layout styles to global scope
- `src/pages/HomePage.css` — hero gradient bg, radial orbs, text gradient on name, card accent bars, blue shadows on hover, dark gradient contact section
- `src/pages/AboutPage.css` — hero gradient bg, text gradient on heading, gradient section dividers, skill tag gradients, carousel card accent bars, social card hover effects, dark gradient resume section
- `src/pages/GitHubPage.css` — hero gradient bg, avatar blue shadow, text gradient on name and stats, card accent bars, dark gradient activity section
- `src/pages/BlogPage.css` — hero gradient bg, text gradient on heading, backdrop-blur modal, focus glow on inputs, post card accent bars, gradient post section background

---

## Running Locally

**Quick start (single command):**
```bash
./start.sh
```

This will install all dependencies (if needed) and start both the frontend and API server together.

**Or manually:**
```bash
# Install everything
npm run setup

# Start both servers
npm run dev
```

**Individual commands:**
```bash
npm run dev:client   # Frontend only (http://localhost:5173)
npm run dev:server   # API only (http://localhost:3001)
npm run build        # Production build
npm run start        # Production preview + API
```

The frontend runs on `http://localhost:5173` and the API on `http://localhost:3001`.

---

## Tech Stack

- **Frontend:** React 18, Vite, React Router, CSS (custom properties)
- **Backend:** Node.js, Express, better-sqlite3
- **Auth:** bcryptjs, jsonwebtoken (JWT)
- **Database:** SQLite (file-based, zero config)
