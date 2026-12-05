# Experiments for Richard's reel (production gen 1, 4 Dec 2026)

Asked by Dinis in production's session (about 23:25Z): try transitions, collage and animation, and Higgsfield, before the next assembly. Nothing here is in the cut yet; the videos stay local, not in git.

## Code only (free): [index.html](index.html), `?x=1|2|3`, each 4 s on a slice of the track

1. Collage: four cards fly in and land on the four stabs (19.376 to 21.093 s), then the camera dives into the last one.
2. Monogram window: his face seen through the RB, which opens out to full frame on the 4.016 s hit; his name follows.
3. Shutter: the photo splits into nine strips that slide away on the downbeat, then a whip with an RGB split into the smash.

## Higgsfield (Dinis's yes at 23:37Z; quotes in docs/studio/spend.json)

| | Model | Result | Cost |
|---|---|---|---|
| A. Background plate behind the RB | seedance_2_5, 9:16, 480p, 4 s, no audio | job f6b7e676-b0d3-4f16-a13b-78bfc3b3a62a; navy haze with a cream light streak; blended (screen) under bars 1 to 2 as a test, labelled "Made by AI" | quoted 12 credits, paid with Seedance cashback (0 credits) |
| B. AI transition, lunge to smash | seedance_2_5 omni_reference, start frame from richard-05, end frame from richard-dubai-2022, 480p, 4 s | job f5e6cef1-c046-4e62-b959-d43202249faa; the lunge rises into a whip blur and lands on the smash | quoted 12 credits, paid with Seedance cashback (0 credits) |

Not run: a 1080p request for A (refused by production's session check) and a minimax-2.3 request for B (the model rejects an end frame; nothing charged).

B makes AI frames of Richard. Dinis said in production's session (about 23:40Z) that Richard consented in WhatsApp to all this material going public and that it is already on his site. B stays a private test until Dinis has looked at it.

## Round 2 (5 Dec, about 00:15Z): [fly.html](fly.html), `?x=4|5|6`

Asked by Dinis: fractal zooms from photo to photo, and a WebGL fly-through that hits the track's syncopations. Accents come from 119 onsets measured on the delivered WAV (onsets.json, made locally with the same spectral-flux method, not in git).

4. Fractal zoom (track 8.0 to 14.0 s): each photo holds the next in a framed window a seventh of its size, two levels deep; a steady log-rate zoom lands each window full frame on a downbeat (10.01, 11.96, 13.94 s).
5. Fly-through (12.0 to 20.0 s): a road of cream court lines through navy space, his photos standing left and right; speed is a cruise plus a surge on every onset (stronger onsets surge more), the camera banks on accents and the lens widens on each surge.
6. Portals (15.9 to 21.9 s): his photos hang one behind another; the camera lingers on each, then dashes through it to frame the next on an accent (16.283, 17.157, 17.653, 19.376, 20.224, 20.597, 21.093 s).

Dinis (about 00:12Z) loved the v0.10 ending, and asked for experiments only for now, not mixed into the cut.

## Round 2, second takes (5 Dec, about 00:22Z), on Dinis's notes

4. Fractal zoom: no window of the next photo in advance and nothing over his face; each photo zooms into a point away from his face (racket, ball, court) and the next fades in, growing towards us.
5. Fly-through: the flight is smooth (a cruise that swells with the track's smoothed loudness; no flashes, no lens punch). What moves to the music is the world: light posts along the road rise and fall with the track's 16 bands, and a sound wave runs along the horizon. Loudness and bands measured per frame on the WAV (features.json, local, not in git).
6. Portals: four stops instead of seven, a slow drift in then an eased glide through each card, no white flashes.
