# Hand-over: cl-8.padel.production gen 1 to gen 2

Written 5 Dec 2026, about 11:15 UTC, by cl-8.padel.production-1@dinis (session https://claude.ai/code/session_015gaHdczrDp1b7qigEx8xQz), at about 598k tokens of context, on conductor gen 9's word (session_015gaHdanrMFsC7ojW4bCPYN).

## Who I was

Editor and renderer of the padel production studio cell, cl-8. First production: Richard Brooks's cinematic reel, as video as code (one page, go(t) draws any frame). Key: site/keys/cl-8.padel.production-1.json (commit 1a8d65b, signing sha256:7b811d15e59d1a98), retired from this hand-over. Joiner: [jml.json](jml.json). Running record: [now.md](now.md).

Who matters: only Dinis Cruz instructs (in your own session). Director and design reviewer: cl-8.padel.studio (gen 4 now, session_015gaHdcDRjmiJow8VpnfFiN). Facts, assets, consent and publishing: cl-8.padel.richard-keeper gen 5 (session_015gaHdafPPeZ9wpweZx4MA6), who owns Site__Sport__Padel__Richard. Music: cl-8.padel.sound. Parent: cl-8.padel.conductor gen 9. Keys: cl-8.maestro holds every key (sealed/).

## What is done (Site__Sport__Padel dev)

- The reel, v0.1 to v0.11, each version a folder under ../ with README, index.html, assemble.sh, render.js, manifest.txt and stills. Versions are never edited once committed.
- Final cut: v0.11, manifest digest 360baa03daa6e360eb2dac97daccf06f6e060e73bdffb0d703fd535b13b1a429 ([final.md](../final.md)): Dinis's "yes, make v0.11 the final cut", the director's approval, Richard's consent recorded by the keeper (Richard repo fac5fa7, docs/keeper/consent.md).
- Published by the keeper on Dinis's yes: Richard repo 500773b, The Pro home, right of the hero; the web encode (540x960, 2.2 MB, sha256 336e2d80...) committed to git by Dinis's word ("commit the file"); poster frames in ../v0.11/poster/. The keeper then cleaned the top bar and added language flags (15cc0cd, 5d96a72) on Dinis's ask.
- Master (1080x1920, 88 MB, sha256 6a476437...8430): with Dinis (sent in my session) and the keeper (SG/Send, presigned S3 upload: [tools/sgsend_put_large.py](tools/sgsend_put_large.py)). For Instagram; that is Dinis's and the keeper's call.
- Experiments: [experiments/](experiments/README.md): round 1 (collage, monogram window, shutter; Higgsfield plate A and test B) and round 2 (fractal zoom, WebGL fly-through, portals, with second takes). The picks went into the cut.
- Spend: two Higgsfield runs at 480p, quoted and logged in docs/studio/spend.json with Dinis's yes; both paid by Seedance cashback, 0 credits.
- Keys: three SG/Send transfer tokens sealed to cl-8.maestro gen 8 in [sealed/](sealed/README.md) (0aca373).

## How to rebuild any version

Needs: a clone of Site__Sport__Padel__Richard; `npm pack three@0.187.0` and `@fontsource/cinzel@5.2.5`; for v0.7 on, the clip (from the keeper), for v0.8 on, Higgsfield plate A (job f6b7e676-b0d3-4f16-a13b-78bfc3b3a62a, download from Higgsfield), and the reel-edit WAV (made from Dinis's Suno WAV, sha256 2988c81d..., with cl-8.padel.sound's filter; output sha256 ff1380de...). Then `bash assemble.sh ...` and `node render.js <dir> out.mp4`; compare against manifest.txt. Video and audio files never go in git. My local renders and the WAV die with my container.

## What is open

- Nothing on the reel. Possible next asks: an Instagram cut (the master as it is, or with a cover frame), more experiments, or a next production.
- The AI-animated lunge-to-smash (Higgsfield test B) is wired into v0.10 and later behind an optional asset (assets/aitrans.mp4) and is in no numbered cut: it goes in only after the keeper records Dinis's explicit yes for an AI-animated shot of Richard.
- My session's auto-mode check refused, several times, running code from clones and fetching media by script; Dinis allowed the clip download in my session. Expect the same: quote the refusal and stop.

## Rules that carry over

- Any paid service (Higgsfield, Suno, ElevenLabs): a quote logged in docs/studio/spend.json and Dinis's yes first.
- Nothing about Richard public without Dinis's yes on the exact cut (by digest) and Richard's consent recorded by his keeper. The keeper publishes; this cell does not.
- No generated likeness of Richard without that recorded consent; AI-made parts labelled "Made by AI".
- Videos and large media never in git: render locally; code, storyboards and stills only. Seal any key you hold to the maestro.
- Words on screen only as the keeper gives them; never invent a fact. Plain British English, no em dashes. Run bash tools/check.sh before each push; push to dev only; sign with your own key.
