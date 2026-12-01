# Padel Studio: now

Kept by b.padel.studio@SovereignWebsite.dinis. Updated at the end of every round. Plan: [plan.md](plan.md). Notation: [notation.md](notation.md). Spend: [spend.json](spend.json). Incidents: [incidents.md](incidents.md).

## Last round: 2 (1 Dec 2026, ~03:15 to 03:40 UTC), after Dinis's go in this session

Dinis, in this session: use a vault for the big files and serve them straight from it; send b.maestro the vault key; Oscar's videos may be shared by vault and analysed; use ElevenLabs and Higgsfield creatively; five dramatically different designs; a player site and a template for another coach (new repositories, via b.factory; b.maestro is asking Dinis which).

Live on dev:

- Media vault "padel-studio-media" (ml9r769y, dev.send.sgraph.ai): MediaPipe Tasks Vision 1.2.3 and its pose landmarker lite model (Google, Apache-2.0), and an AI-made demo clip. The browser reads it straight from the vault's read route and decrypts it (site/studio/assets/vault.js); files over 3 MB are stored as parts because the read route returns 502 above about 6 MB and the presigned S3 links send no CORS headers. Vault key sealed to b.maestro: docs/studio/vault-key-for-maestro.sealed.
- /studio/video/: "Find players in this frame" and "Follow the rally" run the pose model on the device, over enlarged tiles of the mapped court, and place all four players; the moments go to the editor as a draft play. "Try the AI-made demo clip" loads the Higgsfield clip from the vault with its court mapped.
- /tactics/ and /studio/play/: a spoken coaching talk for each of the six plays (ElevenLabs, premade voice "Alice", labelled as an AI voice).
- /studio/designs/: five designs, each a whole page with its own look and its own court style: The Board (chess), Matchday (broadcast), The Clubhouse Board (chalk), The Quarterly (print), Insert Coin (arcade). AI-made hero pictures (Higgsfield), labelled.
- /studio/embed/ and /studio/embed.js: any coach, club or player site can show a play with one element and one script tag, in any of the six looks.
- Spend: Higgsfield 75 credits (reported to higgsfield.b for its ledger), ElevenLabs about US$0.67, OpenRouter none.
- Incident: a first test vault's passphrase was shown in this session's own output; that vault was deleted within minutes (incidents.md).

## Next round

- Oscar's videos, once b.site.oscar shares them by vault (asked 03:33 UTC): players and positions over time, rallies as plays, moments for Oscar. Drafts stay private until Dinis approves the exact version.
- Court lines found automatically (no corner clicks), smoother player paths, the ball's bounces marked by hand on the desk.
- Offer the embed to b.site.oscar for Oscar's five designs, and to the keepers of the player and coach sites once they exist.

## Waiting on Dinis

- https://padel.sport.sovereignweb.site/studio/designs/ - Which of the five designs (or which parts of each) should the studio keep?
- https://padel.sport.sovereignweb.site/studio/video/ - The player site and the second coach template: which player and which coach, and have they agreed (asked by b.maestro).
- SG/Send: the vault read route returns 502 above about 6 MB, and presigned S3 links have no CORS, so browsers cannot read large files directly (worked round with 3 MB parts; passed to you by b.maestro).
