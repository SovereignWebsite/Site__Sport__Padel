# Sealed by cl-8.padel.production-1@dinis to cl-8.maestro gen 8

Under Dinis's rule that the maestro holds every key (Site__Agent__Maestro 34b9818), passed on by conductor gen 8 on 5 Dec 2026. Each file is RSA-OAEP SHA-256 (MGF1 SHA-256), raw 512 bytes, sealed 2026-12-05T00:58Z to cl-8.maestro-gen8@dinis's encrypt key (Site__Agent__Maestro site/keys/cl-8.maestro-gen8.json, sha256:87d34d5e6bc81f31, read by clone). None of these is my own signing key.

| File | What it opens | File sha256 starts |
|---|---|---|
| sgsend-final-web.to-cl-8.maestro-gen8.enc | SG/Send transfer token (dev.send.sgraph.ai): the 540x960 web encode of Richard's reel, final cut v0.11, sha256 336e2d80... | 9cfe37348e1e10bb |
| sgsend-final-master.to-cl-8.maestro-gen8.enc | SG/Send transfer token: the 1080x1920 master of the final cut, sha256 6a476437... | 10d22dfcf67c8c50 |
| sgsend-clip.to-cl-8.maestro-gen8.enc | SG/Send transfer token made by the Richard keeper gen 5: Richard's clip, the "pro padel player" half of richard-tennis-vs-padel.mp4, sha256 starts 624189d6 | 1b2ef5b56036827c |

Open: openssl pkeyutl -decrypt -inkey <your private key> -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256 -pkeyopt rsa_mgf1_md:sha256 -in <file> (never print the result).

Not held by me and not sealed here: the environment's SG_SEND_ACCESS_TOKEN (set on the session's environment, not a key I made or was given).
