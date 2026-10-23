import os
import math
from PIL import Image, ImageDraw, ImageFont

ICONS_DIR = "public/icons"
PROJECTS_DIR = "public/projects"
os.makedirs(ICONS_DIR, exist_ok=True)
os.makedirs(PROJECTS_DIR, exist_ok=True)

def try_load_font(size):
    font_paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSansBold.ttf",
        "/usr/share/fonts/truetype/ubuntu/Ubuntu-B.ttf"
    ]
    for p in font_paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()

def try_load_font_regular(size):
    font_paths = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
        "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        "/usr/share/fonts/truetype/freefont/FreeSans.ttf",
        "/usr/share/fonts/truetype/ubuntu/Ubuntu-R.ttf"
    ]
    for p in font_paths:
        if os.path.exists(p):
            try:
                return ImageFont.truetype(p, size)
            except Exception:
                continue
    return ImageFont.load_default()

def draw_gradient_background(draw, width, height, color1, color2):
    # Linear vertical/diagonal interpolation
    r1, g1, b1 = color1
    r2, g2, b2 = color2
    for y in range(height):
        factor = y / float(height)
        r = int(r1 + (r2 - r1) * factor)
        g = int(g1 + (g2 - g1) * factor)
        b = int(b1 + (b2 - b1) * factor)
        draw.line([(0, y), (width, y)], fill=(r, g, b))

def create_brand_icon(size, is_maskable=False):
    # Modern dark slate background with glowing geometric 'S' monogram and code brackets
    img = Image.new("RGBA", (size, size), (0, 0, 0, 0))
    draw = ImageDraw.Draw(img)

    # Background
    bg_color_top = (15, 23, 42)    # Slate 900
    bg_color_bottom = (8, 12, 22)  # Near black

    if is_maskable:
        # Full bleed square for maskable
        draw_gradient_background(draw, size, size, bg_color_top, bg_color_bottom)
        # Inner safe zone border
        pad = int(size * 0.1)
    else:
        # Rounded squircle for standard icons
        corner_radius = int(size * 0.22)
        # Draw on temporary canvas and round corners
        temp = Image.new("RGBA", (size, size), (0, 0, 0, 0))
        t_draw = ImageDraw.Draw(temp)
        draw_gradient_background(t_draw, size, size, bg_color_top, bg_color_bottom)
        
        # Subtle border glow
        t_draw.rounded_rectangle([2, 2, size - 3, size - 3], radius=corner_radius, outline=(56, 189, 248, 80), width=max(2, size // 100))

        # Mask
        mask = Image.new("L", (size, size), 0)
        m_draw = ImageDraw.Draw(mask)
        m_draw.rounded_rectangle([0, 0, size, size], radius=corner_radius, fill=255)
        img.paste(temp, (0, 0), mask)

    # Center branding: Modern 'S' with cyan-to-emerald gradient feel
    font_size = int(size * 0.52)
    font = try_load_font(font_size)
    text = "S"

    # Subtle cyan radial ambient glow behind S
    glow_radius = int(size * 0.35)
    cx, cy = size // 2, size // 2
    for r in range(glow_radius, 0, -2):
        alpha = int(40 * (1 - r / glow_radius))
        draw.ellipse([cx - r, cy - r, cx + r, cy + r], fill=(14, 165, 233, alpha))

    # Center text
    bbox = font.getbbox(text)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (size - tw) // 2 - bbox[0]
    ty = (size - th) // 2 - bbox[1]

    # Draw code accent brackets </>
    bracket_font = try_load_font(int(size * 0.18))
    b_color = (56, 189, 248, 180) # Sky blue
    
    # Left bracket '<'
    draw.text((int(size * 0.14), int(size * 0.42)), "<", font=bracket_font, fill=b_color)
    # Right bracket '/>'
    draw.text((int(size * 0.74), int(size * 0.42)), ">", font=bracket_font, fill=b_color)

    # Draw 'S' with high-contrast vibrant cyan/emerald fill
    draw.text((tx, ty), text, font=font, fill=(240, 253, 250)) # Cool bright white
    
    # Tiny dot accent (representing active server / live node)
    dot_r = max(3, size // 32)
    draw.ellipse([cx + int(size * 0.22), cy + int(size * 0.22), cx + int(size * 0.22) + dot_r * 2, cy + int(size * 0.22) + dot_r * 2], fill=(16, 185, 129))

    return img

# Generate icons
print("Generating brand icons...")
create_brand_icon(512, False).save(f"{ICONS_DIR}/icon-512.png")
create_brand_icon(192, False).save(f"{ICONS_DIR}/icon-192.png")
create_brand_icon(512, True).save(f"{ICONS_DIR}/icon-maskable-512.png")
create_brand_icon(192, True).save(f"{ICONS_DIR}/icon-maskable-192.png")
create_brand_icon(180, False).save(f"{ICONS_DIR}/apple-touch-icon.png")
create_brand_icon(32, False).save(f"{ICONS_DIR}/favicon-32x32.png")
create_brand_icon(16, False).save(f"{ICONS_DIR}/favicon-16x16.png")

# Also copy 32x32 to public root favicon
create_brand_icon(32, False).save("public/favicon.ico")

def create_project_thumbnail(filename, title, subtitle, category, bg_gradient_colors, icon_symbol):
    w, h = 640, 360 # 16:9 aspect ratio standard thumbnail
    img = Image.new("RGB", (w, h), (15, 23, 42))
    draw = ImageDraw.Draw(img)

    # Background gradient
    c1, c2 = bg_gradient_colors
    draw_gradient_background(draw, w, h, c1, c2)

    # Grid lines / tech blueprint overlay
    grid_color = (255, 255, 255, 15)
    for x in range(0, w, 32):
        draw.line([(x, 0), (x, h)], fill=(c1[0] + 15, c1[1] + 15, c1[2] + 15))
    for y in range(0, h, 32):
        draw.line([(0, y), (w, y)], fill=(c1[0] + 15, c1[1] + 15, c1[2] + 15))

    # Dark translucent card container
    card_x1, card_y1, card_x2, card_y2 = 36, 36, w - 36, h - 36
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    o_draw = ImageDraw.Draw(overlay)
    o_draw.rounded_rectangle([card_x1, card_y1, card_x2, card_y2], radius=16, fill=(10, 15, 28, 220), outline=(255, 255, 255, 40), width=1)
    
    # Category badge
    badge_colors = {
        "Frontend": (56, 189, 248),
        "Backend": (244, 63, 94),
        "Full Stack": (16, 185, 129)
    }
    badge_color = badge_colors.get(category, (148, 163, 184))

    # Draw badge pill
    font_badge = try_load_font(14)
    bbox_b = font_badge.getbbox(category.upper())
    bw = bbox_b[2] - bbox_b[0] + 20
    bh = 26
    o_draw.rounded_rectangle([card_x1 + 24, card_y1 + 24, card_x1 + 24 + bw, card_y1 + 24 + bh], radius=13, fill=(badge_color[0], badge_color[1], badge_color[2], 40), outline=badge_color, width=1)
    o_draw.text((card_x1 + 34, card_y1 + 29), category.upper(), font=font_badge, fill=badge_color)

    # Main icon graphic box
    icon_box_size = 90
    ib_x = w - card_x1 - 24 - icon_box_size
    ib_y = card_y1 + 24
    o_draw.rounded_rectangle([ib_x, ib_y, ib_x + icon_box_size, ib_y + icon_box_size], radius=16, fill=(255, 255, 255, 12), outline=(255, 255, 255, 30), width=1)
    
    font_icon = try_load_font(44)
    ib_bbox = font_icon.getbbox(icon_symbol)
    itw = ib_bbox[2] - ib_bbox[0]
    ith = ib_bbox[3] - ib_bbox[1]
    o_draw.text((ib_x + (icon_box_size - itw) // 2, ib_y + (icon_box_size - ith) // 2 - 4), icon_symbol, font=font_icon, fill=(240, 249, 255))

    # Project Title
    font_title = try_load_font(30)
    o_draw.text((card_x1 + 24, card_y1 + 100), title, font=font_title, fill=(255, 255, 255))

    # Project Subtitle
    font_sub = try_load_font_regular(16)
    o_draw.text((card_x1 + 24, card_y1 + 150), subtitle, font=font_sub, fill=(148, 163, 184))

    # Code / feature indicators bottom bar
    font_mono = try_load_font(13)
    o_draw.text((card_x1 + 24, card_y2 - 36), "SANGEET'S PROJECT HUB • VERIFIED BUILD", font=font_mono, fill=(100, 116, 139))

    img = Image.alpha_composite(img.convert("RGBA"), overlay)
    img.convert("RGB").save(f"{PROJECTS_DIR}/{filename}", "PNG", quality=95)

# Generate project thumbnails
print("Generating project thumbnails...")
projects_meta = [
    ("todoflow.png", "TodoFlow", "Full-Stack Task Coordination & Workspace", "Full Stack", ((16, 75, 50), (6, 30, 20)), "✓"),
    ("airbnb-backend.png", "Airbnb Backend", "Evolution Across 5 Architectures (V1–V5)", "Backend", ((100, 20, 40), (40, 10, 20)), "⚡"),
    ("myntra-clone.png", "Myntra Clone", "React + Redux Fashion E-Commerce UI", "Frontend", ((110, 25, 75), (45, 10, 35)), "🛍"),
    ("shopping-website.png", "Shopping Website", "Product Catalogue with REST API Integration", "Frontend", ((20, 50, 100), (10, 25, 50)), "◈"),
    ("weather-app.png", "Weather App", "Live Meteorological Metrics & 5-Day Forecast", "Frontend", ((10, 80, 100), (5, 35, 50)), "☁"),
    ("currency-converter.png", "Currency Converter", "Real-Time Exchange Rates & Calculation Engine", "Frontend", ((60, 30, 110), (25, 10, 50)), "⇄"),
    ("react-todo-app.png", "React Todo App", "Dynamic Task Management & State Persistence", "Frontend", ((40, 40, 110), (15, 15, 50)), "📋"),
    ("react-calculator.png", "React Calculator", "Arithmetic Operations & Precision Grid UI", "Frontend", ((110, 70, 10), (50, 30, 5)), "±"),
    ("rock-paper-scissors.png", "Rock Paper Scissors", "Game Simulation with Live Score Tracking", "Frontend", ((110, 30, 30), (50, 10, 10)), "✂"),
    ("stopwatch.png", "Stopwatch", "Millisecond Resolution Chronometer Controls", "Frontend", ((15, 90, 80), (5, 40, 35)), "⏱"),
    ("countdown-timer.png", "Countdown Timer", "Custom Interval Scheduler & Audible Alerts", "Frontend", ((10, 70, 110), (5, 30, 50)), "⏳")
]

for filename, title, sub, cat, grad, sym in projects_meta:
    create_project_thumbnail(filename, title, sub, cat, grad, sym)

print("Asset generation complete!")

