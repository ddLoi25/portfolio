"""Builds Dennis Damalerio's EA portfolio PDF.
Matches the live site's palette and typography so the deck and the website
read as one brand. Output: Dennis_Damalerio_EA_Portfolio.pdf
"""
from reportlab.pdfgen import canvas
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import ImageReader
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
import os

HERE = os.path.dirname(os.path.abspath(__file__))
FONTS = os.path.join(HERE, "fonts")
PORTRAIT = os.path.join(HERE, "..", "public", "assets", "portrait.png")
OUT = os.path.join(HERE, "Dennis_Damalerio_EA_Portfolio.pdf")

for name, file in [
    ("Playfair", "Playfair-400.ttf"),
    ("Playfair-Bd", "Playfair-700.ttf"),
    ("Playfair-Blk", "Playfair-900.ttf"),
    ("Serif", "SourceSerif-400.ttf"),
    ("Serif-Bd", "SourceSerif-600.ttf"),
    ("Mono", "IBMPlexMono-Regular.ttf"),
    ("Mono-Bd", "IBMPlexMono-SemiBold.ttf"),
]:
    pdfmetrics.registerFont(TTFont(name, os.path.join(FONTS, file)))

W, H = A4
INK = (0x1D / 255, 0x1B / 255, 0x18 / 255)
NAVY = (0x22 / 255, 0x30 / 255, 0x3E / 255)
CREAM = (0xE9 / 255, 0xE4 / 255, 0xD7 / 255)
OFFWHITE = (0xF4 / 255, 0xF1 / 255, 0xE8 / 255)
STEEL = (0x44 / 255, 0x63 / 255, 0x7E / 255)
LIGHTBLUE = (0x8F / 255, 0xA7 / 255, 0xBC / 255)
MUTED = (0x5E / 255, 0x64 / 255, 0x6A / 255)

M = 58  # page margin

c = canvas.Canvas(OUT, pagesize=A4)
c.setTitle("Dennis Damalerio: Executive Assistant Portfolio")
c.setAuthor("Dennis Damalerio")
c.setSubject("AI-Fluent Executive Assistant")


def wrap(text, font, size, maxw):
    lines, cur = [], ""
    for word in text.split():
        trial = (cur + " " + word).strip()
        if c.stringWidth(trial, font, size) <= maxw:
            cur = trial
        else:
            if cur:
                lines.append(cur)
            cur = word
    if cur:
        lines.append(cur)
    return lines


def para(text, x, y, font, size, maxw, leading, color=INK):
    c.setFillColorRGB(*color)
    c.setFont(font, size)
    for line in wrap(text, font, size, maxw):
        c.drawString(x, y, line)
        y -= leading
    return y


def label(text, x, y, color=STEEL, size=8, font="Mono-Bd"):
    c.setFillColorRGB(*color)
    c.setFont(font, size)
    c.drawString(x, y, text.upper())


def rule(x, y, w, color=INK, width=0.6, alpha=1.0):
    c.saveState()
    c.setStrokeColorRGB(*color)
    c.setLineWidth(width)
    c.setStrokeAlpha(alpha)
    c.line(x, y, x + w, y)
    c.restoreState()


def dots(x, y, n=5, gap=9, r=1.5, color=LIGHTBLUE):
    c.setFillColorRGB(*color)
    for i in range(n):
        c.circle(x + i * gap, y, r, stroke=0, fill=1)


def page_bg(color=CREAM):
    c.setFillColorRGB(*color)
    c.rect(0, 0, W, H, stroke=0, fill=1)


def footer(page_no, total, section):
    label(section, M, 34, MUTED, 7.5, "Mono")
    c.setFillColorRGB(*MUTED)
    c.setFont("Mono", 7.5)
    c.drawRightString(W - M, 34, f"{page_no:02d} / {total:02d}")
    rule(M, 48, W - 2 * M, MUTED, 0.5, 0.35)


TOTAL = 9

# ---------------------------------------------------------------- 01 COVER
page_bg(NAVY)

# portrait, right side, thin cream keyline
pw = 196
ph = pw * (1100 / 620)
px, py = W - M - pw, H - 250 - ph
c.drawImage(ImageReader(PORTRAIT), px, py, pw, ph, mask="auto")
c.setStrokeColorRGB(*CREAM)
c.setLineWidth(0.7)
c.setStrokeAlpha(0.5)
c.rect(px, py, pw, ph, stroke=1, fill=0)
c.setStrokeAlpha(1)

label("Portfolio  ·  2026", M, H - 92, LIGHTBLUE, 8.5)
rule(M, H - 108, 44, LIGHTBLUE, 0.8)

c.setFillColorRGB(*CREAM)
c.setFont("Playfair-Blk", 54)
c.drawString(M, H - 190, "Dennis")
c.drawString(M, H - 246, "Damalerio")

rule(M, H - 282, 200, LIGHTBLUE, 0.6, 0.6)

c.setFillColorRGB(*LIGHTBLUE)
c.setFont("Mono-Bd", 11)
c.drawString(M, H - 312, "AI-FLUENT")
c.drawString(M, H - 330, "EXECUTIVE ASSISTANT")

y = para(
    "An executive assistant who builds the systems, not just runs them. "
    "Inbox, calendar, research and reporting, handled. Then automated.",
    M, H - 372, "Serif", 12.5, 250, 18.5, OFFWHITE,
)

dots(M, H - 412, 6, 10, 1.8, STEEL)

rule(M, 128, W - 2 * M, LIGHTBLUE, 0.5, 0.4)
c.setFillColorRGB(*CREAM)
c.setFont("Mono", 8.5)
c.drawString(M, 106, "Dennis.damalerio05@gmail.com")
c.drawString(M, 90, "linkedin.com/in/dennis-damalerio-719710244")
c.drawString(M, 74, "portfolio-red-five-90.vercel.app")
c.setFillColorRGB(*LIGHTBLUE)
c.drawRightString(W - M, 106, "Iligan City, Philippines")
c.drawRightString(W - M, 90, "Remote  ·  US / UK / EU hours")
c.showPage()

# -------------------------------------------------------------- 02 PROFILE
page_bg(CREAM)
label("01  ·  Profile", M, H - 78)
rule(M, H - 92, W - 2 * M, INK, 0.8)

c.setFillColorRGB(*INK)
c.setFont("Playfair-Bd", 30)
c.drawString(M, H - 138, "Most assistants can tell you")
c.drawString(M, H - 174, "they're organized.")
c.setFillColorRGB(*STEEL)
c.drawString(M, H - 210, "I can show you the proof.")

y = para(
    "I handle the standard executive support work: inbox and calendar, research and briefs, "
    "recurring reporting, task coordination, and drafting outbound messages. That part is the baseline.",
    M, H - 258, "Serif", 12, W - 2 * M - 40, 19,
)
y = para(
    "The difference is what happens after. When a task starts repeating, I build something so it stops "
    "eating the day. The work in this deck is not client case studies, it is the systems I built to run "
    "support work at a level one person could not manage by hand.",
    M, y - 10, "Serif", 12, W - 2 * M - 40, 19,
)

# capability grid
label("What I handle", M, y - 46, MUTED, 8)
rule(M, y - 58, W - 2 * M, MUTED, 0.5, 0.4)

caps = [
    ("Inbox & Calendar", "Triage, scheduling, follow-up, and protecting focus time."),
    ("Research & Briefs", "Turning a vague ask into a clear, sourced summary."),
    ("Recurring Reporting", "Reports built for the reader, not for the analyst."),
    ("Coordination", "Task handoffs, deadlines, keeping people unblocked."),
    ("Stakeholder Comms", "Drafting and managing outbound on your behalf."),
    ("AI & Automation", "Building the tools that remove the repetitive work."),
]
colw = (W - 2 * M - 26) / 2
gy = y - 88
for i, (title, desc) in enumerate(caps):
    cx = M + (i % 2) * (colw + 26)
    cy = gy - (i // 2) * 74
    c.setFillColorRGB(*STEEL)
    c.setFont("Mono-Bd", 7.5)
    c.drawString(cx, cy + 20, f"0{i + 1}")
    c.setFillColorRGB(*INK)
    c.setFont("Playfair-Bd", 13.5)
    c.drawString(cx, cy, title)
    para(desc, cx, cy - 18, "Serif", 10.5, colw - 10, 14.5, MUTED)

# closing pull line, navy band
band_h = 92
c.setFillColorRGB(*NAVY)
c.rect(0, 62, W, band_h, stroke=0, fill=1)
label("What follows", M, 62 + band_h - 28, LIGHTBLUE, 7.5)
c.setFillColorRGB(*CREAM)
c.setFont("Playfair-Bd", 17)
c.drawString(M, 62 + band_h - 56, "Five systems I built. No client names, no NDAs broken,")
c.drawString(M, 62 + band_h - 78, "just the work itself.")

footer(2, TOTAL, "Profile")
c.showPage()

# ------------------------------------------------------------- 03-07 WORK
projects = [
    {
        "year": "2026",
        "title": "Calendar to Asana Sync",
        "hook": "Coordination that doesn't need chasing.",
        "body": "Approved items on a content calendar become assigned tasks in Asana on their own. "
                "No copy-paste, no dropped handoff, no asking whether anyone picked it up. The schedule "
                "and the task board stay in agreement without anyone maintaining both.",
        "proves": [
            "Owns a scheduling workflow end to end",
            "Builds handoffs that survive a busy week",
            "Removes the manual step where things get dropped",
        ],
    },
    {
        "year": "2026",
        "title": "Lead Research Dashboard",
        "hook": "Research at volume, delivered clean.",
        "body": "Finds people who match a brief, pulls and verifies their contact details, and hands back "
                "a sorted list that is ready to action. What used to be a full day of manual searching now "
                "runs in the background and arrives finished.",
        "proves": [
            "Turns a loose brief into a concrete list",
            "Verifies before delivering, no bad data",
            "Scales research past what manual effort allows",
        ],
    },
    {
        "year": "2025",
        "title": "Recurring Performance Report",
        "hook": "Raw data, read in two minutes.",
        "body": "A benchmarking workbook tracking performance against competitors across hundreds of search "
                "terms, refreshed on a schedule. Built so a busy decision-maker opens it and sees the answer, "
                "not a spreadsheet they have to interpret.",
        "proves": [
            "Builds reports for the reader, not the analyst",
            "Keeps a recurring deliverable on schedule",
            "Comfortable inside large, messy data sets",
        ],
    },
    {
        "year": "2025",
        "title": "Multi-Market Document Prep",
        "hook": "Same message, correct in every market.",
        "body": "Rewrites customer-facing copy for new countries using in-market research, handling language, "
                "units, and local convention rather than translating word for word. Nothing publishes without "
                "a human reading it first.",
        "proves": [
            "Detail discipline across languages and formats",
            "Knows regional conventions, units and tone",
            "Keeps a human check in the loop by design",
        ],
    },
    {
        "year": "2026",
        "title": "Four-Stage Approval Pipeline",
        "hook": "A review process nothing slips past.",
        "body": "Moves work from raw idea to publication-ready through four defined checkpoints: listening, "
                "research, drafting, review. Each stage has a clear owner and a clear pass condition, with a "
                "human sign-off before anything is released.",
        "proves": [
            "Designs the process, not just the output",
            "Builds accountability into every stage",
            "Protects quality without becoming the bottleneck",
        ],
    },
]

TITLE_SZ, TITLE_LEAD = 34, 40
BODY_SZ, BODY_LEAD = 12.5, 21
PROVE_LEAD = 28
BODY_W = W - 2 * M - 70

for i, p in enumerate(projects):
    n = i + 1
    page_bg(OFFWHITE if n % 2 else CREAM)

    title_lines = wrap(p["title"], "Playfair-Bd", TITLE_SZ, W - 2 * M - 150)
    body_lines = wrap(p["body"], "Serif", BODY_SZ, BODY_W)
    asc = 0.78 * TITLE_SZ                        # visual top above first baseline
    block_h = (
        asc
        + len(title_lines) * TITLE_LEAD + 46     # title + gap to hook
        + 52                                     # hook + rule gap
        + len(body_lines) * BODY_LEAD + 40       # body + gap to proof
        + 94 + 12                                # proof block depth below its label
    )
    top = H - 92          # under header rule
    bottom = 62           # above footer rule
    # centre the block, then apply a measured correction: the model above
    # under-counts the navy proof box, which hangs below its label baseline.
    y = top - (top - bottom - block_h) / 2 - asc - 38

    label("02  ·  Selected Work", M, H - 78)
    c.setFillColorRGB(*MUTED)
    c.setFont("Mono", 8)
    c.drawRightString(W - M, H - 78, p["year"])
    rule(M, H - 92, W - 2 * M, INK, 0.8)

    # oversized index numeral, set beside the title
    c.setFillColorRGB(*LIGHTBLUE)
    c.setFillAlpha(0.45)
    c.setFont("Playfair-Blk", 130)
    c.drawRightString(W - M + 8, y - 34, f"{n}")
    c.setFillAlpha(1)

    c.setFillColorRGB(*INK)
    c.setFont("Playfair-Bd", TITLE_SZ)
    for j, line in enumerate(title_lines):
        c.drawString(M, y - j * TITLE_LEAD, line)
    y -= len(title_lines) * TITLE_LEAD + 46

    c.setFillColorRGB(*STEEL)
    c.setFont("Serif-Bd", 16)
    c.drawString(M, y, p["hook"])
    y -= 22

    rule(M, y, 64, STEEL, 1.2)
    y -= 30

    y = para(p["body"], M, y, "Serif", BODY_SZ, BODY_W, BODY_LEAD) - 40

    bh = 40 + len(p["proves"]) * PROVE_LEAD
    c.setFillColorRGB(*NAVY)
    c.rect(M, y - bh + 30, W - 2 * M, bh, stroke=0, fill=1)
    label("What this proves", M + 26, y, LIGHTBLUE, 7.5)
    for k, item in enumerate(p["proves"]):
        ly = y - 28 - k * PROVE_LEAD
        c.setFillColorRGB(*LIGHTBLUE)
        c.circle(M + 30, ly + 4, 1.8, stroke=0, fill=1)
        c.setFillColorRGB(*OFFWHITE)
        c.setFont("Serif", 12.5)
        c.drawString(M + 44, ly, item)

    footer(2 + n, TOTAL, "Selected Work")
    c.showPage()

# ----------------------------------------------------------- 08 EXPERIENCE
page_bg(CREAM)
label("03  ·  Experience", M, H - 78)
rule(M, H - 92, W - 2 * M, INK, 0.8)

c.setFillColorRGB(*INK)
c.setFont("Playfair-Bd", 30)
c.drawString(M, H - 140, "Six years of support,")
c.drawString(M, H - 176, "research and operations.")

roles = [
    ("2025 : Present", "AI Orchestration Specialist", "Independent",
     "Building AI agents and automation for support, research and reporting workflows."),
    ("2024 : 2025", "Listing Optimization Specialist", "Eretailing",
     "Owned recurring optimization and reporting across multiple international markets."),
    ("2022 : 2024", "Product Research, VA & Customer Support", "WING Ai",
     "Direct executive support: research, inbox handling, customer comms and coordination."),
    ("2021 : 2022", "Listing Optimization & Research", "NYK1",
     "Research, competitor tracking and recurring performance reporting."),
    ("2020", "Product & Supplier Research", "Karen Durett Online Arbitrage",
     "Sourcing research and supplier coordination."),
]

ty = H - 232
for period, role, org, desc in roles:
    rule(M, ty + 26, W - 2 * M, MUTED, 0.5, 0.4)
    c.setFillColorRGB(*STEEL)
    c.setFont("Mono-Bd", 8)
    c.drawString(M, ty, period.upper())
    c.setFillColorRGB(*INK)
    c.setFont("Playfair-Bd", 15)
    c.drawString(M + 128, ty, role)
    c.setFillColorRGB(*MUTED)
    c.setFont("Mono", 8)
    c.drawString(M + 128, ty - 15, org.upper())
    para(desc, M + 128, ty - 33, "Serif", 10.5, W - 2 * M - 140, 14.5, MUTED)
    ty -= 108

footer(8, TOTAL, "Experience")
c.showPage()

# -------------------------------------------------------------- 09 CONTACT
page_bg(NAVY)
label("04  ·  Contact", M, H - 78, LIGHTBLUE)
rule(M, H - 92, W - 2 * M, LIGHTBLUE, 0.8, 0.5)

c.setFillColorRGB(*CREAM)
c.setFont("Playfair-Bd", 34)
c.drawString(M, H - 170, "Let's talk about")
c.drawString(M, H - 210, "what's eating your week.")

y = para(
    "Send me the parts of the job you'd rather not think about again. The inbox, the calendar, the report "
    "nobody wants to build. I'll handle them, then work out which ones never need to reach you again.",
    M, H - 264, "Serif", 12.5, W - 2 * M - 90, 20, OFFWHITE,
)

rule(M, y - 30, 64, LIGHTBLUE, 1.2)

items = [
    ("Email", "Dennis.damalerio05@gmail.com"),
    ("LinkedIn", "linkedin.com/in/dennis-damalerio-719710244"),
    ("Live portfolio", "portfolio-red-five-90.vercel.app"),
    ("Based in", "Iligan City, Philippines"),
    ("Availability", "Remote, full-time, US / UK / EU hours"),
]
iy = y - 76
for k, (k_, v) in enumerate(items):
    label(k_, M, iy, LIGHTBLUE, 7.5)
    c.setFillColorRGB(*CREAM)
    c.setFont("Serif", 13)
    c.drawString(M + 132, iy, v)
    rule(M, iy - 14, W - 2 * M, LIGHTBLUE, 0.5, 0.25)
    iy -= 42

dots(M, 132, 6, 10, 1.8, STEEL)
c.setFillColorRGB(*LIGHTBLUE)
c.setFont("Mono", 7.5)
c.drawString(M, 92, "DENNIS DAMALERIO  ·  AI-FLUENT EXECUTIVE ASSISTANT  ·  PORTFOLIO 2026")
c.drawRightString(W - M, 92, f"09 / {TOTAL:02d}")
c.showPage()

c.save()
print("built:", OUT, os.path.getsize(OUT) // 1024, "KB")
