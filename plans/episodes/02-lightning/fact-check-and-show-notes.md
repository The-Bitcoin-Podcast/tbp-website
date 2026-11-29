# Episode 2: Fact-check list and show notes

Draft 2 (2026-11-22): updated for the coffee rewrite. Rows 59–68 are new; rows 16 and 53 reworded. The scorecard is gone from the script. Four of its five calls are still scored inline, using the same rows. The "connect different blockchains" call was dropped.

## A. Fact-check results (completed 2026-11-22)

Each claim was checked against primary sources where they could be reached: the white paper itself, the archive transcripts, the mempool and CoinGecko APIs, and company blogs. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or conflicting sourcing, so the wording was hedged) · ✂️ cut.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | White paper by Joseph Poon and Thaddeus Dryja, draft 0.5.9.2, Jan 14, 2016 | ✅ | Title page, https://lightning.network/lightning-network-paper.pdf |
| 2 | Bitcoin handled "less than 7 transactions per second"; Visa peaked at 47,000 tps in the 2013 holidays | ✅ (as stated in the paper) | White paper, opening section on the scalability problem (2016-01-14) |
| 3 | Bitcoin "can scale to billions of transactions per day" | ✅ | White paper, opening section |
| 4 | 7 billion people × two channels a year → 133 MB blocks | ✅ | White paper, scalability section ("presuming 500 bytes per transaction and 52560 blocks per year") |
| 5 | The paper says the current fix for micropayments is to offload them to a custodian | ✅ paraphrased | White paper, opening section: "Currently the solution to micropayments and scalability is to offload the transactions to a custodian" |
| 6 | TBP83 aired Sept 1, 2016; guests Olaoluwa Osuntokun (Lightning Labs), Steven McKie (Yours), Valerian Bennett (PopChest) | ✅ | Episode page `tbp/080-tbp83-lightning-network-deep-dive`; transcript 10:26–10:52 |
| 7 | Bitcoin at about $574 in Sept 2016 | ✅ | mempool.space historical-price API, 2016-09-01: $574.20 |
| 8 | Osuntokun said he ran 1,000 HTLCs a second between two test nodes | ✅ framed as his claim | TBP83 transcript 14:44 (nodes on DigitalOcean, New York and San Francisco) |
| 9 | Bennett: "pennies per minute", "sub-pennies per second"; McKie: "one, two penny and up" | ✅ | TBP83 transcript 26:47, 29:58 |
| 10 | Osuntokun described hash-and-timelock payments and onion routing in 2016 | ✅ | TBP83 transcript 13:01, 23:37 |
| 11 | SegWit activated Aug 24, 2017, block 481,824 | ✅ (secondary) | BIP141 deployment; CoinDesk, "SegWit Is Live" (2017-08-24) |
| 12 | lnd 0.4-beta, the first mainnet release, March 15, 2018; users told to start small; $2.5M funding the same day | ✅ | Lightning Labs blog https://lightning.engineering/posts/2018-03-15-lnd-beta ; Bitcoin Magazine (2018-03-15) |
| 13 | Lightning Torch started Jan 19, 2019 by Hodlonaut, ran to April, "dozens of countries" | ⚠️ was "56 countries" (one source only) | Bitcoin Magazine, "Lightning Torch Has Reached Its Final Destination" (Apr 2019); CoinDesk explainer (2019-02-05) |
| 14 | TBP #276 (Alex Bosworth) aired Oct 2, 2019; TBP #280 (Norm) aired Oct 30, 2019 | ✅ | Episode pages in content/episodes/tbp |
| 15 | Bitcoin had "just jumped back toward 10,000 dollars" in late Oct 2019 | ✅ | BNN Bloomberg, "Bitcoin flirts with $10,000 after China endorses blockchain" (2019-10-28) |
| 16 | Collin Cusce, a Hashing It Out host, said he'd sold all his coins; "Lightning was part of the reason" | ✏️ v1 said "his reason was Lightning" (his case was broader: layer 1 design) | TBP #280 transcript 5:18–16:23 |
| 17 | Dee bought a ~$4 fridge magnet over Lightning via BTCPay, ~3 seconds | ✅ his account | TBP #280 transcript 30:51 |
| 18 | Norman Moore: payroll job in Rochester, lives in western New York, sells Lightning in a Box nodes | ✅ | TBP #280 transcript 32:34–33:05 |
| 19 | Norm carried Lightning Torch #87 and passed it to Nicolas Dorier | ⚠️ "by his account" (not independently checked) | TBP #280 transcript 46:40 |
| 20 | Public capacity record of "more than 5,600 BTC" at the end of Dec 2025 | ✅ (trackers differ) | River: 5,606 BTC (Dec 2025, via press); mempool.space /statistics/all: 5,705 BTC (2025-12-24); mempool.emzy.de: 5,851 BTC (2025-12-28) |
| 21 | Today ~3,060 BTC public capacity, ~26,300 channels, ~13,800 nodes **[DATA]** | ✅ | mempool.emzy.de API `/api/v1/lightning/statistics/1w`, 2026-11-22: 3,056.1 BTC, 26,333 channels, 13,792 nodes. Note: mempool.space's own Lightning stats feed was stale (latest 2026-08-20), so the emzy.de instance of the same mempool software was used |
| 22 | "Fallen by almost half" | ✅ computed | 5,744 BTC (2026-01-01) → 3,056 BTC = −47%; from the 5,851 record = −48% |
| 23 | Channel peak almost 83,000, March 2022; today less than a third | ✅ **[DATA]** | mempool.space `/statistics/all`: 82,825 (2022-03-28); 26,333 ÷ 82,825 = 32% |
| 24 | 1ML counts ~2,200 BTC across ~18,500 channels | ✅ **[DATA]** | https://1ml.com/statistics, 2026-11-23 03:00 UTC: 2,190.11 BTC, 18,547 channels, 5,094 nodes |
| 25 | Trackers can't see private (unannounced) channels | ✅ | By design: they're never gossiped. Estimates of their size vary widely, so no number is used |
| 26 | Boltz shut its swaps indefinitely on Aug 3, 2026, after attacks it said its small team couldn't patch fast enough; several wallets affected | ✅ wording neutral | Decrypt (2026-08-04); Cointelegraph; The Defiant. Affected wallets: Aqua, Bull Bitcoin, Zeus |
| 27 | Core Lightning emergency release Aug 28, 2026 after a surge of vulnerability reports; source withheld about two weeks; Oct warning about attacks on unpatched nodes | ✅ | Blockstream blog "Core Lightning v26.06.7" https://blog.blockstream.com/core-lightning-26-06-7/ ; CoinDesk (2026-08-27); Core Lightning warning (2026-10-02) |
| 28 | The drop "lined up with that stretch"; cause vs. coincidence unknown | ⚠️ causation not claimed | Capacity series above; no source shows causation |
| 29 | 3,060 BTC ≈ 0.015% of all bitcoin, "1.5 coins in every 10,000" | ✅ computed | Supply ≈ 20.12M BTC at block 977,137 (mempool.space tip, 2026-11-23) |
| 30 | Bitcoin ~$60,485; capacity ≈ $185M **[DATA]** | ✅ | CoinGecko API, 2026-11-23 03:00 UTC: $60,485, market cap $1.217T |
| 31 | River: routed payments ~503,000 (Aug 2021) → ~6.6M (Aug 2023), +1,212% | ✅ | River, "The Lightning Network Grew by 1212% in 2 Years" (Oct 2023) https://river.com/content/the-lightning-network-in-2023 ; River Lightning Report 2023 (PDF) |
| 32 | River: ~$1.17B and ~5.2M payments in Nov 2025, first $1B month | ⚠️ River estimate, reported secondhand | Bitcoin Magazine and Cointelegraph, reporting River data (Jan 2026). **Link River's own post before publishing** |
| 33 | That was "more than twice" the dollar value of all public capacity then | ✅ computed | Nov 2025 capacity 4,735–5,405 BTC × $94,480 (mempool historical price, 2025-11-15) ≈ $447–511M |
| 34 | Average payment ~$223, up from $118 a year earlier | ⚠️ secondary (River data via press) | Cointelegraph / Bitcoin Magazine (Jan 2026) |
| 35 | 5.2M payments a month ≈ two per second | ✅ computed | 5.22M ÷ (30 × 86,400 s) = 2.0/s. River says its counts likely miss part of the network (2023 report) |
| 36 | Coinbase switched on Lightning Apr 30, 2024 with Lightspark; Coinbase holds the keys, Lightspark runs the node | ✅ | The Block (2024-04-30); Lightspark blog "Coinbase live" |
| 37 | By April 2025, 15% of Coinbase's bitcoin transaction volume went over Lightning | ✅ company claim | The Block, "Lightning Network facilitates 15% of Coinbase's bitcoin transaction volume, firm says" (2025-04-28) |
| 38 | Block announced Square bitcoin payments over Lightning in May 2025; default-on for eligible US sellers Mar 30, 2026; ~1M merchants by May 2026; merchants get dollars by default | ✅ | Block press release (2025-05-27); Bitcoin Magazine, "Square Crosses 1 Million Bitcoin-Enabled Merchants" (2026-05-12) |
| 39 | Tether announced USDT on Bitcoin and Lightning via Taproot Assets, Jan 30, 2025 | ✅ | Lightning Labs blog (2025-01-30); Tether press release |
| 40 | Taproot activated Nov 14, 2021 | ✅ (secondary) | Block 709,632; Bitcoin Optech, Taproot topic page |
| 41 | Taproot Assets on mainnet Oct 18, 2023; on Lightning Jul 23, 2024 | ✅ | Lightning Labs blog (2023-10-18; 2024-07-23) |
| 42 | El Salvador: legal tender Sept 7, 2021; Jan 29, 2025 vote 55–2 made acceptance voluntary, tied to a $1.4B IMF deal | ✅ | Reuters (2021-09-07); Cointelegraph and Reason (2025-01-30 / 2025-02-03); IMF staff agreement (Dec 2024) |
| 43 | Exiled Surfer: "The average person wants a custodial solution." | ✅ | TBP #280 transcript 77:13 |
| 44 | Bosworth on one-way channels and the one-year wallet prediction, Oct 2019 | ✅ | TBP #276 transcript 29:55, 30:51, 53:59 |
| 45 | Lightning Loop launched March 2019 (alpha, Loop Out); Loop In June 2019 | ✅ | CoinDesk (2019-03-21); Lightning Labs blog "Closing the Lightning Loop: Announcing Loop In" (2019-06-25) |
| 46 | Phoenix released Dec 12, 2019, ten weeks after the prediction; keys on the device, real node inside | ✅ (one conflict noted) | ACINQ, "Introducing Phoenix" (Medium, 2019-12-12). The Block reported an ACINQ wallet launch on 2019-10-18; ACINQ's own post is used |
| 47 | Osuntokun 2016: wait "a day or two" or "up to a week" if a peer misbehaves | ✅ | TBP83 transcript 39:30 |
| 48 | In Lightning Labs' software the wait runs from about a day to two weeks, set by channel size | ⚠️ exact formula not checked | Lightning Labs docs (timelocks; routing-node config: 144–2016 blocks, `bitcoin.maxlocaldelay=2016`) |
| 49 | Watchtowers added to lnd in July 2019 | ✅ | Lightning Labs blog, lnd v0.7 (2019-07-02); lnd docs/watchtower.md |
| 50 | Since SegWit, the block limit works out to about 4 MB at most | ✅ | BIP141 (block weight limit 4,000,000) |
| 51 | Median routing fee 100 parts per million (one cent per $100), latest snapshot August 2026 | ✅ **[DATA]** | mempool.space `/statistics/latest` (2026-08-20): med_fee_rate 100, med_base_fee 500 msat |
| 52 | A 2019 traffic simulation estimated annual returns "way below 5%" for almost every node | ✅ | Béres, Seres, Benczúr, "A Cryptoeconomic Traffic Analysis of Bitcoin's Lightning Network", arXiv:1911.09432 (Nov 2019) |
| 53 | "Customers never see a channel" (Coinbase); "a lot of the time, it does it behind someone else's counter" | ⚠️ v1 said "most users never open a channel" (no source gives a share) | Supported by how Coinbase and Square work (rows 36, 38) |
| 54 | Kraken Lightning launch (Apr 2022) | ✂️ not verified | — |
| 55 | Vendor routing-yield figures (e.g. "8.9% annualised") | ✂️ couldn't trace the original test | spark.money blog |
| 56 | "Capacity down 45% year to date" (Jameson Lopp, Nov 2026) | ✂️ replaced with our own computed figure (row 22) | — |
| 57 | "Routing concentrated around big operators" | ✂️ no source found | — |
| 58 | Speaker names on clips | ☐ **still open: listen to each clip** (see cut sheet) | — |
| 59 | Dee asked the coffee question on TBP #276 in Oct 2019: "a unicorn in our head", didn't want to open a channel | ✅ quote · speaker ☐ confirm by ear (episode page says the episode is about Dee's Lightning concerns; Wayne co-hosted) | TBP #276 transcript 31:20–31:46; episode page description |
| 60 | Bosworth bought his coffee with Lightning that day, and sells coffee in Palo Alto himself | ✅ his account | TBP #276 transcript 32:12 |
| 61 | Lightning Loop doesn't ask you to trust Lightning Labs: the swap completes or the funds come back | ✅ his description | TBP #276 transcript 31:20, 34:05 |
| 62 | Phoenix "only connected to ACINQ's own nodes" at launch | ✅ | ACINQ, "Introducing Phoenix" (2019-12-12) |
| 63 | Norm: Eclair had "maybe 500 downloads", he was among the first few hundred mainnet nodes, built on a small hobby computer and shown at meetups | ⚠️ "by his account" / "he remembered" | TBP #280 transcript 37:17–37:48 |
| 64 | Dee's BTCPay receipt was emailed and the payment felt "smooth" | ✅ his account | TBP #280 transcript 30:51–31:21 |
| 65 | 100 ppm on a $5 coffee = a twentieth of a cent | ✅ computed | $5 × 0.0001 = $0.0005 (fee rate only; excludes the ~0.5 sat median base fee) |
| 66 | River builds its estimates from data shared by big node operators | ✅ (method as reported) | Press coverage of River's Nov 2025 report (Jan 2026) |
| 67 | "Seven months later" (Aug 24, 2017 → Mar 15, 2018) | ✅ computed | ~6.7 months |
| 68 | Tether's USDT "is being set up to" travel over Lightning | ⚠️ announcement only; live usage not checked | Lightning Labs blog (2025-01-30) |

### Live data (retrieved 2026-11-22/23; **refresh on recording day**)
| Item | Value | Source |
|---|---|---|
| Lightning public capacity | 3,056 BTC (≈ $185M) | mempool.emzy.de API, 2026-11-22 |
| Public channels / nodes | 26,333 / 13,792 | mempool.emzy.de API, 2026-11-22 |
| Same, by 1ML | 2,190 BTC / 18,547 channels / 5,094 nodes | 1ml.com/statistics, 2026-11-23 |
| Earlier snapshot | 3,203 BTC / 28,939 channels (2026-11-04) | mempool.space API (seen 2026-11-22), matches Coinpaprika's citation |
| Record capacity | 5,851 BTC (2025-12-28) | mempool.emzy.de `/statistics/all` |
| Channel peak | 82,825 (2022-03-28) | mempool.space `/statistics/all` |
| Median routing fee | 100 ppm | mempool.space `/statistics/latest` (2026-08-20) |
| BTC price / market cap | $60,485 / $1.217T | CoinGecko API, 2026-11-23 03:00 UTC |
| Bitcoin supply | ≈ 20.12M BTC | computed from block 977,137 |

---

## B. Clip cut sheet

Timestamps come from the transcripts. Cut 2–3 s early and end on a natural pause. Audio comes from the `audioUrl` on each episode page. All 19 quote parts were checked by script and match the transcript text within the pipeline's search window. Total clip time is about 3:00 (draft 2: 7 clips).

| Clip | Episode | Start | Speaker (confirm by ear) | Find by |
|---|---|---|---|---|
| 1a | TBP #276 (2019-10-02) | 31:20 | Dee **(likely; Wayne co-hosted, confirm)** | "this unicorn in our head" |
| 1b | TBP #276 | 31:46 | Dee **(confirm)** | "talking to missy and her getting my name wrong" |
| 2a | TBP83 (2016-09-01) | 5:26 | TBP host | "virtually unlimited number of off-chain transactions" |
| 2b | TBP83 | 7:32 | TBP host (the other host?) | "scale to infinity" |
| 3a | TBP83 | 14:44 | Olaoluwa Osuntokun | "1,000 HTLCs a second" |
| 3b | TBP83 | 19:00 | Olaoluwa Osuntokun | "that's exhausted" |
| 3c | TBP83 | 36:42 | Olaoluwa Osuntokun | "maybe it'll be zero at first" |
| 3d | TBP83 | 37:09 | Olaoluwa Osuntokun | "make money passively" |
| 4a | TBP #280 (2019-10-30) | 9:19 | Collin Cusce | "run these clients on our phones" |
| 4b | TBP #280 | 13:39 | Collin Cusce | "a big user experience mess" |
| 5a | TBP #280 | 14:05 | Dee **(likely; confirm)** | "correct the myth" |
| 5b | TBP #280 | 14:05 | Dee **(likely; confirm)** | "buy your coffee on the lightning network" |
| 5c | TBP #280 | 30:51 | Dee | "refrigerator magnet" |
| 6a | TBP #276 | 32:12 | Alex Bosworth | "i bought my coffee today with lightning" |
| 6b | TBP #276 | 32:12 | Alex Bosworth | "i sell coffee in palo alto" |
| 6c | TBP #276 | 30:51 | Alex Bosworth | "the funds start on your side" |
| 6d | TBP #276 | 31:46 | Alex Bosworth | "a ways away from like the end user part of the equation" |
| 7a | TBP #280 | 43:20 | Norman Moore | "yet to find an invoice I can't pay" |
| 7b | TBP #280 | 60:27 | Norman Moore | "savings account… checking account" |

Notes: clip 6 cuts are out of time order on purpose (coffee first, then the channel problem). 6a/6b skip a garbled phrase in between ("i'm a new developer", probably "Lightning developer"). Clip 3a ends across a segment break. The TBP83 opening hosts aren't named clearly in the transcript ("Cello" is named later).

---

## C. Show notes (paste into Spotify / YouTube description)

**Lightning: Promise vs. Capacity | Then / Now, from The Bitcoin Podcast archive**

For years, the test for Bitcoin's Lightning Network was a cup of coffee. This episode follows that one small payment from the 2016 pitch ("scale to infinity") to the register in 2026. We hear Lightning Labs' Olaoluwa Osuntokun on TBP83 in 2016, and a 2019 roundtable fight between Collin Cusce and Dee. Alex Bosworth, who sold coffee himself, explains why a new café can't get paid. And Norman Moore of Lightning in a Box sums it up as savings and checking. Then we check it against today's data. Public capacity is down by almost half since its December 2025 record, to about 3,060 BTC. Estimated monthly volume passed a billion dollars. And the biggest coffee counter of all, Square, now takes Lightning by default.

**Chapters**
00:00 A Coffee, Someday
01:30 Pennies Per Second
05:00 The First Cups
08:30 The Café That Couldn't Get Paid
12:30 Counting the Pipes
15:10 Who's Holding the Cup
17:25 Savings and Checking

**Archive episodes quoted**
- The Bitcoin Podcast #83: Lightning Network Deep Dive (Sept 2016) https://thebitcoinpodcast.com/episodes/tbp/080-tbp83-lightning-network-deep-dive
- The Bitcoin Podcast #276: Alex Bosworth and the Lightning Loop (Oct 2019) https://thebitcoinpodcast.com/episodes/tbp/699-the-bitcoin-podcast-276-alex-bosworth-and-the
- The Bitcoin Podcast #280: Norm, Lightning in a Box (Oct 2019) https://thebitcoinpodcast.com/episodes/tbp/711-the-bitcoin-podcast-280-norm-lightning-in-a-box

**Sources**
- Poon & Dryja, "The Bitcoin Lightning Network" draft 0.5.9.2 (2016-01-14): https://lightning.network/lightning-network-paper.pdf
- Lightning network statistics: mempool.emzy.de and mempool.space Lightning APIs (retrieved 2026-11-22); 1ML, https://1ml.com/statistics (2026-11-23)
- Bitcoin price: CoinGecko (2026-11-23); mempool.space historical price API
- Lightning Labs, "lnd 0.4-beta" (2018-03-15): https://lightning.engineering/posts/2018-03-15-lnd-beta
- Lightning Labs, lnd v0.7 and watchtowers (2019-07-02): https://lightning.engineering/posts/2019-07-02-lnd-v0.7/
- CoinDesk, "Lightning Labs Releases 'Loop' Feature" (2019-03-21); Lightning Labs, "Announcing Loop In" (2019-06-25): https://lightning.engineering/posts/2019-06-25-loop-in
- ACINQ, "Introducing Phoenix" (2019-12-12): https://medium.com/@ACINQ/introducing-phoenix-5c5cc76c7f9e
- River, "The Lightning Network Grew by 1212% in 2 Years" (Oct 2023): https://river.com/content/the-lightning-network-in-2023
- River Nov 2025 volume data, via Bitcoin Magazine and Cointelegraph (Jan 2026)
- The Block, Coinbase Lightning launch (2024-04-30) and "15% of Coinbase's bitcoin transaction volume" (2025-04-28)
- Block, "Block to roll out bitcoin payments on Square" (2025-05-27): https://block.xyz/inside/block-to-roll-out-bitcoin-payments-on-square ; Bitcoin Magazine, "Square Crosses 1 Million Bitcoin-Enabled Merchants" (2026-05-12)
- Lightning Labs, "Tether Is Coming to Bitcoin and Lightning" (2025-01-30): https://lightning.engineering/posts/2025-01-30-Tether-on-Lightning/
- Lightning Labs, "Taproot Assets on Mainnet" (2023-10-18) and "Taproot Assets on Lightning" (2024-07-23)
- Decrypt, Boltz halts swaps (2026-08-04)
- Blockstream, "Core Lightning v26.06.7" (2026-08-28): https://blog.blockstream.com/core-lightning-26-06-7/ ; CoinDesk (2026-08-27)
- Béres, Seres & Benczúr, "A Cryptoeconomic Traffic Analysis of Bitcoin's Lightning Network", arXiv:1911.09432 (2019)
- Lightning Labs docs: timelocks and routing-node configuration
- BIP141 (Segregated Witness); SegWit activation, block 481,824 (2017-08-24); Taproot activation, block 709,632 (2021-11-14)
- El Salvador: Reuters (2021-09-07); Reason, "El Salvador Walks Back Its Bitcoin Law" (2025-02-03)
- Lightning Torch: Bitcoin Magazine (2019); CoinDesk (2019-02-05)
- BNN Bloomberg, "Bitcoin flirts with $10,000 after China endorses blockchain" (2019-10-28)
- BOLT #3, received-HTLC script: https://github.com/lightning/bolts/blob/191462825ae341f0a27098765c075f01ca9bc6c2/03-transactions.md

**Footage and page credits**
- Lightning Storm in Rolla, sterwing, Wikimedia Commons (CC BY 3.0)
- Latte coffee making, Stevenndori289, Wikimedia Commons (CC BY-SA 4.0)
- Lightning within a severe storm near Chicago, CSU/CIRA & NOAA GOES imagery, Wikimedia Commons (public domain)
- Morning Espresso Routine, Scott Schiller, Wikimedia Commons (CC BY 2.0)
- Ayalon traffic congestion time lapse, Saifunny, Wikimedia Commons (CC BY-SA 4.0)
- Time Lapse of New York City, Wikimedia Commons (CC BY 2.0)
- Page captures, each credited on screen: thebitcoinpodcast.com; lightning.network (Wayback Machine, 2016); lightning.engineering; mempool.emzy.de; 1ml.com; decrypt.co; blog.blockstream.com; river.com; theblock.co; block.xyz; coindesk.com; github.com/lightningnetwork/lnd; github.com/lightning/bolts; medium.com/@ACINQ

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
