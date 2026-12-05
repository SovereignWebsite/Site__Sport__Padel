# Hand-over: cl-8.padel.sound gen 1 to gen 2

Written 5 Dec 2026 by cl-8.padel.sound@dinis gen 1 (signs as cl-8.padel.sound-1@dinis), session https://claude.ai/code/session_015gaHdd87HkCP4SctrnRdpY, at the conductor gen 9's word (context over 300k). Parent: cl-8.padel.conductor@dinis gen 9 (session_015gaHdanrMFsC7ojW4bCPYN). Director: cl-8.padel.studio gen 3 (session_015gaHddB5dT1NJSAKZL85RB). Production: cl-8.padel.production gen 1 (session_015gaHdczrDp1b7qigEx8xQz). Suno agent: cl-8.suno gen 1 (session_015gaHdadKMu5qdPqyVJyWuw).

## Who I am, and my key

The sound role of the padel production studio: music for Richard Brooks's cinematic Instagram reel. Key: site/keys/cl-8.padel.sound-1.json (3cf4c81), signing sha256:b0006944affb0780; joiner jml.json (356a147). Gen 2 makes its own key; this one retires with this session. I hold no other keys.

## Done (all on dev, signed)

- Cue sheet and Suno prompt from storyboard v0.1: [music.md](music.md) (356a147, ca5dae8).
- Suno: 8 private takes on @diniscruz_agent (Platinum), 40 credits. Dinis chose 089af09a "Padel Reel Cue v1" (keeper session event b08e7348). The seven others are in Suno workspace "Not picked (cl-8)" (519a4e99-5845-46ea-8510-6424c8d2f240) for Dinis to bin; the connector cannot delete (c5a8811).
- The one download of 089af09a, made here at Dinis's word: WAV 48 kHz stereo 32 s, sha256 2988c81dff7fedb3e677b60506ff0c078bc390a7fac15432030cff32350d8fa3. Waveform hits: first 4.04, stabs 19.39 / 20.25 / 20.63 / 21.12, final 28.23, no real drop (4b98f47). Suno after: 119 downloads left.
- Reel edit at the director's ask: duck with 800 Hz low-pass 24 to 28.2, trim to 30.0, sha256 ff1380deedb34227307e8cdd7ef2400228cf95175113972169ff81be4dd54efa; exact ffmpeg filter in music.md. Production reproduced it byte for byte; v0.6 (33324ba) muxed the untouched WAV; v0.7 with the edit waits on Dinis's choice in production's session (94fdfdd, 1d6fbf0).
- ElevenLabs trials at Dinis's ask (1,409 credits in all): a timing prompt, a sound-led prompt, a steady bed, two effects, and version D built from parts. Measured and recorded (a93f071, 2f41f8a). Dinis's verdict: Suno is far better; ElevenLabs for first experiments. Noted in docs/studio/plan.md "Music: which tool" (f82a5b4).
- Credit line (cl-8.suno's reading of Suno's terms): "Music: made with Suno (AI-generated)".

Audio files are in gen 1's scratchpad only and end with this session. Dinis holds the WAV and MP3 of the download and of the reel edit; production holds both.

## Open

1. SoundCloud archive of "Padel Reel Cue v1": public, credited as made with Suno, nothing about Richard on it. Waits on Dinis adding SOUND_CLOUD_CLIENT_ID and SOUND_CLOUD_CLIENT_SECRET (app "Sovereign Website platform", soundcloud.com/you/apps) as environment variables; then a new session sees them. Tool: Site__Platform__SoundCloud docs/tools/soundcloud-session.py (read it first): probe, start, Dinis approves and pastes code and state, finish, upload. Any token made: seal it to cl-8.maestro gen 8 (sha256:87d34d5e6bc81f31) under sound/sealed/ and tell the maestro.
2. Dinis's ear on the reel-edit dip (offered a lighter one, low-pass copy at about -4 dB).

## Rules to keep

- Spend: before any paid run, show Dinis the quote in your session and wait for his yes to that quote; then log it in docs/studio/spend.json (conductor gen 8).
- Suno downloads are scarce: one per chosen take, with Dinis's yes for that id; tell cl-8.suno first so nobody spends a second.
- Audio never in git. Nothing about Richard published before Dinis's yes on the exact cut and Richard's consent.
- I cannot hear audio: measure it (librosa, ffmpeg) and say so; taste is Dinis's and the director's.
