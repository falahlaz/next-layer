---
name: quality-control
description: Check factual, licensing, audio, visual and export quality.
---

# Workflow
- Run `npm run check:pilot` for the pilot and `npm run qc:video -- FILE` for the actual export. Check full decode, dimensions, frame rate, frame count, and picture and audio duration against the storyboard.
- Watch the full preview and check the first, middle, and last frames of each shot. Inspect both sides of renderer handoffs for timing, framing, and color continuity. Check character poses and hand-to-prop contact at close range. Verify shots follow the narration and screen text excludes burned-in subtitles.
- Listen to the rendered preview, checking narration intelligibility and music ducking. Measure integrated loudness and true peak. When an unchanged mix was copied, compare the encoded audio-stream hash with the approved file. Confirm music provenance, claim sources, footage rights, and actual footage coverage.
- Record the checks performed and any open issues. Obtain human review of the actual preview before final export.
