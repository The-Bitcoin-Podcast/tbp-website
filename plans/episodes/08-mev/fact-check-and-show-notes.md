# Episode 8: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (the papers and posts themselves, the court's opinion, EIP text, project APIs and dashboards) and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | Aug 28, 2020: Dan Robinson, research partner at Paradigm, published an account ("Ethereum is a Dark Forest", with Georgios Konstantopoulos) | ✅ primary | https://www.paradigm.xyz/2020/08/ethereum-is-a-dark-forest ; HIO #91 episode page (guest bio) |
| 2 | About $12,000 in tokens stuck in a contract; a rescue anyone watching could copy | ✅ primary | Paradigm post (Uniswap liquidity tokens sent to the pair contract; anyone could call `burn`) |
| 3 | He told the story on Hashing It Out "the day after it happened" | ✅ transcript ("what I was up to last night"; "planning to publish a blog post") | HIO #91 @ 16:50–17:45 |
| 4 | The rescue was one call to a function that does not check who is calling | ✅ primary | UniswapV2Pair.sol `burn(address to) external`, lines 134–149 https://github.com/Uniswap/v2-core/blob/master/contracts/UniswapV2Pair.sol |
| 5 | A program neither man had seen ran their transaction with its own address substituted, and arrived first | ⚠️ in Robinson's telling ("apparently that's what happened"); the post says only that someone else took the funds first | HIO #91 @ 24:15–25:12; Paradigm post |
| 6 | "The monsters had devoured us." (on screen) | ✅ verbatim | Paradigm post |
| 7 | Aug 11, 2014 r/ethereum thread "Miners Frontrunning", asking what stops a miner front-running any marketplace; nearly a year before launch (353 days; Ethereum launched July 30, 2015) | ✅ (thread read through a mirror; reddit.com itself blocks capture, so the cue is a graphic) | https://www.reddit.com/r/ethereum/comments/2d84yv/miners_frontrunning/ ; ethereum.org history (Frontier, 2015-07-30) |
| 8 | Apr 10, 2019: "Flash Boys 2.0"; eight authors led by Philip Daian (Cornell Tech); documented bots bidding for position; named "miner extractable value" | ✅ primary | arXiv:1904.05234 v1 (Daian, Goldfeder, Kell, Li, Zhao, Bentov, Breidenbach, Juels) https://arxiv.org/abs/1904.05234 |
| 9 | July 2021 TBP host: "how much value can the miners extract from the users?" | ✅ transcript, verbatim | The Bitcoin Podcast #361 (2021-07-26) @ 19:12 |
| 10 | "By then the M was being restated as maximal" | ✅ | TBP #353 (2021-05-24) @ 39:51–40:17, host: "used to be called miner extractable value… they change the term into like maximal extractable value" |
| 11 | September 2022: Ethereum retired its miners (the Merge, Sept 15, 2022) | ✅ | https://ethereum.org/roadmap/merge/ |
| 12 | Three taxable events: arbitrage, liquidation, sandwich (plain-language descriptions) | ✅ | https://ethereum.org/developers/docs/mev/ ; Flash Boys 2.0 |
| 13 | Robinson called the first kind benign: "Someone has to do it" | ✅ transcript | HIO #91 @ 31:39–32:09 ("benign MEV includes stuff like being the first trade on Uniswap after the true market price has changed. Someone has to do it.") |
| 14 | EigenPhi figures published by Cointelegraph, Dec 4, 2025: traders losing about $60M a year; monthly take from nearly $10M (late 2024) to about $2.5M (Oct 2025) | ✅ secondary on EigenPhi data, attributed | https://cointelegraph.com/research/exclusive-data-from-eigenphi-reveals-that-sandwich-attacks-on-ethereum-have-waned |
| 15 | jaredfromsubway.eth "associated with roughly 70 percent of the attacks" | ⚠️ attributed, source's wording kept ("associated with") | Cointelegraph / EigenPhi (above) |
| 16 | Average profit per sandwich just over $3 | ✅ attributed (attacker profit, not victim loss) | Cointelegraph / EigenPhi (above) |
| 17 | Mar 12, 2025: 220,800 USDC swapped on Uniswap v3 for 5,273 USDT; order public, no minimum price | ✅ ("by EigenPhi's account"; other outlets give $220,764 → $5,271) | EigenPhi, "1 Builder, 1 Searcher, 6 Sandwiches in 5 Minutes Causing $714K Losses" (2025-03-19) https://eigenphi.substack.com/p/6-sandwiches-in-5-minutes-with-650k-losses ; Cointelegraph (2025-03-12) |
| 18 | Script says "dollars" for USDC/USDT amounts ("one dollar-pegged token… for another") | ⚠️ simplification, deliberate | — |
| 19 | 2019 paper: bots outbid each other on fees in public ("priority gas auctions") | ✅ primary | Flash Boys 2.0 abstract |
| 20 | "…and the bidding raised the price of block space for whoever happened to be transacting" | ⚠️ general consequence stated plainly; the paper's own emphasis is on consensus risk | Flash Boys 2.0 |
| 21 | Flashbots, June 16, 2025, study of Base (run by Coinbase): Feb 2025, ~1M blocks, spam bots ≈56% of gas, 14% of fees | ✅ primary | Robert Miller, "MEV and the Limits of Scaling" https://writings.flashbots.net/mev-and-the-limits-of-scaling |
| 22 | One winning arbitrage earned $0.12; ~350 failed attempts; ~132M gas; about four Ethereum blocks | ✅ primary | same |
| 23 | 2020: collectors were bots; miners paid indirectly through gas auctions | ✅ transcript | HIO #91 @ 22:44 |
| 24 | "It took three months": Flashbots announced Nov 23, 2020; Philip Daian among its stewards; a private channel for bids to miners | ✅ primary (Aug 28 → Nov 23) | https://writings.flashbots.net/frontrunning-mev-crisis |
| 25 | Sept 15, 2022: validators replace miners; channel rebuilt as MEV-Boost | ✅ | https://github.com/flashbots/mev-boost ; ethereum.org (Merge) |
| 26 | Four links: searchers, builders, relays, validator signing "sight unseen" (a blinded header) | ✅ | https://ethereum.org/developers/docs/mev/ ; EIP-7732 Motivation (`SignedBlindedBeaconBlock`) |
| 27 | Oct 2024: Pol Lanski of Dappnode, which makes equipment for home validators, on Hashing It Out | ✅ | HIO #176 episode page (2024-10-09) |
| 28 | ~92% of Ethereum blocks over the past 7 days via MEV-Boost | [DATA] ✅ derived: 46,551 MEV-Boost blocks (25,198 ÷ 54.13%) of 50,400 slots | https://www.relayscan.io/overview?t=7d (slot 15,762,530, 2026-11-29 ~17:50 UTC) |
| 29 | Titan 54%; top three 87% (Titan 54.13, Quasar 20.08, BuilderNet 12.36) | [DATA] ✅ | relayscan.io (above) |
| 30 | Titan "kept about $110 million over the past twelve months, after its payments to validators" | [DATA] ✅ attributed to DefiLlama's definition (fees and MEV collected minus priority rewards paid to validators) | https://api.llama.fi/summary/fees/titan-builder?dataType=dailyRevenue (total1y $110.5M) |
| 31 | Mar 12, 2025: six sandwiches inside five minutes; victims lost ~$714K | ✅ | EigenPhi (row 17) |
| 32 | Bot cleared ~$29K; builder kept ~$427K (220 ETH after costs); validators ~$194K (~100 ETH) | ✅ "by EigenPhi's accounting" (builder gross was 320.65 ETH) | EigenPhi (row 17) |
| 33 | "kept four percent" | ✅ derived ($29K ÷ $714K = 4.1%) | — |
| 34 | Flashbots' dashboard "since retired" counted about $675M, Jan 2020 – Sept 2022, a lower bound | ⚠️ the dashboard now returns HTTP 410, so the figure is taken from papers citing it; wording "about" | arXiv:2405.17944 ("around $675M… before the Merge"); MEV-Explore FAQ (lower bound); explore.flashbots.net (410 on 2026-11-29) |
| 35 | Monthly DEX trading on Ethereum between ~$65B and >$100B in 2025; sandwich rate "under one hundredth of one percent" | ✅ derived ($60M ÷ roughly $1T ≈ 0.006%); inputs from one source | Cointelegraph / EigenPhi (row 14) |
| 36 | "The trader of March 12th paid 97.6 percent" | ✅ derived ((220,800 − 5,273) ÷ 220,800) | EigenPhi (row 17) |
| 37 | Lanski: single blocks worth 400 and 500 ether | ✅ transcript | HIO #176 @ 9:41 |
| 38 | 689 ETH payment, April 2023 (Cointelegraph); 584 ETH on July 30, 2023 during the Curve attack | ✅ (another report cites ~691–692 ETH in March 2023, so the script does not say "largest") | https://cointelegraph.com/news/ethereum-validator-cashes-in-689-eth-from-mev-boost-relay ; https://cointelegraph.com/news/ethereum-million-dollar-mev-block-reward-amid-curve-finance-exploit |
| 39 | Jito tips on Solana: $1.44B since Jan 2023; $24.4M on Jan 20, 2025; $3.3M in the past 30 days | [DATA] ✅ DefiLlama's definition: "MEV/tips paid by users/searchers" | https://api.llama.fi/summary/fees/jito-mev-tips?dataType=dailyFees |
| 40 | Jan 15, 2020: Karl Floersch posted "MEV Auction": auction ordering rights, proceeds to public goods | ✅ primary | https://ethresear.ch/t/mev-auction-auctioning-transaction-ordering-rights-as-a-solution-to-miner-extractable-value/6788 |
| 41 | "The same year he explained it on Hashing It Out" | ⚠️ the archive page is dated 2020-08-24, which may be a re-upload date; script says only "the same year" | HIO #89 episode page; HIO #105 (July 2021) @ 25:44: "about a year and a half ago we put out a post called MEV auctions" |
| 42 | Optimism has not held that auction; one operator orders transactions; fees go mainly to public-goods grants "by its own documents" | ⚠️ attributed; **check L2BEAT and Optimism docs for changes before publishing** | https://l2beat.com/scaling/projects/op-mainnet ; https://community.optimism.io/docs/governance/economics |
| 43 | April 2025: Arbitrum began auctioning a fast lane, Timeboost; proceeds to its treasury; about $7.5M in fourteen months | ✅ ($7.46M per Entropy, June 16, 2026, as quoted in the proposal; DefiLlama all-time $7.74M) | Arbitrum forum AIP (row 44); https://api.llama.fi/summary/fees/arbitrum-timeboost |
| 44 | June 3, 2026: Offchain Labs proposed disabling it and moving to priority gas auctions | ✅ primary. The script says "proposed", not "shut down": ⚠️ one outlet reports the vote passed; **confirm on Tally before publishing** | https://forum.arbitrum.foundation/t/constitutional-aip-transition-arbitrum-one-ordering-policy-to-priority-gas-auctions-pga/30942 ; https://cryptobriefing.com/arbitrum-priority-gas-auctions-replace-timeboost/ |
| 45 | DefiLlama shows no Timeboost revenue in the past thirty days | [DATA] ✅ (total30d = 0) | DefiLlama API (row 43) |
| 46 | April 2023: MEV-Share (Flashbots) and MEV Blocker (CoW Swap and two partners) opened; private submission, bots bid to trade behind, most of the bid returned | ✅ | The Block (2023-04-05) https://www.theblock.co/post/225023/ ; The Block (MEV-Share) https://www.theblock.co/post/227310/flashbots-mev-share-ethereum-users |
| 47 | MEV Blocker: 90% to the user; "more than 5,500 ether returned" | [DATA] ✅ self-reported ("5.5K+"; "$219B+" volume) | https://mevblocker.io/ (2026-11-29) |
| 48 | Smooth: 11,253 blocks since Nov 15, 2023; median 0.019 ETH; average 0.050 ETH (~2.5×); top 1% of blocks = 27% of rewards; largest 13.8 ETH (Mar 21, 2024); 457 subscribed validators; 565 ETH paid out; no 400-ETH block | [DATA] ✅ computed from Dappnode's own API (11,253 successful pool proposals; mean 0.0497, median 0.0195; max 13.84) | https://sp-api.dappnode.io/memory/allblocks ; https://sp-api.dappnode.io/memory/statistics (2026-11-29 ~18:00 UTC) |
| 49 | Lanski's pitch of "double my rewards" is not graded as true or false; the script reports the average-to-median gap he based it on | ⚠️ deliberately limited | HIO #176 @ 14:40–15:07, 21:58 |
| 50 | Apr 2, 2023: a validator signed an invalid header; a relay bug revealed the block contents; it published its own block | ✅ primary (UTC 23:29 on Apr 2; Flashbots titles its post "April 3rd") | https://collective.flashbots.net/t/post-mortem-april-3rd-2023-mev-boost-relay-incident-and-related-timing-issue/1540 |
| 51 | "took the bots' opening purchases, left out the rest" | ⚠️ simplified from the court's description (lure transactions; replacement transactions) | Opinion and Order (row 54), pp. 2–3 |
| 52 | Flashbots put losses at about $20M and patched the relay | ✅ primary | Flashbots post mortem (row 50) |
| 53 | May 2024: Anton and James Peraire-Bueno charged in Manhattan with conspiracy to commit wire fraud, wire fraud, conspiracy to commit money laundering; both studied at MIT; "$25 million in twelve seconds" | ✅ (indictment dated May 8, 2024 per the opinion; arrests announced May 15, 2024) | Opinion and Order p. 1; DOJ, US Attorney SDNY press release https://www.justice.gov/usao-sdny/pr/two-brothers-arrested-attacking-ethereum-blockchain-and-stealing-25m-cryptocurrency |
| 54 | Trial of nearly four weeks, autumn 2025; three days of deliberation; mistrial | ✅ primary | United States v. Peraire-Bueno, 24-CR-293 (JGLC), Opinion and Order, Doc. 294 (S.D.N.Y. Nov. 16, 2026) https://storage.courtlistener.com/recap/gov.uscourts.nysd.621224/gov.uscourts.nysd.621224.294.0.pdf ; The Block (2025-11-08) |
| 55 | Nov 16, 2026: Judge Jessica Clarke entered a judgment of acquittal on every count | ✅ primary | Opinion and Order (row 54) |
| 56 | Quotes: "not whether the Peraire-Buenos' conduct was right or moral"; "failed to prove that the Peraire-Buenos made any material misrepresentations"; "engaged in a controversial practice"; "profit off of others" | ✅ primary, verbatim | Opinion and Order pp. 1–2 |
| 57 | "The clerk of court was directed to close the case" | ✅ primary | Opinion and Order p. 46 |
| 58 | Whether the government will seek further review is not stated | ⚠️ left out; nothing reported as of 2026-11-29. **Check before publishing** | The Block (2026-11-16); Cointelegraph (2026-11-17) |
| 59 | Mar 8, 2024: Jito shut its public mempool; "cat-and-mouse game" | ✅ | https://www.theblock.co/post/281504/ ; CoinDesk (2024-03-08) |
| 60 | May 2025, Ghostlogs researchers: Solana sandwich bots made $370–500M in sixteen months | ⚠️ attributed as an estimate; taken from a written summary of the conference talk, not the talk itself | https://solanacompass.com/learn/accelerate-25/scale-or-die-at-accelerate-2025-the-state-of-solana-mev |
| 61 | Ari Juels of Cornell Tech co-wrote the 2019 paper; Daian was his student; Aug 2022 interview | ✅ | arXiv:1904.05234; HIO #114 (2022-08-28) @ 31:38–32:11 |
| 62 | Aug 8, 2022: US Treasury sanctioned Tornado Cash; MEV-Boost live five weeks later; most-used relays declined to carry blocks touching sanctioned addresses | ✅ | The Block (2022-10-26) https://www.theblock.co/post/180158/ ; Treasury (2022-08-08) |
| 63 | Nov 21, 2022: 79% of blocks through filtering relays (MEV Watch); 27% by May 2023 | ✅ | Cointelegraph (2023-02) https://cointelegraph.com/news/ofac-compliant-blocks-on-ethereum-hits-three-month-low-of-47 ; The Block (2023-05) https://www.theblock.co/post/230179/ |
| 64 | Appeals court ruled against the sanctions, Nov 2024; Treasury withdrew them Mar 21, 2025 | ✅ | https://home.treasury.gov/news/press-releases/sb0057 ; Van Loon v. Department of the Treasury (5th Cir. Nov. 26, 2024) |
| 65 | EIP-7732 would write the builder's role into the protocol; "removes the need to use trusted middleware" | ✅ primary, verbatim | https://eips.ethereum.org/EIPS/eip-7732 (status Last Call) |
| 66 | Scheduled for Glamsterdam; roadmap lists it as in testing, no main-network date | [DATA] ✅ ("Testing on testnets"; "Mainnet date not yet set") **check for a date before publishing** | https://ethereum.org/roadmap/glamsterdam/ (2026-11-29) |
| 67 | Lanski spoke of enshrined proposer-builder separation "in the future tense" in 2024 | ✅ transcript | HIO #176 @ 20:32 ("will be sort of like enshrined with proposer build or separation") |
| 68 | FOCIL (EIP-7805): a validator committee can require inclusion; assigned to the following upgrade (Hegotá), expected 2027 | ✅ ("Scheduled for inclusion"; "Q2 2027 · Date not yet confirmed") | https://ethereum.org/roadmap/hegota/ |
| 69 | Nov 26, 2024: Flashbots and partners opened BuilderNet; 12% of blocks over the past week | ✅ / [DATA] | https://buildernet.org/blog/introducing-buildernet ; relayscan.io (row 28) |
| 70 | July 2021: a guest from Optimism on Hashing It Out | ✅ (guests listed as "John and Ben from the Optimism.io project"; which of the two speaks is not confirmed) | HIO #105 episode page (2021-07-08) |
| 71 | Closing note (find out who sees the trade first; set a minimum price) | ✅ general practice; the one advice line allowed | EigenPhi (row 17: zero slippage limit, public mempool) |
| — | The 2023 "generalized front-runner returns funds" story (c0ffeebabe.eth, 2,879 ETH, Curve) and a matching 2022 archive clip (David Theodore) | ✂️ cut for length; the framing is disputed (Decrypt) | The Block (2023-07-31); Decrypt |
| — | A current share of "censoring" blocks | ✂️ cut: mevwatch.info is offline (2026-11-29) and no other current measure was found | — |
| — | DefiLlama's "Flashbots" fee series ($1.73B) as a measure of all MEV-Boost payments | ✂️ cut: its definition covers one relay only | DefiLlama API |
| ☐ | Speaker names on all eight clips, confirmed by ear (clip 8: John or Ben of Optimism) | still open | — |

### Live data (retrieved 2026-11-29 ~17:50–18:10 UTC; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| MEV-Boost blocks, 7 days | 46,551 of 50,400 slots (≈92%) | relayscan.io/overview?t=7d, slot 15,762,530 |
| Builder shares, 7 days | Titan 54.13% (25,198) · Quasar 20.08% (9,350) · BuilderNet 12.36% (5,756) · top three 86.6% | relayscan.io |
| Relay shares, 7 days (not narrated) | ultrasound 33.18% · titanrelay 31.63% · aestus 21.58% · bloXroute regulated 11.15% | relayscan.io |
| Titan Builder revenue | 12 months $110.5M · all time (since Jan 2024) $288.1M | api.llama.fi/summary/fees/titan-builder?dataType=dailyRevenue |
| Jito MEV tips | all time $1.440B · 2025-01-20 $24.4M · 30 days $3.32M | api.llama.fi/summary/fees/jito-mev-tips?dataType=dailyFees |
| Arbitrum Timeboost | all time $7.74M · 30 days $0 | api.llama.fi/summary/fees/arbitrum-timeboost |
| MEV Blocker | "5.5K+" ETH rebated · "$219B+" volume · median rebate $26 | mevblocker.io |
| Smooth | 457 subscribed validators · 11,253 blocks · 565.1 ETH sent · median 0.0195 / mean 0.0497 ETH · max 13.84 ETH | sp-api.dappnode.io/memory/statistics, /memory/allblocks |
| Glamsterdam status | "Testing on testnets" · "Mainnet date not yet set" | ethereum.org/roadmap/glamsterdam |
| Hegotá status | "In planning" · FOCIL "Scheduled for inclusion" · Q2 2027, not confirmed | ethereum.org/roadmap/hegota |

---

## B. Clip cut sheet

Timestamps are the Whisper segment start holding the first words of the quote; the quote may begin mid-segment. Audio comes from the `audioUrl` in each episode page.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1a | HIO #91 (2020-08-28) | 17:45 | Dan Robinson | "Ethereum is is basically a dark forest" | ~5 s |
| 1b | HIO #91 | 18:17 | Dan Robinson | "anyone can see it, and they can inspect it" | ~13 s |
| 2a | HIO #91 | 22:44 | Dan Robinson | "isn't actually directly extracted by miners" | ~20 s |
| 2b | HIO #91 | 23:16 | Dan Robinson | "we'll probably see miners extracting some of this value directly" | ~6 s |
| 3 | HIO #176 (2024-10-09) | 19:04 | Pol Lanski | "the lucky person that is chosen to propose a block" | ~22 s |
| 4a | HIO #89 (2020) | 52:46 | Karl Floersch | "You now have a pot of money" | ~16 s |
| 4b | HIO #89 | 53:13 | Karl Floersch | "the social coordinations of taxes and government" | ~13 s |
| 5 | HIO #176 | 21:58 | Pol Lanski | "big lottery block" / "double my rewards" | ~25 s |
| 6 | HIO #114 (2022-08-28) | 32:41 | Ari Juels | "the best we can do is to democratize it" | ~23 s |
| 7 | HIO #91 | 23:47 | Dan Robinson | "kinds of MEV that are really catastrophic" | ~21 s |
| 8 | HIO #105 (2021-07-08) | 34:38 | Optimism guest (John or Ben) | "The answer is going to be both" | ~17 s |

All eleven quote cuts were checked by script: each is a word-for-word run in the transcript JSON at these timestamps. Total clip time is about 3:00–3:10.

---

## C. Show notes (paste into Spotify / YouTube description)

**MEV: The Invisible Tax | Then / Now, from The Bitcoin Podcast archive**

There is a tax on Ethereum that no one voted for: the money made by deciding the order of transactions inside a block. This episode reads it out like a schedule of fees. What is taxed, who pays, who collects, at what rate, who gets a rebate, where the loopholes are, and which reforms are on file. With Dan Robinson, Karl Floersch, Ari Juels, Pol Lanski and a guest from Optimism as they sounded on Hashing It Out between 2020 and 2024, checked against the record as of November 29, 2026: who builds Ethereum's blocks today, what sandwich attacks cost, what one smoothing pool's own books show, and how the $25 million MEV-Boost case ended in a federal court.

**Chapters**
00:00 Preamble: A Tax Nobody Voted For
02:05 Section 1. What Is Taxed
03:55 Section 2. Who Pays
06:05 Section 3. Who Collects
09:00 Section 4. The Rate
10:50 Section 5. Rebates and Credits
14:00 Section 6. Loopholes
16:35 Section 7. Reforms on File
19:20 Closing Entry

**Archive episodes quoted**
- Hashing It Out #89: Optimism – Karl Floersch (2020) https://thebitcoinpodcast.com/episodes/hio/089-optimism-karl-floersch
- Hashing It Out #91: Paradigm – Dan Robinson (Aug 2020) https://thebitcoinpodcast.com/episodes/hio/091-paradigm-dan-robinson
- Hashing It Out #105: Optimism (July 2021) https://thebitcoinpodcast.com/episodes/hio/105-optimism
- Hashing It Out #114: Personals: Ari Juels (Aug 2022) https://thebitcoinpodcast.com/episodes/hio/114-personals-ari-juels
- Hashing It Out #176: Pol Lanski: Dappnode | MEV Smoothing Protocol (Oct 2024) https://thebitcoinpodcast.com/episodes/hio/176-pol-lanski-dappnode-mev-smoothing-protocol
- The Bitcoin Podcast #361: Erik Voorhees, Founder of ShapeShift (July 2021; one line shown on screen) https://thebitcoinpodcast.com/episodes/tbp/862-the-bitcoin-podcast-361-erik-voorhees-founder-of

**Sources**
- Dan Robinson and Georgios Konstantopoulos, "Ethereum is a Dark Forest" (2020-08-28): https://www.paradigm.xyz/2020/08/ethereum-is-a-dark-forest
- Uniswap V2 core, UniswapV2Pair.sol: https://github.com/Uniswap/v2-core/blob/master/contracts/UniswapV2Pair.sol
- r/ethereum, "Miners Frontrunning" (2014-08-11): https://www.reddit.com/r/ethereum/comments/2d84yv/miners_frontrunning/
- Daian et al., "Flash Boys 2.0" (2019-04-10): https://arxiv.org/abs/1904.05234
- ethereum.org, "Maximal extractable value (MEV)": https://ethereum.org/developers/docs/mev/
- Cointelegraph Research, EigenPhi data on sandwich attacks (2025-12-04): https://cointelegraph.com/research/exclusive-data-from-eigenphi-reveals-that-sandwich-attacks-on-ethereum-have-waned
- EigenPhi, "1 Builder, 1 Searcher, 6 Sandwiches in 5 Minutes Causing $714K Losses" (2025-03-19): https://eigenphi.substack.com/p/6-sandwiches-in-5-minutes-with-650k-losses
- Robert Miller, Flashbots, "MEV and the Limits of Scaling" (2025-06-16): https://writings.flashbots.net/mev-and-the-limits-of-scaling
- Flashbots, "Frontrunning the MEV Crisis" (2020-11-23): https://writings.flashbots.net/frontrunning-mev-crisis
- MEV-Boost: https://github.com/flashbots/mev-boost
- relayscan.io, MEV-Boost relay and builder statistics (retrieved 2026-11-29): https://www.relayscan.io
- DefiLlama (Titan Builder, Jito MEV Tips, Arbitrum Timeboost; retrieved 2026-11-29): https://defillama.com
- "Remeasuring the Arbitrage and Sandwich Attacks of Maximal Extractable Value in Ethereum" (2024), citing MEV-Explore: https://arxiv.org/abs/2405.17944
- Cointelegraph, "Ethereum validator cashes in 689 ETH from MEV-Boost relay" (Apr 2023): https://cointelegraph.com/news/ethereum-validator-cashes-in-689-eth-from-mev-boost-relay
- Cointelegraph, million-dollar MEV block reward amid the Curve exploit (July 2023): https://cointelegraph.com/news/ethereum-million-dollar-mev-block-reward-amid-curve-finance-exploit
- Karl Floersch, "MEV Auction" (2020-01-15): https://ethresear.ch/t/mev-auction-auctioning-transaction-ordering-rights-as-a-solution-to-miner-extractable-value/6788
- Optimism, OP Economics: https://community.optimism.io/docs/governance/economics
- Arbitrum governance forum, "AIP: Transition Arbitrum One ordering policy to Priority Gas Auctions" (2026-06-03): https://forum.arbitrum.foundation/t/constitutional-aip-transition-arbitrum-one-ordering-policy-to-priority-gas-auctions-pga/30942
- The Block, MEV Blocker launch (2023-04-05): https://www.theblock.co/post/225023/
- The Block, Flashbots MEV-Share (Apr 2023): https://www.theblock.co/post/227310/flashbots-mev-share-ethereum-users
- MEV Blocker: https://mevblocker.io/
- Dappnode Smooth and its public API (retrieved 2026-11-29): https://smooth.dappnode.io/
- Flashbots, post mortem of the April 3rd, 2023 mev-boost relay incident: https://collective.flashbots.net/t/post-mortem-april-3rd-2023-mev-boost-relay-incident-and-related-timing-issue/1540
- United States v. Peraire-Bueno, 24-CR-293 (S.D.N.Y.), Opinion and Order (2026-11-16): https://storage.courtlistener.com/recap/gov.uscourts.nysd.621224/gov.uscourts.nysd.621224.294.0.pdf
- US Attorney's Office, Southern District of New York, press release (May 2024): https://www.justice.gov/usao-sdny/pr/two-brothers-arrested-attacking-ethereum-blockchain-and-stealing-25m-cryptocurrency
- The Block, mistrial (2025-11-08): https://www.theblock.co/post/378101/
- The Block, acquittal (2026-11-16): https://www.theblock.co/news/regulation/2026-11-16-peraire-bueno-brothers-acquitted-ethereum-mev-wire-fraud-441425
- The Block, Jito Labs ends its mempool (2024-03-09): https://www.theblock.co/post/281504/
- Solana Compass, summary of "The State of Solana MEV", Accelerate 2025: https://solanacompass.com/learn/accelerate-25/scale-or-die-at-accelerate-2025-the-state-of-solana-mev
- The Block, "63% of Ethereum transaction blocks are now OFAC-compliant" (2022-10-26): https://www.theblock.co/post/180158/
- Cointelegraph, OFAC-compliant blocks (peak 79% on Nov 21, 2022): https://cointelegraph.com/news/ofac-compliant-blocks-on-ethereum-hits-three-month-low-of-47
- The Block, OFAC-compliant blocks fall to 27% (May 2023): https://www.theblock.co/post/230179/
- US Treasury, Tornado Cash delisting (2025-03-21): https://home.treasury.gov/news/press-releases/sb0057
- EIP-7732, Enshrined Proposer-Builder Separation: https://eips.ethereum.org/EIPS/eip-7732
- ethereum.org roadmap, Glamsterdam and Hegotá (retrieved 2026-11-29): https://ethereum.org/roadmap/glamsterdam/ and https://ethereum.org/roadmap/hegota/
- BuilderNet, "Introducing BuilderNet" (2024-11-26): https://buildernet.org/blog/introducing-buildernet

**Footage credits**
- The O'Hare Toll Plaza on the Northwest Tollway in 1988, Minnesota Moose, Wikimedia Commons, public domain
- PBJvideo (the making of a peanut butter and jelly sandwich), K9taylor, Wikimedia Commons, CC BY-SA 3.0
- Veilinggebouw met elektrische afmijninstallatie, Polygoon-Profilti / Nederlands Instituut voor Beeld en Geluid, Wikimedia Commons, CC BY-SA 3.0 NL
- Screenshots of public pages and code: paradigm.xyz, arxiv.org, eigenphi.substack.com, writings.flashbots.net, collective.flashbots.net, thebitcoinpodcast.com, relayscan.io, ethresear.ch, forum.arbitrum.foundation, mevblocker.io, smooth.dappnode.io, theblock.co, ethereum.org, github.com (Uniswap/v2-core, ethereum/EIPs)

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*

Generated By Dee's Ghost & Claude
