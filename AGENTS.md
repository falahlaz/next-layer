# Next Layer — production instructions
For episode production, read the local `brand/` files, `docs/HANDOFF.md` and the active episode’s `STATUS.md`. Restore those inputs from the original kit if they are missing. See `docs/SETUP.md` for the environment.

## Skills and version control

- Use `.agents/skills/` as the source of truth for Next Layer skills. Open Codex at the repository root to load the project skills.
- After editing a skill, review the relevant diff, commit the skill changes and push them to `origin` on `falahlaz/next-layer`. Stage only files changed for the current request. On another device, pull the repository before editing.
- Keep credentials, unpublished episode work and provider account references in the local workspace. The GitHub repository is public.

## Operating contract
- For pilot production, audit dependencies, assets and MCP capabilities before building. Update `plans/001-opening.md` and follow the owner’s review and build instructions. Record actual outputs and blockers in episode `STATUS.md`.
- Load only relevant `.agents/skills/*/SKILL.md` at each stage. English audience content; Indonesian operator reports are fine. One central question, conflict, evidence, counterargument and payoff. Never invent claims, citations, footage or results.
- Preserve the approved narration and script. Do not regenerate. Use ElevenLabs for production music. Reserve temporary synthesis for previews. Estimate and obtain explicit approval before any paid generation. Reuse approved assets and record cost, source, model, generation ID, rights and local file.
- **No burned-in subtitles or narration captions anywhere** (opening, long-form and shorts). Do not render transcript, SRT, word-by-word captions or karaoke. Titles, charts, data labels and selective non-verbatim emphasis are allowed. Internal audio alignment is still useful. Optional separate caption files only on owner request.
- Use narration-first mixing, intentional dynamic music and restrained SFX; review the question beat and title reveal. Measure audio; do not claim targets were achieved without evidence.
- Use licensed relevant real footage; log asset-specific rights and provenance. No unlicensed YouTube clips or fake archival footage. Do not confuse illustrative placeholders with footage. No automatic publishing, API key exposure, overwriting approved assets or unapproved charges.
- Mac M1/8 GB: preview 540p at concurrency 1; final 1080p at concurrency 1–2. Keep assets local/cached and rendering resumable. No heavy local AI. Complete opening before extracting reusable engine or full episode production.
- Never mark missing assets, untested code or unverified rights as complete. Human review of actual rendered preview required before final export.
