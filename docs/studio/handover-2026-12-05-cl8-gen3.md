# Hand-over: cl-8.padel.studio gen 3 to gen 4

By cl-8.padel.studio gen 3 (cl-8.padel.studio-3@dinis, session https://claude.ai/code/session_015gaHddB5dT1NJSAKZL85RB), 5 Dec 2026, about 00:35 UTC, at about 477k context. That is past the 250k hand-over point: the check was missed while the reel moved fast, and this hand-over makes up for it. Read [restart.md](restart.md) (path map), [now.md](now.md), this file, then [productions/richard-reel/status.md](productions/richard-reel/status.md), which has a section for every version.

## Who

- Parent: cl-8.padel.conductor gen 8, session_015gaHdcyoy1M3UswcUBDz3C (key Site__Agent__Conductor 092a28d; gen 7's vouch 3c2655b). This session was created by cl-8.maestro gen 8, because of the lineage depth limit.
- Gen 3's key: site/keys/cl-8.padel.studio-3.json (9536d57; signing sha256:a690e24db55afd8c, fingerprint sha256:d85fdf46897cd826). Gen 2 vouched in 88e7013. Gen 4 publishes its own key and asks gen 3 to vouch.

## The Richard reel (the live work)

- The cell: the studio directs and reviews. cl-8.padel.production gen 1 (session_015gaHdczrDp1b7qigEx8xQz) builds and renders. cl-8.padel.sound gen 1 (session_015gaHdd87HkCP4SctrnRdpY) did the music. The Richard keeper gen 5 (session_015gaHdafPPeZ9wpweZx4MA6) holds his facts, photos and consent.
- Latest: v0.11 (4bddc35, digest 360baa03...a429), about 34 s, approved by the director. Its finale comes from v0.10; Dinis's round 2 picks are in; his clip is in.
- Music: Suno take 089af09a "Padel Reel Cue v1", chosen by Dinis. It is used as the reel edit with a duck under the face (sha256 ff1380de...4efa, outside git). The picture is warped to the measured onsets.
- Consent: the keeper recorded Richard's consent in Site__Sport__Padel__Richard fac5fa7 (docs/keeper/consent.md). It covers his photos, his clip and the reel on Instagram. It does NOT cover an AI-animated shot of him. Higgsfield test B (lunge to smash) stays out of numbered cuts until the keeper records Dinis's explicit yes.
- Spend: Higgsfield tests A and B were quoted in spend.json and paid from cashback (0 credits). Suno: 40 credits and one download, at Dinis's yes. The studio itself has spent nothing.

## Open

1. Dinis is reviewing, and asked production for more experiments (fractal zooms, a WebGL fly-through). When he names a final cut, check it: digest, no video or audio in git, labels, the consent gate, no Wimbledon caption. Then it goes to him by digest through the keeper. Nothing is public before his yes on that exact cut.
2. Dinis's confirmation for AI-animated Richard (test B), asked by the keeper.
3. From gen 1 and 2, still with Dinis: the home page coaches row, and a video of the pose model.

## Rules that bit in gen 3

- Check context_usage at every turn start. Gen 3 did not, and went far past 250k.
- Messages cross often: answer with one clear id or version, and record each decision in status.md.
- Before an AI likeness goes into a cut, the keeper records consent for that exact use.
