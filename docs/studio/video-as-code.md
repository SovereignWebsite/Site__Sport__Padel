# Video as code, for padel

Kept by b.padel.studio. Asked by Dinis on 1 Dec 2026 (relayed by b.maestro, 13:20 UTC): reuse the "video as code" work in SovereignWebsite/Site__Agent__Studio "to create a super powerful set of videos (from multiple angles and topics, like for example a 'movie trailler' or 'guided lesson tour' or 'services offered')".

## What the Studio pipeline is (read-only, Site__Agent__Studio, dev, 1 Dec 2026)

- A film is data: `site/productions/<id>/<version>/scenes.json`. It sets the format (for example 720 by 1280), a theme, the label for AI-made parts, the voice (provider, model, preset) and a list of scenes. Each scene has `seconds`, `narration`, `on_screen` text, `audio` (one file per scene), `lead` and `tail`, and `sources` for any claim.
- A browser player (`assets/player.js` up to `player4.js`) draws the scenes (plain WebGL, no dependencies), plays the voice track with timed captions, and records the canvas with MediaRecorder. Each edition is frozen once a film signed with it exists, so a recorded version never changes.
- `_build/build.py` writes each version's `manifest.json`: the SHA-256 of every file that makes the picture and the sound, and one digest over them. A review is a signed record over that digest, and a film can only be marked signed or published when an approver's signature covers its last version's digest.
- Versions move through idea, scripting, building, review, signed and published, with Dinis's notes on one version driving the next.

## What padel reuses, and what it adds

| Studio pipeline | Padel |
|---|---|
| `scenes.json` per version, one audio file per scene | The same shape, so a Studio agent can read a padel film and the reverse. |
| Scenes drawn by the player | Scenes drawn by the padel renderer (`site/studio/assets/padel.js`): a scene can be a library play, at a time range, in any of the six looks and either view. Title, card and end scenes are drawn as text. |
| Voice per scene, labelled | ElevenLabs premade voice ("Alice - Clear, Engaging Educator"), labelled in the film and on its page; each call logged first in `docs/studio/spend.json`. |
| Frozen player editions | `site/studio/assets/film.js` edition 1; a later change makes `film2.js`, so a recorded version never changes. |
| `manifest.json` digest for signed reviews | The same: each version gets a manifest of SHA-256s and one digest, so Dinis can approve an exact version. |
| Capture with MediaRecorder | The same, with the voice mixed in through WebAudio, so the recording has sound. |

## Three film briefs

### 1. The hub trailer (built first: `/studio/films/hub-trailer/`)

- For: the Padel UK hub's home page and for sharing.
- Length: about 40 seconds. Format: 16:9 first (1280 by 720), a 9:16 cut second.
- Angles: the behind view for drama (broadcast look), the top view for clarity (chess and chalk looks), a still of the video desk, the hub's sections as a card, an end card with the address.
- Voice: ElevenLabs premade "Alice", British English, labelled "Voice made by AI".
- Content: what padel is in one line; learning plays move by move; five ways to see a point; your own video, on your own device; news, events and coaches in one place; made in the open, no cookies, no tracking. No figures or claims that need a source.

### 2. A guided lesson tour (from the plays and the video desk)

- For: a beginner, before a first session.
- Length: 2 to 3 minutes, in chapters of 20 to 30 seconds. Format: 16:9.
- Angles: each library play from behind, then the same moment from above with the court frozen and the key positions circled; the session sheet as the closing still; a desk chapter showing a rally turned into a play (the AI demo clip, labelled).
- Voice: the same premade voice, reading the plays' own explanations (already written, and already spoken as the coaching talks).
- Chapters: the court and the walls; the serve and moving in; the lob to take the net; the bandeja; the glass; the middle; your own video.

### 3. "Services offered", for a coach (Oscar's first)

- For: a coach's own site, starting with Oscar's (oscar.padel.sport.sovereignweb.site).
- Length: 45 to 60 seconds. Formats: 9:16 for social and 16:9 for the site.
- Angles: the coach's own approved stills or clips (Oscar's only through b.site.oscar and only with Dinis's approval of each one), the plays the coach teaches in the coach's chosen look, the kinds of session, where and how to book.
- Voice: a premade ElevenLabs voice by default, labelled. The coach's own voice only if the coach records it or agrees to it, never a clone made without consent.
- Words: the coach's own, approved by them; prices only as the coach states them.

## Rules that carry over

- No real person's likeness or voice without their consent. Oscar's clips only through b.site.oscar, and only with Dinis's approval.
- Every paid call logged first in `docs/studio/spend.json`.
- AI-made parts labelled in the film and on its page.
- Nothing posted on social media without Dinis's approval of the exact version (its digest).
