"""Script text -> the words a synthetic voice should actually say.

Used only for TTS input (and for checking what the voice said). Captions and the
script keep the written form, so "479,808" stays on screen while the voice reads
"four hundred seventy-nine thousand, eight hundred eight".

    spoken("August 9th, block 479,808.")  ->  "August ninth, block four hundred seventy-nine thousand, eight hundred eight."
    spoken("In 2016, Bitcoin Core 0.13.1")  ->  "In twenty sixteen, Bitcoin Core zero point thirteen point one"
"""
from __future__ import annotations

import re
from pathlib import Path

_ONES = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten",
         "eleven", "twelve", "thirteen", "fourteen", "fifteen", "sixteen", "seventeen", "eighteen", "nineteen"]
_TENS = ["", "", "twenty", "thirty", "forty", "fifty", "sixty", "seventy", "eighty", "ninety"]
_SCALES = [(10 ** 12, "trillion"), (10 ** 9, "billion"), (10 ** 6, "million"), (1000, "thousand")]
_ORD = {"one": "first", "two": "second", "three": "third", "five": "fifth", "eight": "eighth",
        "nine": "ninth", "twelve": "twelfth"}


def cardinal(n: int) -> str:
    if n < 0:
        return "minus " + cardinal(-n)
    if n < 20:
        return _ONES[n]
    if n < 100:
        return _TENS[n // 10] + ("-" + _ONES[n % 10] if n % 10 else "")
    if n < 1000:
        return _ONES[n // 100] + " hundred" + (" " + cardinal(n % 100) if n % 100 else "")
    for size, name in _SCALES:
        if n >= size:
            head, rest = divmod(n, size)
            tail = ""
            if rest:
                tail = (", " if rest >= 100 else " ") + cardinal(rest)
            return f"{cardinal(head)} {name}{tail}"
    raise ValueError(n)


def ordinal(n: int) -> str:
    words = cardinal(n)
    m = re.search(r"([a-z]+)$", words)
    last = m.group(1)
    if last in _ORD:
        new = _ORD[last]
    elif last.endswith("y"):
        new = last[:-1] + "ieth"
    else:
        new = last + "th"
    return words[:m.start()] + new


def year(n: int) -> str:
    if 2000 <= n <= 2009:
        return cardinal(n)
    hi, lo = divmod(n, 100)
    if lo == 0:
        return cardinal(hi) + " hundred"
    return cardinal(hi) + " " + ("oh " + _ONES[lo] if lo < 10 else cardinal(lo))


def _digits(s: str) -> str:
    return " ".join(_ONES[int(d)] for d in s)


def _decimal(whole: str, frac: str) -> str:
    return f"{cardinal(int(whole))} point {_digits(frac)}"


# Built-in readings that hold for every episode. Episode lexicons (pronunciation.md
# LETTERS rows, episode.yaml `tts_say:`) are added on top.
BUILTIN = {
    "TBP's: Then to Now": "T B P's Then to Now",
    "TBP's: Then / Now": "T B P's Then to Now",
    "Then / Now": "Then to Now",
    "TBP's": "T B P's",
    "TBP": "T B P",
    "SegWit2x": "SegWit two x",
    # names, as the host says them
    "Pieter Wuille": "Peter While",
    "Wuille": "While",
    "Roger Ver": "Roger Vair",
    "Ver": "Vair",
    "F2Pool": "F two Pool",
    "e.g.": "for example",
    "i.e.": "that is",
    "vs.": "versus",
}


def lexicon(episode: Path | None) -> dict[str, str]:
    """Readings for this episode: built-ins, acronyms marked LETTERS in pronunciation.md,
    and any `tts_say: {written: spoken}` map in episode.yaml."""
    lex = dict(BUILTIN)
    if episode is None:
        return lex
    pron = episode / "pronunciation.md"
    if pron.exists():
        for line in pron.read_text(encoding="utf-8").splitlines():
            cells = [c.strip() for c in line.strip().strip("|").split("|")]
            if len(cells) < 2 or not cells[1].upper().startswith("LETTERS"):
                continue
            for written in re.split(r"\s*[/,]\s*", re.sub(r"\(.*?\)", "", cells[0])):
                written = written.strip().strip("`")
                m = re.fullmatch(r"([A-Z]{2,6})('s|s)?", written)
                if m and written not in lex:
                    lex[written] = " ".join(m.group(1)) + (m.group(2) or "")
    cfg = episode / "episode.yaml"
    if cfg.exists():
        import yaml
        extra = (yaml.safe_load(cfg.read_text(encoding="utf-8")) or {}).get("tts_say") or {}
        lex.update({str(k): str(v) for k, v in extra.items()})
    return lex


_SCALE_WORD = r"(thousand|million|billion|trillion)"


def spoken(text: str, lex: dict[str, str] | None = None) -> str:
    t = text.replace("’", "'").replace(" ", " ")
    for written in sorted(lex or BUILTIN, key=len, reverse=True):
        say = (lex or BUILTIN)[written]
        if re.match(r"\w", written[0]):
            t = re.sub(rf"(?<![\w']){re.escape(written)}(?![\w])", say, t)
        else:
            t = t.replace(written, say)
    # initials: "C. Northcote" -> "C Northcote" (no full stop for the voice to pause on)
    t = re.sub(r"(?<![\w.])([A-Z])\.(?=\s+[A-Z])", r"\1", t)
    # clock times: 2:58 -> two fifty-eight, 9:05 -> nine oh five, 3:00 -> three o'clock
    t = re.sub(r"\b(\d{1,2}):(\d{2})\b(?!:)", lambda m: cardinal(int(m.group(1))) + (
        " o'clock" if m.group(2) == "00" else " oh " + _ONES[int(m.group(2))] if m.group(2)[0] == "0"
        else " " + cardinal(int(m.group(2)))), t)
    # ranges: 2015–2017, 10-20 percent
    t = re.sub(r"(\d)\s*[–—]\s*(\d)", r"\1 to \2", t)
    # money: $1.5 billion, $128, $0.50
    t = re.sub(rf"\$(\d[\d,]*(?:\.\d+)?)(\s+{_SCALE_WORD})?",
               lambda m: f"{m.group(1)}{m.group(2) or ''} dollars", t)
    t = re.sub(r"(\d)\s*%", r"\1 percent", t)
    # versions with two or more dots: 0.13.1 -> zero point thirteen point one
    t = re.sub(r"\b\d+(?:\.\d+){2,}\b", lambda m: " point ".join(cardinal(int(p)) for p in m.group(0).split(".")), t)
    # ordinals: 9th, 21st, 1,000th
    t = re.sub(r"\b(\d[\d,]*)(st|nd|rd|th)\b", lambda m: ordinal(int(m.group(1).replace(",", ""))), t)
    # decimals: 0.13, 1.5
    t = re.sub(r"\b(\d+)\.(\d+)\b", lambda m: _decimal(m.group(1), m.group(2)), t)
    # decades: 1990s
    t = re.sub(r"\b(1[89]|20)(\d)0s\b", lambda m: re.sub(r"y$", "ies", year(int(m.group(1) + m.group(2) + "0"))), t)
    # digits glued to letters: 2MB -> 2 MB, btc1 -> btc 1 (read as numbers below)
    t = re.sub(r"(?<=[A-Za-z])(?=\d)|(?<=\d)(?=[A-Za-z])", " ", t)

    def number(m: re.Match) -> str:
        s = m.group(0)
        n = int(s.replace(",", ""))
        if "," not in s and len(s) == 4 and 1100 <= n <= 2099:
            return year(n)
        if len(s) > 1 and s.startswith("0") and "," not in s:
            return _digits(s)
        return cardinal(n)

    t = re.sub(r"(?<![\w.])(?<!\d,)(?:\d{1,3}(?:,\d{3})+|\d+)(?!\d|,\d)", number, t)
    return re.sub(r"\s{2,}", " ", t).strip()


_NUMWORDS = set(_ONES + _TENS[2:] + ["hundred", "thousand", "million", "billion", "trillion", "point",
                                     "minus"])  # not "dollars"/"percent": Whisper adds and drops those freely
# "May 10th" is often transcribed "May 10": the check compares ordinals as plain numbers
_ORDINAL_TO_CARDINAL = {ordinal(n).split("-")[-1]: _ONES[n] for n in range(1, 20)}
_ORDINAL_TO_CARDINAL.update({ordinal(n): cardinal(n) for n in range(20, 100, 10)})


def number_words(text: str, lex: dict[str, str] | None = None) -> list[str]:
    """The number words in `text` once read aloud, in order (digits normalised to words),
    for a strict check that the voice said the right numbers."""
    # Whisper writes a spoken pause inside a long number as "26 300" or "481-824"
    text = re.sub(r"\b(\d{1,3})[ -](\d{3})\b(?![.,]?\d)", r"\1,\2", text)
    # and drops or swaps separators: 2,048 / 2048, 06:42 / 0642, 2:58 / 2.58. Compare the digits.
    text = re.sub(r"(?<=\d)[,:.](?=\d)", "", text)
    text = re.sub(r"(?<=[A-Za-z])\.(?=\d)", " ", text)  # "Block.one" is transcribed "block.1"
    # "a hundred tokens" is transcribed "100 tokens"
    text = re.sub(r"\b[Aa] (hundred|thousand|million|billion)\b", r"one \1", text)
    words = re.findall(r"[a-z]+", spoken(text, lex).lower().replace("-", " "))
    words = [_ORDINAL_TO_CARDINAL.get(w, w) for w in words]
    out = []
    for i, w in enumerate(words):
        # "the hundred thousand sites" is transcribed "the 100,000 sites": a bare scale word means one
        if w in ("hundred", "thousand", "million", "billion") and (i == 0 or words[i - 1] not in _NUMWORDS):
            out.append("one")
        if w in _NUMWORDS:
            out.append(w)
    return out
