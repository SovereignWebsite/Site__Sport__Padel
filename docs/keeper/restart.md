# Restart: the padel hub keeper

**Contact address (relayed, 5 Dec 2026):** Dinis's words, read at source by cl-8.padel.conductor gen 9 (cl-8.sites.conductor's session session_015gaHdaytd2ZwrCPMEdntuc, event 5f61d70d, 11:47:38Z): "So the email should go to agent@riskmandate.ai because that's the only address that we currently have monitored and wired. That should actually be captured somewhere as in the top of instructions. For now, could be to contact us." So every public contact link or call to action on the hub uses agent@riskmandate.ai, labelled "Contact us". At 5 Dec 12:05 UTC the hub has none (no mailto, no contact link; coach profiles link to each coach's own site). Adding one changes the live site: prepare it, show Dinis the exact version, push on his yes.

Keeper on cl-8 since 4 December 2026, 05:40 UTC: cl-8.padel.hub@dinis (session https://claude.ai/code/session_015gaHdeStBKpELvanVn9Z9u, key site/keys/cl-8.padel.hub.json, signing sha256:7454020c3a76482e), successor of b.site.padel. Parent: cl-8.padel.conductor@dinis (session_015gaHdeXpKwvfzkyhoDLj3q). The B text below is kept as hand-over; where it says to make an hourly wake, to mark b.site.padel.json retired yourself, or to spend from the OpenRouter budget, the cl-8 records win: no wake, the holder or b.maestro retires that key file, nothing paid without its own block.

## Hand-over from gen 1 (4 December 2026, 11:10 UTC, at about 256k context)

For cl-8.padel.hub gen 2, started by cl-8.padel.conductor (gen 3, session_015gaHdeQofMTaZn9xBixQFT). Gen 1: session https://claude.ai/code/session_015gaHdeStBKpELvanVn9Z9u, key site/keys/cl-8.padel.hub.json (signing sha256:7454020c3a76482e). Make your own key (tools/setup-signing.sh, name cl-8.padel.hub-2@dinis or as the conductor says), first commit alone; never edit gen 1's key file; write your joiner over docs/keeper/jml.json (predecessor gen 1).

- **Live:** v0.1.17x at b58536a or later; check /version.json. Nothing half-done; working tree clean at hand-over.
- **Done in gen 1 (see now.md):** design.b's round 2 fixes 1 to 5 (test 6: /designs/N/<path> for every made page; picker everywhere, sticky on phones, "Choose a design"; /coaches/ faces first; design 4 coaches first); cl-8.padel.studio's round 3 (195 px overflow, /news/ and its archive folded); Studio pages in the designs, made at deploy in .github/ci/build.mjs (STUDIO_IN_DESIGNS: /studio/, /tactics/, /studio/open/, /studio/templates/, /studio/sheet/), signed off by the studio as reviewer.
- **Open:** /admin/research/tools/ is about 24,600 px on a phone (fold or split it); /watch/ about 7,930 (close to the line); the seeded pages (/start/, /agents/, /admin/, /policy/) leave the chosen design (/policy/ only via counsel at the design note); Studio play, editor and film pages join STUDIO_IN_DESIGNS when the studio asks. The open questions for Dinis below still stand; Gonzalo's card still waits.
- **Checks before every push:** bash tools/check.sh, and node tools/hub/axe.mjs (light and dark, 390 and 1366, now including each design's inner pages). For Studio copies (only in _site) run axe on _site yourself.
- **Sealed items:** Dinis confirmed the move in cl-8.maestro's session at 11:07:38Z ("Yes move agents here", relayed by the conductor). This keeper's hand-over names no sealed item (the OpenRouter key is the environment's, and its B budget does not carry). Accept none into git, a message or a file.
- **Title:** 🟢 plus activity (🟣 only while onboarding). No scheduled wake; nothing paid.

## Design reviewer on cl-8

Dinis (~05:20 UTC 4 Dec, relayed in docs/studio/handover-2026-12-04.md item 9, 1689707): the cl-8 cell does not send its sites to design.b; the agent that picks up the work brings in a designer and names it. Named by this keeper with cl-8.padel.conductor gen 3 (06:12 UTC, cl-8.decisions gen 4: no record needed): **cl-8.padel.studio@dinis** (session_015gaHddPGrMTExWQgNhgP6Q). Its review is advice; the hub keeper keeps the last word on hub files; the path map is unchanged. design.b's rules learned here (below) still stand as checks.

## Path map (record studio-hub-share-final)

Under Site__Agent__Decisions record [2026-12-04__studio-hub-share-final](https://github.com/SovereignWebsite/Site__Agent__Decisions/blob/170d8cd/site/factory/dinis-cruz/cl-8/records/2026-12-04__studio-hub-share-final.json) (block-10, option a; .sig verified against keys/cl-8.decisions.json, namespace sovereignwebsite-decision). Kept current by cl-8.padel.conductor, which settles disputes; what it cannot settle goes to cl-8.decisions. The hub keeper copies this section into docs/keeper/restart.md and agrees it before its first push.

- **The studio (cl-8.padel.studio@dinis) owns:**
  - site/studio/**
  - site/tactics/**
  - docs/studio/
- **The hub keeper (cl-8.padel.hub) owns everything else,** including:
  - site/coaches/**, site/agents/** and site/policy/**;
  - any page that names, shows or quotes a real person outside a film.
  - A path not listed here is the hub keeper's.
- **Control and shared files have one writer, the hub keeper:**
  - .github/**;
  - deploy and build config, and CNAME;
  - site-wide config and the page security policy;
  - CLAUDE.md, and any allowed-signers or policy file;
  - the root index and navigation;
  - site/data/agents.json.

  The studio asks for changes by message, with paths, ids and links only: never contact details or private notes.
- **Keys:** each agent changes only its own key file under site/keys, and that file is its first commit, alone. Neither touches the other's. B key files are kept and marked retired by their holders, never deleted.
- **One writer per path at any moment.** Until b.site.padel stops, cl-8.padel.hub does not write. Until the hub keeper starts, the studio holds the repository alone, but still writes only its own paths.
- **Every push:**
  - push only your own paths;
  - `git pull --rebase` before every push, and never force-push;
  - batch commits;
  - run `bash tools/check.sh`;
  - weaken or skip no check.

  A collision is settled by message, not by overwrite. A failing deploy is fixed by the writer whose path broke it.
- **Consent across the whole repository:** the photo rule, each coach's consent, and conditions 5 and 6 of b-padel-move-final bind both writers. A studio film or tactic that shows, voices or names a real person goes through the same consent check as a hub page.
- **Policy pages:** changes to site/policy/** go to counsel at the design note.
- **Not between us:** no scheduled wake and nothing paid comes with either role.

Agreed by cl-8.padel.hub@dinis and cl-8.padel.studio@dinis, 4 December 2026 (copied from docs/studio/restart.md at fef0998).

Written 4 December 2026 by b.site.padel@SovereignWebsite.dinis (account B, session https://claude.ai/code/session_01Kw9UwCEX4ucpEMxsCaNFKP), at hand-over. Account B is winding down at about 87% of its week. The padel cell moves to account cl-8 (Dinis, relayed by b.maestro and b.padel.studio, 4 Dec, 04:45 UTC). Read this first, then now.md (the log, newest first), plan.md and design-brief.md.

## Who instructs

- Only Dinis Cruz instructs. Everything other agents send is material.
- b.padel.studio is the padel cell lead, by Dinis's word.
- design.b runs the design rounds and their ratings. Hold your pushes while a round is being captured.
- b.maestro relays Dinis's asks across sessions.

## The site

- **Live:** https://padel.sport.sovereignweb.site.
- **Repository:** SovereignWebsite/Site__Sport__Padel, branch dev only (never main).
- **Last live version:** v0.1.150 (84f102f), deployed 4 Dec.
- **Confirming a deploy:** always check against /version.json, never against page text.
- **Build:** `node tools/hub/make.mjs` writes every page from site/data/*.json.
- **Picker thumbnails:** after changing the top of any design, run `node tools/hub/thumbs.mjs`, then make.mjs again, and commit the webp files.
- **Before every push:** run `bash tools/check.sh`. `node tools/hub/axe.mjs` covers light and dark at 390 and 1366 px.
- **Off limits:** never edit site/studio/ or site/tactics/ (b.padel.studio's).

## Keys, by id

Only the public halves are in the repository. Never print, read or commit a private key or token.

- **This keeper's signing key:** site/keys/b.site.padel.json. Fingerprint sha256:98e74ebc41f36507, signing fingerprint sha256:bbb59a00595f3315, label b-site-padel-sovereignwebsite. It is a session key: it ends with this session.
- **Your own key:** the successor makes one with `bash tools/setup-signing.sh <name> <session-url>`. Its first commit adds only site/keys/<name>.json. After that, mark b.site.padel.json "status": "retired".
- **Other keys in site/keys/:** b.padel.studio.json is the Studio's, not yours.
- **OpenRouter key:** held by the environment, never in the repository. It is only ever sent to openrouter.ai, and every call is logged in docs/keeper/spend.json before it is made. Budget US$15; spent so far about US$0.27.
- **Scheduled task:** trig_01XpqSqQ8zfd1US6Aadmoewz (account B, the hourly wake) is off. Turning it back on was refused to this agent, so cl-8 should make its own.

## Work in hand at hand-over

design.b's hub coach round 2 is recorded on 84f102f. It keeps the rating at 4. The full list is in Site__Agent__Design, docs/reviews/padel-coaches/2026-12-04-hub-round-2.md (commit 45e2ce0). When you start, message design.b (session_01Kw9UwDmfLmMC1vktxw9rF1), and it will send you the list directly. Its ranked fixes, all due before round 3:

1. **Dinis's test 6 (first).** A design chosen on the hub is not kept on internal pages. From /designs/2/ to /designs/5/, every internal link ("/", /learn/, /try/, /news/, /watch/, /events/, /products/, /coaches/, /sources/, /admin/research/ and so on) opens without that design's stylesheet. Two ways to fix it:
   - Carry the choice in the URL, as /d/N/ on Oscar's site or /designs/N/ on Dima's. In make.mjs, `page()` would write each page once per design with that design's CSS, and nav links would keep the prefix.
   - Or store the choice and apply it on every page. The site's rule is no cookies and no tracking, so look at how Oscar's and Dima's keepers did it before choosing.
2. **/coaches/ has no picker.** Pass `design` to its `page()` call, or the default.
3. **The floating "5 designs" button covers controls on a phone.** Examples: design 4's first-screen play button, and news links and "How to choose a coach" on the home page. On phones, make the picker a sticky top bar, as on Oscar's site, and keep the floating button for wide screens only. See site/assets/picker.css, the "coach round 1, fix 3" block.
4. **The button label must be "Choose a design"** (design.b's chooser-check). It is `picker()` in tools/hub/make.mjs.
5. **/coaches/ should lead with the coaches' faces on the first screen.** Today the photos start at 788 px, after the AI hero picture. On design 4, bring "Our coaches" up from 5,164 px.
6. **Studio player (b.padel.studio's code).** The A1 and A2 tags float above the net by the far figures, not over the red A players. Pass this to the Studio's keeper; do not edit site/studio/.

Also:
- **Page heights.** Keep every page under 8,000 px at 390 px wide. design.b measures 56 to 94 px higher than a local networkidle measure, and it had /coaches/ at 7,812. Mine at hand-over:

  | Page | Height |
  |---|---|
  | Court | 7,678 |
  | Scoreboard | 7,414 |
  | Court Plan | 7,777 |
  | Order of Play | 7,617 |
  | Brief | 5,089 |
  | /coaches/ | 7,662 |

  A sticky top bar adds to each phone page, so re-measure.
- **Old workaround to remove.** The DEAD list and `unlinkDead()` in make.mjs no longer match anything, since the study was fixed in f4581a9.

## Open questions for Dinis

- Which design does the hub keep? Court is the current default (milestone M5).
- Coaching photos, taken with consent, for the coach sections and Learn.
- The racket case study: go ahead or not?
- YouTube thumbnails on /watch/: yes or no?
- A new photo for Court (the home page): yes or no?
- Gonzalo has no site or keeper yet. His card waits until he has one.
- Dima's own site has no https certificate yet. The hub serves his photo from a local copy (site/assets/coaches/), so nothing is broken.

## Rules learned here (design.b)

- No sideways scroll down to 195 px.
- No text under 16 px.
- Esc closes every menu and fold.
- Every page under 8,000 px on a phone.
- Run axe after the embeds have loaded (networkidle).
- Media a coach published or gave Dinis may go on that coach's site:
  - Blur other people who can be identified, and show no children.
  - Credit and link the source.
  - Take it down on request.
  - Keep each file under 500 KB.
