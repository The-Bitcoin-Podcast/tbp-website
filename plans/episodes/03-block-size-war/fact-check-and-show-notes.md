# Episode 3: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-22; rows 42–48 added for the draft 2 rewrite)

Each claim was checked against primary sources where they could be reached (BIP texts, Bitcoin Core release notes and commits, mailing-list posts, block data), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | Parkinson (1957): a committee waves through a nuclear reactor and argues over a bike shed; developers call it "bikeshedding" | ✅ (argument 1957; book published 1958) | Wikipedia, "Law of triviality"; C. N. Parkinson, *Parkinson's Law* (1957/58); P.-H. Kamp, FreeBSD email (1999-10-02) |
| 2 | July 2010: Satoshi added a 1,000,000-byte cap; the commit message was about fixing OpenSSL linkage problems | ✅ primary | bitcoin/bitcoin commit a30b56e (2010-07-15), adds `MAX_BLOCK_SIZE = 1000000` to main.h. https://github.com/bitcoin/bitcoin/commit/a30b56ebe76ffff9f9cc8a6667186179413c6349 |
| 3 | Script avoids saying when the cap was first *enforced* as consensus | ⚠️ deliberately unstated | Bitcoin Wiki, "Block size limit controversy" (records a later enforcing change and a dispute over whether the first commit was binding) |
| 4 | SegWit's new limit: block weight = base size × 3 + total size, ≤ 4,000,000 | ✅ primary | BIP 141 (assigned 2015-12-21; Lombrozo, Lau, Wuille) https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki |
| 5 | Virtual size = weight ÷ 4; fees quoted in sat/vbyte | ✅ primary | BIP 141 |
| 6 | Witness byte = 1 weight unit, non-witness byte = 4 (the "witness discount") | ✅ derived from the formula | BIP 141 |
| 7 | Old nodes see blocks under 1 MB, which made SegWit a soft fork | ✅ primary | BIP 141 (base size is "as seen by a non-upgraded node") |
| 8 | SegWit fixes transaction malleability, making payment channels such as Lightning safer | ✅ | BIP 141 motivation; Aaron van Wirdum on TBP139 (2017-07-17) |
| 9 | August 2015: Gavin Andresen and Mike Hearn released Bitcoin XT with BIP 101 (8 MB, doubling every two years), needing 75% of miners; it never activated | ✅ | Bitcoin Wiki, "Bitcoin XT"; Bitcoin Magazine (Aug 2015); CoinDesk, "Bitcoin 'Forked' in Controversial Bid…" (Aug 2015) |
| 10 | December 2015, Scaling Bitcoin Hong Kong: Pieter Wuille presented SegWit; same day Gregory Maxwell posted the Core roadmap | ✅ | Scaling Bitcoin HK transcript; bitcoincore.org "Capacity increases for the Bitcoin system" (2015-12-07); CoinDesk (Dec 2015) |
| 11 | January 2016: Hearn quit, sold his coins, published "The resolution of the Bitcoin experiment" | ✅ (secondary; original Medium post) | The Register (2016-01-15); LWN (2016-01-15) |
| 12 | February 2016: Bitcoin Classic released a one-time bump to 2 MB | ✅ | Bitcoin Magazine: Classic 0.11.2 released 2016-02-10 |
| 13 | February 2016 Hong Kong roundtable: some miners and some Core contributors agreed on SegWit, then a ~2 MB hard fork; neither timeline was met | ✅ wording "some… some" kept deliberately | Bitcoin Roundtable statement, Medium (2016-02-21); CoinDesk (2016) |
| 14 | TBP88 "Bitcoin Bike-Shed" (2016-09-22): guest Christopher Jeffrey ("JJ") of Purse, author of bcoin, a JavaScript full node | ✅ | Episode page, content/episodes/tbp/085-tbp88-bitcoin-bike-shed.md; transcript |
| 15 | Bitcoin Core 0.13.1 released 2016-10-27 with SegWit; 95% of blocks in a 2,016-block period had to signal; window from 2016-11-15 to 2017-11-15 | ✅ primary | bitcoincore.org release notes 0.13.1 (2016-10-27); BIP 141 deployment section; BIP 9 |
| 16 | Signaling "stalled far short" of 95% | ✅ | Belshe et al. (2017-11-08): "only 30% support among miners" in May 2017 |
| 17 | Jonathan Chester (Bitwage), whose company pays workers across borders, on TBP137: "currently expensive to buy some coffee" | ✅ transcript + episode page | TBP137 (2017-07-09) @ 61:01 |
| 18 | Many Litecoin pools also ran Bitcoin pools; some didn't want SegWit to succeed on Litecoin | ⚠️ attributed to Charlie Lee | TBP126 (2017-05-01) transcript @ 16:34, 27:05 |
| 19 | Lee said it seemed Jihan Wu was among those blocking it | ⚠️ attributed, softened from "named… as" | TBP126 transcript @ 33:14 ("It seems like Jihan… were blocking it") |
| 20 | F2Pool's Wang Chun began signaling; in Lee's telling, price then moved in lockstep with the signaling percentage | ⚠️ attributed ("in Lee's telling"); no independent price data checked | TBP126 transcript @ 31:22–32:17 |
| 21 | Litecoin SegWit active May 10, 2017, block 1,201,536 | ✅ | CoinDesk, "Litecoin Successfully Activates SegWit" (2017-05-10); BTC-ECHO |
| 22 | BIP 148 by Shaolin Fry: from midnight Aug 1, 2017 (median time past), reject blocks not signaling SegWit, unless SegWit already locked in | ✅ primary | BIP 148 (assigned 2017-03-12) https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki |
| 23 | New York Agreement, May 23, 2017, Consensus conference, announced by Digital Currency Group: SegWit at 80% (bit 4), 2 MB hard fork within six months | ✅ primary | DCG, "Bitcoin Scaling Agreement at Consensus 2017" (2017-05-23), Wayback copy 2017-12-23 |
| 24 | 58 companies, 22 countries, 83% of hash power, "by the group's own count" | ✅ primary (self-reported, as of May 25; BitMEX counts 56) | DCG post (above); BitMEX Research, "The Segwit2x hardfork, part 1" |
| 25 | NYA lacked most developers and the node-running users | ✅ (framed generally) | BitMEX Research (above); Bitcoin Wiki, "SegWit2x" |
| 26 | BIP 91: miners make SegWit signaling mandatory at 80%; locked in July 21; active at block 477,120 two days later | ✅ (block 477,120 timestamp 2017-07-23 04:46 UTC; some outlets say July 22) | CoinDesk, "BIP 91 Locks In" (2017-07-21); block explorer for 477,120 |
| 27 | Aug 1, 2017: split after block 478,558; ViaBTC mined the first Bitcoin Cash block; 8 MB limit, no SegWit | ✅ | CoinDesk, "Bitcoin Cash Just Mined its First Block…" (2017-08-01); Bitcoin.com (block 478,559, 1.9 MB) |
| 28 | TBP139 guest Aaron van Wirdum (Bitcoin Magazine): "one Bitcoin is better than two" (now played as clip 8) | ✅ transcript | TBP139 @ 24:25 |
| 29 | SegWit locked in at block 479,808 (Aug 9, 2017); active at block 481,824 (Aug 24, 2017) | ✅ | Wikipedia "SegWit"; Blockstream blog (01:57 UTC Aug 24); deployment gist (ajtowns) |
| 30 | SegWit2x called off Nov 8, 2017, ~one week before the planned fork at block 494,784; signers incl. Jihan Wu and Jeff Garzik | ✅ primary | Mike Belshe et al., "Segwit2x Final Steps", bitcoin-segwit2x list (2017-11-08 16:58 UTC); CoinDesk (2017-11-08) |
| 31 | Quotes: "…not built sufficient consensus for a clean blocksize upgrade at this time"; "As fees rise on the blockchain…on-chain capacity increases are necessary" | ✅ primary, verbatim | Belshe email (above) |
| 32 | btc1 nodes stuck at block 494,782 due to an off-by-one error (script then recalls the 2016 "technically correct" line, with no verdict) | ⚠️ single source, attributed ("According to Bitcoin Magazine") | Bitcoin Magazine, "Now the SegWit2x Hard Fork Has Really Failed to Activate" (Nov 2017) |
| 33 | Dec 2017 average fee briefly topped $55 | ✅ (BitInfoCharts; Dec 21 or 22 depending on source) | The Block (2018), citing BitInfoCharts; Decrypt ($54.90, Dec 21) |
| 34 | Dec 2017: ~3.96 BTC fees per block, about a quarter of miner revenue (3.96 ÷ (3.96 + 12.5) ≈ 24%) | ✅ computed | mempool.space `/api/v1/mining/blocks/fees/all`, Dec 2017 points; our arithmetic |
| 35 | Taproot: Speedy Trial, miners cleared 90% in June 2021; active Nov 14, 2021, block 709,632 | ✅ | BIP 341; The Block (2021-11-14); b10c, "Monitoring Taproot Activation" |
| 36 | Ordinals launched January 2023 by Casey Rodarmor | ✅ (announced Jan 20, commonly dated Jan 21) | Cointelegraph (Jan 2023); Decrypt (Feb 2023) |
| 37 | Feb 1, 2023: Luxor mined block 774,628, ~3.96 MB, 63 transactions incl. the "Taproot Wizard" inscription; largest block at the time | ✅ | The Block (2023-02-02); Blockworks; mempool.space/block/774628 |
| 38 | April 20, 2024: halving block 840,000 paid ~37.7 BTC in fees; Runes launched; average fee ~$128 that day | ✅ (37.63 BTC exact per ForkLog; $127 Blockchain.com / $128.45 YCharts) | Cointelegraph (2024-04-20); The Block (2024-04); Decrypt |
| 39 | 2025: Bitcoin Core lowered its default minimum relay fee to 0.1 sat/vB | ✅ (Core 29.1, Sept 2025, and v30) | bitcoincore.org 29.1 release notes; Bitcoin Optech, "Default minimum transaction relay feerates" |
| 40 | Oct 2025: Core v30 raised default OP_RETURN data limit from 80 bytes to 100,000; Knots reached "between a sixth and a fifth of nodes, by some counts" | ⚠️ node share varies by counter (16% Protos; 21.5% BitRef) | Cointelegraph (Oct 2025); CryptoSlate; Protos |
| 41 | "Supporters said the data was going into blocks anyway" | ⚠️ characterisation of a broad position | Core v30 release discussion; Cointelegraph (Oct 2025) |
| 42 | July 2010: "Bitcoin is eighteen months old" | ✅ | Genesis block mined 2009-01-03 (block 0); commit a30b56e dated 2010-07-15 |
| 43 | Average block ~0.5 MB in 2015, ~0.8 MB in 2016 ("the ceiling was in sight") | ✅ computed | mempool.space `/api/v1/mining/blocks/sizes-weights/all`, yearly means: 2015 0.48 MB, 2016 0.78 MB (2017 0.95 MB) |
| 44 | May 2016: Antpool's Jihan Wu said the pool was waiting for the promised hard-fork code before running SegWit | ✅ | Bitcoin Magazine via Nasdaq, "Antpool Will Not Run SegWit Without Bitcoin Block Size Increase Hard Fork" (2016-05-23) |
| 45 | Big-block camp's reading of SegWit: "a complicated workaround for a one-line fix" that left the base limit in place | ⚠️ a characterisation of the camp's argument, paired with the small-block reading | Bitcoin Wiki, "Block size limit controversy"; TechCrunch on the Hearn exit (Jan 2016) |
| 46 | Lock-in window (blocks 477,792–479,807): every block signaled | ✅ | Wikipedia, "SegWit" |
| 47 | "Nine months of stalled signaling… pushed it through in under five weeks" (BIP 91 lock-in July 21 → activation Aug 24) | ✅ computed | dates in rows 15, 26, 29 |
| 48 | On Aug 1, BIP 148 had nothing left to reject: miners were already signaling, because BIP 91 was active from block 477,120 | ✅ | CoinDesk, "Bitcoin UASF Proposal Quietly Activates – to Little Effect" (Aug 2017); BIP 91 |
| — | Covert AsicBoost allegations against Bitmain (April 2017) | ✂️ cut: disputed, and not needed for the story | — |
| — | Bitcoin Unlimited signaling share in 2017 | ✂️ cut: figures vary widely by date and tracker | — |
| — | SegWit share of transactions ("85–90%") | ✂️ cut from narration: only secondary trackers; our own sample (below) disagrees with them; kept in notes only | Glassnode definition; Spark tracker (early 2026) |
| — | Speaker names on clips 2 and 7 | ☐ **still open: Dee to confirm by ear** (likely Corey Petty) | — |

### Live data (retrieved 2026-11-23 ~02:55 UTC, i.e. evening of 2026-11-22 US; **refresh on recording day**)
| Item | Value | Source |
|---|---|---|
| Chain tip | block 977,137 (2026-11-23 02:54 UTC) | mempool.space `/api/blocks/tip/height` |
| Next-block fee | ~1 sat/vB (fastest = economy = 1) | mempool.space `/api/v1/fees/recommended` |
| Mempool | 73,609 transactions, ~35.1M vB; the bulk bidding 0.10–0.13 sat/vB | mempool.space `/api/mempool` |
| Last 144 blocks | 626,983 transactions; 1.982 BTC fees of 451.98 BTC total reward (0.44%) | mempool.space `/api/v1/mining/reward-stats/144` |
| Average fee per transaction | 316 sats ≈ $0.19 at $60,574 | computed from the row above + CoinGecko |
| Fees per block, last month | 0.0236 BTC average (Oct 23–Nov 23, 2026) vs 3.96 BTC Dec 2017 (~168×; chart says "~165×") | mempool.space `/api/v1/mining/blocks/fees/1m` and `/all` |
| Block weight, last month | 3.93M WU average = 98% of 4M | mempool.space `/api/v1/mining/blocks/sizes-weights/1m` |
| Block size, last month | 1.65 MB average (2017 yearly average 0.95 MB); two of the six latest blocks were 3.33 MB | same; `/api/v1/blocks` |
| BTC / BCH market cap | $1.22T / $3.93B (~310×) | CoinGecko simple/price, 2026-11-23 |
| SegWit-input share (not narrated) | ~97% of a 375-transaction spot sample from 5 recent blocks spend at least one witness input; trackers say 85–90% (early 2026) | our sample via mempool.space; Spark tracker |

---

## B. Clip cut sheet

Timestamps are the Whisper segment start nearest the quote; the quote may begin mid-segment. Cut 2–3 s early and end on a natural pause. Audio comes from the `audioUrl` in each episode page.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | TBP126 (2017-05-01) | 18:08 | Charlie Lee | "it resists change" | ~36 s |
| 2 | TBP88 (2016-09-22) | 47:55 | TBP host (likely Corey Petty) | "if one implementation ends up ruling them all" | ~20 s |
| 3 | TBP139 (2017-07-17) | 5:37 | Aaron van Wirdum | "separates signature data" | ~26 s |
| 4a | TBP126 | 25:09 | Charlie Lee | "miner voting for protocol changes is kind of a silly idea" | ~20 s |
| 4b | TBP126 | 34:20 | Charlie Lee | "a few pool owners should not be able to stop" | ~15 s |
| 5 | TBP137 (2017-07-09) | 61:01 | Jonathan Chester | "expensive to buy some coffee" | ~25 s |
| 6 | TBP139 | 6:57 | Aaron van Wirdum | "fighting about how to activate this upgrade" | ~13 s |
| 7a | TBP139 | 22:53 | TBP host (likely Corey Petty) | "nothing that guarantees that secondary hard fork" | ~14 s |
| 7b | TBP139 | 24:53 | TBP host (same speaker) | "SegWit will happen" / "ethereum classic split" | ~20 s |
| 8 | TBP139 | 24:25 | Aaron van Wirdum | "one Bitcoin is better than two" | ~11 s |

All ten quote cuts were checked by script: each is a word-for-word run in the transcript JSON at these timestamps. Total clip time is about 3:20.

---

## C. Show notes (paste into Spotify / YouTube description)

**The Block Size War | Then / Now, from The Bitcoin Podcast archive**

In 2010, Satoshi Nakamoto capped Bitcoin blocks at one megabyte. Five years later that one number started a war: bigger blocks for cheap payments, or small blocks so anyone can run a node. Told in nine acts, with Charlie Lee, Aaron van Wirdum, Jonathan Chester and the TBP hosts as they sounded in 2016 and 2017, checked against what happened next: SegWit going live at block 481,824, the user-activated soft fork, the New York Agreement and the SegWit2x hard fork that never came, the Bitcoin Cash split, and today's fee market, from the Ordinals-era record block to fees of about one satoshi per vbyte.

**Chapters**
00:00 July 15, 2010: One Line of Code
02:15 2015: The Camps Form
04:40 Hong Kong: The First Truce
07:45 The Side Door: Litecoin
09:40 New York, May 23, 2017
10:55 Countdown to August 1st
13:55 Block 481,824
14:35 November 8th: The Deal Breaks
16:30 The Long Quiet

**Archive episodes quoted**
- The Bitcoin Podcast #88: Bitcoin Bike-Shed (Sept 2016) https://thebitcoinpodcast.com/episodes/tbp/085-tbp88-bitcoin-bike-shed
- The Bitcoin Podcast #126: Litecoin's SegWit Activation, with Charlie Lee (May 2017) https://thebitcoinpodcast.com/episodes/tbp/151-tbp126-litecoins-segwit-activation
- The Bitcoin Podcast #137: Countdown to SegWit, with Jonathan Chester (July 2017) https://thebitcoinpodcast.com/episodes/tbp/177-tbp137-countdown-to-segwit
- The Bitcoin Podcast #139: Surviving the BIP 148 UASF, with Aaron van Wirdum (July 2017) https://thebitcoinpodcast.com/episodes/tbp/183-tbp139-surviving-the-bip-148-uasf

**Sources**
- Satoshi Nakamoto, commit a30b56e, adds MAX_BLOCK_SIZE (2010-07-15): https://github.com/bitcoin/bitcoin/commit/a30b56ebe76ffff9f9cc8a6667186179413c6349
- Bitcoin Wiki, "Block size limit controversy": https://en.bitcoin.it/wiki/Block_size_limit_controversy
- Wikipedia, "Law of triviality" (Parkinson, 1957; Kamp, 1999): https://en.wikipedia.org/wiki/Law_of_triviality
- BIP 141, Segregated Witness (assigned 2015-12-21): https://github.com/bitcoin/bips/blob/master/bip-0141.mediawiki
- BIP 9, Version bits with timeout and delay: https://github.com/bitcoin/bips/blob/master/bip-0009.mediawiki
- BIP 148, Mandatory activation of segwit deployment (assigned 2017-03-12): https://github.com/bitcoin/bips/blob/master/bip-0148.mediawiki
- BIP 91, Reduced threshold Segwit MASF: https://github.com/bitcoin/bips/blob/master/bip-0091.mediawiki
- Bitcoin Wiki, "Bitcoin XT": https://en.bitcoin.it/wiki/Bitcoin_XT
- Bitcoin Core, "Capacity increases for the Bitcoin system" (2015-12-07): https://bitcoincore.org/en/2015/12/07/roadmap/
- Scaling Bitcoin Hong Kong, "Segregated witness and its impact on scalability" (Dec 2015): https://hongkong2015.scalingbitcoin.org/transcript/hongkong2015/segregated-witness-and-its-impact-on-scalability
- The Register, Mike Hearn leaves Bitcoin (2016-01-15): https://www.theregister.com/2016/01/15/bitcoin_developer_denounces_cryptocurrency/
- Bitcoin Roundtable, "Bitcoin Roundtable Consensus" (2016-02-21): https://medium.com/@bitcoinroundtable/bitcoin-roundtable-consensus-266d475a61ff
- Bitcoin Core 0.13.1 release notes (2016-10-27): https://bitcoincore.org/en/2016/10/27/release-0.13.1/
- CoinDesk, "Litecoin Successfully Activates SegWit" (2017-05-10): https://www.coindesk.com/markets/2017/05/10/litecoin-successfully-activates-segwit/
- Digital Currency Group, "Bitcoin Scaling Agreement at Consensus 2017" (2017-05-23): https://medium.com/@DCGco/bitcoin-scaling-agreement-at-consensus-2017-133521fe9a77
- BitMEX Research, "The Segwit2x hardfork, part 1": https://www.bitmex.com/blog/the-segwit2x-hardfork-part-1-the-supporters-and-opponents
- CoinDesk, "BIP 91 Locks In" (2017-07-21): https://www.coindesk.com/markets/2017/07/21/bip-91-locks-in-what-this-means-for-bitcoin-and-why-its-not-scaled-yet
- CoinDesk, "Bitcoin Cash Just Mined its First Block, Making Blockchain Split Official" (2017-08-01): https://www.coindesk.com/markets/2017/08/01/bitcoin-cash-just-mined-its-first-block-making-blockchain-split-official/
- Blockstream, "The Status of SegWit at Blockstream" (Aug 2017): https://blog.blockstream.com/en-the-status-of-segwit-at-blockstream/
- Wikipedia, "SegWit" (lock-in block 479,808; activation block 481,824): https://en.wikipedia.org/wiki/SegWit
- Mike Belshe et al., "Segwit2x Final Steps", bitcoin-segwit2x list (2017-11-08): https://web.archive.org/web/20181229220627/https://lists.linuxfoundation.org/pipermail/bitcoin-segwit2x/2017-November/000685.html
- Bitcoin Magazine, "Now the SegWit2x Hard Fork Has Really Failed to Activate" (Nov 2017): https://bitcoinmagazine.com/technical/now-segwit2x-hard-fork-has-really-failed-activate
- The Block, average fee above $55 only once, citing BitInfoCharts (2018): https://www.theblock.co/post/1721/bitcoin-median-transaction-fee-has-been-less-than-0-3-for-more-than-3-months
- The Block, "Bitcoin's long-anticipated Taproot upgrade is activated" (2021-11-14): https://www.theblock.co/linked/124276/bitcoin-taproot-activated
- Cointelegraph, Ordinals protocol launch (Jan 2023): https://cointelegraph.com/news/ordinals-protocol-sparks-debate-over-nft-s-place-in-the-bitcoin-ecosystem
- The Block, "Luxor mines largest Bitcoin block ever, contains Taproot Wizard NFT" (2023-02-02): https://www.theblock.co/post/207986/luxor-mines-largest-bitcoin-block-ever-contains-taproot-wizard-nft
- Cointelegraph, record fees in halving block 840,000 (2024-04-20): https://cointelegraph.com/news/bitcoin-halving-users-spend-record-millions-block-space-runes-rare-satoshis
- The Block, average fee record during Runes launch (Apr 2024): https://www.theblock.co/post/290034/
- Bitcoin Core 29.1 release notes (Sept 2025): https://bitcoincore.org/en/releases/29.1/
- Bitcoin Optech, "Default minimum transaction relay feerates": https://bitcoinops.org/en/topics/default-minimum-transaction-relay-feerates/
- Cointelegraph, "Bitcoin Core v30 controversial OP_RETURN function now live" (Oct 2025): https://cointelegraph.com/news/bitcoin-core-v30-controversial-op-return-function-now-live
- mempool.space API and block pages (data retrieved 2026-11-23 UTC): https://mempool.space
- CoinGecko API (market caps, retrieved 2026-11-23 UTC): https://www.coingecko.com

**Footage credits**
- Uher Report tape recorder in action, Maximilian Schönherr, Wikimedia Commons, CC BY-SA 4.0
- PWR nuclear power plant animation, Tennessee Valley Authority, Wikimedia Commons, public domain
- Nieuwe fietsenstalling Jaarbeursplein Utrecht, ProRail, Wikimedia Commons, CC BY 3.0
- Ayalon traffic congestion time lapse, Saifunny, Wikimedia Commons, CC BY-SA 4.0
- Time Lapse of New York City, Wikimedia Commons, CC BY 2.0
- Screenshots of public pages and code: thebitcoinpodcast.com, github.com/bitcoin (bitcoin, bips), bitcoincore.org, coindesk.com, medium.com/@DCGco and lists.linuxfoundation.org (via the Internet Archive's Wayback Machine), bitcoinmagazine.com, mempool.space

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
