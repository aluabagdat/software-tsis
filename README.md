# Bagdat Alua — Personal Portfolio

## Project Overview
A static, multi-page personal portfolio website for Bagdat Alua, a third-year Information Systems student at the Kazakh-British Technical University (KBTU), School of Information Technology and Engineering (SITE). Built with plain HTML, CSS, and Vanilla JavaScript so it can run directly on static shared hosting such as InfinityFree (`htdocs/`) with no build step, backend, database, or login system.

## Features
- **Five static pages**:
  - `index.html` — Home introduction, hero avatar, language selector, and section overview cards.
  - `education.html` — University, faculty, major, year of study, previous school, and future plans.
  - `subjects.html` — Completed coursework (`IT Audit`, `Gamification`, `Turkish`, `Web Development`) and personal notes.
  - `projects.html` — Overview of this portfolio website and the `SmartDorm` team project.
  - `hobbies.html` — Extracurricular leadership (`Tumar Orchestra`), achievements (`Best Student of Asia 2026`, `Avanto`, `Tchaikovsky`), and hobbies.
- **Multilingual support (5 languages)**: Kazakh (`kk`), Russian (`ru`), English (`en`), Turkish (`tr`), and Korean (`ko`).
- **Progressive enhancement & graceful fallback**: Default English HTML content and page metadata are embedded in every HTML file so pages remain readable even if JavaScript is disabled or translation JSON requests fail or time out.
- **Responsive soft-pink UI**: Single CSS stylesheet (`css/styles.css`) supporting viewports from `360px` to `1920px`, keyboard focus indicators, skip link, and `prefers-reduced-motion` support.

## Architecture
- **No runtime framework or bundler required for production**: All five pages load `css/styles.css`, `js/i18n.js`, and `js/main.js` directly.
- **Client-side i18n engine (`js/i18n.js`)**:
  - Reads the saved language code from `localStorage` (`portfolio_lang`).
  - Fetches `i18n/<code>.json` with a 5-second timeout (`AbortController`), validates the JSON structure, and caches dictionaries in memory and `sessionStorage` (`portfolio_i18n_dict_<code>`) to prevent English flicker on subsequent page transitions.
  - Falls back cleanly to built-in `EN_FALLBACK` and synchronizes `document.documentElement.lang` and switcher `aria-pressed` states if a translation fetch fails.
- **UI behaviors (`js/main.js`)**:
  - Accessible mobile navigation drawer toggle (`Escape` key support and desktop-resize reset).
  - Staggered scroll-reveal observer (`IntersectionObserver`) with `try/catch` fallback and automatic deactivation when `prefers-reduced-motion: reduce` is active.
- **AI Studio preview scaffold**: `package.json`, `vite.config.ts`, `tsconfig.json`, `src/`, `.env.example`, and `metadata.json` remain in the workspace root solely for the local AI Studio Vite preview/build environment and are excluded from `deploy-htdocs/`.

## Directory Structure
```text
.
├── assets/
│   └── avatar.svg          # Custom geometric portrait avatar (unchanged)
├── css/
│   └── styles.css          # Soft-pink responsive stylesheet & reduced-motion rules
├── deploy-htdocs/          # Clean static bundle ready for InfinityFree htdocs/
│   ├── assets/
│   ├── css/
│   ├── i18n/
│   ├── js/
│   ├── index.html
│   ├── education.html
│   ├── subjects.html
│   ├── projects.html
│   └── hobbies.html
├── i18n/
│   ├── en.json             # English translations
│   ├── kk.json             # Kazakh translations
│   ├── ko.json             # Korean translations
│   ├── ru.json             # Russian translations
│   └── tr.json             # Turkish translations
├── js/
│   ├── i18n.js             # Translation loader, timeout/validation, storage cache
│   └── main.js             # Mobile navigation & scroll-reveal behavior
├── index.html
├── education.html
├── subjects.html
├── projects.html
├── hobbies.html
├── AGENTS.md               # Engineering rules & instructions for AI-assisted edits
└── README.md               # Project documentation
```

## Local Testing Instructions
Because browsers block `fetch("i18n/*.json")` over `file://` URLs due to CORS restrictions, serve the static files over a local HTTP server:

```bash
# Option 1: From the clean deployment folder using Python
python3 -m http.server 8080 --directory deploy-htdocs

# Option 2: Using Node.js (npx)
npx --yes serve deploy-htdocs -l 8080
```

Then open `http://localhost:8080` in a browser.

Syntax and translation parity checks:
```bash
node --check js/i18n.js && node --check js/main.js
```

## InfinityFree Deployment Instructions
1. Open the `deploy-htdocs/` directory in this project (or export/zip its contents). Do **not** upload `package.json`, `node_modules/`, `src/`, `vite.config.ts`, `.env.example`, `README.md`, or `AGENTS.md`.
2. Log into your InfinityFree Client Area -> **Control Panel** -> **Online File Manager** (or connect via FTP/FileZilla using your InfinityFree FTP credentials).
3. Open the `htdocs/` directory of your domain/subdomain.
4. Upload all files and folders from inside `deploy-htdocs/` directly into `htdocs/` so `htdocs/index.html`, `htdocs/css/styles.css`, `htdocs/js/i18n.js`, `htdocs/i18n/*.json`, and `htdocs/assets/avatar.svg` sit at the root of `htdocs/`.
5. Visit your site URL over HTTPS and verify all 5 pages, language switching, and the Telegram link.

## Language Support
Supported languages are configured in `js/i18n.js` (`I18N_CONFIG.languages`):
- `kk` — Қазақша (`i18n/kk.json`)
- `ru` — Русский (`i18n/ru.json`)
- `en` — English (`i18n/en.json`)
- `tr` — Türkçe (`i18n/tr.json`)
- `ko` — 한국어 (`i18n/ko.json`)

To add a new language:
1. Create `i18n/<code>.json` with the exact key structure of `i18n/en.json`.
2. Add one `{ code, label, nativeName, file }` entry to `I18N_CONFIG.languages` in `js/i18n.js`.
3. Refresh `deploy-htdocs/` with the updated files.

## Privacy
- No forms, login, cookies, analytics, third-party trackers, or backend data collection exist on this website.
- No phone number, physical address, email address, grades, ID numbers, or personal documents are published.
- Browser storage (`localStorage` key `portfolio_lang` and `sessionStorage` keys `portfolio_i18n_dict_*`) is used strictly locally in the visitor's browser to remember language preference and cache translation dictionaries.

## Limitations
- Language switching relies on client-side JavaScript (`fetch`) over HTTP(S). Opening HTML files directly via `file://` may block JSON loading in browsers, in which case pages fall back to English HTML defaults.
- No server-side routing or server-rendered localized HTML exists; search engine crawlers that do not execute JavaScript will index the default English HTML content and metadata.
- Translation updates require manually keeping `i18n/*.json`, `EN_FALLBACK` in `js/i18n.js`, and default English HTML text aligned.

## Asset Credits
- `assets/avatar.svg`: Custom inline geometric SVG portrait illustration created specifically for this portfolio website.
- All UI icons (menu toggle and Telegram paper-plane icon) are inline SVGs embedded directly in the HTML pages.
- No external CSS frameworks, external font CDNs, third-party icon packs, or stock images are included in the static deployment bundle.
