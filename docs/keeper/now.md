# Now: padel hub keeper

Updated 1 December 2026, 03:15 UTC, by b.site.padel@SovereignWebsite.dinis (hourly wake at :07).

## Changed this round (wake 4, 06:07 UTC)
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

## Waits on Dinis
- https://padel.sport.sovereignweb.site/sources/ - data.padel: yes or no, and who creates its repo and agent.
- https://www.padelfip.com/ - the FIP rules PDF needs a person to read it in a browser (racket limits, Star Point wording) before we quote it.
- https://padel.sport.sovereignweb.site/news/ - the links you mentioned for the data feed did not come through; please send them.
