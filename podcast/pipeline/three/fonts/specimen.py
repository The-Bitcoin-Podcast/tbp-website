"""Render a specimen sheet of TBP Twelve (Solid and Cut) to PNG. Usage: python specimen.py <font dir> <out.png>"""
import sys
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

d = Path(sys.argv[1])
solid, cut = str(d / "TBPTwelve-Solid.ttf"), str(d / "TBPTwelve-Cut.ttf")
W, H = 2000, 2300
INK, PAPER, ORANGE, MUTED = (15, 15, 15), (245, 243, 238), (247, 147, 26), (155, 151, 141)
im = Image.new("RGB", (W, H), INK)
g = ImageDraw.Draw(im)
y = 90


def line(text, font, size, color=PAPER, gap=40):
    global y
    f = ImageFont.truetype(font, size)
    g.text((110, y), text, font=f, fill=color)
    y += int(size * 1.08) + gap


line("TBP TWELVE", cut, 210, ORANGE, 10)
line("Twelve years of crypto podcasting, cut into one typeface.", solid, 44, MUTED, 70)
line("ABCDEFGHIJKLM", solid, 120)
line("NOPQRSTUVWXYZ", solid, 120)
line("abcdefghijklmnopqrstuvwxyz", solid, 84)
line("0123456789 ₿ Ξ $ % # @ & ?!", solid, 100, gap=70)
line("THE DAO HACK", cut, 170, ORANGE, 10)
line("Block 1,920,000.", cut, 120)
line("“Code is law” is a choice.", solid, 92)
line("3.6M ETH · June 17, 2016 → today", solid, 64, MUTED, 60)
f = ImageFont.truetype(solid, 220)
g.text((W - 520, H - 330), "", font=f, fill=ORANGE)
g.text((W - 560, H - 90), "Corey · Jessie · Dee", font=ImageFont.truetype(solid, 34), fill=MUTED)
im.save(sys.argv[2])
print("saved", sys.argv[2])
