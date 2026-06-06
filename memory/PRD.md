# Ramyadevi Vijaykumar — Portfolio Website

## Original Problem Statement
Senior Front-End Architect portfolio for Ramyadevi Vijaykumar, based on her resume (Resume_CVIndia.pdf) and a 15-slide structure including:
Intro, About, 3 case studies (Solera Intelligence Center Dashboard, Enhanced Messaging Chat App, State Street Trading Dashboard), Design Systems, Leadership, AI & Automation, Closing/Why GOC.
Title positioned as "Product Design & UI Engineering Portfolio" — NOT "UX Designer Portfolio".

## User Choices (verbatim)
- Design: Editorial & elegant — serif typography, soft warm tones, calm and confident
- Portfolio title: "Product Design & UI Engineering Portfolio"
- Case study visuals: Abstract/generated UI mockup visuals (sourced via design agent)
- Contact: Functional contact form (saves to MongoDB) + visible email/phone/LinkedIn/GitHub
- Extras: Downloadable resume PDF button

## Personas
- **Hiring managers / Engineering Directors** evaluating senior front-end leadership for enterprise dashboards & design systems
- **Recruiters** scanning credentials, experience timeline, case studies
- **Cross-functional collaborators** (PMs, designers) assessing breadth

## Architecture
- **Backend**: FastAPI (`/app/backend/server.py`) on port 8001
  - `GET /api/` — root
  - `POST /api/contact` — save contact form message (validated email)
  - `GET /api/contact` — list messages (owner-only viewing)
  - `GET /api/profile` — static identity payload
  - MongoDB collection: `contact_messages`
- **Frontend**: React 19 + Tailwind 3, custom editorial design system
  - Fonts: Cormorant Garamond (display serif) + Outfit (body) + JetBrains Mono (overline)
  - Icons: `@phosphor-icons/react`
  - Toast: `sonner`
  - Single-page scroll layout with anchor nav and IntersectionObserver-based reveals

## Implementation Status (✓ = done)

### Implemented (Dec 2025 — initial build)
- ✓ Editorial design system: warm bone palette (#F7F5F0), olive (#4A5240), clay (#8C7A6B), serif/sans pairing, grain texture overlay
- ✓ Hero with massive serif name, chips, dual CTAs, marquee strip
- ✓ About section with narrative + 4 stat tiles + experience timeline (6 roles)
- ✓ Case Study 1: Solera Intelligence Center Dashboard (Problem · Approach · Solution · Impact)
- ✓ Case Study 2: Enhanced Messaging Chat Application
- ✓ Case Study 3: State Street Trading Dashboards
- ✓ Design Systems section (5 pillars + editorial quote tile)
- ✓ Leadership section (collaborate-with + practices columns)
- ✓ AI & Automation section (dark theme, 4 points)
- ✓ Closing "Why GOC" + Contact (form + 5 contact links)
- ✓ Footer with sections / elsewhere / resume download
- ✓ Resume PDF download (`/Ramyadevi_Vijaykumar_Resume.pdf`)
- ✓ Functional contact form persisted to MongoDB (verified via curl)
- ✓ data-testid on every interactive element
- ✓ Responsive (mobile nav drawer, grid collapses gracefully)

## Backlog (P0 → P2)

### P1 — high value
- Admin/owner-only view of contact messages (currently `GET /api/contact` is open; add token gate)
- SEO: structured data (Person schema), Open Graph image, sitemap
- Case study deep-dive pages (currently embedded in single-page scroll)

### P2 — nice to have
- Subtle Lenis smooth-scroll for premium momentum
- Lightbox / before-after for case study imagery
- Blog/articles section
- Analytics dashboard for portfolio (page views, resume downloads)
- Light/dark theme toggle (currently light editorial only)

## Test Credentials
N/A — no auth in this portfolio.
Contact messages are stored in MongoDB collection `contact_messages` and can be inspected via `GET /api/contact`.

## Next Action Items
1. Decide on admin gating for `/api/contact` listing
2. Optionally provide real case study screenshots to replace abstract imagery
3. Consider deploying and connecting a custom domain
