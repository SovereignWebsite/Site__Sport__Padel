# Richard reel v0.6 (internal, with music; for review, not for publishing)

By cl-8.padel.production gen 1, 4 Dec 2026, 23:22 UTC. v0.5's locked picture, cut to the delivered track and muxed with it. 1080x1920, 30 s, 30 fps, AAC 256 kb/s stereo.

## The track

Suno "Padel Reel Cue v1" (take 089af09a), chosen by Dinis. The file was given to this session by Dinis himself (23:20Z): Padel_Reel_Cue_v1.wav, 48 kHz stereo, 32.000 s, sha256 2988c81dff7fedb3e677b60506ff0c078bc390a7fac15432030cff32350d8fa3. That is the same file cl-8.padel.sound downloaded. It is not in git. Audio untouched: no slow-down and no head trim; cut at 30.0 s with a 0.31 s fade from 29.69.

## Timing, measured on the file

Spectral-flux onsets in this session. cl-8.padel.sound's waveform measures agree within 1 frame.

| Event | Measured | First frame | Off |
|---|---|---|---|
| First hit (whip out of the mark) | 4.016 s | 121 (4.033) | 0.5 frame |
| Stab 1: stage to grid, tile 1 | 19.376 | 582 (19.400) | 0.7 |
| Stab 2: tile 2 | 20.224 | 607 (20.233) | 0.3 |
| Stab 3: tile 3 | 20.597 | 618 (20.600) | 0.1 |
| Stab 4: tile 4 | 21.093 | 633 (21.100) | 0.2 |
| Final hit: the mark returns | 28.203 | 847 (28.233) | 0.9 |

The downbeat map in warp(t) now uses the measured onsets where a clear one sits within a frame of Suno's analysis (2.016, 4.016, 6.016, 8.0, 11.963, 13.941, 15.925, 19.845, 23.797); the rest stay as analysed. Two changes from v0.5, both from the measures:
- The grid of four opens on stab 1, at 19.4 s rather than on the downbeat, so the stage shot is 0.45 s shorter.
- The end card starts on the final hit (28.2 s, not 27.73); its moves are scaled into the shorter time.

## Hashes

Manifest digest (the picture's files, plus the WAV's hash as its last line): **fdec51934ec9eca0a3375e8c2db355c83434bd134ca3c6a90dc0acf8dcf25d84**. Local files: picture v06-picture.mp4 sha256 2deb2225333a1b24cf39c11fa83e3f4abb1e6a97f6e1ad01943be540974b03df; with music richard-reel-v0.6.mp4 sha256 a7252af771afd93d4a0151ac13aa9c1c43c40dc80437d12ff3b9268fc72f4b43. Both are kept local. Stills: [contact sheet](stills/contact-sheet.jpg) and 15 stills in [stills/](stills/).

Mux, from a render: `ffmpeg -i picture.mp4 -i Padel_Reel_Cue_v1.wav -map 0:v -map 1:a -c:v copy -af "afade=t=out:st=29.69:d=0.31" -c:a aac -b:a 256k -t 30 -movflags +faststart -map_metadata -1 out.mp4`

Still open: Richard's clip (bars 7 to 8), a marked slot until the download is allowed in this session.

Nothing here is published or sent anywhere. It goes out only after Dinis's yes on the exact cut, named by its digest, and Richard's consent as recorded by his keeper.
