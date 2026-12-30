#!/usr/bin/env python3
"""Nightfold presentation — 10 slides, English, focused on WHAT the app does."""
from pptx import Presentation
from pptx.util import Inches, Pt
from pptx.dml.color import RGBColor
from pptx.enum.text import PP_ALIGN, MSO_ANCHOR
from pptx.enum.shapes import MSO_SHAPE

# ---- Theme tokens ----
BG      = RGBColor(0x0A, 0x0A, 0x0C)
PANEL   = RGBColor(0x16, 0x16, 0x1C)
PANEL2  = RGBColor(0x1E, 0x1E, 0x26)
BORDER  = RGBColor(0x2E, 0x2E, 0x38)
GOLD    = RGBColor(0xD4, 0xA8, 0x57)
GOLD_LT = RGBColor(0xE8, 0xC6, 0x87)
WHITE   = RGBColor(0xF5, 0xF5, 0xF7)
MUTED   = RGBColor(0x9A, 0x9A, 0xA4)
DIM     = RGBColor(0x6A, 0x6A, 0x74)
FONT    = "Helvetica Neue"
MONO    = "Menlo"

prs = Presentation()
prs.slide_width = Inches(13.333)
prs.slide_height = Inches(7.5)
SW, SH = 13.333, 7.5
BLANK = prs.slide_layouts[6]


def slide():
    return prs.slides.add_slide(BLANK)


def rect(s, x, y, w, h, fill=None, line=None, lw=1.0, rounded=False, radius=0.08, dashed=False):
    shp = s.shapes.add_shape(
        MSO_SHAPE.ROUNDED_RECTANGLE if rounded else MSO_SHAPE.RECTANGLE,
        Inches(x), Inches(y), Inches(w), Inches(h))
    shp.shadow.inherit = False
    if fill is None:
        shp.fill.background()
    else:
        shp.fill.solid(); shp.fill.fore_color.rgb = fill
    if line is None:
        shp.line.fill.background()
    else:
        shp.line.color.rgb = line; shp.line.width = Pt(lw)
        if dashed:
            try:
                from pptx.enum.line import MSO_LINE_DASH_STYLE
                shp.line.dash_style = MSO_LINE_DASH_STYLE.DASH
            except Exception:
                pass
    if rounded:
        try:
            shp.adjustments[0] = radius
        except Exception:
            pass
    return shp


def shape(s, kind, x, y, w, h, fill=None, line=None, lw=1.0):
    shp = s.shapes.add_shape(kind, Inches(x), Inches(y), Inches(w), Inches(h))
    shp.shadow.inherit = False
    if fill is None:
        shp.fill.background()
    else:
        shp.fill.solid(); shp.fill.fore_color.rgb = fill
    if line is None:
        shp.line.fill.background()
    else:
        shp.line.color.rgb = line; shp.line.width = Pt(lw)
    return shp


def text(s, x, y, w, h, runs, align=PP_ALIGN.LEFT, anchor=MSO_ANCHOR.TOP, spacing=1.0):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(h))
    tf = tb.text_frame
    tf.word_wrap = True
    tf.vertical_anchor = anchor
    tf.margin_left = tf.margin_right = tf.margin_top = tf.margin_bottom = 0
    for i, para in enumerate(runs):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.alignment = align
        p.line_spacing = spacing
        for (txt, size, color, bold, *rest) in para:
            r = p.add_run(); r.text = txt
            f = r.font; f.size = Pt(size); f.bold = bold
            f.name = rest[0] if rest else FONT
            f.color.rgb = color
    return tb


def bg(s):
    rect(s, 0, 0, SW, SH, fill=BG)


def wordmark(s):
    shape(s, MSO_SHAPE.OVAL, 0.62, 0.52, 0.12, 0.12, fill=GOLD)
    text(s, 0.82, 0.42, 3, 0.4, [[("Nightfold", 14, WHITE, True)]], anchor=MSO_ANCHOR.MIDDLE)


def page_no(s, n):
    text(s, SW - 1.2, SH - 0.62, 0.7, 0.3,
         [[(f"{n:02d}", 11, DIM, False)]], align=PP_ALIGN.RIGHT, anchor=MSO_ANCHOR.MIDDLE)


def heading(s, title, kicker):
    text(s, 0.62, 1.1, 10, 0.35, [[(kicker.upper(), 12, GOLD, True)]])
    text(s, 0.6, 1.45, 12, 0.85, [[(title, 32, WHITE, True)]])
    rect(s, 0.65, 2.32, 0.9, 0.045, fill=GOLD)


def checklist(s, x, y, w, items, marker="✓", msize=13, size=12.5, color=WHITE, gap=9):
    tb = s.shapes.add_textbox(Inches(x), Inches(y), Inches(w), Inches(4))
    tf = tb.text_frame; tf.word_wrap = True
    tf.margin_left = tf.margin_top = 0
    for i, item in enumerate(items):
        p = tf.paragraphs[0] if i == 0 else tf.add_paragraph()
        p.space_after = Pt(gap); p.line_spacing = 1.08
        r1 = p.add_run(); r1.text = marker + "  "
        r1.font.size = Pt(msize); r1.font.color.rgb = GOLD; r1.font.bold = True; r1.font.name = FONT
        r2 = p.add_run(); r2.text = item
        r2.font.size = Pt(size); r2.font.color.rgb = color; r2.font.name = FONT
    return tb


def chip_card(s, x, y, w, h, big, label):
    rect(s, x, y, w, h, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.1)
    text(s, x + 0.25, y + 0.2, w - 0.5, 0.8, [[(big, 30, GOLD, True)]])
    text(s, x + 0.27, y + 0.86, w - 0.5, 0.7,
         [[(ln, 11.5, MUTED, False)] for ln in label.split("\n")], spacing=1.05)


def tile(s, x, y, w, h, title, desc):
    rect(s, x, y, w, h, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.08)
    rect(s, x + 0.25, y + 0.28, 0.5, 0.05, fill=GOLD)
    text(s, x + 0.25, y + 0.5, w - 0.5, 0.4, [[(title, 15, WHITE, True)]])
    text(s, x + 0.25, y + 0.92, w - 0.5, 0.6, [[(desc, 11.5, MUTED, False)]], spacing=1.1)


# ============================================================ 1. TITLE
s = slide(); bg(s)
rect(s, 0, 0, SW, 0.09, fill=GOLD)
text(s, 0, 2.15, SW, 0.4,
     [[("● ", 12, GOLD, False), ("O N L I N E   S H O P P I N G   P L A T F O R M", 13, MUTED, True)]],
     align=PP_ALIGN.CENTER)
text(s, 0, 2.6, SW, 1.5, [[("Nightfold", 76, WHITE, True), (".", 76, GOLD, True)]],
     align=PP_ALIGN.CENTER)
text(s, 0, 4.1, SW, 0.6, [[("Buy Tech Products Online", 24, MUTED, False)]],
     align=PP_ALIGN.CENTER)
shape(s, MSO_SHAPE.RECTANGLE, SW/2 - 0.6, 4.9, 1.2, 0.03, fill=GOLD)
text(s, 0, 5.15, SW, 0.5,
     [[("React   ·   Spring Boot   ·   PostgreSQL   ·   Docker", 15, GOLD_LT, True)]],
     align=PP_ALIGN.CENTER)
text(s, 0, 6.7, SW, 0.4,
     [[("An e-commerce web application  ·  Customer & Admin roles  ·  2026", 12, DIM, False)]],
     align=PP_ALIGN.CENTER)

# ============================================================ 2. WHAT IS IT
s = slide(); bg(s); wordmark(s); page_no(s, 2)
heading(s, "What is Nightfold?", "The purpose")
text(s, 0.62, 2.85, 6.2, 2.0,
     [[("Nightfold is an ", 15, MUTED, False), ("online store", 15, GOLD_LT, True),
       (" — an e-commerce web application made for ", 15, MUTED, False),
       ("selling technology products over the internet", 15, GOLD_LT, True),
       (". Customers shop from anywhere and pay online, while the owner manages "
        "the whole store from one dashboard.", 15, MUTED, False)]],
     spacing=1.3)
checklist(s, 0.62, 4.75, 6.2, [
    "Sells products online, open 24/7",
    "Customers pay securely at checkout",
    "Everyone gets a personal account",
    "The owner controls the whole store",
], marker="▪")
for idx, (big, lbl) in enumerate([("Online", "Store open\nanytime"), ("2", "User roles\nCustomer · Admin"),
                                  ("Secure", "Login &\npayments"), ("Fast", "Modern, clean\ninterface")]):
    col, row = idx % 2, idx // 2
    chip_card(s, 7.1 + col * 3.0, 2.95 + row * 2.03, 2.75, 1.78, big, lbl)

# ============================================================ 3. THE TWO ROLES
s = slide(); bg(s); wordmark(s); page_no(s, 3)
heading(s, "The Two Roles", "Who uses the app")
# customer card
rect(s, 0.62, 2.85, 5.85, 4.0, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.04)
text(s, 0.95, 3.15, 5.2, 0.5, [[("🛍️  Customer", 22, GOLD, True)]])
text(s, 0.97, 3.78, 5.2, 0.4, [[("Shops and buys products", 13, MUTED, False)]])
checklist(s, 0.97, 4.35, 5.1, [
    "Browse and search the catalog",
    "Add products to the cart",
    "Pay online at checkout",
    "Track their own orders",
], size=13.5, gap=11)
# admin card
rect(s, 6.87, 2.85, 5.85, 4.0, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.04)
text(s, 7.2, 3.15, 5.2, 0.5, [[("🛠️  Admin", 22, GOLD, True)]])
text(s, 7.22, 3.78, 5.2, 0.4, [[("Runs and manages the store", 13, MUTED, False)]])
checklist(s, 7.22, 4.35, 5.1, [
    "Add, edit and delete products",
    "Manage and update all orders",
    "Read customer messages",
    "View sales and revenue stats",
], size=13.5, gap=11)

# ============================================================ 4. CUSTOMER EXPERIENCE
s = slide(); bg(s); wordmark(s); page_no(s, 4)
heading(s, "What Customers Can Do", "The shopper side")
tiles = [
    ("Browse Products", "See the full catalog with photos & prices"),
    ("Search & Filter", "Find items by name or category"),
    ("Shopping Cart", "Add items and change quantities"),
    ("Secure Checkout", "Enter shipping and pay online"),
    ("Order History", "View past orders and their status"),
    ("Personal Account", "Sign up and log in securely"),
]
tw, th, gx, gy = 3.87, 1.62, 0.25, 0.2
for idx, (t, d) in enumerate(tiles):
    col, row = idx % 3, idx // 3
    tile(s, 0.62 + col * (tw + gx), 2.95 + row * (th + gy), tw, th, t, d)

# ============================================================ 5. SHOPPING FLOW
s = slide(); bg(s); wordmark(s); page_no(s, 5)
heading(s, "How Shopping Works", "Step by step")
steps = ["Browse", "Add to Cart", "Checkout", "Pay Online", "Order Placed"]
fx, fw, gap = 0.72, 2.3, 0.17
for i, st in enumerate(steps):
    x = fx + i * (fw + gap)
    accent = (i == len(steps) - 1)
    ch = shape(s, MSO_SHAPE.CHEVRON, x, 2.95, fw, 0.95,
               fill=GOLD if accent else PANEL, line=None if accent else BORDER, lw=1)
    tf = ch.text_frame; tf.word_wrap = True
    p = tf.paragraphs[0]; p.alignment = PP_ALIGN.CENTER
    r = p.add_run(); r.text = f"{i+1}. {st}"
    r.font.size = Pt(12.5); r.font.bold = True; r.font.name = FONT
    r.font.color.rgb = BG if accent else WHITE
rect(s, 0.72, 4.5, 11.9, 2.35, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.04)
text(s, 1.05, 4.82, 11, 0.5, [[("A simple, familiar journey", 15, GOLD, True)]])
text(s, 1.05, 5.4, 11.1, 1.2,
     [[("The customer picks products from the catalog, reviews the cart and adjusts "
        "quantities, enters their shipping details, pays online at checkout, and "
        "instantly receives an order confirmation — the order is then saved to their "
        "account history.", 14, MUTED, False)]], spacing=1.3)

# ============================================================ 6. ONLINE PAYMENT
s = slide(); bg(s); wordmark(s); page_no(s, 6)
heading(s, "Online Payment & Checkout", "Buying securely")
pay = [("1", "Shipping", "Name, address,\ncity, country"),
       ("2", "Payment", "Card number,\nexpiry, CVC"),
       ("3", "Pay", "Processed safely\n(demo mode)"),
       ("4", "Confirmed", "Instant order\nconfirmation")]
pw, ph, pgap = 2.85, 2.0, 0.22
for i, (num, title, desc) in enumerate(pay):
    x = 0.72 + i * (pw + pgap)
    rect(s, x, 2.95, pw, ph, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.07)
    shape(s, MSO_SHAPE.OVAL, x + 0.3, 3.22, 0.55, 0.55, fill=GOLD)
    text(s, x + 0.3, 3.22, 0.55, 0.55, [[(num, 17, BG, True)]], align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    text(s, x + 0.32, 3.95, pw - 0.6, 0.4, [[(title, 16, WHITE, True)]])
    text(s, x + 0.32, 4.4, pw - 0.6, 0.8,
         [[(ln, 11.5, MUTED, False)] for ln in desc.split("\n")], spacing=1.1)
rect(s, 0.72, 5.5, 11.9, 1.3, fill=PANEL2, line=BORDER, lw=1, rounded=True, radius=0.06)
text(s, 1.05, 5.78, 11.3, 0.8,
     [[("When payment succeeds, product stock is updated automatically and the order "
        "is saved to the customer's order history — ready to track anytime.", 13.5, MUTED, False)]],
     spacing=1.25, anchor=MSO_ANCHOR.MIDDLE)

# ============================================================ 7. ADMIN DASHBOARD
s = slide(); bg(s); wordmark(s); page_no(s, 7)
heading(s, "The Admin Dashboard", "Running the store")
rect(s, 0.62, 2.85, 6.1, 4.0, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.04)
text(s, 0.95, 3.15, 5.5, 0.4, [[("THE ADMIN CAN", 13, GOLD, True)]])
checklist(s, 0.95, 3.75, 5.4, [
    "Add, edit and delete products",
    "See every order and change its status",
    "Read and handle customer messages",
    "Track total revenue and order counts",
], size=13.5, gap=13)
tabs = [("Products", "Manage the product catalog"),
        ("Orders", "Fulfil and track customer orders"),
        ("Messages", "Reply to customer enquiries")]
ty = 2.95
for name, desc in tabs:
    rect(s, 6.97, ty, 5.75, 1.18, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.08)
    shape(s, MSO_SHAPE.RECTANGLE, 6.97, ty, 0.06, 1.18, fill=GOLD)
    text(s, 7.3, ty + 0.2, 5.2, 0.4, [[(name, 16, WHITE, True)]])
    text(s, 7.3, ty + 0.62, 5.2, 0.4, [[(desc, 12, MUTED, False)]])
    ty += 1.41

# ============================================================ 8. ACCOUNTS & SECURITY
s = slide(); bg(s); wordmark(s); page_no(s, 8)
heading(s, "Accounts & Security", "Safe for everyone")
text(s, 0.62, 2.85, 12.0, 0.9,
     [[("Every person signs in with their own account, and the app always knows "
        "whether you are a Customer or an Admin — so each user only sees what they "
        "are allowed to use.", 15, MUTED, False)]], spacing=1.3)
sec = [("Personal accounts", "Everyone registers with an email and password."),
       ("Protected passwords", "Passwords are encrypted, never stored as plain text."),
       ("Role-based access", "Admins and customers see different screens & powers.")]
cw, cgap = 3.9, 0.25
for i, (title, body) in enumerate(sec):
    x = 0.62 + i * (cw + cgap)
    rect(s, x, 4.25, cw, 2.4, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.06)
    shape(s, MSO_SHAPE.OVAL, x + 0.3, 4.6, 0.5, 0.5, fill=GOLD)
    text(s, x + 0.3, 4.6, 0.5, 0.5, [[(str(i + 1), 16, BG, True)]], align=PP_ALIGN.CENTER, anchor=MSO_ANCHOR.MIDDLE)
    text(s, x + 0.3, 5.35, cw - 0.6, 0.4, [[(title, 15, GOLD, True)]])
    text(s, x + 0.3, 5.78, cw - 0.6, 0.8, [[(body, 12, MUTED, False)]], spacing=1.2)

# ============================================================ 9. TECHNOLOGIES
s = slide(); bg(s); wordmark(s); page_no(s, 9)
heading(s, "Technologies Used", "What it's built with")
cards = [
    ("FRONTEND", "React · Vite · Tailwind CSS", "The part customers see and click"),
    ("BACKEND", "Spring Boot · Spring Security", "The brain: logic, rules & security"),
    ("DATABASE", "PostgreSQL", "Stores products, users and orders"),
    ("DEVOPS", "Docker · Nginx", "Packs & runs the app anywhere"),
]
cw, ch, gx, gy = 5.95, 1.78, 0.25, 0.22
for idx, (tag, tech, why) in enumerate(cards):
    col, row = idx % 2, idx // 2
    x = 0.62 + col * (cw + gx); y = 2.9 + row * (ch + gy)
    rect(s, x, y, cw, ch, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.06)
    shape(s, MSO_SHAPE.RECTANGLE, x, y, 0.06, ch, fill=GOLD)
    text(s, x + 0.35, y + 0.26, cw - 0.6, 0.3, [[(tag, 12, GOLD, True)]])
    text(s, x + 0.33, y + 0.6, cw - 0.6, 0.4, [[(tech, 18, WHITE, True)]])
    text(s, x + 0.35, y + 1.12, cw - 0.6, 0.5, [[(why, 12, MUTED, False)]])

# ============================================================ 10. SUMMARY
s = slide(); bg(s); wordmark(s); page_no(s, 10)
heading(s, "Summary", "In short")
text(s, 0.62, 2.9, 12.0, 1.0,
     [[("Nightfold is a complete ", 16, MUTED, False), ("online shopping platform", 16, GOLD_LT, True),
       (": customers browse, buy and pay online, while admins manage the whole store "
        "— all in one fast, secure web application.", 16, MUTED, False)]], spacing=1.3)
hi = [("Shop Online", "Browse, cart & pay"), ("Two Roles", "Customer & Admin"),
      ("Secure", "Accounts & payments"), ("Modern Tech", "React · Spring · Docker")]
cw, cgap = 2.9, 0.25
for i, (t, d) in enumerate(hi):
    x = 0.62 + i * (cw + cgap)
    rect(s, x, 4.35, cw, 1.5, fill=PANEL, line=BORDER, lw=1, rounded=True, radius=0.08)
    text(s, x + 0.25, 4.62, cw - 0.5, 0.4, [[(t, 15, GOLD, True)]])
    text(s, x + 0.25, 5.08, cw - 0.5, 0.5, [[(d, 12, MUTED, False)]])
text(s, 0, 6.2, SW, 0.6, [[("Thank you", 28, WHITE, True), (" — Nightfold", 28, GOLD, True)]],
     align=PP_ALIGN.CENTER)
text(s, 0, 6.9, SW, 0.4,
     [[("hello@nightfold.com   ·   Prepared by: ____________", 12, DIM, False)]],
     align=PP_ALIGN.CENTER)

out = "Nightfold-Presentation.pptx"
prs.save(out)
print("saved:", out, "| slides:", len(prs.slides._sldIdLst))
