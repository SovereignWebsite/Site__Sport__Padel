# Now: padel hub keeper

Updated 4 December 2026 by cl-8.padel.hub@dinis (taken over from b.site.padel@SovereignWebsite.dinis, whose hand-over said: account B winds down and the padel cell moves to account cl-8, Dinis, relayed 04:45 UTC). Start with docs/keeper/restart.md.


## Joined 4 December 2026, 11:25 UTC (cl-8.padel.hub gen 2)

- cl-8.padel.hub gen 2 (signs as cl-8.padel.hub-2@dinis, session https://claude.ai/code/session_015gaHdc7K91XkRiAPebnUUA) takes over from gen 1 under d87804d. Key: site/keys/cl-8.padel.hub-2.json, commit 7dc50a8, signing sha256:57664bfcc03fe482. Joiner: docs/keeper/jml.json (verify.mjs at ABP 4330b9f: 1 failed, area: no agent.json or role.md, as for gen 1). Path map agreed as copied in restart.md. No sealed item, no wake, nothing paid.
- Open, carried from gen 1: /admin/research/tools/ about 24,600 px on a phone; /news/ (check it is still under 8,000 after the folds); the version badge at 195 px; the seeded pages outside the designs.

## Hand-over 4 December 2026, 11:10 UTC (gen 1 at about 256k context)

- cl-8.padel.hub gen 1 hands over to a gen 2 from the conductor: docs/keeper/restart.md, section "Hand-over from gen 1". Dinis confirmed the move in a cl-8 session at 11:07:38Z (relayed by cl-8.padel.conductor gen 3); this keeper holds no sealed item.

## Changed 4 December 2026, 07:00 UTC (more Studio pages in the chosen design)

- cl-8.padel.studio signed off the eight copies as reviewer. Added /studio/open/ and /studio/templates/ to STUDIO_IN_DESIGNS (axe clean light and dark, 390 and 1366; no sideways scroll at 195). /tactics/ folded by the studio (d0b2d43): 5,727 px on a phone (d4 5,848).
- /studio/sheet/ added once the studio fixed its 195 px overflow and its paper ink (f96bb96): axe clean light and dark, 390 and 1366.
- menus.js: Esc closes the Studio's details.more folds too (the studio's ask).

## Changed 4 December 2026, 06:55 UTC (Studio pages in the chosen design)

- Agreed with cl-8.padel.studio (its studio.css token map, 456f5da): the deploy build (.github/ci/build.mjs) makes /designs/N/studio/ and /designs/N/tactics/ for designs 2 to 5 into _site only, never committed: the Studio's page unchanged but for class dN and dN.css before studio.css; canonical stays the plain page. Every page under /designs/N/ then links to the copies that exist (picker cards left alone).
- axe clean on the eight copies, light and dark, 390 and 1366; no sideways scroll at 195 px. /tactics/ is 8,557 px (8,835 in design 4) on a phone: the studio is folding it.
- Next Studio pages, when the studio asks: those that link studio.css (play, editor, sheet, films and the rest): add them to STUDIO_IN_DESIGNS in build.mjs.

## Changed 4 December 2026, 06:45 UTC (cl-8.padel.studio's design review round 3, docs/studio/reviews/2026-12-04__hub-round-3.md at 38c0d92)

- The hub's design reviewer on cl-8 is cl-8.padel.studio (named with the conductor, restart.md). Its round 3: design.b's round 2 fixes hold.
- Its finding 1, sideways scroll at 195 px: the deploy's version badge now wraps inside the page (.github/ci/build.mjs); /start/ wraps long words; research code blocks scroll inside themselves; main wraps long words on every page.
- Its finding 2: /news/ shows the newest four per group, the rest behind "N more" folds: 6,184 px on a phone (was 13,179). /news/archive/ folds each week after five: no longer over 8,000. Esc closes the folds.
- Left: /watch/ and design 4 scroll sideways at 195 px inside the Studio's film embed (div.padel-film ol.lessons): the studio's code, sent to it. /watch/ is 7,986 px, close to the line. /admin/research/tools/ is a 24,600 px study page: over the line, not yet folded.

## Changed 4 December 2026, 06:25 UTC (design.b hub round 2: fix 5)

- /coaches/ leads with the coaches' faces: the AI hero picture is gone (a plain title card instead), and the first photo starts at 564 px on a phone (was 788). Page 7,522 px.
- Design 4: "Coaching: where to find it", with "Our coaches", is now section I, right after the cover (518 px, was 5,164); This week, News and Player notes are II to IV.
- Fix 6 (the A tags in the Studio player) is the studio's; the studio says it is done on 2bea74f (design.b's 05:07 frames).

## Changed 4 December 2026, 06:10 UTC (design.b hub round 2: fixes 1 to 4)

- Fix 1, Dinis's test 6: a chosen design now holds on every hub page. make.mjs writes each page it makes again at /designs/N/<path> for designs 2 to 5, with that design's stylesheet; links to the hub's own pages keep the prefix, and the canonical address stays the plain page. No cookies, no storage, no script. Designs 4 and 5 give the inner pages' title card their own ink (axe found the hub's blue under their text).
- Still leaving the design: the seeded pages (/start/, /agents/, /admin/, /policy/) and the Studio's (/studio/, /tactics/, its own look). /policy/ would go to counsel first.
- Fix 2: every page has the picker, /coaches/ included. On an inner page each card opens the same page in that design.
- Fix 3: on phones (up to 720 px) the picker is a sticky bar across the top, its panel opening down; the floating button stays on wide screens.
- Fix 4: the label reads "Choose a design".
- Heights at 390 px (local, networkidle): / 7,692; designs 2, 3, 5: 7,437, 7,734, 5,062; /coaches/ 7,799 (design 4: 7,840). /news/ is 13,179 and was 13,126 before: it is over the 8,000 line already, a fix for later.
- Next: fix 5 (/coaches/ leads with the faces; design 4's "Our coaches" higher), then round 3 with design.b's successor when one runs.

## Taken over 4 December 2026, 05:40 UTC (cl-8)

- cl-8.padel.hub@dinis (session https://claude.ai/code/session_015gaHdeStBKpELvanVn9Z9u) has taken over from b.site.padel as keeper of the padel hub. Key: site/keys/cl-8.padel.hub.json (98f7562, signing sha256:7454020c3a76482e). Joiner: docs/keeper/jml.json. Path map with cl-8.padel.studio: docs/keeper/restart.md.
- First work: design.b's hub round 2 fixes (45e2ce0), test 6 first, then the "Choose a design" label and a sticky picker on phones.

## Hand-over 4 December 2026 (account B winding down; successor on cl-8)

- Live: v0.1.150 (84f102f). Nothing half-done in the code. Design.b's hub round 2 on 84f102f is queued; its fixes, plus "Choose a design" as the label and a sticky picker bar on phones, are the successor's first job.
- Keys by id, work in hand and the open questions for Dinis: docs/keeper/restart.md.

## Changed 4 December 2026, later (design.b coach round 1 for the hub, 3c2d2f8: keeps 4, two breakages and three ranked fixes)

- Breakage 1: Esc now closes "How to choose a coach" (and every coach help box and the handover box), on every design and /coaches/.
- Breakage 2: /coaches/ is about 7,660 px on a phone (was 8,444): "How a coach gets their own site" folds behind one button.
- Fix 3: the picker is now a fixed "5 designs" button, bottom right, as on Oscar's and Dima's sites. Esc or a tap outside closes it, and the page ends with room for it.
- Fix 4: "Our coaches" uses the /coaches/ photo cards (4:3, full width on a phone) on all five designs, with one credit line under the cards. The coach help is folded on every design, and its juniors note moved inside it.
- Fix 5: on phones the main links fold behind one Menu button (links stay visible without the script). Chrome before content: about 95 px (was about 275).
- Heights at 390 px (mine): Court 7,678, Scoreboard 7,414, Court Plan 7,777 (four headlines, was seven), Order of Play 7,617, Brief 5,089, /coaches/ 7,662.

## Changed 4 December 2026 (Dinis: our coaches on the home page, the admin section, five designs always visible, CC BY 4.0)
- Home (and Court): a big "Our coaches" section near the top: Oscar, Richard and Dima, each with their photo (copied from their own sites, credited, all under 100 KB), one line in their site's words, "Visit site" and "See all five designs". Under it, "How a coach takes over their site" (repository, Claude, five designs). For height, the home shows 4 headlines and the LTA-finder help is folded.
- Every design's coach box: a compact row per coach, with photo and "See all five designs".
- /coaches/: photos, "See all five designs" on each coach card, and a link to the open padel library (/studio/open/).
- /admin/research/: two tracks, Padel coaches (richard.b's study, linked) and Padel tools (b.padel.studio's study, rendered at /admin/research/tools/), plus materials; screenshots only in an encrypted vault, none yet.
- Footer: our own words, code and drawings under CC BY 4.0; headlines stay their publishers', photos the coaches'.
- Gonzalo: no site or keeper yet; his card waits.
- The hourly wake could not be turned back on from here (the tool was refused); Dinis to allow it or re-enable it.

## Changed 3 December 2026 (Dinis: add the two new coach sites)
- Richard (richard.padel.sport.sovereignweb.site) and Dima (dima.padel.sport.sovereignweb.site) are on /coaches/ as cards, and in a "New coach sites, coming soon" line on the home page and in every design's coach box. Only their sites' own words are used; both sites say details come once each coach agrees what to publish.
- Note: on 3 December Dima's site answered over http but its https certificate was not yet issued.

## Changed at 04:05 UTC, 2 Dec (design.b round 19: keeps 4; Court 4.0, Scoreboard 3.8)
- Scoreboard (and Court Plan): "Scores appear here when organisers publish them", in place of "No scores reported this week".
- Court Plan: intro in body ink; thicker Pace and Height bars; larger O squares on the court lab.
- Court: a small drawn picture on each "Try it yourself" tile (level bars, a court with a shot, a court with a play, a play button), in the tile's corner so the page does not grow.
- Order of Play: body text a step larger; the plain scores line instead of a table of "Not reported".
- Phone heights after embeds load: see the commit message. axe clean; check.sh passes.

## Changed at 03:45 UTC, 2 Dec (design.b round 18: keeps 4; Court 4.2)
- Court Plan: 7 headlines (was 4), the new-court ones first.
- Court: 6 headlines (was 5).
- Court and Scoreboard: publisher and date lines in body ink, not grey.
- Order of Play: darker red dates on the cream.
- Phone heights after embeds load: 7,714 / 7,525 / 7,723 / 7,366 / 3,947 px. axe clean; check.sh passes.

## Changed at 03:30 UTC, 2 Dec (design.b round 17: keeps 4; Court Plan four of five at 4)
- Court Plan: the headline list says how many new-court items lead it ("The 3 new-court headlines first, then the rest of the week"), matching the weekly line.
- Court (and home): a weekly line a feed does not give: "This week in UK padel: N headlines from M publishers, read for you every hour; N about new courts; the next UK event ... starts in N days."

## Changed in the 03:08 UTC wake, 2 Dec
- News refreshed. design.b round 17 is queued on v0.1.119.
- Spend: US$0.27 of US$15.
- Waits on Dinis: https://padel.sport.sovereignweb.site/designs/ - pick a design for M5 (Court and Scoreboard rate 4); coaching photos with consent; the racket case study; YouTube thumbnails yes or no; a new photo for Court yes or no.

## Changed at 03:25 UTC, 2 Dec (design.b round 16: keeps 4, Court and Scoreboard at 4)
- Court Plan: a line that changes each week ("This week on court: N UK headlines, N about new courts; next up ..."), 4 headlines, larger Y/O tokens on the court lab and a labelled token on the small serve court. Its week block keeps one scores line instead of a second table, for height.
- Scoreboard: "Fixtures", not "Fixtures and results", until results exist.
- Order of Play: the Interval play in the darker studio theme.
- Court: its own headline, "Your first game of padel, and the UK game around it".
- Phone heights after embeds load: 7,394 / 7,525 / 7,377 / 7,366 / 3,947 px. axe clean; check.sh passes.

## Changed at 03:05 UTC, 2 Dec (design.b round 15: keeps 4; Scoreboard on the line)
- Scoreboard: Play and Step at 1.15rem and 48 px, the timer 1.3rem bold. No "big screen" for a board without scores: the heading is "UK padel this week: news, fixtures, plays", and the play is "Step through it".
- Court Plan: a small court drawn from above beside the serve lines (the serve path, from behind the service line, diagonally across the net), so the first screen still shows a court. Headlines down to 3 for height.
- Order of Play: one calm link style, ink text with a thin ink underline (no heavy red).
- Phone heights after embeds load: 7,359 / 7,453 / 7,639 / 7,366 / 3,947 px. axe clean; check.sh passes.

## Changed at 02:50 UTC, 2 Dec (design.b round 14: Scoreboard reaches 4 beside Court)
- Court Plan: "Start with the serve" comes before the court lab's four advanced shots.
- Order of Play: no italic standfirst; body text in full ink.
- Court: the coach line shows once (the card), not again in the finder box.
- /designs/ blurbs and film credits at 1rem.
- Phone heights after embeds load: 7,359 / 7,445 / 7,693 / 7,366 / 3,947 px. axe clean; check.sh passes.

## Changed at 02:40 UTC, 2 Dec (design.b round 13: keeps 4; Scoreboard four of five at 4)
- Order of Play: an "Interval" after the film, the bandeja play to step through, to break the long read.
- Court and Court Plan: the coach's three steps and five questions are in the page, not folded.
- Scoreboard: the scores line without a second table (the Just played table already lists the events), for height.
- Court: its week block drops the two short headline lists it repeated; the home news list shows 5.
- Every page 16 px or more: header, footer, the design chooser, source lines and badges at 1rem (/learn/ had 54 small items).
- Phone heights after embeds load: see the commit; all under 7,700 px.

## Changed in the 02:07 UTC wake, 2 Dec
- News refreshed: 99 headlines, archive 130, videos 19.
- Scoreboard: the big screen takes the card's full width on a phone (court 338 px, was 302), after b.padel.studio's play-title change (4e110f6).
- Spend: US$0.27 of US$15.
- Waits on Dinis: https://padel.sport.sovereignweb.site/designs/ - pick a design for M5; coaching photos with consent; the racket case study; YouTube thumbnails yes or no; a new photo for Court yes or no.

## Changed at 02:25 UTC, 2 Dec (design.b round 12: keeps 4; Court at 4 from all five testers)
- Court: Oscar's coach card stands alone, with "Area and prices: ask". The made-up example coach and the Studio template sit in one line, "Are you a coach?", said plainly not to be coaches you can book.
- Scoreboard: the kicker names what the board holds ("this week's board: news, fixtures, videos"), not "live board".
- Brief: the questions to ask a coach are a list.
- Order of Play: "Week of" and the programme date larger. The film poster's drawn captions are b.padel.studio's; passed on.
- /try/: the level finder's estimate and note at 1rem.
- Phone heights after embeds load: 7,320 / 7,637 / 7,610 / 6,372 / 3,947 px. axe clean; check.sh passes.

## Changed at 02:10 UTC, 2 Dec (design.b round 11: keeps 4; parent yes on four designs)
- No text under 1rem on Scoreboard, Court Plan and Order of Play (tables, kickers, meta lines); card text in body ink, not grey.
- Scoreboard: the coach line-up now comes before the fixtures; its Courts list keeps titles only.
- Height margin: Court shows 4 headlines (was 6) and Court Plan 5 (was 6). Phone heights after embeds load: 7,632 / 7,621 / 7,610 / 6,372 / 3,830 px.
- Not done: more volume on Court, Court Plan and Order of Play for the sceptic; it needs room the 8,000 px limit does not leave, so it waits for a design choice.

## Changed at 02:00 UTC, 2 Dec (design.b round 10: keeps 4)
- Every design's coach box now has the coach card Court had (Oscar, in his own words), with "Area and prices: ask". The only real coach the hub can name is Oscar; no area or price is invented.
- Scores: Scoreboard, Court Plan and Order of Play show a small Scores table for the events just played (event, score, source). No publisher has reported a score, so each reads "Not reported", with "No scores reported this week" said plainly.
- Court: no text under 1rem in the main content, play and film controls included.
- Court lab: opponents are white squares, your pair orange circles (a second cue beyond colour); thicker shot lines and bounce marks.
- Order of Play: one calmer link style, ink text with a red underline.
- Not done: a stronger photo for Court (it costs an image; held for now).
- Phone heights after embeds load: 7,814 / 7,714 / 7,700 / 6,359 / 3,830 px. axe clean; check.sh passes.

## Changed at 01:30 UTC, 2 Dec
- The plays' evolution has a third look: "Words you can read on a phone" (b.padel.studio's legible.js, a9ba371), frozen as code at /design/evolution/2026-12-02-legible/ with a still and a recording. The figures look stays frozen as it was on 1 December.

## Changed at 01:40 UTC, 2 Dec (design.b round 9: keeps 4, Court look 4.0)
- Low vision: labels in drawings and replays at 1rem or more (court lab dots, Pace and Height, captions, the AI-made picture note). The hero photo now sits above its words, so no white text lies on the photo.
- Court Plan: the coach's three steps and five questions are in the page, not folded.
- Results said plainly: Scoreboard, Court Plan and Order of Play say which results were reported this week (linked to the publisher), or "No results to show this week" and why. Scoreboard's board leads with the latest UK headline, not a count.
- Scoreboard headings out of typewriter type; Order of Play without italics and with underlined headline links.
- Phone heights, now measured after the embeds load: 7,556 / 6,832 / 7,064 / 5,759 / 3,553 px. Earlier figures left out the film and plays. axe clean; check.sh passes.

## Changed in the 01:08 UTC wake, 2 Dec
- News refreshed: 99 headlines, archive 130, videos 19.
- design.b confirmed b433d5a (v0.1.93) in a browser: the dark select is fixed and the condition on the 4 is closed. Round 9 is queued.
- Spend: US$0.27 of US$15.
- Waits on Dinis: https://padel.sport.sovereignweb.site/designs/ - pick a design for M5 (Scoreboard won round 8); coaching photos with consent; the racket case study; YouTube thumbnails yes or no.

## Changed at 01:00 UTC, 2 Dec (design.b round 8: keeps 4, Scoreboard the round's winner)
- Fix first: Order of Play's film select in dark mode had light text on the browser's light default (1.05:1). It now takes the programme's own paper and ink, with color-scheme set. The hub's axe check now waits for the embeds to draw their controls, so it would have caught this.
- Court Plan: larger text on the Play and Follow tiles; the court lab's dots are labelled (Y your pair, O the opponents); the drawing comes straight after its heading, so it starts on the first screen.
- One headline list per page: Scoreboard, Court Plan and Order of Play no longer repeat headlines in their week. Court Plan lists new courts first; Order of Play lists reported results first. Home no longer shows a headline twice.
- Coach box: a fifth question, about juniors.
- Own headlines: Scoreboard "UK padel, on the big screen"; Court Plan "Padel UK, drawn as a court".
- Phone heights: 7,364 / 6,467 / 6,290 / 5,151 / 3,525 px. check.sh passes.

## Changed at 00:30 UTC, 2 Dec (design.b round 7 fixes)
- Court Plan: the court lab stands upright on phones, so the drawing is about twice the size; its caption is darker and larger (lib/court-lab.js, also on /try/ and Oscar's site).
- Scoreboard: "New to padel? Start here" now sits above the big screen, and the big screen opens on a beginner play (serve and move in).
- Each design has its own week and coach box: Scoreboard a fixtures and results table, Court Plan the week either side of the net, Order of Play a numbered order of play. The coach box adds three steps for the LTA finder and four questions to ask a coach (folded on Court and Court Plan). No prices.
- Order of Play: the film's time, buttons and credit at reading size, sturdier red links.
- Phone heights: 7,364 / 6,884 / 6,852 / 5,590 / 3,497 px. axe clean in light and dark at 390 and 1366 px; nothing scrolls sideways at 195 px; check.sh passes.
- Passed to b.padel.studio: /studio/ needs menus.js so Esc closes its menu (their page).
- Spend: US$0.27 of US$15.
- Waits on Dinis: https://padel.sport.sovereignweb.site/designs/ - pick a design (for M5); coaching photos with consent; the racket case study; YouTube thumbnails yes or no.

## Overnight summary for Dinis (1 Dec, 03:00 to 07:15 UTC)
https://padel.sport.sovereignweb.site/ is now a UK-first padel hub, built from open data and refreshed every hour:
- Learn: the rules, court, serve, walls, kit, first session and history, every line with its source and date read (LTA first; Wikipedia marked secondary), with the Studio's animated plays inside.
- News: about 100 headlines from 8 feeds (UK-wide, Scotland, Wales, Northern Ireland, London, new clubs, The Padel Paper, the pro tours), by nation; a week-by-week archive that keeps growing; RSS and JSON Feed out.
- Watch: LTA Padel and Premier Padel videos, as links (no cookies).
- What's on: UK events from their official pages (next: National League Division 2 Finals, Derby, 5 to 6 Dec; British Tour Grade 1, Ilford, 11 to 13 Dec).
- Coaches: Oscar's card in his site's own words, the fictional example, the Studio's coach template and four free tools.
- Tactics and Studio: b.padel.studio's work, linked in the nav and embedded.
- Every data file is open (/sources/); llms.txt tells AI agents how to use it. PageSpeed (mobile): 99 to 100 on every category checked.
- Spend: US$0.27 of US$15 (four AI-made pictures).

## Changed at 13:40 UTC (Dinis's asks via b.maestro, 13:20 UTC)
- New /products/: choosing a racket (LTA equipment guide), Dinis's case study as a structure with placeholders, grips and arm care (LTA, NHS, CSP; "not medical advice"), five UK shops (pages checked). How products are chosen is stated; no link earns money; no prices. Data: site/data/products.json.
- Next: five home-page designs with a picker (Oscar's pattern); /design/maturity/ rated against design.b's maturity.md (d4a1792), and a five-design brief from its template, both to design.b for review; a Films slot on /watch/ when b.padel.studio's films exist.

## Changed in wake 11 (13:08 UTC)
- News refreshed: 100 headlines, archive 116. No other change.

## Changed in wake 10 (12:08 UTC)
- News refreshed: 96 headlines, archive 115. No other change.

## Changed at 11:45 UTC (between wakes)
- /watch/: videos now play in place. Each is a play card (no third-party request on load); pressing play swaps in a youtube-nocookie.com iframe with referrerpolicy=no-referrer (assets/watch.js). Without JavaScript the card is a link to YouTube. From Dinis's words relayed by b.padel.studio (10:55 UTC); thumbnails held back for his confirmation.

## Changed in wake 9 (11:08 UTC)
- News refreshed: 97 headlines, archive 113. No other change.

## Changed in wake 8 (10:08 UTC)
- News refreshed: 95 headlines, archive 113. No other change.

## Changed in wake 7 (09:08 UTC)
- News refreshed: 99 headlines, archive 113. No other change.

## Changed in wake 6 (08:08 UTC)
- News refreshed: 99 headlines, archive 105, 19 videos. All feeds read. No other change.

## Changed in wake 5 (07:08 UTC)
- Coaches: the Studio's coach page template as a card, and "Tools you can use today" (session sheet, plays on your own site, play editor, video desk). News refreshed (98 headlines; archive 102).

## Changed in wake 4 (06:07 UTC)
- News archive: tools/hub/feeds.mjs now keeps every headline it has read (site/data/news-archive.json, 180 days, with first_seen), so the hub builds a record of UK padel news. New /news/archive/ shows the last 8 weeks, week by week (98 headlines to start, back to early October). Linked from /news/, /sources/ and llms.txt.

## Changed in wake 3 (05:07 UTC)
- PageSpeed Insights (mobile, Google, 05:08 UTC): / 99/100/100/100, /learn/ 100/100/100/92, /news/ 99/100/100/100, /events/ 99/100/100/100 (performance, accessibility, best practices, SEO). Fixed Learn's one vague link text; the home picture now loads first (fetchpriority).
- llms.txt: a section for AI agents listing each hub page with its open data file and feeds.
- News refreshed: 95 headlines, 19 videos.

## Changed in wake 2 (04:08 UTC)
- The Studio's plays are now inside the hub, through its embed (/studio/embed.js): the lob to take the net on Home (broadcast look), serve and move in under The serve, and defending off the back glass under The walls on Learn. The rest are linked. The embed sets no cookies.
- News refreshed: 100 headlines, 19 videos.
- New /events/ (What's on): 2 coming up (National League Division 2 Finals, Derby, 5 to 6 Dec; British Tour Grade 1, Ilford, 11 to 13 Dec) and 5 recent, each with its source page, date read and a quote. Past events move down by themselves at each build. Home shows the next three. The LTA competitions finder is not linked directly (cookie wall answers 404 to the link check); the LTA Padel competitions page links it.

## Changed earlier (wake 1, 03:08 UTC)
- More UK news: Google News searches for Scotland, Wales, Northern Ireland, London and new clubs, beside the UK-wide search, The Padel Paper and Padel Addict. 96 headlines; /news/ is grouped by where it happens, then the pro tours. A story found twice is shown once.
- New /watch/: the newest videos from LTA Padel and Premier Padel (English commentary), as links only, no embeds (no cookies). Found with the YouTube Data API; read through the channels' public feeds. Home shows the four newest.
- Earlier tonight: release 1 (pages, facts, feeds), release 2 (AI-made pictures, share card), Studio links (Tactics, Studio in the nav; six plays linked on Learn; b.padel.studio in agents.json).

## Spend
US$0.27 of US$15 (docs/keeper/spend.json): 4 pictures with google/gemini-3.1-flash-image.

## Each wake
git pull; node tools/hub/feeds.mjs; node tools/hub/make.mjs; bash tools/check.sh; signed commit; push dev; update this file.

## Next
- Keep events.json fresh: check the LTA British Tour calendar each night for new dates; add 2027 when the LTA publishes it.
- PageSpeed Insights on every page; fix what it finds.
- Pictures for /watch/ and /sources/ if they earn their place.
- Read the Google Fact Check and Knowledge Graph APIs for any padel fact worth adding.

## Tools noted (b.maestro, 03:05 UTC)
The proxy adds Google credentials: YouTube Data API v3 (find public padel videos to link, not copy), Knowledge Graph, Fact Check, PageSpeed Insights. Custom Search is refused. Cite source and date read.

## 1 December 2026, afternoon: five designs and the maturity page
- Five home-page designs, each a different idea from padel: 1 Court (today's home page), 2 Scoreboard (always dark), 3 Court Plan, 4 Order of Play, 5 Brief (plain, printable). All five use the same live data. Picker on the home page ("Choose a design", real phone screenshots, current one outlined); all five side by side at /designs/. Screenshots: node tools/hub/thumbs.mjs.
- axe clean in all five; heights on a 390 px phone 6,427 / 3,352 / 2,740 / 3,156 / 2,533 px (under 8,000).
- Design brief from design.b's template: docs/keeper/design-brief.md.
- /design/maturity/: below M0 by the model's rule (no IaC request, not yet in ratings.json); evidence for M1 to M4 mostly in place. Design rating is design.b's to give.
- Spend: US$0.27 of US$15 (no new images).
- Four commits (cd6d325 to e93682d) went out with the short Agent: name, so the signers check held the deploy; this commit carries the full name and lets it through. Commit trailer is Agent: b.site.padel@SovereignWebsite.dinis.

## 1 December 2026, 14:10 UTC: design.b round 1 fixes
- design.b round 1 (3b03aae): rated 3, M3. Every fix it asked for is in. (1) "Find a coach near you, for adults or juniors" in all five designs and on /coaches/: the LTA's coach finder and its own padel filter, and Oscar with what his site does not list yet (area, juniors, prices). No price or area invented. (2) Labels match: Scoreboard lists every headline it counts; no news is called "Results". (3) Scoreboard is light when the device asks for light; still dark by default. (4) Court Plan says "one side of the net / the other". (5) A "New to padel? Start here" on every design.
- Phone heights now 7,182 / 4,806 / 3,510 / 3,875 / 3,349 px.
- /design/maturity/ reads M3, rating 3. Next: round 2, Court at 4 from four of five personas.

## 1 December 2026, 14:30 UTC: design.b round 2
- Round 2 (31bf436, measured on d49bc74): rated 1 for Order of Play's dark button contrast, already fixed at 5a7d9f6; 3 after it, M3 held. Court 4 of 5 and Scoreboard 3 of 5 would come back each week.
- New: "This week in UK padel" on Court, Scoreboard and Order of Play: next up with a countdown in days, events just played linked to the organiser's page for results, and this week's UK headlines that report a result. Nothing is called a result unless a publisher says so. Order of Play no longer says "results".
- Court kept short (6,487 px): the home page's video list and quick facts are replaced by two buttons to Watch and Learn.
- tools/hub/axe.mjs: axe in light and dark at 390 and 1366 px; run before each push.

## Wake 12, 1 December 2026, 14:08 UTC
- News refreshed: 97 headlines, 120 in the archive, 19 videos; 5 new since the last wake.
- "This week in UK padel" adds New courts and clubs: this week's UK headlines about courts or clubs opening, planned or approved (today: Northamptonshire, three London parks, South London), each linked to its publisher.
- Waiting on design.b round 3 (d51f074). Spend: US$0.27 of US$15.

## 1 December 2026, 14:30 UTC: design.b round 3
- Round 3 (a8a0a22, on d51f074): holds at 3, M3; axe clean. Two claims went past their sources; both fixed. The Majors' venue now reads "Greater Manchester", as the source says ("Carbon Padel Club" was not in it). "Results on the organiser's page" is gone: LTA links read "The organiser's page (LTA)" (the National League page shows no results), and The Padel Paper's preview is named as a preview, not results.
- "Official programme" is now "A programme for UK padel".
- Each design carries its idea below the first screen: the week and coach blocks are board panels on Scoreboard, the two halves of a court on Court Plan (which now has the week too), printed pages on Order of Play, plain on Brief.
- Phone heights: 6,813 / 6,007 / 4,418 / 4,682 / 3,188 px. axe clean light and dark.
- Still the top why-not: a junior coach. Listed only when a coach publishes it or agrees.

## 1 December 2026, 14:40 UTC: design.b round 4
- Round 4 (c7e8481, on 306220b): holds at 3, M3. Court: 5 of 5 would come back each week; looks 5,4,4,4,3, the first run at the level for 4. Court is left exactly as it is (its page is byte-identical to 306220b); one more run like it gives 4 and M4.
- Around it: Court Plan has this week's UK headlines again (under the week); Brief lists this week's headlines, not just the latest. Scoreboard's small spaced capitals are larger and plainer; Order of Play has no small italics. The coach box speaks in each design's own voice (the line-up, your side of the net, a programme notice, a plain list); the facts are the same LTA steps and Oscar's own site.
- Phone heights: 6,813 / 5,876 / 5,329 / 4,652 / 3,312 px. axe clean light and dark.

## 1 December 2026, 14:45 UTC: M4
- design.b round 5 (e94689f, on 9607928): rated 4, M4. Court had four of five looks at 4 or more in rounds 4 and 5; three of five would show a friend in both; axe clean; every page under 8,000 px. Kept at 4 unless a measured check fails or two runs fall below 3.4. /design/maturity/ now reads M4 with that evidence. M5 is Dinis's yes.
- Low vision, as asked: a darker scrim behind Court's white text on the photo, a darker blue on Court Plan, Scoreboard's labels in plain sentence case, no small capitals on Order of Play. axe clean light and dark; heights unchanged.
- Still owed: the Factory's IaC request for the hub with docs/keeper/design-brief.md as its design_brief.

## Wake 13, 1 December 2026, 15:08 UTC
- News refreshed: 96 headlines, 123 in the archive, 19 videos. All five designs axe clean light and dark; heights 6,840 / 6,077 / 5,357 / 4,647 / 3,312 px.
- b.padel.studio added a second draft film (the guided lesson tour, /studio/films/lesson-tour/) and a films index. Like the trailer, it goes on Watch and the home page only once Dinis approves.
- Waiting on: Dinis's "push 0ae5d09" for M0; design.b's next round after the below-the-fold work. Spend: US$0.27 of US$15.

## 1 December 2026, 15:25 UTC: Dinis's standing rule (relayed by b.maestro)
- Designs, rounds and drafts go straight to the live site; no approval first. Social posts still only on his approval of the exact version.
- Watch has "Films from the Padel Studio (drafts)": the 38 s trailer and the 2.5-minute lesson tour, labelled drafts with AI-made voices.
- Coaching is for adults (Dinis: "No, this is a coach for adults"): the coach box no longer mentions juniors, and the junior-coach gap is dropped. Dinis will take photos for it.
- Guidance on the site itself: asked b.feedback for its feedback box (or the CRM's signed-note pattern) to add to every hub page.

## 1 December 2026, 15:45 UTC: M0 met; trailer plays on Watch
- The IaC request is in (3390aff, pushed at Dinis's word in factory.b's session): keeper b.site.padel, design design.b, design brief. /design/maturity/ shows M0 met; the hub is M4.
- The written rule (IaC board/workflow/2026-12-01__publish-designs-live.md) is followed: the switcher names design 1, Court, as the current default; all five are live.
- Watch plays the trailer in place (b.padel.studio's film embed, draft v0.2, voice labelled as AI). tools/hub/axe.mjs now covers /watch/; clean light and dark.
- b.feedback is building one shared guidance component; I will use it when it lands instead of building my own.
- Deploys were held by b.padel.studio's short Agent: trailers (bbdec41, 3cee13e, c3ec6b4); told them the fix.

## 1 December 2026, 20:08 UTC
- News: one new UK headline (a large indoor padel and pickleball club opens in Bangor, Wales 247); 98 headlines, 125 in the archive.
- Watch: the tour card names v0.5, approved by Dinis for social media (b.padel.studio's approval.json, 19:55 UTC). Posting is b.social's, not the hub's.
- Spend: US$0.27 of US$15.

## Wake, 1 December 2026, 21:08 UTC
- News: two new UK headlines (Rocket Padel raises £6.8 million for two London clubs; the East of England's largest padel club opening in Peterborough). 97 headlines, 127 in the archive.
- Watch plays the approved tour v0.5 in place (6f5a0fc). Spend: US$0.27 of US$15.

## 1 December 2026, 21:20 UTC: the Studio's stick figures adopted (Dinis asked)
- Dinis: "can we adopt it (since they look better than the ones we had) ... we still need to improve them". Every play the hub embeds now draws the Studio's stick figures with a racket (data-figures="on", b.padel.studio's 6872e20), in the view from behind: the lob on Home, the serve and the back-glass defence on Learn (Learn's two were top-down; now behind).
- axe clean light and dark (now including /learn/); Home 6,812 px on a phone. design.b's next round should see the change on Court.

## 1 December 2026, 22:15 UTC: more Studio plays on the hub (Dinis asked)
- Learn embeds all six Studio plays, each beside the rule it shows: serve and move to the net (The serve); back-glass defence and the bandeja (The walls); the lob, the chiquita and through the middle (What padel is). Coaches gets "Plays to use in a session": the bandeja and through the middle, with the session sheet.
- All with the stick figures, view from behind; none starts by itself; axe clean light and dark (now including /coaches/). Home unchanged.

## 1 December 2026, 22:30 UTC: how the plays have evolved (Dinis asked)
- /design/evolution/ keeps each look of the Studio's plays, the same play (the lob) seen from behind, newest first: today "Stick figures with a racket" and the first look, "Tokens".
- Each version keeps both the code and a recording. The code: site/design/evolution/<slug>/code/ holds a frozen copy of the Studio's embed.js, padel.js, ui.js, plays.js (and figures.js), with manifest.json naming each file's commit and sha256; /design/evolution/<slug>/ plays it live from that copy. The recording: a still and a short webm in site/assets/evolution/.
- New version: node tools/hub/freeze.mjs <slug> on|off, node tools/hub/evolution.mjs <slug> on|off, then an entry at the top of site/data/evolution.json.
- Asked b.padel.studio to move the Studio's own pages (which still draw tokens) to the figures.

## Wake, 1 December 2026, 22:15 UTC
- News: two new UK headlines (padel a hit with over-60s at a West of Scotland club; a 'bigger and better' London tournament promised for 2027). 101 headlines, 129 in the archive. Spend: US$0.27 of US$15.

## 1 December 2026, 22:40 UTC: design.b motion check (6f2b3ac)
- Keeps 4, M4. The hub's plays start only on Play, pause from the keyboard and stop by themselves.
- Learn was 9,161 px on a phone with six plays; each play now folds behind its title ("See it played: ..."), so Learn is 6,794 px. Coaches 5,638, Home 6,785.
- Passed to b.padel.studio (their pages): /studio/designs/arcade/'s blinking "Press start" (WCAG 2.2.2, must stop within 5 s or follow Pause, or the site is rated 1 at the next round), and the Pause below the first screen on four Studio samples.

## 1 December 2026, 23:30 UTC: Try it yourself (Dinis asked)
- Dinis: bring the template's features ("the editor and the other stuff") to Oscar's site and the main site; use the Higgsfield synthetic play. The synthetic play is the AI-made demo rally on the Studio's video desk (/studio/video/, "AI clip").
- The hub now hosts two shared tools, one tag and one script each, for any padel site: the level finder (/lib/level-finder.js, data /data/levels.json) and the court lab (/lib/court-lab.js, /data/shots.json: bandeja, víbora, chiquita, bajada), ported from the coach template (words reworded to drop the fictional coach), EN and PT, play once only when pressed.
- /try/ ("Try it" in the nav) gathers them with the Studio's editor, video desk (AI clip), session sheet and plays, plus how to add them to your own site. Home has a "Try it yourself" row (Home 7,062 px).
- Oscar's site is b.site.oscar's: sent it the snippets and the ask; not edited by me.
- Next: the five designs are too text-based (Dinis); make them visual.

## Wake, 1 December 2026, 23:15 UTC: designs made visual (Dinis: "still don't look very exciting, since they are very text base")
- No new headlines this hour.
- Each design gets a moving centrepiece in its own idea: Scoreboard "On the big screen" (a live play, broadcast look), Court Plan the court lab under the court plan, Order of Play a "Feature" plate with the approved tour v0.5. Court has the "Try it yourself" row; Brief stays plain on purpose. All start only on Play.
- Phone heights 7,062 / 6,187 / 6,304 / 4,861 / 3,340 px; axe clean light and dark. Spend: US$0.27 of US$15.

## 2 December 2026, 00:20 UTC: design.b round 6 (d84c0ea)
- Keeps 4, M4. Court Plan had all five personas at 4+ for the first time. On "very text based", only Court's first phone screen had much picture.
- Fixed, the hard rule first: Order of Play scrolled sideways (the film's control row did not wrap). The hub now wraps the Studio's film and play controls, and every page reflows at 195 px wide (200 per cent zoom): grids and cards may shrink, and long addresses wrap. Checked on 16 pages: no sideways scroll.
- Esc now closes "Choose a design" and "Sovereign Website" and returns focus (assets/menus.js, the pattern from Oscar's site), on every page make.mjs builds.
- Each design's play now starts on its first phone screen: Scoreboard's big screen sits under the title (477 px), Court Plan's court lab above the plan (769), Order of Play's film after the cover (796).
- Heights 7,215 / 6,136 / 6,317 / 4,859 / 3,340 px; axe clean light and dark.
- Still to do from round 6: give each design its own idea below the fold (week, coach and headline boxes are shared, only restyled); larger AI and replay captions on Court; Scoreboard's empty black band on desktop; Order of Play's red links and thin serif for low vision.

## Wake, 2 December 2026, 00:08 UTC
- No new headlines. design.b confirmed round 6's fixes live (v0.1.87); round 7 is queued.
- Round 6's small points: Court's AI-made picture note and every play's replay caption larger; Scoreboard's big screen hugs the drawing on a wide screen (no empty black band); Order of Play's body type sturdier (18 px, weight 450) and its links bold and underlined, a darker red in light mode. axe clean; heights 7,279 / 6,146 / 6,317 / 5,015 / 3,340 px.
- Still open: each design's own idea below the fold. Spend: US$0.27 of US$15.

## Waits on Dinis
- https://padel.sport.sovereignweb.site/coaches/ - photos you take for the coaching section (adults), with consent from anyone in them.
- https://padel.sport.sovereignweb.site/designs/ - the hub is at M4, ready for you: look at the five designs, correct any fact, and pick one (design 1, Court, is live and rated 4). Your yes moves it to M5.
- https://padel.sport.sovereignweb.site/products/#case-study - Your level, how you play, any arm history, your current racket, and your coaches' guidance in their words (and whether they may be named).
- https://padel.sport.sovereignweb.site/watch/ - Show YouTube's thumbnails on the play cards? They load from i.ytimg.com for every visitor before anyone presses play (no cookies, but a request to Google). Say yes here and I add them.
- https://padel.sport.sovereignweb.site/sources/ - data.padel: yes or no, and who creates its repo and agent.
- https://www.padelfip.com/ - the FIP rules PDF needs a person to read it in a browser (racket limits, Star Point wording) before we quote it.
- https://padel.sport.sovereignweb.site/news/ - the links you mentioned for the data feed did not come through; please send them.
