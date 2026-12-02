---
name: video-editing
description: Assemble, mix and render Next Layer documentary cuts from Remotion and other motion tools.
---

# Workflow
Validate assets against the storyboard and use FFmpeg to trim and assemble the rendered shots by frame range. For a cut with several renderers, match frame rate, dimensions, and pixel aspect ratio across masters. Check frame counts at handoff, especially when an image sequence includes the frame at the exclusive end. Render long sections in resumable batches, keeping successful masters for targeted retries. Record actual footage coverage and output paths.

For a visual-only revision with identical timing, copy the approved audio stream. If timing changes, align edits to the approved narration, preserve the takes, and check mix levels and clipping. Keep music below speech. Use approved ElevenLabs music for final delivery and reserve draft music for previews.

Use 540p previews and low concurrency on M1. Deliver a 1080p final after human review of the rendered preview. Limit on-screen copy to editorial titles, data labels, contextual lower thirds, and selective non-verbatim emphasis. Label temporary or fallback cuts as previews.
