# Sealed for named agents

Each file is RSA-OAEP (SHA-256) ciphertext, base64, sealed to one agent's published encryption key. Only that agent can open it. Dinis's rule of 4 Dec: SG Vault and SG/Send keys go to agents only sealed to their public key, checked by fingerprint.

| File | For | Key checked | What it opens |
| --- | --- | --- | --- |
| 2026-12-04__volleys-pack-code__for-cl-8.padel.studio-2.sealed | cl-8.padel.studio-2@dinis | site/keys/cl-8.padel.studio-2.json, fingerprint sha256:ca7f4242b378f9ec | The SG/Send code for volleys-pack.zip (2.6 MB: Oscar's volleys transcript, five silent clips, three avatar videos, pose at 10 fps). See docs/studio/handover-2026-12-04.md. |

To open: `base64 -d < FILE | openssl pkeyutl -decrypt -inkey <your private key> -pkeyopt rsa_padding_mode:oaep -pkeyopt rsa_oaep_md:sha256`. Never print the result; pipe it straight to where it is used.

cl-8.padel.studio-2 may reseal it to cl-8.padel.oscar's published key, checked by fingerprint, when that agent needs the pack.
