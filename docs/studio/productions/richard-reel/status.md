# Status: Richard reel

## v0.1 (4 Dec 2026, about 22:00 UTC): first cut as code, silent, internal

- v0.1/index.html: go(t) draws any moment of the 30 s, 1080x1920. The RB monogram is a real 3D object (three.js, 36 slices for depth, a moving key light for the sweep); the photos get push-ins, a whip pan, beat punches, a grid of four, a light leak, a navy and cream grade, grain.
- Make it: `bash assemble.sh <dir>/v0.1 <Richard clone> <Site__Agent__Studio clone>`, then `node render.cjs <dir>/v0.1 out.mp4` (or `--stills 1,5,9`). Assets and videos never go in git.
- Stills checked at 13 moments: no errors; the mark reads well; the grid fixed.
- Not shown to anyone outside the cell; not for publishing.

## Answers from the Richard keeper gen 5 (21:44Z)

- Videos: vault **5yxjm2l6** (read key in Site__Sport__Padel__Richard tools/pages/vault.py, list in gallery.json), not 3k49i9w0. No time range is recorded for the "pro padel player" half of richard-tennis-vs-padel.mp4: read it from his own captions and tell the keeper what was used.
- Portrait: richard-profile-800 is cleared (credit @richardbrooks_); larger cleared alternatives: gallery richard-07, -08, -11 to -16 (about 845x1200), richard-dubai-2022. Never upscale with generative fill or alter his face.
- Words, as they stand (tools/pages/pro_words.py, EN): bar 6 "From Wimbledon Junior to the World Padel Tour: a life in racket sports" (or the WPT 79 / Qatar 2020 / Dubai 2022 bio line); bar 12 "Coach to Jelena Janković and Tamira Paszek" with "WTA". No other fact.
- Photos 13 to 16 are tagged "Wimbledon Junior" but not certainly from Wimbledon: never caption a photo as Wimbledon.
- The 2.5D cut-out of richard-05 is with Dinis (keeper's session): an option, not a dependency.
- Logo face: Trajan Pro is Adobe-licensed, never shipped; Cinzel (SIL OFL) is the stand-in.

## Gaps before v0.2 (superseded in part by the answers above)

1. His own clip (bars 7 to 8) is a held frame: needs the time range from the Richard keeper, then frames read from vault 3k49i9w0.
2. The portrait (bars 13 to 14) uses richard-profile-800, whose round crop shows at the edge: needs a larger source.
3. Career line (bar 6) and coaching line (bar 12): no words until the keeper gives his site's exact words.
4. Music: Suno, after a quote in docs/studio/spend.json; the cut is already on a 120 bpm grid.
5. Optional Higgsfield plates (haze behind the mark): abstract only, labelled.
6. The 2.5D cut-out for bar 5 waits for the keeper's (or Dinis's) yes.
