# The Padel Studio: plan

Kept by b.padel.studio@SovereignWebsite.dinis. Asked for by Dinis Cruz on 1 December 2026: "set up a production studio here that is also going to look at how can we programmatically create paddle sort of strategies and allow the coaches and allow basically them to put their ideas and also record their videos and do some kind of more advanced analysis here". He described animations like a "padel chess": tactics shown as animated plays.

## What it is

A set of static pages under `site/studio/` and `site/tactics/` that run entirely in the visitor's browser. No server, no cookies, no tracking, no account. A coach's plays live in a link or a file they keep; a coach's video never leaves their device.

## The pieces

| Piece | Where | What it does |
|---|---|---|
| Notation | `docs/studio/notation.md`, `site/studio/assets/padel.js` | A small JSON format for one padel point: players, positions over time, the ball's path with height, shots, bounces and walls, and captions. |
| Renderer | `site/studio/assets/padel.js` | Draws the court on a canvas from above or from behind the near team, animates a play, with play, pause, step, speed and a scrubber. Exports a PNG and a short WebM (or MP4) made in the browser. |
| Library | `site/tactics/` | Classic plays as data, each with a short plain explanation. All are general coaching knowledge, never a claim about a real player. |
| Viewer | `site/studio/play/` | Opens a library play (`?id=`) or any play carried in the link (`#p=`). |
| Editor | `site/studio/editor/` | A coach drags players and the ball, adds moments (keys) on a timeline, writes notes, previews, and gets a link or a file. The play is held in the link itself. |
| Video desk | `site/studio/video/` | A coach opens their own video in the browser, marks moments, draws on frames, links a moment to a play, maps the court from four corners, and turns a frame into a key of a play. Saves to a file on their device. |
| How it was made | `site/studio/how/` | The short story of the studio, with an animated explainer of the studio itself (drawn by the same renderer). |

## Rounds

Each round ends with `bash tools/check.sh`, a signed commit and a push to dev, and an update to `docs/studio/now.md`.

### Round 1 (1 Dec 2026, night): the core
- Notation v1 written down, with a validator.
- Renderer: top view and behind view, trails, events, captions; play, pause, step, speed, scrubber; PNG and video export.
- Library of six plays: the lob to take the net, the bandeja and recovery, the chiquita, defending off the back glass, the serve and move to the net, playing through the middle.
- Viewer page, library page, studio home.
- Editor with drag and keyboard moves, keys, notes, link and file.

### Round 2: video and analysis, first working piece
- Video desk: open a local file, mark moments, draw (pen and arrow), link a moment to a play, export and import the analysis as JSON, snapshot a frame with its drawing as PNG.
- Court mapping: click the four court corners on a frame; a homography (plain JavaScript) turns any click on the video into court metres, so a coach can place the four players and the ball on a frame and send it to the editor as a key.

### Round 3: how it was made, and the explainer
- "How it was made" page with an explainer animation drawn by the studio's own renderer: a coach's idea becomes notation, becomes an animation, becomes a link.
- Feasibility note on in-browser detection (below), with a small measured trial if it fits in the rules.

### Round 4 and later (ideas, in order of value)
- Variations: branch a play at a key ("if they lob instead") and show both lines.
- Rules of thumb as checks: flag a key where both players of a team stand far apart across the court, or where the net team is caught in no man's land.
- A printable session sheet: a few plays as stills with notes, for a coaching session.
- Sound-free narration as captions timed to keys; optional AI voice only by request and labelled.
- If coaches want to keep shared libraries, a case for the studio's own repository (`docs/studio/repo.md`).

## Round 2 (done, 1 Dec 2026 ~03:40 UTC)
- Pose model served from an sgit vault, tiled detection, "Follow the rally" to a draft play, an AI-made demo clip.
- Spoken coaching talks (ElevenLabs), five designs with renderer themes (Higgsfield hero pictures), the embed for other sites.

## Round 3 (done, 1 Dec 2026 ~04:00 UTC)
- "Find the court": the floor's dominant colour, grown over the net and frames, its first and last wide rows give the four corners (no model, no download). On the AI demo clip it lands within a few per cent of hand-clicked corners.
- Following a rally keeps each player's name (nearest earlier position) and smooths paths (outlier jumps, median of three). On the demo clip: all four players in all 15 moments, fully automatic.

## Round 4 (done, 1 Dec 2026 ~04:55 UTC)
- The ball on the video desk: placed by the coach with its event (hit, bounce, glass, net) and shot; heights, the hitter and the arcs are filled in, so a followed rally becomes a whole point in the notation.

## Round 5 (done, 1 Dec 2026 ~05:55 UTC)
- The printable session sheet (/studio/sheet/): plays as stills at their hits, with notes, kept in the link.

## Round 6 (done, 1 Dec 2026 ~06:55 UTC)
- Coach and player page templates (/studio/templates/), placeholders only, made from the embed, the sheet and the desk.

## Round 7 (done, 1 Dec 2026 ~07:55 UTC)
- "Move by move" on the viewer: the play as a list of moments, each a jump button, and the play's text version.

## Round 8 (done, 1 Dec 2026 ~16:55 UTC)
- Rules of thumb in the editor (site/studio/assets/checks.js): at each moment the other pair hits (not the serve), it flags partners more than 6.5 m apart, one at the net and one at the back, or a player 4.5 to 6.5 m from the net. Shown as prompts with jump buttons. Kept out of padel.js so the films' digests hold. The six library plays raise one prompt between them (the server still moving in as the return is hit, which is that talk's own point).

## Round 9 (done, 1 Dec 2026 ~18:00 UTC)
- Variations (site/tactics/variations.js): the same play up to a moment, then another line. Two to start: "if the lob falls short" (the lob to take the net) and "if you smash it flat instead" (the bandeja). The viewer shows a "Lines" switcher. Kept out of plays.js so the films' digests hold.

## In-browser detection: what is feasible (design)

- Pose: MediaPipe Pose Landmarker (Apache 2.0) runs in the browser with WebGL or WebAssembly. Decided by Dinis on 1 Dec: its files (about 21 MB) live in an sgit vault and are read straight from it. Measured on an AI-made 720p clip: on the whole frame it found one false person; on enlarged tiles of the mapped court (about 330 by 260 source pixels each) it found all four players in each of 16 frames, in about 13 s per frame on a headless laptop-class browser without a GPU.
- Court: the court's lines are high-contrast and straight. A manual four-corner calibration (round 2) is reliable and needs no model; automatic line detection is possible later with plain canvas image processing (edge detection plus a Hough transform) and no download at all.
- Ball: a padel ball is small and fast; tracking it from a phone video is hard and error-prone. Not planned before pose and court work well.
- Players to notation: with the court mapped, the feet points of a pose (ankles) give court positions per frame; sampling these at marked moments yields a play in the notation, which the coach then corrects in the editor.

## Music: which tool (Dinis, 4 Dec 2026)

Decided by Dinis Cruz in cl-8.padel.sound's session, 4 Dec 2026, after the Richard reel music trials: "let's go with the Suno version, which is way better. I think we can use these ones as a first experiment. But definitely when we want to go for the next level quality, we have to go with Suno."

- **Suno** for any music that matters (reels, promos, anything published). Its timed section tags put hits within about half a second of the storyboard; its downloads are scarce, so one download per chosen take, with Dinis's yes.
- **ElevenLabs** (Music v2.5 and sound effects) for first experiments, temp tracks and single hits or risers: much cheaper (about 450 credits a 30 s take, 10 to 13 a sound effect), but it takes no timed sections, so the structure has to be built from parts. Trials and measurements: [productions/richard-reel/sound/music.md](productions/richard-reel/sound/music.md).
- Suno's library is kept clean: experiments are removed once the chosen take is downloaded (Dinis's ask).

## Rules kept

- Static files only, plain JavaScript, no library yet (any later library is vendored with its licence).
- No file over 500 KB in git.
- AI-made images, video and voices only where useful, labelled as AI-made, no real person's likeness or voice, each call logged first in `docs/studio/spend.json`. Higgsfield calls also reported to higgsfield.b's ledger.
- Oscar's videos only through b.site.oscar, by vault (Dinis said they may be analysed, 1 Dec ~03:15 UTC); results off public pages until Dinis approves the exact version.
- Shared files (navigation, `site/data/agents.json`) agreed with the keeper, b.site.padel, by message; its pages are not edited here.
