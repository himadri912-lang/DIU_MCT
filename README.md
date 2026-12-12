# DIU MCT — Creative Technology & Innovation Hub

A complete, responsive, multi-page university department portal for the **Department of Multimedia and Creative Technology (MCT)**, **Daffodil International University (DIU)**, Bangladesh.

## Design System
- **Visual Identity:** Editorial, Apple-inspired asymmetrical layouts with subtle borders and generous whitespace.
- **Official DIU Logo Theme Palette:**
  - **DIU Royal & Navy Blue:** `#003366` / `#004E92` / `#0072BC`
  - **DIU Logo Green:** `#00A651` / `#34D399` (with `#E61E2A` emblem accent)
  - **Clean White & Ice Blue:** `#F8FAFC` / `#E3F2FA`
- **Typography:** Space Grotesk + Plus Jakarta Sans (headings), Inter (body), Hind Siliguri & Noto Sans Bengali (Bangla mode).

## Multi-Page Architecture (11 Pages)
1. `index.html` — Home (Hero, Department Intro, Academic Highlights, 8 Creative Disciplines, Labs Preview, Student Showcase, Latest News, Events, CTA)
2. `about.html` — History, Vision, Mission, Educational Philosophy & Highlights
3. `academics.html` — Verified B.Sc. in MCT (4 Years, 12 Semesters, 147 Credits), Curriculum Table, Outcomes, Careers & Admission Eligibility
4. `faculty.html` — Authentic DIU MCT Faculty Directory (12 verified faculty profiles with local photos & official DIU profile links, live search & role filters)
5. `labs.html` — All 7 Official Studio Laboratories with authentic DIU lab photographs and hardware specifications
6. `showcase.html` — Filterable Student Showcase Gallery across 7 disciplines + accessible Lightbox viewer
7. `events.html` — Filterable Workshops, Seminars, Exhibitions & Competitions (clearly labeled sample listings)
8. `news.html` — Editorial News with search, category filters, and interactive Article Viewer modal
9. `notices.html` — Searchable & filterable Notice Board linked to the official DIU MCT Notice Archive
10. `resources.html` — Official DIU Portals (BLC, Student Portal, Digital Library, Skill.jobs) & creative software tools
11. `contact.html` — Verified DIU MCT contact info, Google Maps embed, and validated Contact Form

## Implemented Interactive Features
- **Sticky Navigation & Mobile Drawer** with active page indicators and Global Site Search modal.
- **Dark / Light Mode** persisted across all pages via `localStorage`.
- **English / বাংলা (Bangla) Language Switcher** persisted across all pages via `localStorage` with Bengali webfont switching.
- **MCT Assistant (Floating Chatbot)** on every page with suggested questions, session history, knowledge-based DIU MCT responses, and an API-ready hook (`window.MCT_CHAT_API_ENDPOINT`) for connecting a backend LLM endpoint later without exposing keys in frontend code.
- **GSAP + IntersectionObserver Motion** with animated statistics counters and `prefers-reduced-motion` accessibility support.
- **49 Verified Unique Local Images** (official DIU faculty portraits, official DIU lab WebP photos, and curated Creative Commons photography) with automatic SVG fallback (`assets/images/fallback.svg`).

## Running Locally
Because this is a pure HTML5 / CSS3 / Vanilla JS multi-page website, you can run it with any static server:

```powershell
# Using Python (recommended)
cd C:\Users\secra\Downloads\himadri\mct-department-website
python -m http.server 8080
```
Then open `http://localhost:8080/index.html` in your browser. You can also open `index.html` directly or use VS Code Live Server.

## External API Credentials Note
- **MCT Assistant Chatbot** runs out-of-the-box with a local DIU MCT knowledge base (no API key required). To connect a live AI model (such as Gemini), create a backend proxy endpoint and set `window.MCT_CHAT_API_ENDPOINT = '/api/chat'` in `js/chatbot.js` so no API key is ever exposed in browser code.
- **Contact Form** validates inputs client-side and shows a demonstration confirmation; connect a form backend (e.g., Formspree or university server endpoint) for live email delivery.
