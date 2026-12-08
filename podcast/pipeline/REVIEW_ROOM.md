# Review room: video slots

The review room is a private claude.ai artifact. Each episode's review copy goes there as `review/partNN.mp4` files (from `review_copy.py`), and an `eps/eNN` doc describes the episode. The artifact's asset store holds 1 GB, which is enough for about 5 episodes of video at once. Slots are managed as a rolling window:

- **At most about 5 episodes have video in the room** at any time. Stay under the 1 GB cap.
- **An episode's video leaves** when its status becomes `approved` or `changes` (notes sent). Delete only its asset files and set `parts: []` on its doc. Its notes, chapters, clips and flags stay.
- **A new cut takes a slot again.** When notes are applied and the episode is re-rendered, upload the new parts and set `status: "review"` and `changesAt` (the page shows "New cut ready").
- **Rendered episodes without a slot** get an `eps/eNN` doc with title, duration, chapters, clips, flags, renderedAt, `status: "queued"` and `parts: []`. The page shows "Rendered, next in line".
- **Free slots are filled in episode order** from the queued episodes.
- When an episode's parts are replaced, delete the superseded asset files.

On the render PC, `then-now/scripts/ep_doc.py <build dir> <out.json> <blob ids…>` builds a doc for an uploaded episode. Pass `--queued` in place of the ids to build a queued one.

## Record of approvals

When an episode is approved, before its video leaves the room:

1. Keep its approved build (`podcast/build/NN-*/review/` and the final render) on the render PC. Don't re-render over it.
2. Add a row to `podcast/APPROVED.md` with the episode, the approved time, the publish date and destinations, the duration, and the sha256 of each approved part. That shows exactly which cut was signed off.

The `eps/eNN` doc in the room also keeps `status`, `approvedAt` and `schedule` after its video is removed.
