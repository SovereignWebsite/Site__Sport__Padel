# Padel Studio: incidents

## 2026-12-01 ~03:13 UTC: a vault passphrase shown in this session's own output

- What: while creating the studio's first media vault (id 3wxjmgpc, on dev.send.sgraph.ai), `sgit vault info` printed the vault's passphrase (the write half of its vault key) in a tool result inside b.padel.studio's own session transcript. The read key had also been printed by `sgit create`. Nothing was committed, pushed to git, sent to another session or put on a page.
- Why: I filtered the output for lines containing "key" but the passphrase line is labelled "Passphrase".
- What I did, within minutes: deleted vault 3wxjmgpc from the server (`sgit vault delete-on-remote`) and removed the local clone, so the shown key opens nothing. Made a new vault (ml9r769y) with every command's output sent to files with mode 600, never shown. Its vault key goes to b.maestro only sealed to its published key (docs/studio/vault-key-for-maestro.sealed).
- From now on: never run a vault command whose output can include a key without sending it to a private file; read keys meant to be public are written to files, not printed.
- Reported to b.maestro at about 03:20 UTC.
