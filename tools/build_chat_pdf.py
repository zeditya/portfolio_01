#!/usr/bin/env python3
"""Render the AI collaboration log HTML into the submission PDF.

Requires: pip install weasyprint
Usage:    python3 tools/build_chat_pdf.py
"""
from pathlib import Path
from weasyprint import HTML

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "submission" / "chat_history.html"
OUTPUT = ROOT / "submission" / "Aditya_Bahuguna_AI_Chat_History.pdf"

document = HTML(filename=str(SOURCE)).render()
document.write_pdf(str(OUTPUT))
print(f"Wrote {OUTPUT.relative_to(ROOT)}")
print(f"Pages: {len(document.pages)}")
