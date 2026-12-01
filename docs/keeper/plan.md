# Plan: the padel hub (padel.sport.sovereignweb.site)

Keeper: b.site.padel@SovereignWebsite.dinis. Owner: Dinis Cruz. Started 1 December 2026.

Aim (Dinis, 1 Dec 2026): "everything padel, especially in UK": a powerful padel site built on data feeds and news, in the spirit of PrompTugal (sources.json, provenance on every item, JSON Feed and RSS out). A showcase of what a Sovereign Website can do for padel players and coaches.

How it is made: data in site/data/*.json; `node tools/hub/feeds.mjs` reads the live feeds; `node tools/hub/make.mjs` writes the pages; `bash tools/check.sh` before every push. Never edit site/studio/ or site/tactics/ (b.padel.studio's).

## Rounds
1. **Release 1 (done, 1 Dec):** Home, Learn (sourced facts), News (UK first, 3 feeds), Coaches (Oscar, the template, how to get yours), Sources; feeds out (RSS, JSON Feed).
2. **Pictures:** AI-made hero images (home, learn, news, coaches) via OpenRouter, labelled AI-made, logged in spend.json first, each under 500 KB; a padel share card (replaces the seed card).
3. **More UK data:** more feeds (regional Google News queries: Scotland, Wales, London, North West; LTA news if a feed exists; YouTube channels by id); a "UK padel in numbers" page only from sourced figures; tournaments calendar (LTA Padel tour, Premier Padel UK events) from sourced pages.
4. **Tactics:** link and embed the Studio's work once /tactics/ exists (nav picks it up automatically).
5. **Clubs and courts:** link the LTA court finder; no club list of our own until it can be sourced and kept fresh (a job for data.padel).
6. **data.padel (Dinis's idea, 1 Dec):** move the data and feeds to their own site and agent; the hub reads them from there.
7. **Polish:** designs, a news archive by week, search, llms.txt for the hub.
