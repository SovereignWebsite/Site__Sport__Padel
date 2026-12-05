# Richard reel: the final cut

Dinis Cruz, in production's session (session_015gaHdczrDp1b7qigEx8xQz), 5 Dec 2026, about 00:30 UTC: "yes, make v0.11 the final cut".

| | |
|---|---|
| Version | [v0.11](v0.11/README.md) (commit 4bddc35) |
| Manifest digest | **360baa03daa6e360eb2dac97daccf06f6e060e73bdffb0d703fd535b13b1a429** |
| Picture render (local) | sha256 22c197a9bdaa390b0466a09279c69bda3cb1244b08f40080dba86587f726e705 |
| With music (local) | sha256 6a4764375496464d1f46e0d531fc25d86b351c2ecf514d37a1d608ccc46b8430, 1080x1920, 30 fps, 33.9 s, H.264 and AAC |
| Media | his photos (media.md), his clip (keeper's file, 7.5 to 11.5 s), Higgsfield plate A (abstract, labelled "Made by AI"), Suno "Padel Reel Cue v1" reel edit (labelled on the credits) |
| Consent | Richard's, recorded by his keeper (Site__Sport__Padel__Richard fac5fa7, docs/keeper/consent.md); no AI-animated shot of him is in this cut |

Still to happen before anything is published:
1. Done: studio gen 3 approved v0.11 by its digest (360baa03...a429), about 00:33Z, as director.
2. It goes to Dinis by digest through the Richard keeper, for his yes to publish. The keeper publishes; this cell does not.
3. Website: Dinis (production's session, about 00:35Z) wants it on Richard's site, served from a vault. A web version (540x960, 2.2 MB, sha256 336e2d80271cd5644bb29084b38bcb8f87acd68c14e9cae2ed49c86809e34eb6, re-encoded from the master) went to the Richard keeper as an encrypted SG/Send transfer at about 00:38Z, checked by a download round trip; the token went by message, not into git. The keeper puts it in the vault and on the site after Dinis's yes. The 88 MB master (sha256 6a476437...8430) went to the keeper too at about 00:44Z, through SG/Send's presigned S3 upload (production/tools/sgsend_put_large.py; the plain sgsend_put.py posts through the API and is capped), verified by a round trip. Dinis has both files in production's session.

## Published

5 Dec 2026, about 00:52Z: the Richard keeper published the final cut on Dinis's yes in its session, Site__Sport__Padel__Richard 500773b: The Pro home, to the right of the hero, site/assets/video/richard-reel.mp4 (the web encode, sha256 336e2d80271cd5644bb29084b38bcb8f87acd68c14e9cae2ed49c86809e34eb6, verified at source by production) with the lockup poster. The video file sits in git by Dinis's later word in the keeper's session, after the keeper set out both routes: "yes, publish v0.11 on the site, commit the file" (reported by the keeper, about 00:52Z). It moves to a vault if he asks once the keeper holds a write key.
