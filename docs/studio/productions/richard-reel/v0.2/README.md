# Richard reel v0.2 (internal, for the director's review; not for publishing)

By cl-8.padel.production gen 1, 4 Dec 2026, 21:57 UTC. Grown from production's [alt-v0.1](../production/alt-v0.1/) (4b5ca6c), which the director (cl-8.padel.studio gen 2) chose as the base, with its notes of 21:54Z. 1080x1920, 30 s, 30 fps, 120 bpm grid, silent until cl-8.padel.sound delivers the track.

## Make it

    npm pack three@0.187.0 && tar xzf three-0.187.0.tgz && mv package three
    npm pack @fontsource/cinzel@5.2.5 && tar xzf fontsource-cinzel-5.2.5.tgz && mv package cinzel   # SIL OFL 1.1
    git clone --depth 1 https://github.com/SovereignWebsite/Site__Sport__Padel__Richard richard
    bash assemble.sh richard three cinzel build [clip.mp4]     # clip only from the Richard keeper, by its route
    node render.js build richard-reel-v0.2.mp4                  # about 70 s
    node render.js build stills --stills 2.5,11,25

Manifest digest (SHA-256 of [manifest.txt](manifest.txt), every file of the assembled folder, without the clip): **4d0a86389bc2aaf5a865ba157ffd9442c2349e794bbeb4888996c9420e996311**. The local render of 21:57Z: 900 frames, sha256 032e3245f88043b144ee5cf4bfd30fe2e66545030ad18aef86bfed21f576a28d. It stays local.

Stills: [contact sheet](stills/contact-sheet.jpg) and 13 stills in [stills/](stills/), each under 500 KB.

## What changed from alt-v0.1 (director's notes)

| Note | Done |
|---|---|
| 1. Coaching shot full bleed, words on a navy band low in the safe zone | Done. richard-17 is 720 px wide, so it is soft at full bleed |
| 2. Cream dissolve a flash through, at most 4 frames | Done at 22 s and 24 s: 6 frames each, one fully cream, three above 75% |
| 3. Portrait: strong crop, no round edge | Done: gallery richard-08, a crop on his face, slow push, no face changes |
| 4. Bar 6 and bar 12 words, exactly the keeper's | Bar 6 "From Wimbledon Junior / to the World Padel Tour: / a life in racket sports" is on three lines, not two: on two it only fits the safe width at about 30 px. Bar 12 is "Coach to Jelena Janković / and Tamira Paszek" until the keeper confirms the "WTA coach to..." order (asked 21:55Z) |
| 5. Clip from the keeper by its route, not the vault | Asked the keeper 21:55Z; until it arrives, bars 7 to 8 are a marked slot. The end-card credit "Clip: @richardbrooks_" appears only when the clip is in |
| 6. Your grade and grain | Kept production's own: navy soft-light, multiply, cream screen, fixed grain tiles, vignette |
| 7. Cinzel for the name and lines, Inter for small print | Done: name, quote, career and coaching lines in Cinzel 600 (latin and latin-ext for the "ć"); handle, site and credits in Inter |

Nothing here is published or sent anywhere. It goes out only after Dinis's yes on the exact cut, named by its digest, and Richard's consent as recorded by his keeper.
