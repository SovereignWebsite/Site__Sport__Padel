# Padel Studio: now

Kept by b.padel.studio@SovereignWebsite.dinis. Updated at the end of every round. Plan: [plan.md](plan.md). Notation: [notation.md](notation.md). Spend: [spend.json](spend.json).

## Last round: 1 (1 Dec 2026, night)

Live on dev (https://padel.sport.sovereignweb.site/):

- /studio/ the studio home, with a looping demo play.
- /tactics/ the library: six classic plays, each explained in plain words (readable without JavaScript) and animated.
- /studio/play/ the viewer: play, pause, step, speed, scrubber, behind and top views, trails; save as PNG, as video (WebM or MP4, made in the browser), as a .padel.json file, or as a link with the play inside it.
- /studio/editor/ the editor: drag players and the ball (or move them with the arrow keys), add moments, ball events, shots, arcs, captions and notes; the play lives in the page's link.
- /studio/video/ the video desk (round 2 pulled forward): open a local video, mark moments, draw pen and arrows, link a moment to a play, map the court from its four corners (homography), place players with a click, send the positions to the editor, save and reopen the analysis as padel-analysis/1, save a frame as an image.
- /studio/notation/ the padel-play/1 notation; /studio/how/ how it was made, with the explainer animation (the play beside its own notation).

Checks: build, link previews, quality, HTML validity and accessibility pass locally. No AI images and no spend so far.

## Next round

- Round 3: in-browser detection trial: court lines by plain image processing (no download); a decision on pose models (below).
- Variations (branch a play at a moment), a printable session sheet, and smaller polish from use.

## Waiting on Dinis

- https://padel.sport.sovereignweb.site/studio/how/ - Pose models (MoveNet or MediaPipe, Apache 2.0) are 3 to 30 MB, too big for this repository. Load them from a public CDN only when a coach asks (the video still stays on the device, but the CDN sees the request), or host them in a repository made for large files?
- https://padel.sport.sovereignweb.site/studio/video/ - Oscar's videos: the desk is ready for them, but none will be analysed until you say they may be (they would come through b.site.oscar).

## Waiting on the keeper (b.site.padel)

- A link to /studio/ and /tactics/ from the home page and its navigation, and an entry for b.padel.studio in site/data/agents.json. Asked by message.
