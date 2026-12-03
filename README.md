# portfolio_01

A static, single-page portfolio for Aditya Bahuguna, second-year B.Tech CSE student at UPES, Dehradun. Built with plain HTML, CSS and JavaScript. No framework, no build step, no backend.

**Live site:** https://zeditya.github.io/portfolio_01/

## Run it

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or open `index.html` directly in a browser.

## What is here

- `index.html` — the whole page
- `assets/` — local fonts, avatar, favicon, stylesheet and JavaScript
- `PROGRESS.md` — project status, design decisions, file map and handoff notes
- `submission/Aditya_Bahuguna_AI_Chat_History.pdf` — AI collaboration log prepared for the university submission
- `submission/chat_history.html` — editable source for that PDF
- `tools/build_chat_pdf.py` — regenerates the PDF

## Regenerate the PDF

```bash
pip install weasyprint
python3 tools/build_chat_pdf.py
```

## Links

- GitHub: https://github.com/zeditya
- Playable game: https://zeditya.github.io/hue-massacre/
- Email: adityabahuguna098@gmail.com

Built by hand in Dehradun. No template, no page builder.
