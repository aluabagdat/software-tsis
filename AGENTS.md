# AGENTS.md

Guidelines and constraints for engineers and AI assistants working on this portfolio repository.

## Project Scope
- Static personal portfolio website for **Bagdat Alua** (KBTU, SITE, Information Systems, Year 3).
- Public pages: `index.html`, `education.html`, `subjects.html`, `projects.html`, `hobbies.html`.
- Public static assets: `css/styles.css`, `js/i18n.js`, `js/main.js`, `i18n/*.json`, `assets/avatar.svg`.
- Deployment output: `deploy-htdocs/` mirrors only the public static files required for InfinityFree `htdocs/`.
- AI Studio preview files (`package.json`, `vite.config.ts`, `tsconfig.json`, `src/`, `metadata.json`, `.env.example`) exist solely for the preview container environment; do **not** delete them and do **not** mix them into `deploy-htdocs/`.

## Technical Constraints
- **Static hosting only**: Must run cleanly on InfinityFree (`htdocs/`) using plain HTML5, CSS3, and Vanilla ES5/ES6-compatible JavaScript.
- **No frameworks or runtime dependencies in public site**: Do not introduce React, Tailwind, jQuery, backend servers, databases, build-dependent imports, forms, authentication, or API keys into the portfolio pages.
- **Relative paths**: Keep all internal links and asset references relative (`css/styles.css`, `js/i18n.js`, `i18n/kk.json`, `assets/avatar.svg`) so the site works at a domain root or subfolder.
- **Visual identity**: Preserve the soft-pink palette (`#fff5f9`, `#ffffff`, `#ffe4ef`, `#f9a8c9`, `#c2185b`, `#3b1a2b`, `#7a4a62`), typography stack, rounded card radii, and `assets/avatar.svg` unless the owner explicitly requests visual changes.

## Coding Conventions
- **HTML**:
  - Maintain semantic landmarks (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`) and valid heading hierarchy (`h1` -> `h2` -> `h3`).
  - Always include readable default English text inside `data-i18n` elements and valid `<meta>` `content` values so pages work without JavaScript.
  - Keep `aria-label` / `aria-labelledby` attributes unique and descriptive.
- **CSS (`css/styles.css`)**:
  - Use CSS custom properties defined in `:root`.
  - Keep WCAG AA contrast (`>= 4.5:1`) and visible `:focus-visible` outlines.
  - Gate all animations, transitions, and hover `translateY` transforms behind `@media (prefers-reduced-motion: no-preference)` and keep `@media (prefers-reduced-motion: reduce)` free of movement.
- **JavaScript (`js/i18n.js`, `js/main.js`)**:
  - Wrap logic in IIFEs with `"use strict"`.
  - Avoid `innerHTML` with untrusted data; render translated strings via `textContent` / `setAttribute`.
  - Wrap `localStorage` and `sessionStorage` access in `try/catch`.
  - Validate fetched JSON dictionaries (`isValidDictionary`), enforce request timeouts, and synchronize `document.documentElement.lang` and active switcher buttons with the rendered language.
- **i18n (`i18n/*.json`)**:
  - Keep identical key sets across `en.json`, `kk.json`, `ru.json`, `tr.json`, and `ko.json`, plus `EN_FALLBACK` in `js/i18n.js`.
  - Do not leave `TODO` placeholders, empty strings, or unused keys.
  - Preserve official brand/project names (`KBTU`, `SITE`, `SmartDorm`, `Tumar Orchestra`, `Avanto`) as agreed with the site owner.

## Privacy Rules
- **Never** add phone numbers, street addresses, email addresses, grades, student IDs, passports, or private documents anywhere in public files or `i18n/*.json`.
- **Never** add analytics scripts, tracking pixels, contact forms, or third-party cookies.
- Keep `footer.privacy` accurate in all 5 languages so it truthfully reflects `localStorage`/`sessionStorage` usage and the absence of data collection.
- **Never** commit or deploy `.env` files or secrets; keep `deploy-htdocs/` free of `.env*`, `README.md`, `AGENTS.md`, `package.json`, `node_modules/`, and `src/`.

## Testing Commands
Run from the repository root:

```bash
# 1. Verify JavaScript syntax
node --check js/i18n.js && node --check js/main.js

# 2. Verify JSON syntax, 5-language key parity, non-empty values, and HTML/JS key usage
node -e '
const fs = require("fs");
const langs = ["en", "kk", "ru", "tr", "ko"];
const flatten = (o, p = "") => Object.entries(o).flatMap(([k, v]) => {
  const key = p ? `${p}.${k}` : k;
  return v && typeof v === "object" ? flatten(v, key) : [[key, v]];
});
const dicts = Object.fromEntries(langs.map(l => [l, Object.fromEntries(flatten(JSON.parse(fs.readFileSync(`i18n/${l}.json`, "utf8"))))]));
const enKeys = Object.keys(dicts.en);
for (const l of langs) {
  const ks = Object.keys(dicts[l]);
  const missing = enKeys.filter(k => !(k in dicts[l]));
  const extra = ks.filter(k => !(k in dicts.en));
  const empty = ks.filter(k => !String(dicts[l][k]).trim());
  console.log(l, { count: ks.length, missing, extra, empty });
  if (missing.length || extra.length || empty.length) process.exitCode = 1;
}
'

# 3. Verify AI Studio preview build (optional in preview environment)
npm run build && npm run lint
```

## Acceptance Criteria
- All 5 HTML files pass valid structure, contain non-empty English default text and metadata, and load cleanly over HTTP.
- All 5 `i18n/*.json` files and `EN_FALLBACK` share exact key parity with zero unused or empty keys.
- `js/i18n.js` handles timeouts, malformed JSON, and offline fallback without blank pages or mismatched `<html lang>`.
- `prefers-reduced-motion: reduce` disables animations, transitions, and hover lift transforms.
- `deploy-htdocs/` contains only `index.html`, `education.html`, `subjects.html`, `projects.html`, `hobbies.html`, `css/`, `js/`, `i18n/`, and `assets/`.

## Instructions for Future AI-Assisted Development
1. Read `README.md`, `AGENTS.md`, and the relevant files (`js/i18n.js`, `i18n/*.json`, `css/styles.css`, `*.html`) before editing.
2. Do not invent achievements, links, dates, or personal facts not explicitly provided by the site owner.
3. Whenever modifying root static files (`*.html`, `css/`, `js/`, `i18n/`, `assets/`), sync `deploy-htdocs/` so the deployment directory stays identical to the root static site.
4. Never report manual browser, mobile, accessibility, or live hosting checks as passed unless actually executed and observed.
