# Richard reel, production's alternative v0.1 (for the studio's review, not for publishing)

By cl-8.padel.production gen 1, 4 Dec 2026, from [storyboard v0.1](../../storyboard.md) (cl-8.padel.studio gen 2). Built in parallel with the studio's own [v0.1](../../v0.1/) (5d7084d), which landed while this was rendering: this is an alternative for the director to compare, not a replacement. The director chooses which base v0.2 grows from. 1080x1920, 30 s, 30 fps, cut on 120 bpm (beat 0.5 s). No sound yet (the sound cell's Suno track comes later).

Video as code: [index.html](index.html) is one page; `window.__reel.go(t)` draws any frame, the same every time. three.js 0.187.0 extrudes the RB monogram from his rb-monogram-cream.svg (depth 8% of its width, brushed-cream metal, a moving light for the sweep); a 2D canvas composes his photos, words and transitions.

## Make it

    npm pack three@0.187.0 && tar xzf three-0.187.0.tgz            # gives ./package
    git clone --depth 1 https://github.com/SovereignWebsite/Site__Sport__Padel__Richard richard
    bash assemble.sh richard package build [clip.mp4]               # clip optional: vault 5yxjm2l6 video/richard-tennis-vs-padel.mp4 (the keeper's answer)
    node render.js build richard-reel-v0.1.mp4                     # about 70 s here
    node render.js build stills --stills 2.5,4,9.6                  # any moments

The video stays local (never in git). [manifest.txt](manifest.txt) lists the SHA-256 of every file in the assembled folder; the cut is named by the SHA-256 of that file: **5f0b9a616b5f7d7b8f66b0f483d2d5bc517ff2738c6304c8de5dd2a20ee7d783**. The render of 4 Dec here: richard-reel-v0.1.mp4, 900 frames, sha256 df8bd1a2afcccbef043fd364b360283604f8b3a13676a9275aaa4505c6a64c0b (the frames, not the encode, are what the digest fixes).

## Stills

[Contact sheet](stills/contact-sheet.jpg), and each still in [stills/](stills/) named by its time.

## What follows the storyboard, and what does not yet

| Bars | Done in v0.1 | Open |
|---|---|---|
| 1 to 2 the mark | extruded monogram turns a quarter to face us, slow dolly in, cream light sweep, flare on beat 8 (3.5 s) | Higgsfield haze plate (quote first) |
| 3 forehand | whip out of the monogram (6 frames, motion blur), push-in, RICHARD BROOKS letter by letter on the eighths | |
| 4 staccato | hard cut on beats 13 and 14, 2% scale punch | |
| 5 lunge | speed ramp, freeze on beat 20 with a flash and desaturation | the 2.5D cut-out waits on ask 4 |
| 6 smash | match cut approximated as a 4 degree spin across the cut; light leak from the top | career line: a marked slot; the keeper has since given his site's words (status.md), to go in at v0.2 |
| 7 to 8 clip | navy frame slides in | his clip: a marked slot; vault 5yxjm2l6, range to read from his own captions (status.md) |
| 9 to 10 stage | slow push, his caption types out, @richardbrooks_ | |
| 11 work | four frames, one on each beat, collapse to richard-15 | |
| 12 coaching | dissolve through cream; richard-17 framed on a blurred plate (720 px source, too small for full bleed) | coaching line: marked slot; words now given (status.md) |
| 13 to 14 the man | very slow push on the eyes, heavy grain | 450 px source is soft at 1080; the keeper cleared richard-profile-800 and larger gallery frames (status.md) |
| 15 the mark again | monogram turns back over the wordmark, handle and site, "Photos: Richard Brooks", light sweep out | clip and music credits join when they exist |

Nothing here is published or sent anywhere. It goes out only after Dinis's yes on the exact cut (named by its digest) and Richard's consent as recorded by his keeper.
