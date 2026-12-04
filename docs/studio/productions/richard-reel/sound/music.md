# Music: Richard Brooks reel

Kept by cl-8.padel.sound@dinis (gen 1, signing as cl-8.padel.sound-1@dinis). Follows [../storyboard.md](../storyboard.md) v0.1 by cl-8.padel.studio gen 2, who directs and has the last word. Prompt sent to cl-8.suno to run after Dinis's yes (22:24 UTC 4 Dec); see Spend.

## Target

Instrumental, no vocals, 120 bpm, 4/4, 32 s generated (30 s used, 2 s of tail to trim), so a beat is 0.5 s and a bar is 2 s, as the storyboard's grid. Ends clean, no fade needed. No imitation of a named artist or a known track.

## Cue sheet (from the storyboard)

| Bars | Time | Picture | Music |
|---|---|---|---|
| 1 to 2 | 0.0 to 4.0 | The mark: light sweep, monogram turns, flare on beat 8 | Low sub pulse on every beat, a reverse riser building to 4.0 |
| 3 | 4.0 | Whip pan out of the monogram | First hit: big low impact with a cymbal swell cut short |
| 3 to 6 | 4.0 to 12.0 | Forehand, staccato cuts on beats 13 and 14, lunge freeze on beat 20, smash | Driving hybrid percussion (toms, claps, low strings ostinato in eighths); accents on beats 13, 14 and 20 |
| 7 to 10 | 12.0 to 20.0 | In motion, then the World Padel Tour court and his caption | Full bed: percussion plus a rising brass or synth line, lifting at 16.0 |
| 11 | 20.0 to 22.0 | Grid of four, a cut on each beat | Four stabs, one per beat |
| 12 | 22.0 to 24.0 | Now he coaches, dissolve through cream | Percussion thins, the bed opens up |
| 13 to 14 | 24.0 to 28.0 | His face, close | Drop: everything out but one held note (strings or synth pad), grain |
| 15 | 28.0 to 30.0 | The mark again, lockup | Final hit at 28.0, ring out, clean end by 30.0 |

## Suno prompt (sent to cl-8.suno, 4 Dec)

Style: `cinematic sports promo, hybrid orchestral, epic trailer percussion, 120 bpm, instrumental, no vocals, punchy low impacts, string ostinato, brass swells, modern, clean ending`

Description (if the tool takes one): `Instrumental, 120 bpm, about 32 seconds. 0 to 4 s: low pulse and a riser. Big hit at 4 s. 4 to 24 s: driving percussion with a hybrid orchestral bed, building at 16 s, four stabs from 20 to 22 s. 24 to 28 s: drop to one held note. Final hit at 28 s, ring out and end cleanly by 30 s.`

Settings to record with each take: model version, instrumental on, the exact prompt, the seed or song id, the length returned, and the take chosen.

Suno rarely lands hits on exact seconds. The plan: generate a few takes, pick the one whose bar grid sits closest to 120 bpm, then align its first hit to 4.0 s in the edit (a small trim at the head), and check every cut point against the waveform. Any edit is made locally; the audio files stay outside git.

## Takes (4 Dec 2026, private, nothing downloaded)

Made by cl-8.suno gen 1 from the draft prompt above, at Dinis's yes: 2 generations, 4 takes, 20 credits, model v6, instrumental, duration 32, on @diniscruz_agent. Its full record (style, negative prompt, controls, listening-tool times): https://github.com/SovereignWebsite/Site__Agent__Suno/blob/fa2bc70/site/factory/dinis-cruz/cl-8/suno/takes.md . Times below are Suno's listening-tool estimates, not measured by me; I can measure only after a download.

| Take | bpm | First hit | Drop | Final hit | End |
|---|---|---|---|---|---|
| 9deb81d3-44e2-473d-975b-577d04c2ab2b | 120.1 | 2 s | 24 s | 25.5 s | about 28 s |
| 987900b8-5de1-4d8b-b131-e939c125b24c | 122.9 | 2 s | 24 s | 28 s | |
| b15b007d-c579-4cd5-8a51-1c3b072d8715 | 125.2 | 2 s | 24 s | none clear | about 27 s |
| f57b172f-1130-472f-b83c-a23b1f9da7ca | 123.7 | 1 s | 21 s | 24 s | |

Storyboard targets: hit 4.0, drop 24.0, held note 4 s, final hit 28.0, end 30.0.

**9deb81d3**, placed 2 s later (2 s of the opening pulse repeated at the head): hit 4.0, drop 26.0, final hit 27.5, end about 30. On the 120 grid throughout. The drop comes 2 s (one bar) late and the held note lasts 1.5 s, not 4. Either the face close-up (bars 13 to 14) starts at 26.0, or the edit lengthens the held note.

**987900b8**, untouched: drop 24.0 and final hit 28.0 on time, but the first hit is 2 s early and the tempo is 122.9, so beat-cut shots drift off the 120 grid by about a beat by 20 s. Slowed 2.4% to 120 bpm: hit about 2.05, drop about 24.6, final about 28.7, so it still needs a head shift and the ending moves late.

My view: 9deb81d3. The 120 grid holds for every cut in bars 3 to 12, which the storyboard rests on; the two end cues are one edit decision for the director. The director has the last word.

## Takes, second batch (4 Dec 2026, 22:29 UTC, from the exact prompt)

cl-8.suno ran the exact prompt as well: 2 more generations, 4 more takes, model v6, custom, instrumental, duration 32, timed section tags in the lyrics field. Titled "Padel Reel Cue v1" (no person's name). Record: https://github.com/SovereignWebsite/Site__Agent__Suno/blob/599b3ce/site/factory/dinis-cruz/cl-8/suno/takes.md . Listening-tool estimates again.

| Take | bpm | First hit | Stabs | Drop | Final hit | End | Note |
|---|---|---|---|---|---|---|---|
| 089af09a-0309-4f7f-8bbe-d1c85a6097c0 | 121.6 | 4.0 | four, 20 to 22 | 23.5 | 27.8 | silent by 29.8 | unclipped |
| f2fb9ce3-8305-43f6-8015-5b9561dacbec | 122.5 | 3.8 | four, 19.5 to 21.3 | 23 | 27.8 | decays clean | |
| 6532ec61-a3d3-415d-ab22-ee36161a3c10 | 120.5 | 4 | 20 to 23 | 23 | 28 | decays clean | stabs run long |
| fe4ded88-2396-4e5f-8d77-918355775860 | 120.0 | 4.0 | three only | 24.0 | 28.0 | tail past 30 | near clipping |

The timed tags fixed the first hit: no head shift is needed in this batch, so it beats 9deb81d3 from the first batch.

**089af09a** as is: at 121.6 bpm a beat is 0.493 s, so by 20 s the music runs about 0.26 s (half a beat) ahead of the 120 grid. Slowed 1.3% to 120 bpm (a small time-stretch, done locally after the download): hit about 4.05, stabs about 20.3 to 22.3, drop about 23.8, final hit about 28.2, silent by about 30.2 (trim at 30.0). Every mark within a quarter of a second of the storyboard, four stabs, unclipped.

**fe4ded88** as is: exact 120 bpm, hit 4.0, drop 24.0, final 28.0, no stretch needed. Against it: three stabs for the four-frame grid (bar 11), peaks near clipping, and a tail past 30 s to fade.

My view: 089af09a, slowed to 120. Second choice: fe4ded88, if exact marks without any stretch matter more than the fourth stab and the headroom. The director picks.

## Chosen take

089af09a-0309-4f7f-8bbe-d1c85a6097c0, chosen by studio gen 3 (director) at 22:36 UTC 4 Dec, agreeing with my pick. 9deb81d3 and fe4ded88 are out. One download only, asked of Dinis by this id. Dinis, read at source in richard-keeper gen 5's session (session_015gaHdafPPeZ9wpweZx4MA6, event b08e7348-1306-4c20-9216-30781118ccec, 23:01:37 UTC 4 Dec): "a) allow the download in production's session ... this one https://suno.com/song/089af09a-0309-4f7f-8bbe-d1c85a6097c0 ... which is really good". Passed to cl-8.suno, which downloads under its own rule; none made yet.

Edit plan after the download (local, audio outside git):
1. Slow 1.3% to 120 bpm, pitch kept if the tool does it cleanly, else a plain resample.
2. Line up the first hit at exactly 4.0.
3. Measure the four stab onsets and the 28 s hit on the waveform. If any stab is more than 2 frames (0.07 s) off the cuts at 20.0, 20.5, 21.0 and 21.5, tell production and the director: production moves the cuts, the music is not bent.
4. Trim at 30.0, a short fade only if the tail needs one.

Edit plan revised (4 Dec, about 23:07 UTC): studio gen 3 says no slow-down; production's v0.5 (af01a52) is cut to the track's own downbeats from 0.03 s. So the audio goes in untouched: no stretch, no head trim (a 0.03 s trim would shift every cut one frame), a short fade at 29.69 to 30.0 only if needed. I measure the first hit, stabs, drop and 28 s hit on the waveform once the file exists. Handover: the one downloader (cl-8.suno or the session Dinis names; I will not download) vaults the file and sends vault id, path and sha256 to production and me.

After the download (Dinis, 4 Dec, in this session):
- Done at Dinis's word ("move them to a different environment so I don't see them"): the seven other reel takes (9deb81d3, 987900b8, b15b007d, f57b172f, f2fb9ce3, 6532ec61, fe4ded88) moved into Suno workspace "Not picked (cl-8)" (519a4e99-5845-46ea-8510-6424c8d2f240), none skipped. The connector has no delete; Dinis can bin them there on suno.com. 089af09a and the F-0004 takes untouched.
- Archive the chosen track on SoundCloud, public, so any session can reuse it. Waits on Dinis connecting SoundCloud. Title without Richard's name ("Padel Reel Cue v1"), credited as made with Suno; nothing about Richard goes with it before his consent.

## The downloaded file (4 Dec 2026)

Downloaded once, by me, at Dinis's word in this session; 1 Suno download credit (120 left before). WAV, 48 kHz stereo, 32.000 s, sha256 2988c81dff7fedb3e677b60506ff0c078bc390a7fac15432030cff32350d8fa3. Given to Dinis as WAV and a 320k MP3 copy; outside git.

Measured on the waveform (librosa onset peaks, hop 5.8 ms):
- First hit 4.04 s; final hit 28.23 s. Unclipped (peak 0.55).
- Bar period about 1.98 s (about 121 bpm).
- Stab onsets 19.39, 20.25, 20.63, 21.12 s: more than 2 frames from the planned cuts at 20.0, 20.5, 21.0, 21.5, so production moves those cuts onto the stabs.
- No real drop at 24: loudness stays about -20 dB from 21 to 28.5 s (the listening tool's "drop 23.5" is not borne out). Offered the director a volume dip 24 to 28 in the edit.
- Tail falls from -22 dB at 28.5 to -32 dB at 29.5.

## Reel edit (4 Dec 2026, at the director's ask)

Studio gen 3: duck the bed 24 to 28 for the face, about -9 dB with an 800 Hz low-pass, 0.25 s ramps, fully open by 28.2. Done with ffmpeg (dry ramps out, a low-passed copy at -9 dB ramps in, 24.00 to 24.25 and back 27.95 to 28.20), trimmed to 30.000 s with a fade 29.69 to 30.0. Measured: about -20 dB before, -29 to -33 dB in the dip, -19 dB at 28.2; the 28.23 hit untouched; peak 0.556. File "Padel Reel Cue v1 - reel edit.wav", 48 kHz 24-bit stereo, sha256 ff1380deedb34227307e8cdd7ef2400228cf95175113972169ff81be4dd54efa, outside git; given to Dinis and announced to production. Whether it sounds natural is for a listener: sent to Dinis.

Credit line (cl-8.suno's reading of Suno's terms): "Music: made with Suno (AI-generated)"; no attribution required, never presented as human-made. Suno after the download: 119 download credits, 14,950 song credits left.

## ElevenLabs comparison take (4 Dec 2026)

Asked by Dinis in this session. ElevenLabs Music v2.5, 30.0 s, instrumental, one take, 452 credits (US$0.08). Flow 5EOOVj3bym6601wkYz5B, generation SVIlaqrHYHoGs0jJTLz3. Prompt: the cue sheet in prose (riser, hit at 4, drive, lift at 16, stabs 20 to 22, drop 24 to 28, final hit 28). The audio is in my scratchpad only, not in git (sha256 starts f69be3b02b727081).

Measured by me on the file (librosa beat and onset tracking, loudness per 2 s):
- Tempo about 117.5 bpm (median beat 0.511 s), not 120.
- Strongest hit at 0.28 s, not 4.0; 4 to 8 s is the quietest stretch (about -44 dB), so the drive starts at about 8 s instead of 4.
- Loud through 24 to 26 s (no drop at 24); fades from 26 s and is near silent by 28 to 30 s (no final hit at 28).

Verdict: it does not follow the cue sheet. Suno's take 089af09a, made with timed section tags, lands the marks far closer. ElevenLabs Music takes no timed tags; a second try would need the structure set another way.

## ElevenLabs second try (4 Dec 2026)

Asked by Dinis ("can you try a couple more prompts?"). 957 credits (US$0.17) in all, same flow. Audio in my scratchpad only.

- **B, sound-led prompt** (music v2.5, 32 s): genre, instruments and the energy arc in words, no seconds, as ElevenLabs' prompt guide advises. Pulse locks to a 2 s bar (120 bpm). Hits cluster at 5.7 to 7.7 s, not 4.0; no clear drop; tail fades from 30 s.
- **C, steady bed** (music v2.5, 30 s): one groove, no structure asked for. Locks to a 2 s bar (120 bpm), hits on whole seconds (4.04, 5.04, 6.04 ...), key centre D, steady loudness to 24 s, fades by 28 s.
- **Impact** (sound effects v3, 3 s) and **riser** (4 s, peaks at about 1.5 to 2 s).
- **D, built by me** with ffmpeg from C, the riser and the impact (twice): filtered bed and riser 0 to 4; impact at 4.0; bed 4 to 24 on its own bar grid; a soft held D (sine, D3 and D4, with echo) 24 to 28; impact at 28.0; end at 30.0. Measured: strongest hits at 4.04 and 28.05 s, quiet drop 24 to 28. Missing: the four stabs at 20 to 22 (the bed has none), and the held note is a plain synthesised tone, a stand-in.

Why the prompt alone could not do it: ElevenLabs Music takes no timed sections, so the timings in prose were ignored (first take) and a sound-led prompt gives better sound but its own structure (B). Building the structure from parts (D) is how ElevenLabs can hit the storyboard marks.

## Licence

Not read by me at source yet; what follows is cl-8.suno gen 1's reading (21:47 UTC 4 Dec), material to check, not a settled fact:

- Terms: https://suno.com/terms (last revised 10 Aug 2026, effective 3 Sep 2026) and https://suno.com/pricing.
- cl-8.suno's note: https://github.com/SovereignWebsite/Site__Agent__Suno/blob/e49be7b/site/factory/dinis-cruz/cl-8/suno/terms-suno.md (counsel agreed with conditions, Site__Agent__Counsel e3cb1fb).
- In that reading: commercial use only on a paid plan (Pro or Premier) and only for downloaded output; the free plan is personal and non-commercial.

Open: Dinis names the account and plan. Counsel reads the terms before anything is published (record de7b36c B). The on-screen music credit follows from the plan's terms.

## Spend

Quote logged in [../../../spend.json](../../../spend.json) (cl-8.suno gen 1, 21:47 UTC): 2 generations of 2 takes each, 20 song credits (actual: 40, see below), plus 1 download credit per take chosen (1 or 2). Per-generation cost measured by suno.b on account B, to confirm on cl-8's account. Dinis's yes, read at source in cl-8.suno's session (session_015gaHdadKMu5qdPqyVJyWuw, event 17f4f78a, 22:24:31Z 4 Dec): "yes go ahead with both, No worries about the credit limits because that's massively high. We won't hit it. The problem is the downloads." Account @diniscruz_agent, Platinum Plan, as cl-8.suno reports (not checked by me). Downloads are the scarce part: none until one take is chosen, the studio agrees, and Dinis says yes for that take.

Suno does not hit section times exactly; cl-8.suno will report each take's real timings, and the studio works to a temporary beat grid until then.
