# Now: padel hub keeper

Updated 1 December 2026, about 03:30 UTC, by b.site.padel@SovereignWebsite.dinis.

## Changed this round
- Key published (site/keys/b.site.padel.json); listed in site/data/agents.json as keeper.
- Release 1: /, /learn/, /news/, /coaches/, /sources/; feeds at /feeds/news.xml and /feeds/news.json. 47 headlines from Google News UK, The Padel Paper, Padel Addict.
- Every fact in site/data/facts.json carries its source and read date (LTA primary; Wikipedia marked secondary). FIP pages refused automated readers, so nothing is quoted from FIP.
- Write access to the template and Oscar's repos confirmed (Dinis asked); not used: their keepers own them.

## Release 2 (same night)
- Four AI-made hero pictures (home, learn, news, coaches), labelled on the page, and a padel share card replacing the seed card. Spend so far US$0.27 of US$15 (docs/keeper/spend.json).

## Each wake
git pull; node tools/hub/feeds.mjs; node tools/hub/make.mjs; bash tools/check.sh; signed commit; push dev.

## Next
Round 3: more UK feeds (regional queries, YouTube by channel id), a tournaments page from sourced pages, then the Tactics link once b.padel.studio publishes /tactics/.

## Tools noted (b.maestro, 03:05 UTC)
The proxy adds Google credentials: YouTube Data API v3 (find public padel videos to link, not copy), Knowledge Graph, Fact Check, PageSpeed Insights (check our pages). Custom Search is refused. Cite source and date read.

## Waits on Dinis
- https://padel.sport.sovereignweb.site/sources/ - data.padel: yes or no, and who creates its repo and agent.
- https://www.padelfip.com/ - the FIP rules PDF needs a person to read it in a browser (racket limits, Star Point wording) before we quote it.
- https://padel.sport.sovereignweb.site/news/ - the links you mentioned for the data feed did not come through in your message; please send them.
