"""Generate public/og-image.png (1200x630). Run from the project root."""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
OUT = ROOT / "public" / "og-image.png"
SRC = ROOT / "public" / "img" / "aljawf-2023.webp"
W, H = 1200, 630
S = 2  # supersample factor for smooth edges

F900 = "/tmp/pf/logo/mona-900.woff"
F800 = "/tmp/pf/logo/mona-800.woff"
FALLBACK = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def font(path, size):
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        print(f"warning: cannot read {path}, using DejaVuSans-Bold")
        return ImageFont.truetype(FALLBACK, size)


def rounded_mask(size, radius):
    m = Image.new("L", (size[0] * S, size[1] * S), 0)
    ImageDraw.Draw(m).rounded_rectangle((0, 0, m.width - 1, m.height - 1), radius * S, fill=255)
    return m.resize(size, Image.LANCZOS)


def wrap(draw, text, fnt, max_w):
    lines, cur = [], ""
    for word in text.split(" "):
        trial = f"{cur} {word}".strip()
        if draw.textlength(trial, font=fnt) <= max_w:
            cur = trial
        else:
            lines.append(cur)
            cur = word
    lines.append(cur)
    return lines


def background():
    img = Image.new("RGBA", (W, H), "#f2f2f0")
    dots = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    d = ImageDraw.Draw(dots)
    for y in range(14, H, 28):
        for x in range(14, W, 28):
            d.ellipse((x - 1, y - 1, x + 1, y + 1), fill=(0, 0, 0, 26))
    return Image.alpha_composite(img, dots)


def window(img):
    ww, wh, bar, r = 560, 420, 36, 18
    x0, y0 = 590, (H - wh) // 2
    # shadow
    sh = Image.new("RGBA", (W, H), (0, 0, 0, 0))
    ImageDraw.Draw(sh).rounded_rectangle((x0, y0 + 14, x0 + ww, y0 + wh + 14), r, fill=(0, 0, 0, 70))
    img = Image.alpha_composite(img, sh.filter(ImageFilter.GaussianBlur(22)))

    win = Image.new("RGBA", (ww * S, wh * S), "#ffffff")
    d = ImageDraw.Draw(win)
    d.rectangle((0, 0, ww * S, bar * S), fill="#e4e4e6")
    d.line((0, bar * S, ww * S, bar * S), fill="#c8c8cc", width=S)
    for i, c in enumerate(("#ff5f57", "#febc2e", "#28c840")):
        cx, cy, cr = (18 + i * 20) * S, (bar // 2) * S, 6 * S
        d.ellipse((cx - cr, cy - cr, cx + cr, cy + cr), fill=c)
    tf = font(F800, 15 * S)
    title = "al-jawf · sentinel-2"
    tw = d.textlength(title, font=tf)
    d.text(((ww * S - tw) / 2, (bar // 2) * S), title, font=tf, fill="#474747", anchor="lm")
    win = win.resize((ww, wh), Image.LANCZOS)

    # centre-crop satellite image into content area
    cw, ch = ww, wh - bar - 1
    src = Image.open(SRC).convert("RGB")
    scale = max(cw / src.width, ch / src.height)
    src = src.resize((round(src.width * scale), round(src.height * scale)), Image.LANCZOS)
    l, t = (src.width - cw) // 2, (src.height - ch) // 2
    win.paste(src.crop((l, t, l + cw, t + ch)), (0, bar + 1))

    win.putalpha(rounded_mask((ww, wh), r))
    img.alpha_composite(win, (x0, y0))
    return img


def logo(img):
    size, x, y = 72, 70, 70
    grad = Image.new("RGBA", (size, size))
    gd = ImageDraw.Draw(grad)
    top, bot = (0x7F, 0xC0, 0xFF), (0x1B, 0x5F, 0xD4)
    for i in range(size):
        t = i / (size - 1)
        gd.line((0, i, size, i), fill=tuple(round(a + (b - a) * t) for a, b in zip(top, bot)) + (255,))
    grad.putalpha(rounded_mask((size, size), 16))
    img.alpha_composite(grad, (x, y))
    d = ImageDraw.Draw(img)
    d.text((x + size / 2, y + size / 2 - 2), "k", font=font(F900, 50), fill="#ffffff", anchor="mm")
    return img


def text(img):
    d = ImageDraw.Draw(img)
    big = font(F900, 88)
    d.text((66, 148), "kasim", font=big, fill="#121212")
    d.text((66, 240), "ghanchi", font=big, fill="#121212")
    sub = font(F800, 30)
    lines = wrap(d, "ai/ml engineer · earth observation, medical imaging and grounded llm agents", sub, 470)
    y = 372
    for line in lines:
        d.text((70, y), line, font=sub, fill="#474747")
        y += 42
    d.text((70, H - 64), "kasim-eportfolio.vercel.app", font=font(F800, 22), fill="#666666")


def main():
    img = window(background())
    img = logo(img)
    text(img)
    rgb = img.convert("RGB")
    rgb.save(OUT, optimize=True)
    size = OUT.stat().st_size
    if size > 350 * 1024:
        rgb.quantize(256, dither=Image.FLOYDSTEINBERG).save(OUT, optimize=True)
        size = OUT.stat().st_size
    print(f"{OUT} {W}x{H} {size / 1024:.1f} KB")


if __name__ == "__main__":
    main()
