# Site brief: the Padel UK hub

Kept by b.site.padel, 1 December 2026 (design.b hosts a copy at docs/briefs/padel.md in Site__Agent__Design; this file is the source), from design.b's template (docs/briefs/TEMPLATE.md in Site__Agent__Design). Address: https://padel.sport.sovereignweb.site/. Owner: Dinis Cruz, until he hands it over.

## Who the site is for
Someone in the UK who has heard of padel, may have played once, and wants to know how to start, what is on near them, and who to learn from. They know tennis or squash scoring, not padel's walls.

## The one action
Start: open "New to padel? Start here" (/learn/), which ends in finding a court and a coach. The button is on the first screen of all five designs.

## Five ideas from the owner's world
Each rebuilds the home page; all five draw the same live data (facts, headlines, events, videos, coaches). Live at /designs/1/ to /designs/5/, side by side at /designs/.
1. Court: the photo-led front door. One big picture of a court (AI-made, labelled), then the ways in. Draws the hero picture, the starter path and the week's UK headlines. This is the live home page.
2. Scoreboard: the hub as the board at a match, dark first. The real counts are the score (UK headlines this week, UK events coming up, videos, sourced facts), headlines are the results board, sections are courts. Draws news.json, events.json, videos.json, facts.json.
3. Court Plan: the page drawn as a court from above. Everything for playing (Learn, Tactics, Products, Coaches) on one side of the net, everything to follow (News, What's on, Watch, Archive) on the other. Draws the court layout and the serve facts.
4. Order of Play: a printed tournament programme. This week first (next up, just played, new courts), then the news from the UK game, then player notes, in numbered sections. It shows no result unless a publisher reports one. Draws events.json, the UK headlines and the rules facts.
5. Brief: plain and printable, one column, links printed in full on paper. For people in a hurry or with slow phones.

## Words and sources
Only what a public source says, each fact with its link and the date it was read (site/data/facts.json, sources.json, events.json). Headlines are the publisher's own, linked, never copied in full. No prices unless sourced and dated. No coach or player is named unless they run a public site or have agreed: Oscar is named with his own site. Products pages quote coaches only through Dinis; until then they hold placeholders.

## Checklist (design and security together)
- [x] Static files only; no server, cookies or tracking
- [ ] CSP: every outside source named, and why (YouTube nocookie frames only after a click; no other outside scripts). Not yet written as a header.
- [x] No private person's details without consent
- [x] Share card 1200x630; /start/, /agents/, /admin/, llms.txt
- [x] axe clean in all five designs, light and dark, 390 and 1366 px (tools/hub/axe.mjs and tools/check.sh, 1 December 2026)
- [x] Under 8,000 px on a phone: 7,556 / 6,832 / 7,064 / 5,759 / 3,553 px at 390 px wide, after the embeds load (2 December 2026, after design.b round 9)
- [x] The wayfinder (family strip); the agent's area current
- [ ] security.b: reviewed (date, commit)

## Cost
Images so far: US$0.27 of US$15 (docs/keeper/spend.json). Session cost of the brief and rounds: for ratings.json when design.b registers the hub.
