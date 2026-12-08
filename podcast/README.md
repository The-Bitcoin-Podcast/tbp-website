# Then / Now: production pipeline

You record the narration. The pipeline does the rest: it keeps your best takes, cuts the archive clips, levels and masters the audio, and renders the YouTube video.

```
script.md + episode.yaml ─┐
your narration recording ─┼─► podcast/pipeline/make.py ─► episode.mp3   (Spotify / RSS host)
archive episode audio ────┘                              episode.mp4   (YouTube, 1080p)
                                                         captions.srt, chapters.txt, report.txt
```

## Making an episode

1. **Refresh the `[DATA]` numbers** in `script.md` and `episode.yaml` (prices, TVL). Each one says where it comes from.
2. **Record the narration.** Read every `NARRATOR:` passage, top to bottom, in one file. If you have to, split it across several files, named so they sort in order.
   - **Flub a line?** Pause, then say the whole sentence again. The pipeline keeps your *last* complete take of each sentence and drops everything else, including "uh, let me redo that".
   - Don't read the clips, `[CHART]` lines or `[DATA]` notes. Read everything under `NARRATOR:`.
   - Leave a breath between sentences. The pipeline removes long pauses, so take your time.
   - Record WAV or high-quality M4A, mono is fine. Use a quiet room with soft surfaces (a closet full of clothes works well), with the mic about a fist away and slightly off-axis.
3. **Build it** (from the repo root):

   ```bash
   tbp-next/.venv-tools/bin/python podcast/pipeline/make.py plans/episodes/01-the-dao-hack --narration ~/Desktop/ep01.wav
   ```

   Several files: `--narration take1.wav pickups.wav`. Audio only: add `--no-video`. A first run takes about 5 minutes; it downloads the source episodes once and caches them.
4. **Read `report.txt`.**
   - `MISSING` lines are sentences the pipeline couldn't find in your recording. Record just those into a pickups file, then re-run with both files.
   - `CHECK` lines matched loosely. Give them a listen.
   - `RETAKE` lines show which take was kept.
5. **Listen to `episode.mp3` all the way through** before publishing, or watch it in the review room (step 6). That's the human sign-off.
6. **Send it to the review room.** Run `python podcast/pipeline/review_copy.py podcast/build/<episode>` and tell Claude it's ready. Claude uploads the review copy to the private Then / Now review room, where you watch, pin notes to timestamps, and tick **Approved for scheduling** with a publish date. Claude schedules approved episodes; nothing goes public before that date.
7. **Publish.**
   - Upload `episode.mp3` to the podcast host, which feeds Spotify and Apple.
   - Upload `episode.mp4` to YouTube, with `captions.srt` as the captions file.
   - Paste `chapters.txt` into the YouTube description, along with the show notes from `fact-check-and-show-notes.md`.

## What it does

| Step | File | How |
|---|---|---|
| Read the script | `script_parse.py` | Sections, narration sentences, `[CLIP]`, `[CHART]`, `[BROLL]` and `[STING]` cues. `[DATA]` notes are never read aloud; inline `code` is read as its words. |
| Archive clips | `clips.py` | For each quote, transcribes a window of the source episode around the script timestamp (local Whisper), finds the exact words, and cuts just before the first word to just after the last. Two-part clips are joined with a breath. |
| Your narration | `narration.py` | Transcribes your recording, finds every script sentence in order, keeps the last good take, and joins sentences recorded back to back. Retakes, flubs and long pauses are cut out. Names Whisper spells its own way ("Hygate's" as "high gates") still match, and stay in. |
| Assemble and master | `assemble.py` | Brings each piece to the same loudness so 2016 Skype calls sit level with you, puts everything in script order, and masters to -16 LUFS (the Spotify/Apple target) as a 160 kbps MP3. |
| B-roll | `broll.py` | Builds a short clip for each `[BROLL]` cue in `episode.yaml`: a real web page (archived via the Wayback Machine if need be) scrolling in a browser window whose address bar is the credit, source code scrolling to highlighted lines, a public-domain or CC film, or an animated graphic. Sources are captured or downloaded once and cached in `podcast/build/broll/`. |
| Video | `video.py` | Draws section cards, archive-quote cards and the charts defined in `episode.yaml` (headless Chrome), cuts in the b-roll, fades between visuals, adds a live waveform and burned-in captions, and writes `captions.srt` and YouTube chapters. |

## Per-episode files

- **`script.md`:** the words, as written. The format is described at the top of `script_parse.py`.
- **`episode.yaml`:** what the script can't say on its own:
  - `sources`: which archive episode each clip source means (`TBP68` → `tbp/066-tbp68-…`).
  - `charts`: the data for each `[CHART]`. The types are `tiles`, `steps`, `fork`, `compare`, `bars` and `scorecard`.
  - `broll`: one entry per `[BROLL: id]` cue. The kinds are `page`, `code`, `video` and `motion`; the format is at the top of `broll.py`. Credit every source on screen (`url`, `tag`) and in the show notes, and use only public-domain, CC or archival material.
  - `sections`: the names viewers see on the cards and chapters, when the script's own names are production terms ("Cold Open" → "Intro").

## Music

The intro and outro stings are placeholder chimes. To use real ones, drop `sting.wav` and `outro.wav` into `podcast/assets/`. They must be properly licensed: royalty-free, or made for the show.

## Requirements

- ffmpeg (with libass, libx264 and librubberband), Google Chrome, and the `tbp-next/.venv-tools` Python environment. It already has `mlx_whisper`, which needs an Apple Silicon Mac. The b-roll graphics also need Pillow and numpy: `uv pip install --python tbp-next/.venv-tools/bin/python pillow numpy`.
- Output goes to `podcast/build/` and is not committed.
