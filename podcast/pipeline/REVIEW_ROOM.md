# Review room: video slots

The review room is a private claude.ai artifact. Each episode's review copy goes there as `review/partNN.mp4` files (from `review_copy.py`), and an `eps/eNN` doc describes the episode. The artifact's asset store holds 1 GB, which is enough for about 5 episodes of video at once. Slots are managed as a rolling window:

- **At most about 5 episodes have video in the room** at any time. Stay under the 1 GB cap.
- **An episode's video leaves only when it is fully approved** (`status: "approved"`). Delete only its asset files and set `parts: []` on its doc. Its notes, chapters, clips and flags stay.
- **Sending notes keeps the slot.** When the notes are applied and the episode is re-rendered, the new cut replaces the old video in place: upload the new parts, point the doc at them, delete the old parts, and set `status: "review"` and `changesAt` (the page shows "New cut ready").
- **Rendered episodes without a slot** get an `eps/eNN` doc with title, duration, chapters, clips, flags, renderedAt, `status: "queued"` and `parts: []`. The page shows "Rendered, next in line".
- **Free slots are filled in episode order** from the queued episodes.
- When an episode's parts are replaced, delete the superseded asset files.

On the render PC, `then-now/scripts/ep_doc.py <build dir> <out.json> <blob ids…>` builds a doc for an uploaded episode. Pass `--queued` in place of the ids to build a queued one.

## Applying a note

When a note is applied, update its `notes/<id>` doc with `done: true`, a short `fixedNote` saying what changed, and `fixedT`. `fixedT` is the time in seconds (one decimal) in the new cut where the fixed sentence starts. Take it from that build's `captions.srt`: match the note's sentence, and use the start of the first caption cue of that sentence. Clicking the note in the room then jumps to the fix, 3 seconds early. The note's own `t` is the time in the cut it was written on, so leave it unchanged.

## Record of approvals

When an episode is approved, before its video leaves the room:

1. Keep its approved build (`podcast/build/NN-*/review/` and the final render) on the render PC. Don't re-render over it.
2. Add a row to `podcast/APPROVED.md` with the episode, the approved time, the publish date and destinations, the duration, and the sha256 of each approved part. That shows exactly which cut was signed off.

The page also writes an append-only `approvals` collection (ep, title, action `approved`/`unapproved`, at, when, youtube, spotify, renderedAt, duration, openNotes). Never delete or edit those docs. When an episode is later scheduled or published, add another `approvals` doc with action `scheduled` or `published`. The `eps/eNN` doc also keeps `status`, `approvedAt` and `schedule` after its video is removed.

When publishing, mark the episode as altered or synthetic content on YouTube, because the narration is an AI voice clone.
