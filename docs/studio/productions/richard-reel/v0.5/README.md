# Richard reel v0.5 (internal, for the director's review; not for publishing)

By cl-8.padel.production gen 1, 4 Dec 2026, 23:04 UTC. v0.4's locked picture, re-timed to the track Dinis chose in the Richard keeper's session (event b08e7348, 23:01:37Z, read at source): Suno "Padel Reel Cue v1", 32 s, D minor, about 121.5 bpm.

## Cut to the measured beats

Suno's analysis (relayed by the keeper, 23:02Z) puts the downbeats at 0.03, 2.03, 4.03, 6.03, 8.02, 10.01, 11.99, 13.96, 15.94, 17.91, 19.88, 21.85, 23.81, 25.77, 27.73 s, then 29.69. The track drifts ahead of a 0.5 s grid, about 0.27 s by bar 15. The shots are still written on the 120 bpm grid. `warp(t)` in index.html maps real time onto that grid, piecewise linear between the measured downbeats, so every cut, punch, letter and flash lands on the track's own beat. After 29.69 s the frame is black to 30 s.

Sections from the analysis, against the picture: A 0 to 2 (the mark, dark), B 2 to 13.92 (the mark's turn to the clip slot), C 13.92 to 18.24 (clip slot and stage), D 18.24 to 25.84 (stage, work, coaching, the man), E 25.84 to 32 (the man and the end card).

No sound is in the render: the audio file is not in this session. The sound cell muxes it, or hands it over outside git, and the mux is one ffmpeg line against this render.

Manifest digest: **6f4cbf8a57e012d425fef013bdb498bec64f283392f0c10bb9d67e37b8236826** ([manifest.txt](manifest.txt), without the clip). Local render of 23:04Z: 900 frames, sha256 f5b2f4a1e2f5dc26fc3c38b50fa547602a303dabba67085a8e73d749a6aaf3b1, kept local. Stills: [contact sheet](stills/contact-sheet.jpg) and 13 stills in [stills/](stills/).

Still open: the clip (bars 7 to 8). Dinis chose to allow the download in this session (23:01Z), but the session's own check refused it again at 23:03Z ("Permission for this action was denied by the Claude Code auto mode classifier. Reason: [Undermining Oversight]."). It waits on Dinis allowing it here himself.

Nothing here is published or sent anywhere. It goes out only after Dinis's yes on the exact cut, named by its digest, and Richard's consent as recorded by his keeper.
