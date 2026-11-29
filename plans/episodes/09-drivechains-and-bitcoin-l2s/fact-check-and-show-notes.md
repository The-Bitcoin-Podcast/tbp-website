# Episode 9: Fact-check list and show notes

## A. Fact-check status (draft 1, 2026-11-29)

This is a first pass, not the full second-pass check Episode 1 got. **🟢 checked** means a source was found in this pass (headline or primary page). **🟡 from memory** means the claim is believed correct but has no source yet. **🔴 [DATA]** means a live number or a guess that must be pulled or confirmed on production day. Nothing here should be published until every 🟡 and 🔴 row has a source or is cut.

| # | Claim as written in script | Status | Source or where to check |
|---|---|---|---|
| 1 | BIP 300 first written up 2017; never activated | 🟡 | github.com/bitcoin/bips (BIP 300, BIP 301) |
| 2 | Recording date: the "new thing revealed this week" is the Lightning replacement cycling attack (Oct 2023), so recorded ~Oct 2023, published Mar 2024 | 🔴 | Ask the hosts; Antoine Riard disclosure (Oct 2023) |
| 3 | Taproot 46 months from proposal to activation; SegWit ~20 months | 🟢 (guest, on air) / 🟡 | HIO #158 @ 22:21; BIP history |
| 4 | Taproot activated Nov 14, 2021; no soft fork since | 🟡 / 🔴 confirm none | Bitcoin Core release notes |
| 5 | Withdrawals need ~13,150 blocks (~3 months) of miner votes, with a threshold | 🔴 | BIP 300 text |
| 6 | 51% hash rate can censor Lightning justice transactions | 🟢 (guest, on air) | HIO #158 @ 41:37 |
| 7 | All BIP300 sidechain fees go to L1 miners | 🟢 (guest, on air) | HIO #158 @ 42:37; BIP 301 (blind merged mining) |
| 8 | CTV and CSFS proposals debated, not activated | 🟡 / 🔴 status | bitcoin-dev mailing list; Delving Bitcoin |
| 9 | Bitcoin Core v30 relaxed OP_RETURN limits (Oct 2025); some switched to Knots | 🟢 (headlines) / 🔴 Knots share | Cointelegraph "Bitcoin Core v30 ... controversial OP_RETURN function now live"; CoinDesk (2025-06-10); coin.dance, bitnodes |
| 10 | BitVM proposed 2023 by Robin Linus | 🟡 | bitvm.org whitepaper |
| 11 | Citrea, Babylon, Ark, Spark status | 🔴 | Project sites; bitcoinlayers.org |
| 12 | Liquid and Rootstock use federations | 🟡 | Project docs |
| 13 | Sztorc announced eCash hard fork (April 2026) for Aug 2026 with drivechains; BTC holders get matching coins | 🟢 (headlines) / 🔴 exact announcement date | Cointelegraph "Blockchain developer Paul Sztorc announces BTC hard fork eCash"; CoinDesk (2026-04-28) |
| 14 | Criticism over a plan to reassign the fork's copies of Satoshi-linked coins; BTC itself untouched | 🟢 (headlines) / 🟡 read full text | CoinDesk (2026-04-28) "Not a theft, but a statement: Inside the Bitcoin proposal to reassign Satoshi-linked coins"; Decrypt "Bitcoin Developer Plans to 'Reassign' Coins Linked to Satoshi Nakamoto in Hard Fork"; Protos |
| 15 | Fork launched; Bitcoin holders received eCash | 🟢 (headline) / 🔴 date and status | Cointelegraph "Bitcoin holders have received eCash: what can you do with it" |
| 16 | BitVM challenger sets often permissioned today | 🔴 | bitcoinlayers.org; project docs |
| 17 | Miner fee share of revenue, 2024 to 2026 | 🔴 | mempool.space, Glassnode |
| 18 | Lightning capacity trend | 🔴 | 1ML, mempool.space |
| 19 | Host names on the episode (Corey Petty and co-hosts) | ☐ listen and confirm | HIO #158 @ 0:26 |

### Added in draft 2 (new passages)
| Claim or number needed | Status |
|---|---|
| Bitcoin market cap on production day | 🔴 |
| cite one or two named critiques, e.g. from the bitcoin-dev mailing list | 🔴 |
| confirm; next halving expected 2028 | 🔴 |
| fees as a share of miner revenue, last 12 months, mempool.space or Glassnode | 🔴 |

### Live data to pull on recording day
| Item | Source |
|---|---|
| eCash fork status, price, hash rate | News, CoinGecko |
| Months since last soft fork | Count from Nov 14, 2021 |
| Knots share of nodes | coin.dance, bitnodes |
| BTC locked in Bitcoin layers | bitcoinlayers.org, DefiLlama |

---

## B. Clip cut sheet

Timestamps are the start of the transcript segment that contains the quote. Cut 2 to 3 seconds early and end on a natural pause.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by |
|---|---|---|---|---|
| 1 | HIO #158 (2024-03-08) | 1:04:59 | Paul Sztorc | "pathway to many defeats" (transcript writes "box size war") |
| 2 | HIO #158 | 37:13 | Paul Sztorc | "weakest security model" |
| 3 | HIO #158 | 40:41 | Paul Sztorc | "move it wherever they wish" |
| 4 | HIO #158 | 42:37 | Paul Sztorc | "all the fees go to the L1 miners" (transcript: "BIF300") |
| 5 | HIO #158 | 20:30 | Paul Sztorc | "scaling messiah" |
| 6 | HIO #158 | 22:21 | Paul Sztorc | "November 2021, 46 months" |
| 7 | HIO #158 | 1:16:52 | Paul Sztorc | "When devs compete, users win" |

Spare clips: @ 44:03 ("planetary scale very, very quickly"), @ 1:06:24 ("zcash level privacy"), @ 57:34 ("stalemate in Bitcoin Core"). Total clip time is about 0:45 with the main clips, so add two or three spares to reach the 3:00 target.

---

## C. Show notes (paste into Spotify / YouTube description)

**Drivechains and the Bitcoin Layer 2 Race | Then / Now, from The Bitcoin Podcast archive**

Paul Sztorc came on Hashing It Out to make the case for drivechains: Bitcoin sidechains guarded, and paid for, by Bitcoin's own miners. Bitcoin never adopted the idea. Builders found other ways to build on top, from BitVM to Ark, and Sztorc took drivechains to a fork of his own. We replay the interview and check what held up.

**Chapters**
00:00 Cold open: "a pathway to many defeats"
00:40 The Brief: three numbers
02:00 Then: the security guard with the keys
06:30 Now: the layers that didn't wait
12:30 Mechanism: who holds the keys, who gets the fees
17:00 Signal vs. Noise: five calls, scored
19:30 Close

**Archive episodes quoted**
- Hashing It Out #158: Paul Sztorc of LayerTwo Labs, Drivechains and Scaling (Mar 2024) [link]

**Sources**
[Final list from section A, with dates]

*Narration in this episode is AI-generated. Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
