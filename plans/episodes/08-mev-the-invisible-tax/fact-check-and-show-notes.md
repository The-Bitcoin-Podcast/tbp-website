# Episode 8: Fact-check list and show notes

## A. Fact-check status (draft 1, 2026-11-29)

This is a first pass, not the full second-pass check Episode 1 got. **🟢 checked** means a source was found in this pass (headline or primary page). **🟡 from memory** means the claim is believed correct but has no source yet. **🔴 [DATA]** means a live number or a guess that must be pulled or confirmed on production day. Nothing here should be published until every 🟡 and 🔴 row has a source or is cut.

| # | Claim as written in script | Status | Source or where to check |
|---|---|---|---|
| 1 | Blocks paying 400 to 500 ETH; worth over $1M | 🟢 (guest) / 🔴 example and dollar value | HIO #176 @ 9:41; pick a block on beaconcha.in or payload.de |
| 2 | Flash Boys 2.0 paper, April 2019 | 🟡 | arXiv 1904.05234 (Daian et al.) |
| 3 | About 90% of blocks via MEV-Boost | 🔴 | mevboost.pics, relayscan.io |
| 4 | ~1M validators, ~2.5 blocks per year each (2024) | 🟢 (guest) | HIO #176 @ 11:54; beaconcha.in |
| 5 | Sandwich attack and arbitrage descriptions | 🟡 | Flashbots docs |
| 6 | Pol Lanski is COO of DAppNode | 🟢 (on air) | HIO #176 @ 0:54 |
| 7 | Building is concentrated in two or three builders (e.g. Titan, Beaverbuild) | 🔴 | relayscan.io builder stats |
| 8 | Private order flow (Flashbots Protect, MEV Blocker) has grown | 🟡 / 🔴 share | Dune dashboards on private transactions |
| 9 | Some relays filtered OFAC-sanctioned transactions after Aug 2022; peak share | 🟡 / 🔴 share | mevwatch.info |
| 10 | L2 sequencers mostly run by one company | 🟡 | L2BEAT |
| 11 | Solana sandwich bots a major issue | 🔴 | Helius, Jito and news reports |
| 12 | Ethereum sandwich volume | 🔴 | EigenPhi, Dune |
| 13 | ePBS is EIP-7732, planned for Glamsterdam; in testing late 2026 | 🟢 (headlines) / 🔴 mainnet date | ethereum.org/roadmap/glamsterdam; Crypto Briefing "Glamsterdam upgrade clears rehearsal for October 6 test"; EF blog Checkpoint 9 (2026-04-10) |
| 14 | FOCIL lets many validators force-include transactions | 🟡 / 🔴 status | EIP-7805; ethresear.ch |
| 15 | Smooth numbers, 0.149 vs. 0.281 ETH per year | 🟢 (on air) / 🔴 refresh | HIO #176 @ 47:46; smooth.dappnode.io |
| 16 | Pectra, May 2025, EIP-7251 lets validators consolidate | 🟡 | Ethereum Foundation blog |
| 17 | Smooth bans validators that don't pay in | 🔴 | Smooth docs |
| 18 | Lido and exchange share of staked ETH | 🔴 | Dune, rated.network |
| 19 | Smooth participants vs. home staker count | 🔴 | smooth.dappnode.io; rated.network |
| 20 | Speaker names on clips 7 and 8 ("host") | ☐ listen and name the host | n/a |

### Added in draft 2 (new passages)
| Claim or number needed | Status |
|---|---|
| cumulative MEV-Boost payments, mevboost.pics | 🔴 |
| status of MEV-burn or similar proposals | 🔴 |

### Live data to pull on recording day
| Item | Source |
|---|---|
| MEV-Boost share of blocks | mevboost.pics |
| Builder market share | relayscan.io |
| OFAC-compliant relay share | mevwatch.info |
| Lido and top staking operators' share | Dune, rated.network |
| Smooth members and rewards | smooth.dappnode.io |

---

## B. Clip cut sheet

Timestamps are the start of the transcript segment that contains the quote. Cut 2 to 3 seconds early and end on a natural pause.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by |
|---|---|---|---|---|
| 1 | HIO #176 (2024-10-09) | 9:41 | Pol Lanski | "400 and 500" |
| 2 | HIO #176 | 19:04 | Pol Lanski | "they will be willing to pay you" |
| 3 | HIO #176 | 19:37 | Pol Lanski | "so, so 2022" (transcript writes "blogs" for "blocks") |
| 4 | HIO #176 | 12:21 | Pol Lanski | "two and a half blocks per year" |
| 5 | HIO #176 | 9:16 | Pol Lanski | "MEV has a centralization effect" |
| 6a | HIO #176 | 34:22 | Pol Lanski | "absolute gold standard" |
| 6b | HIO #176 | 35:19 | Pol Lanski | "most valuable resources" |
| 7 | HIO #176 | 20:32 | host | "enshrined with proposer" |
| 8 | HIO #176 | 47:46 | host | "0.14943 eth" |
| 9 | HIO #176 | 25:51 | Pol Lanski | "completely meaningless to you" |
| 10a | HIO #176 | 51:34 | Pol Lanski | "smooth brings homestakers at par" |
| 10b | HIO #176 | 51:59 | Pol Lanski | "with big players in terms of rewards" |

Avoid the host's Robinhood and Citadel analogy at 17:03: it says Citadel "front ran everybody," which is not established. If it's used, the narrator should note that payment for order flow is not the same as proven front-running. Total clip time is about 1:30.

---

## C. Show notes (paste into Spotify / YouTube description)

**MEV: The Invisible Tax | Then / Now, from The Bitcoin Podcast archive**

Every time you swap a token, someone may be paying to get in line ahead of you. In 2024, Pol Lanski of DAppNode told Hashing It Out how that money flows, and why it quietly pays big staking pools more than people running Ethereum at home. We replay the interview, explain sandwich attacks and lottery blocks, and check what has changed since.

**Chapters**
00:00 Cold open: the lottery block
00:40 The Brief: three numbers
02:00 Then: how blocks get built
06:30 Now: builders, private flow, censorship, ePBS
12:30 Mechanism: the median, not the average
17:00 Signal vs. Noise: five calls, scored
19:30 Close

**Archive episodes quoted**
- Hashing It Out #176: Pol Lanski of DAppNode, the MEV Smoothing Protocol (Oct 2024) [link]

**Sources**
[Final list from section A, with dates]

*Narration in this episode is AI-generated. Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
