"""Build transparent logo files from the original udoso logo (JPG on white).
Shape is kept exactly: alpha is taken from the original pixels, and the
fill is the approved brand purple #6900AD. Usage: python3 scripts/make-logos.py <source.jpg>"""
import sys
from PIL import Image
src = Image.open(sys.argv[1]).convert("RGB")
w, h = src.size
purple = src.getpixel((60, 90))  # solid area inside the logo dot
px = src.load()
alpha = Image.new("L", (w, h))
ap = alpha.load()
for y in range(h):
    for x in range(w):
        r, g, b = px[x, y]
        # distance from white along the green channel (white=255, logo purple≈0)
        a = max(0, min(255, round((255 - g) * 255 / (255 - purple[1]))))
        ap[x, y] = a
def build(colour, path):
    im = Image.new("RGBA", (w, h), colour + (0,))
    im.putalpha(alpha)
    bbox = alpha.getbbox()
    im.crop(bbox).save(path, optimize=True)
# Exact approved brand purple #6900AD (the JPG source samples as #6800AD from compression).
build((0x69, 0x00, 0xAD), "public/images/udoso-logo.png")
# favicon from the logo's own "u" mark (left part of the logo, unchanged shape)
full = Image.open("public/images/udoso-logo.png")
mark = full.crop((0, 0, 312, full.height))
side = max(mark.size) + 40
sq = Image.new("RGBA", (side, side), (0, 0, 0, 0))
sq.paste(mark, ((side - mark.width) // 2, (side - mark.height) // 2), mark)
sq.resize((512, 512), Image.LANCZOS).save("src/app/icon.png", optimize=True)
sq.resize((180, 180), Image.LANCZOS).save("src/app/apple-icon.png", optimize=True)
print("purple", purple, "size", full.size)
