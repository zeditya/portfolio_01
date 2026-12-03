# PROGRESS.md — portfolio_01

**Last updated:** 3 December 2026
**Owner:** Aditya Bahuguna (`github.com/zeditya`)
**Status:** Complete and deployed at https://zeditya.github.io/portfolio_01/

---

## 1. Read this first

This is a static, single-page portfolio for a university submission. It was built from an empty repository with plain HTML, CSS and JavaScript. There is no build step, no framework, no package manager and no backend.

To see it:

```bash
cd portfolio_01
python3 -m http.server 8000
# open http://localhost:8000 in a browser
```

You can also open `index.html` directly in a browser. Everything works from relative paths. The only live clock uses the browser's `Intl` API with the `Asia/Kolkata` time zone.

If you are continuing this project, read sections 3, 5 and 6 next. They tell you what exists, what is deliberately absent, and what is left to do.

---

## 2. What the site is

A portfolio for Aditya Bahuguna, a second-year B.Tech CSE student at UPES, Dehradun. The page has five sections:

1. **Hero** — name, course, one-line point of view, a terminal panel showing current focus, and a link to the playable game.
2. **Selected work** — four featured projects with hand-drawn CSS/SVG artwork, plus a compact GitHub repo index.
3. **The workbench** — stack table with honest status labels and three working principles taken from the GitHub README.
4. **Field notes** — short about text, a polaroid of the real GitHub avatar (a cat with headphones), and four quick facts.
5. **Contact** — direct email, a copy button, and three social links. No form, because there is no backend.

The design direction is an **engineer's field log**: near-black surfaces, cyan annotations, monospace labels, oversized sans type, and an editorial serif italic for the human sentences. The intent is to look designed by a person, not assembled from a AI template.

---

## 3. File map

| Path | What it is |
|---|---|
| `index.html` | The entire page. Semantic HTML, inline SVG icon sprite, inline project artwork. |
| `assets/css/style.css` | All styling. Design tokens at the top, then components, then responsive rules. |
| `assets/js/main.js` | Header state, scroll progress, mobile menu, active nav, IST clock, copy button, custom cursor, scroll reveals. |
| `assets/fonts/*.woff2` | Self-hosted Space Grotesk, Instrument Serif and JetBrains Mono. No Google Fonts request at runtime. |
| `assets/avatar.jpg` | The real avatar downloaded from `github.com/zeditya`. Used in the about polaroid. |
| `assets/favicon.svg` | Hand-written SVG monogram. |
| `submission/Aditya_Bahuguna_AI_Chat_History.pdf` | The AI collaboration log prepared for the submission. |
| `submission/chat_history.html` | Source for the PDF. Edit this, then re-render with the script below. |
| `submission/preview-hero.jpg` | Desktop screenshot used in the PDF cover. |
| `submission/preview-work.jpg` | Desktop screenshot of the work section used in the PDF. |
| `tools/build_chat_pdf.py` | Renders `submission/chat_history.html` to PDF with WeasyPrint. |
| `PROGRESS.md` | This file. |

---

## 4. Design system

### Colour

| Token | Value | Use |
|---|---|---|
| `--bg` | `#070b11` | Page background |
| `--panel` | `#0c131c` | Cards and panels |
| `--ink` | `#e8eef6` | Primary text |
| `--muted` | `#93a2b4` | Body copy |
| `--dim` | `#64748b` | Labels and metadata |
| `--accent` | `#5eead4` | Cyan annotation colour |
| `--amber` | `#f8c37a` | In-progress state |
| `--pink` | `#f472b6` | Hue art and blocked route |

### Type

- **Display / body:** Space Grotesk (400, 500, 600, 700)
- **Editorial accents:** Instrument Serif, italic
- **Labels / terminal / code:** JetBrains Mono (400, 500)

All fonts are local files under `assets/fonts/`. Do not replace them with a CDN link; offline reliability is part of the design.

### Layout

- Container max width: 1200px plus page padding.
- Work grid: 12 columns. Featured cards use 7/5 and 5/7 spans. Below 980px, one column.
- Breakpoints: 1120, 980, 900, 760, 480.
- Section rhythm: `clamp(88px, 11vw, 148px)` vertical padding.
- Cards use sharp corners (4px radius) and hairline borders, not drop-shadow-heavy cards.

---

## 5. What is finished

- [x] Semantic HTML for all five sections
- [x] Responsive layout tested at 360, 390, 768, 1024 and 1440px
- [x] No horizontal overflow at any tested width
- [x] Mobile full-screen menu with Escape close, focus trap and focus return
- [x] No-JS navigation fallback in `<noscript>`
- [x] Active nav highlighting on scroll
- [x] Fixed header with blur and a 1px scroll-progress line
- [x] Live IST clock in two places
- [x] Copy-email button with clipboard fallback and screen-reader status
- [x] Custom cursor on fine pointers, disabled for reduced motion
- [x] Scroll reveals, disabled for reduced motion
- [x] Skip link, visible focus states, alt text, `aria-label`s
- [x] Four custom project artworks built with CSS and inline SVG
- [x] Compact GitHub repo index with four additional repos
- [x] Content checked against the real GitHub profile and READMEs
- [x] Self-hosted fonts and favicon
- [x] Submission PDF with source file and regeneration script
- [x] Console checked: no JavaScript errors, no failed requests

---

## 6. What is deliberately not here

- **No contact form.** There is no backend, so a form would be fake. Use the `mailto:` link.
- **No framework or bundler.** The submission should open with a double-click.
- **No live GitHub API call.** Numbers such as "17 public repositories" are static by design. This is a submission, not a dashboard.
- **No light theme.** The dark field-log identity is intentional.
- **No stock images.** The only photograph is Aditya's own GitHub avatar.
- **No invented metrics.** DSA progress is not shown as a number because the repo's generated README currently reports zero solved. It says "in progress" instead.

---

## 6a. Google discoverability

The site is public, but Google does not index a new page instantly. `robots.txt`, `sitemap.xml` and a canonical URL are included to help. To request indexing:

1. Open Google Search Console and add a URL prefix property: `https://zeditya.github.io/portfolio_01/`.
2. Verify ownership with the HTML file method: download the file Google gives you, commit it to this repo root, push, then click Verify.
3. Submit `https://zeditya.github.io/portfolio_01/sitemap.xml` under Sitemaps.
4. Paste the homepage URL into the URL inspection bar and click Request indexing.
5. Check later with `site:zeditya.github.io/portfolio_01` in Google.

Indexing can take days or weeks. Linking the live site from the GitHub profile README or LinkedIn will help Google discover it sooner.

## 7. Next steps if this continues

1. **Deployment is done.** The site is live at `https://zeditya.github.io/portfolio_01/` from the `main` branch, root folder. If the repo is moved, re-enable Pages under Settings → Pages and check the live URL on a phone.
2. **Add a real résumé link** if one is made before the submission. There is intentionally no placeholder button.
3. **Update the year or status** if the semester changes. The facts that may need editing are in `index.html`: `second-year`, `third semester`, `17 public repositories` and the footer year.
4. **Regenerate the screenshots** if the design changes, then re-render the PDF. The preview images live in `submission/`.
5. **Optional:** add a `200px` OG image based on `preview-hero.jpg` and reference it in the `<head>` meta tags. The current OG image is the avatar.

---

## 8. Content source of truth

Everything on the page came from one of these places:

- GitHub profile: `https://github.com/zeditya`
- Repo list: `https://github.com/zeditya?tab=repositories`
- Hue Massacre README and playable build: `https://zeditya.github.io/hue-massacre/`
- Warehouse planner README: `https://github.com/zeditya/Robot_warehouse_planner`
- Food court app source: `https://github.com/zeditya/Food_court_management_system`
- DSA tracker README: `https://github.com/zeditya/Dsa-cpp`
- Odin Rails README: `https://github.com/zeditya/Odin_RubyOnRails`
- Email, LinkedIn and X links: profile README on `github.com/zeditya/zeditya`

If any of these change, update `index.html` and then the PDF source.

---

## 9. Regenerating the chat-history PDF

The PDF is generated from HTML, not typed into a PDF editor.

```bash
pip install weasyprint
python3 tools/build_chat_pdf.py
```

This reads `submission/chat_history.html` and writes
`submission/Aditya_Bahuguna_AI_Chat_History.pdf`.

When editing the transcript, keep the user's messages in lowercase with no punctuation. That is a deliberate formatting rule in the document, and it is also what the professor was shown in the conversation.

---

## 10. Changelog

### 3 December 2026 — deployment

- Pushed the full project to `github.com/zeditya/portfolio_01`.
- Enabled GitHub Pages on `main` / root.
- Live URL: https://zeditya.github.io/portfolio_01/
- Submission PDF: https://zeditya.github.io/portfolio_01/submission/Aditya_Bahuguna_AI_Chat_History.pdf

### 3 December 2026 — final QA

- Re-tested all breakpoints and anchor offsets.
- Verified copy-email, menu close, clipboard fallback and no console errors.
- Replaced the polaroid tape styling after it read as a floating UI box.
- Fixed a missing space in the mobile about heading.
- Fixed a label collision in the Hue Massacre artwork on small screens.
- Made the mobile menu an opaque surface after a backdrop-filter compositing issue showed the hero through it.
- Added the no-JS navigation fallback.
- Generated the submission PDF and this progress file.

### 1 December 2026 — submission material

- Built the chat-history PDF structure, cover, context page and session transcript.
- Added the final screenshots to the PDF.

### 29 November 2026 — responsive and handoff

- Mobile menu, single-column work grid, two-column spec strip.
- Added `PROGRESS.md`, copy-email button and final contact polish.

### 27 November 2026 — content corrections

- Corrected project tech: Tkinter and MongoDB for the food app, C++17 and Floyd–Warshall for the warehouse planner.
- Added the repo index and honest status labels.

### 25 November 2026 — visual build

- Built the hero terminal and the four custom project artworks.
- Added the local avatar and the polaroid treatment.

### 24 November 2026 — first brief

- Agreed the five-section structure and the field-log visual direction.
- Created the page skeleton.

---

## 11. Handoff prompt

If another person or an AI picks this up, give them this:

> Continue the static portfolio in this folder. Read PROGRESS.md first. Do not add a framework or a build step. Do not invent project metrics. Keep the dark field-log design and the self-hosted fonts. Current state is complete and deployed at https://zeditya.github.io/portfolio_01/. The next task would be a content update from the source of truth in section 8. If the design changes, regenerate the screenshots and the PDF with tools/build_chat_pdf.py.

---

Built by hand in Dehradun. No template, no page builder.
