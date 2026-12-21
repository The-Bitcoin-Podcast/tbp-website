"""Narration text for the voice from the episode script: the pipeline's own sentences, in order, one
paragraph per NARRATOR block. Numbers the voice misreads are spelled out (the script keeps digits)."""
import sys
from pathlib import Path

sys.path.insert(0, str(Path("podcast/pipeline").resolve()))
from script_parse import parse_script  # noqa: E402

SAY = {"1,920,000": "one million, nine hundred twenty thousand"}
items = parse_script(Path(sys.argv[1]).read_text(encoding="utf-8"))
blocks = [" ".join(i["sentences"]) for i in items if i["kind"] == "narration"]
text = "\n".join(blocks) + "\n"
for k, v in SAY.items():
    text = text.replace(k, v)
Path(sys.argv[2]).write_text(text, encoding="utf-8")
print(len(blocks), "blocks,", sum(len(i["sentences"]) for i in items if i["kind"] == "narration"), "sentences,", len(text.split()), "words")
