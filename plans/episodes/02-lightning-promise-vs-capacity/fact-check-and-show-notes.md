# Episode 2: Fact-check list and show notes

## A. Fact-check status (draft 1, 2026-11-29)

This is a first pass, not the full second-pass check Episode 1 got. **🟢 checked** means a source was found in this pass (headline or primary page). **🟡 from memory** means the claim is believed correct but has no source yet. **🔴 [DATA]** means a live number or a guess that must be pulled or confirmed on production day. Nothing here should be published until every 🟡 and 🔴 row has a source or is cut, and a person has listened to the finished audio.

| # | Claim as written in script | Status | Source or where to check |
|---|---|---|---|
| 1 | Bitcoin handled about seven payments a second in 2016 | 🟡 | Common estimate; hosts say "seven" on air (TBP83 @ 15:12) |
| 2 | Guest is Olaoluwa "Roasbeef" Osuntokun of Lightning Labs | 🟢 (on air) | TBP83 @ 09:59 and 11:43; confirm name spelling |
| 3 | lnd beta, first mainnet release, Mar 15, 2018 | 🟢 (primary) | lightning.engineering/posts/2018-03-15-lnd-beta; Fortune (2018-03-15) |
| 4 | SegWit activated Aug 2017 and was needed for Lightning | 🟡 | Bitcoin Core release notes; BIP 141 |
| 5 | Record public capacity about 5,600 BTC | 🟢 (headline) / 🔴 date and today's figure | NewsBTC "5,606 Bitcoin: Lightning Network sets fresh capacity record"; ForkLog "Binance and OKX propel Lightning Network to new records"; mempool.space |
| 6 | Under 0.03% of 21M BTC | 🟢 (arithmetic: 5,600 / 21,000,000 = 0.027%) | Recompute with today's figure |
| 7 | Capacity in Oct 2019 (chart uses 850 BTC) | 🔴 | bitcoinvisuals.com history |
| 8 | Channel count fell from its peak | 🔴 | mempool.space, bitcoinvisuals.com |
| 9 | Small Lightning payments succeed nearly every time | 🔴 | River Lightning report (2023) |
| 10 | Host bought a $4 magnet in about three seconds | 🟢 (on air) | TBP #280 @ 30:51 |
| 11 | Norman Moore built ready-made Lightning nodes | 🟢 (on air) | TBP #280 @ 32:07 |
| 12 | Cash App (2022), Strike, Coinbase (2024), Binance support Lightning | 🟡 / 🔴 dates | Company announcements |
| 13 | Most Lightning usage is custodial | 🔴 | River report; Fidelity Digital Assets Lightning report |
| 14 | Watchtowers exist and do the "outsourcer" job | 🟡 | lnd docs |
| 15 | Steak 'n Shake took Lightning payments from May 16, 2025 | 🟢 (headlines) | Yahoo Finance; Speed blog |
| 16 | Block began rolling out bitcoin payments to Square merchants; uses Lightning | 🟢 (headline) / 🔴 Lightning detail | Block press release (2025-05-27) |
| 17 | Tether announced USDT on Lightning, Jan 30, 2025 | 🟢 (primary) / 🔴 status today | lightning.engineering/posts/2025-01-30-Tether-on-Lightning; tether.io |
| 18 | Inbound liquidity, path-finding and uptime limits | 🟡 | Mastering the Lightning Network (Antonopoulos, Osuntokun, Pickhardt) |
| 19 | LSPs, multi-path payments, splicing, Ark as fixes | 🟡 / 🔴 status | BOLT specs; project docs |
| 20 | Routing fees a fraction of a cent on small payments | 🔴 | River report; 1ML fee stats |
| 21 | Host names on clips 1 and 8 ("host") | ☐ listen and name the host | n/a |

### Live data to pull on recording day
| Item | Source |
|---|---|
| Public Lightning capacity (BTC) and channel count today | mempool.space/lightning |
| Capacity in Oct 2019 and at the record | bitcoinvisuals.com |
| Payment success rate and volume | River report |
| USDT on Lightning status | Lightning Labs, Tether |

---

## B. Clip cut sheet

Timestamps are the start of the transcript segment that contains the quote. Cut 2 to 3 seconds early and end on a natural pause.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by |
|---|---|---|---|---|
| 1 | TBP83 (2016-09-01) | 16:08 | host | "scale almost immediately" |
| 2 | TBP83 | 25:28 | Roasbeef | "one transaction on-chain" |
| 3 | TBP83 | 17:00 | Roasbeef | "backed by real Bitcoin" |
| 4 | TBP83 | 18:06 | Roasbeef | "I take your money because" |
| 5 | TBP83 | 36:42 | Roasbeef | "maybe it'll be zero at first" |
| 6 | TBP83 | 39:30 | Roasbeef | "maybe up to a week" |
| 7 | TBP83 | 44:57 | Roasbeef | "download the app on your phone" |
| 8 | TBP #280 (2019-10-30) | 14:05 | TBP host | "buy your coffee on the lightning network" (profanity just before and after; cut tight) |
| 9 | TBP #280 | 43:20 | Norman Moore | "yet to find an invoice I can't pay" |
| 10 | TBP #280 | 1:00:27 | Norman Moore | "savings account" |

The 2016 recording is a group call and the audio is rough. Listen to every clip before using it. Total clip time is about 1:15.

---

## C. Show notes (paste into Spotify / YouTube description)

**Lightning: Promise vs. Capacity | Then / Now, from The Bitcoin Podcast archive**

In 2016, The Bitcoin Podcast sat down with one of the engineers building the Lightning Network, and hoped it would scale Bitcoin to the world "almost immediately." Ten years later, Lightning works, and you can buy lunch with it. So why is so little bitcoin inside it? We replay the 2016 interview and a 2019 follow-up, then explain payment channels with an abacus.

**Chapters**
00:00 Cold open: "almost immediately"
00:40 The Brief: three numbers
02:00 Then: a network, surprise
06:30 Now: what actually happened
12:30 Mechanism: why the pipes stay narrow
17:00 Signal vs. Noise: five calls, scored
19:30 Close

**Archive episodes quoted**
- TBP83: Lightning Network Deep Dive (Sept 2016) [link]
- The Bitcoin Podcast #280: Norm, Lightning in a Box (Oct 2019) [link]

**Sources**
[Final list from section A, with dates]

*Narration in this episode is AI-generated. Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
