"""TBP Twelve: a display face for The Bitcoin Podcast's twelve years.

Every glyph is drawn on a 12-unit grid (one unit per year on the air), as a heavy monoline stroke whose corners
are cut at 45 degrees, like the bevelled edge of a block. Two styles:
  Solid  the plain letterforms
  Cut    the same letters split by a thin horizontal break one third of the way up: the chain that kept going
         after the fork
Lowercase letters are small caps on the same grid. U+E000 is the three hosts' block: C, J and D in one square.

Usage: python build_font.py <out dir>
"""
import sys
from pathlib import Path

from fontTools.fontBuilder import FontBuilder
from fontTools.pens.ttGlyphPen import TTGlyphPen
from shapely.geometry import LineString, MultiPolygon, Polygon, box
from shapely.geometry.polygon import orient
from shapely.ops import unary_union

U = 60            # font units per grid unit; cap height = 12 units = 720
UPM = 1000
HALF = 1.0        # half the stroke width, in units (stroke = 2 units)
SB = 0.7          # side bearing, units
SMALL = 0.74      # small-cap height scale


def octo(x0, y0, x1, y1, c=2.5):
    """Closed centreline of a box with 45-degree corners."""
    return [(x0 + c, y0), (x1 - c, y0), (x1, y0 + c), (x1, y1 - c), (x1 - c, y1), (x0 + c, y1), (x0, y1 - c),
            (x0, y0 + c), (x0 + c, y0)]


# centrelines, in units: baseline y=0, cap centreline y=1..11 (outer edge 0..12); width = outer width
G = {
    "A": (9, [[(1, 1), (1, 8.5), (3.5, 11), (5.5, 11), (8, 8.5), (8, 1)], [(1, 5.5), (8, 5.5)]]),
    "B": (9, [[(1, 1), (1, 11), (6, 11), (7.5, 9.5), (7.5, 7.5), (6, 6), (1, 6)],
              [(6, 6), (6.5, 6), (8, 4.5), (8, 2.5), (6.5, 1), (1, 1)]]),
    "C": (9, [[(8, 11), (3.5, 11), (1, 8.5), (1, 3.5), (3.5, 1), (8, 1)]]),
    "D": (9, [[(1, 1), (1, 11), (5.5, 11), (8, 8.5), (8, 3.5), (5.5, 1), (1, 1)]]),
    "E": (8.5, [[(7.5, 11), (1, 11), (1, 1), (7.5, 1)], [(1, 6), (6, 6)]]),
    "F": (8.5, [[(7.5, 11), (1, 11), (1, 1)], [(1, 6), (6, 6)]]),
    "G": (9, [[(8, 11), (3.5, 11), (1, 8.5), (1, 3.5), (3.5, 1), (8, 1), (8, 6), (5, 6)]]),
    "H": (9, [[(1, 1), (1, 11)], [(8, 1), (8, 11)], [(1, 6), (8, 6)]]),
    "I": (2, [[(1, 1), (1, 11)]]),
    "J": (8.5, [[(7.5, 11), (7.5, 3.5), (5, 1), (1, 1), (1, 3)]]),
    "K": (9, [[(1, 1), (1, 11)], [(8, 11), (3, 6), (1, 6)], [(3, 6), (8, 1)]]),
    "L": (8, [[(1, 11), (1, 1), (7, 1)]]),
    "M": (11, [[(1, 1), (1, 11), (5.5, 6.5), (10, 11), (10, 1)]]),
    "N": (9, [[(1, 1), (1, 11), (8, 1), (8, 11)]]),
    "O": (9.5, [octo(1, 1, 8.5, 11)]),
    "P": (9, [[(1, 1), (1, 11), (6, 11), (8, 9), (8, 7.5), (6, 5.5), (1, 5.5)]]),
    "Q": (9.5, [octo(1, 1, 8.5, 11)], ),
    "R": (9, [[(1, 1), (1, 11), (6, 11), (8, 9), (8, 7.5), (6, 5.5), (1, 5.5)], [(4.5, 5.5), (8, 1)]]),
    "S": (9, [[(8, 11), (3, 11), (1, 9), (1, 8), (3, 6), (6, 6), (8, 4), (8, 3), (6, 1), (1, 1)]]),
    "T": (9, [[(0.5, 11), (8.5, 11)], [(4.5, 11), (4.5, 1)]]),
    "U": (9, [[(1, 11), (1, 3.5), (3.5, 1), (5.5, 1), (8, 3.5), (8, 11)]]),
    "V": (9.5, [[(1, 11), (4.75, 1), (8.5, 11)]]),
    "W": (12, [[(1, 11), (3.5, 1), (6, 8), (8.5, 1), (11, 11)]]),
    "X": (9, [[(1, 11), (8, 1)], [(1, 1), (8, 11)]]),
    "Y": (9, [[(1, 11), (4.5, 6.5), (8, 11)], [(4.5, 6.5), (4.5, 1)]]),
    "Z": (9, [[(1, 11), (8, 11), (1, 1), (8, 1)]]),
    "0": (9.5, [octo(1, 1, 8.5, 11), [(3.4, 3.6), (6.1, 8.4)]]),
    "1": (7, [[(1, 8.5), (3.5, 11), (3.5, 1)], [(0.5, 1), (6.5, 1)]]),
    "2": (9, [[(1, 11), (6, 11), (8, 9), (8, 7.5), (6.5, 6), (3, 6), (1, 4), (1, 1), (8, 1)]]),
    "3": (9, [[(1, 11), (6, 11), (8, 9), (8, 8), (6, 6), (3, 6)], [(6, 6), (8, 4), (8, 3), (6, 1), (1, 1)]]),
    "4": (9.5, [[(1, 11), (1, 5), (8.5, 5)], [(6.5, 8.5), (6.5, 1)]]),
    "5": (9, [[(8, 11), (1, 11), (1, 6.5), (6, 6.5), (8, 4.5), (8, 3), (6, 1), (1, 1)]]),
    "6": (9, [[(7.5, 11), (3.5, 11), (1, 8.5), (1, 3), (3, 1), (6, 1), (8, 3), (8, 4.5), (6, 6.5), (1, 6.5)]]),
    "7": (9, [[(1, 11), (8, 11), (8, 9.5), (3.5, 1)]]),
    "8": (9, [octo(1.5, 6, 7.5, 11, 2), octo(1, 1, 8, 6, 2.2)]),
    "9": (9, [[(1.5, 1), (5.5, 1), (8, 3.5), (8, 9), (6, 11), (3, 11), (1, 9), (1, 7.5), (3, 5.5), (8, 5.5)]]),
    "?": (8.5, [[(1, 9), (3, 11), (5.5, 11), (7.5, 9), (7.5, 7.5), (4, 4.5), (4, 3.6)], [(4, 1), (4, 1.01)]]),
    "!": (2, [[(1, 11), (1, 4)], [(1, 1), (1, 1.01)]]),
    "&": (10, [[(9.5, 1), (2.5, 8), (2.5, 9.5), (4, 11), (5.5, 11), (7, 9.5), (7, 8.5), (1, 4), (1, 2.5), (2.5, 1),
                (5, 1), (8, 4.5)]]),
    "$": (9, [[(8, 10), (3, 10), (1, 8.5), (1, 7.5), (3, 6), (6, 6), (8, 4.5), (8, 3.5), (6, 2), (1, 2)],
              [(4.5, 12.6), (4.5, 10)], [(4.5, 2), (4.5, -0.6)]]),
    "%": (11, [octo(1, 7, 4.5, 11, 1.2), octo(6.5, 1, 10, 5, 1.2), [(1.5, 0.5), (9.5, 11.5)]]),
    "#": (10, [[(0.5, 8), (9.5, 8)], [(0.5, 4), (9.5, 4)], [(3.5, 1), (3.5, 11)], [(6.5, 1), (6.5, 11)]]),
    "@": (12, [octo(1, -1, 11, 11, 3), [(8, 3), (8, 7.5), (4.5, 7.5), (4.5, 3), (11, 3)]]),
    "+": (8, [[(1, 6), (7, 6)], [(4, 3), (4, 9)]]),
    "=": (8, [[(1, 7.5), (7, 7.5)], [(1, 4.5), (7, 4.5)]]),
    "-": (6, [[(1, 5.5), (5, 5.5)]]),
    "–": (8, [[(1, 5.5), (7, 5.5)]]),
    "—": (12, [[(1, 5.5), (11, 5.5)]]),
    "/": (7, [[(1, 0), (6, 12)]]),
    "(": (5, [[(4, 13), (1.5, 10.5), (1.5, 0.5), (4, -2)]]),
    ")": (5, [[(1, 13), (3.5, 10.5), (3.5, 0.5), (1, -2)]]),
    "<": (8, [[(7, 10), (1.5, 6), (7, 2)]]),
    ">": (8, [[(1, 10), (6.5, 6), (1, 2)]]),
    ".": (2, [[(1, 1), (1, 1.01)]]),
    ",": (2.6, [[(1.5, 1.4), (1.5, 0.6), (0.6, -1.6)]]),
    ":": (2, [[(1, 1), (1, 1.01)], [(1, 7), (1, 7.01)]]),
    ";": (2.6, [[(1.5, 1.4), (1.5, 0.6), (0.6, -1.6)], [(1.5, 7), (1.5, 7.01)]]),
    "'": (2, [[(1, 11), (1, 8)]]),
    "’": (2.6, [[(1.5, 11), (1.5, 9.6), (0.6, 7.6)]]),
    "‘": (2.6, [[(1.1, 7.6), (1.1, 9), (2, 11)]]),
    "\"": (5, [[(1, 11), (1, 8)], [(4, 11), (4, 8)]]),
    "”": (5.6, [[(1.5, 11), (1.5, 9.6), (0.6, 7.6)], [(4.5, 11), (4.5, 9.6), (3.6, 7.6)]]),
    "“": (5.6, [[(1.1, 7.6), (1.1, 9), (2, 11)], [(4.1, 7.6), (4.1, 9), (5, 11)]]),
    "·": (2, [[(1, 6), (1, 6.01)]]),
    "*": (8, [[(4, 11.5), (4, 5.5)], [(1.4, 10), (6.6, 7)], [(1.4, 7), (6.6, 10)]]),
    "→": (12, [[(1, 6), (10.5, 6)], [(7, 9.5), (10.5, 6), (7, 2.5)]]),
    "←": (12, [[(11, 6), (1.5, 6)], [(5, 9.5), (1.5, 6), (5, 2.5)]]),
    "×": (8, [[(1.5, 3.5), (6.5, 8.5)], [(1.5, 8.5), (6.5, 3.5)]]),
    "_": (8, [[(0, -1.5), (8, -1.5)]]),
    "[": (5, [[(4, 13), (1.5, 13), (1.5, -2), (4, -2)]]),
    "]": (5, [[(1, 13), (3.5, 13), (3.5, -2), (1, -2)]]),
}
G["Q"] = (9.5, [octo(1, 1, 8.5, 11), [(5.5, 3.5), (9, 0)]])
# bitcoin and ether signs
G["₿"] = (9, [[(1, 1), (1, 11), (6, 11), (7.5, 9.5), (7.5, 7.5), (6, 6), (1, 6)],
              [(6, 6), (6.5, 6), (8, 4.5), (8, 2.5), (6.5, 1), (1, 1)], [(3.5, 11), (3.5, 13)], [(3.5, 1), (3.5, -1)]])
G["Ξ"] = (8.5, [[(1, 11), (7.5, 11)], [(2, 6), (6.5, 6)], [(1, 1), (7.5, 1)]])
G["€"] = (9.5, [[(8.5, 11), (4, 11), (1.5, 8.5), (1.5, 3.5), (4, 1), (8.5, 1)], [(0.3, 7), (6, 7)], [(0.3, 4.5), (6, 4.5)]])


def scale_small(strokes):
    """Small caps: same stroke, the centreline squeezed to SMALL of the cap height and 92% of the width."""
    def y_(y):
        return y if y < 1 else 1 + (y - 1) * SMALL if y <= 11 else 1 + 10 * SMALL + (y - 11)
    return [[(1 + (x - 1) * 0.92, y_(y)) for x, y in s] for s in strokes]


def shape(strokes, half=HALF):
    parts = []
    for s in strokes:
        closed = len(s) > 2 and s[0] == s[-1]
        ls = LineString(s)
        if closed:
            parts.append(Polygon(s).buffer(half, join_style=2, mitre_limit=2.2).difference(
                Polygon(s).buffer(-half, join_style=2, mitre_limit=2.2)))
        else:
            parts.append(ls.buffer(half, cap_style=3, join_style=2, mitre_limit=2.2))
    return unary_union(parts)


def cut(geom, top):
    """The Cut style: a thin break a third of the way up the letter."""
    y = top / 3.0
    return geom.difference(box(-5, y - 0.3, 30, y + 0.3))


def draw(geom, dx):
    pen = TTGlyphPen(None)
    polys = list(geom.geoms) if isinstance(geom, MultiPolygon) else [geom] if not geom.is_empty else []
    for p in polys:
        p = orient(p, sign=-1.0)  # TrueType: outer contours clockwise
        for ring, is_hole in [(p.exterior, False)] + [(r, True) for r in p.interiors]:
            pts = [(round((x + dx) * U), round(y * U)) for x, y in ring.coords[:-1]]
            if is_hole:
                pass
            dedup = [pt for i, pt in enumerate(pts) if pt != pts[i - 1]]
            if len(dedup) < 3:
                continue
            pen.moveTo(dedup[0])
            for pt in dedup[1:]:
                pen.lineTo(pt)
            pen.closePath()
    return pen.glyph()


def monogram():
    """The hosts' block: a bevelled square holding C, J and D on a shared baseline."""
    s = 0.36
    frame = shape([octo(1, 0.5, 23, 12.5, 3)], 0.9)
    letters = []
    for ch, ox in (("C", 3.3), ("J", 9.4), ("D", 14.8)):
        for st in G[ch][1]:
            letters.append([(ox + x * 0.56, 2.9 + y * 0.56) for x, y in st])
    inner = shape(letters, 0.85)
    return 24, unary_union([frame, inner])


def build(style, out_dir):
    fam = "TBP Twelve"
    names, glyphs, advances, cmap = [".notdef", "space"], {}, {}, {32: "space"}
    pen = TTGlyphPen(None)
    glyphs[".notdef"] = draw(shape([octo(1, 1, 7, 11, 1)]), SB); advances[".notdef"] = (round((8 + 2 * SB) * U), round(SB * U))
    glyphs["space"] = pen.glyph(); advances["space"] = (round(4.2 * U), 0)
    glyphs["nbspace"] = TTGlyphPen(None).glyph(); advances["nbspace"] = (round(4.2 * U), 0); names.append("nbspace"); cmap[0xA0] = "nbspace"

    def add(name, cp, width, geom, top):
        if style == "Cut":
            geom = cut(geom, top)
        glyphs[name] = draw(geom, SB)
        advances[name] = (round((width + 2 * SB) * U), round(SB * U))
        names.append(name)
        if cp is not None:
            cmap[cp] = name

    for ch, (width, strokes) in G.items():
        name = f"uni{ord(ch):04X}"
        add(name, ord(ch), width, shape(strokes), 12)
        if ch.isalpha() and ch.isascii():
            sm = scale_small(strokes)
            add(f"uni{ord(ch.lower()):04X}", ord(ch.lower()), 1 + (width - 2) * 0.92 + 1, shape(sm), 12 * SMALL)
    # accented letters for names (Gün, Hoenisch's umlaut-free but others may need them)
    marks = {"̈": lambda w, top: [[(w / 2 - 1.6, top + 1.9), (w / 2 - 1.6, top + 1.91)],
                                       [(w / 2 + 1.6, top + 1.9), (w / 2 + 1.6, top + 1.91)]],
             "́": lambda w, top: [[(w / 2 - 0.8, top + 1.6), (w / 2 + 1.2, top + 3.2)]]}
    for base, mark, up, low in (("U", "̈", 0xDC, 0xFC), ("O", "̈", 0xD6, 0xF6), ("A", "̈", 0xC4, 0xE4),
                                ("E", "́", 0xC9, 0xE9)):
        width, strokes = G[base]
        add(f"uni{up:04X}", up, width, shape(strokes + marks[mark](width, 11)), 12)
        sm = scale_small(strokes)
        sw = 1 + (width - 2) * 0.92 + 1
        add(f"uni{low:04X}", low, sw, shape(sm + marks[mark](sw, 1 + 10 * SMALL)), 12 * SMALL)
    w, g = monogram()
    add("uniE000", 0xE000, w, g, 12)

    fb = FontBuilder(UPM, isTTF=True)
    fb.setupGlyphOrder(names)
    fb.setupCharacterMap(cmap)
    fb.setupGlyf(glyphs)
    fb.setupHorizontalMetrics(advances)
    fb.setupHorizontalHeader(ascent=860, descent=-220)
    fb.setupNameTable({"familyName": fam, "styleName": style,
                       "uniqueFontIdentifier": f"TBPTwelve-{style};1.000",
                       "fullName": f"{fam} {style}", "psName": f"TBPTwelve-{style}",
                       "version": "Version 1.000",
                       "copyright": "Made for The Bitcoin Podcast (Corey, Jessie and Dee), 2026"})
    fb.setupOS2(sTypoAscender=860, sTypoDescender=-220, sTypoLineGap=0, usWinAscent=900, usWinDescent=260,
                sxHeight=round(12 * SMALL * U), sCapHeight=12 * U, usWeightClass=800, fsSelection=0x40)
    fb.setupPost()
    path = Path(out_dir) / f"TBPTwelve-{style}.ttf"
    fb.save(path)
    print("wrote", path, len(names), "glyphs")


if __name__ == "__main__":
    out = Path(sys.argv[1]); out.mkdir(parents=True, exist_ok=True)
    for st in ("Solid", "Cut"):
        build(st, out)
