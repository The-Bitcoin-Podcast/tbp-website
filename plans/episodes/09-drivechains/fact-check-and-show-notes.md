# Episode 9: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (the BIP texts, the GitHub API for the Bitcoin Core pull request, the authors' own posts, block data, project blogs), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | Paul Sztorc has a background in statistics and economics | ✅ his own words | HIO158 @ 9:11 ("I have a background in statistics and economics") |
| 2 | He first published Drivechain on November 24th, 2015 | ✅ primary | truthcoin.info, "Drivechain - The Simple Two Way Peg", dated 24 Nov 2015. https://www.truthcoin.info/blog/drivechain/ (he also gives "November 2015" at HIO158 @ 25:26) |
| 3 | On the agenda for eleven years; never approved, never formally refused | ✅ | Nov 2015 → Nov 2026; BIP 300 and BIP 301 headers read "Status: Draft" (retrieved 2026-11-29). https://github.com/bitcoin/bips/blob/master/bip-0300.mediawiki |
| 4 | The Hashing It Out interview was published in March 2024 | ✅ | Episode page front matter: 2024-03-08. https://thebitcoinpodcast.com/episodes/hio/158-paul-sztorc-of-layertwo-labs-drivechains-scaling |
| 5 | Clip 1: BIP 300 "the winning L2 out of them all" | ✅ exact transcript words | HIO158 transcript, segment 18:38 |
| 6 | Sidechains paper: October 22nd, 2014, nine authors, several of them founders of Blockstream | ✅ | "Enabling Blockchain Innovations with Pegged Sidechains" (PDF dated 2014-10-22; Back, Corallo, Dashjr, Friedenbach, Maxwell, Miller, Poelstra, Timón, Wuille). https://blockstream.com/sidechains.pdf · Poelstra at HIO51 @ 3:14 on the company's founding and "our 2014 sidechains white paper" |
| 7 | Two-way peg described in plain words; "Bitcoin cannot see another chain" | ✅ (plain-language summary) | Sidechains paper, sections 3–4; BIP 300 abstract |
| 8 | BIP 300 "Hashrate Escrows", number assigned August 14th, 2017; BIP 301 "Blind Merged Mining", July 2019; both Draft | ✅ primary | BIP headers: "Assigned: 2017-08-14" and "Assigned: 2019-07-23", "Status: Draft". raw.githubusercontent.com/bitcoin/bips/master/bip-0300.mediawiki and bip-0301.mediawiki |
| 9 | Clip 2: all coins for a sidechain sit in one UTXO | ✅ exact transcript words; matches BIP 300 (one "CTIP" output per sidechain) | HIO158 @ 37:39; BIP 300, M5/M6 |
| 10 | Sidechain uses named: bigger blocks, private payments, a prediction market | ✅ his own examples | HIO158 @ 24:34 (large-block sidechain), 66:24 (Zcash-style privacy), 9:38 and 74:04 (prediction markets) |
| 11 | BIP 301: miners run no new software; users build the block and bid; one bid per sidechain per ten minutes | ✅ primary | BIP 301 abstract ("without running any new software"; "L1 miners only accept one bid (per 10 minutes, per L2 category)") |
| 12 | Ordinary merged mining needs the miner to run the second chain's software | ✅ | BIP 301 motivation; HIO158 @ 11:54. The claim that Satoshi invented merged mining in 2010 is Sztorc's and is **not** narrated |
| 13 | "When devs compete, users win. Fees align miners' incentives." Nine words | ✅ transcript ("When devs compete, users win. fees align miners incentives"); apostrophe added for print | HIO158 @ 76:52 |
| 14 | Clip 3: "in BIP300 the miners can take all of the money … very, very, very slow" | ✅ exact transcript words | HIO158 @ 40:14 |
| 15 | A bundle's score moves by one per block; succeeds at 13,150; expires after 26,300 blocks, about six months | ✅ primary | BIP 300, "D2 (The Withdrawal List)", lines 121–127 and "Starts at 26,300 and counts down". 26,300 × 10 min ≈ 183 days |
| 16 | The document's own estimate for an honest withdrawal is three to six months | ✅ primary | BIP 300, M3: "what L1 miners will slowly ACK over 3-6 months" |
| 17 | Users in a hurry would swap with someone on the other side | ✅ primary | BIP 300 abstract: "users can swap coins in and out instantly, only using BIP-300 for final settlement" |
| 18 | Clip 4: all L2 fees go to L1 miners; "l1 fees … will stay at around 500 000 but the l2 … could grow to a planetary scale" | ✅ exact transcript words (two cuts) | HIO158 @ 42:37 and 43:36 |
| 19 | Figures read out in the interview: about $2.3M a day on Ethereum (7-day average), a little over half a million on Bitcoin | ✅ transcript | HIO158 @ 39:21–39:48 ("7 day average 2.3 million") and 43:36 ("522") |
| 20 | Those sit close to public data for October 2023, when the conversation "appears to have been recorded" | ⚠️ softened: the recording date is inferred, not stated | DefiLlama daily fees, October 2023 averages: Bitcoin $678k, Ethereum $3.08M (by February 2024 Bitcoin was $2.6M a day, so the figures do not fit the publication month). Sztorc also refers to a Lightning issue "revealed this week" (HIO158 @ 20:57), consistent with the replacement-cycling disclosure of mid-October 2023. **Ask the hosts for the recording date before publishing** |
| 21 | "Killing the goose that lays the golden egg" | ✅ transcript | HIO158 @ 39:48 |
| 22 | Robin Linus's episode was published eight weeks before Sztorc's; he is the researcher behind BitVM | ✅ | HIO154 page date 2024-01-11 vs 2024-03-08 (57 days); HIO154 intro @ 1:21 |
| 23 | Clip 5: "at the end of the day, you trust the miners … over a period of like six months or so" | ✅ exact transcript words | HIO154 @ 19:18 |
| 24 | Peter Todd, "Drivechains: A Detailed Analysis", October 13th, 2023 | ✅ primary | https://petertodd.org/2023/drivechains (page dated Oct 13, 2023) |
| 25 | Todd: no mechanism to challenge a vote with proof of theft; "In the drivechain model, miners absolutely can steal funds." | ✅ exact words on the page | Same ("there is no mechanism to challenge a vote with a proof of fraud/theft") |
| 26 | Sztorc's reply: a hash-rate majority can already censor a Lightning penalty transaction and hold any UTXO hostage | ✅ transcript, paraphrased | HIO158 @ 41:07–42:37 |
| 27 | Linus: against a six-month miner cartel "we basically cannot do anything about it"; BitVM breaks if censored for about a week | ✅ transcript | HIO154 @ 20:12 and 20:12–20:43 ("if they censor you for a week … The security breaks down") |
| 28 | Todd: a voting miner must run a node for every sidechain, "dozens, or even hundreds"; "an obvious economy of scale that will significantly centralize mining" | ✅ exact words on the page | petertodd.org/2023/drivechains |
| 29 | Todd: "We do not want there to be more incentives to 51% attack!" | ✅ exact words on the page | Same |
| 30 | Todd: "no reason to expect" … "anything more than trivial fees" (with no limit on sidechain block space) | ✅ exact words; the two fragments are from one sentence ("there is no reason to expect economic supply and demand to converge to anything more than trivial fees") | Same |
| 31 | Sztorc's reply: mining already has economies of scale (hardware, cooling, power contracts paid for curtailment); the software can sit on a rented server | ✅ transcript, paraphrased | HIO158 @ 35:22, 52:35 (ERCOT curtailment credits), 54:25 ("an AWS node") |
| 32 | "Nothing had been built to test it on" | ✅ | BIP 300 status Draft; no activation on Bitcoin (rows 44, 46) |
| 33 | August 2017: Samson Mow, then chief strategy officer at Blockstream, told our hosts Liquid would be on the market early the following year | ✅ transcript, paraphrased (his words: "coming out on the market early next year") | TBP148 (2017-08-20) @ 37:46–38:15 |
| 34 | Blockstream announced Liquid live on October 10th, 2018, with 23 members; first block September 27th | ✅ primary | Blockstream, "The Launch of the Liquid Network" (Oct 10, 2018): "first block generated on September 27, 2018 at 1:29 UTC. 23 of the cryptocurrency industry's biggest players participated in the launch as Liquid members". https://blog.blockstream.com/en-liquid-launch/ |
| 35 | Clip 6: Liquid is "a federated side chain … 11 of 15 participants need to sign" | ✅ exact transcript words | HIO51 (2019-07-04) @ 45:28 |
| 36 | March 2016: hosts read Rootstock's home page on air: smart contracts, two-way peg, rewards to miners via merged mining | ✅ transcript | TBP48 (2016-03-28) @ 62:18–63:11 |
| 37 | Clip 7: "I don't think rootstock is decentralized … secured by like federated miners" | ✅ exact transcript words. Speaker not identified: credited "TBP host" | TBP48 @ 55:41 |
| 38 | BIP 300's opening sentence: withdrawals "governed by proof-of-work -- instead of a federation or fixed set of pubkeys" | ✅ primary | BIP 300 abstract, first sentence |
| 39 | Clip 8: Bitcoin Core does not touch anything controversial; "stalemate"; miners could activate "unilaterally" | ✅ exact transcript words | HIO158 @ 57:34 |
| 40 | May 2017: proposal sent to the bitcoin-dev mailing list (chart) | ✅ | BIP 300 header, "Discussion: lists.linuxfoundation.org/pipermail/bitcoin-dev/2017-May/014364.html" |
| 41 | August 22nd, 2023: Luke Dashjr opened Bitcoin Core pull request 28311, a rough-draft rewrite of the BIP 300 logic, with no activation code | ✅ primary | GitHub API, bitcoin/bitcoin pull 28311: created 2023-08-22T01:17:13Z (the evening of Aug 21 in the US) by luke-jr; body: "(rough draft) clean rewrite … zero activation logic". https://github.com/bitcoin/bitcoin/pull/28311 |
| 42 | It drew 45 comments; Todd and Sztorc argued in it | ✅ primary | Same API record ("comments": 45); comments by petertodd (Nov 2023) quoting and answering Sztorc's emailed replies |
| 43 | Closed March 6th, 2024, in two sentences: the discussion had run its course "and it ultimately turned non-technical"; never merged | ✅ primary | Closing comment by maintainer fanquake, 2024-03-06T13:52:36Z: "Closing. The discussion here has run it's course, and it ultimately turned non-technical (this isn't the correct forum for that)." merged_at: null |
| 44 | The interview was published two days later | ✅ | 2024-03-06 → 2024-03-08 |
| 45 | June 2024: LayerTwo Labs began publishing an "enforcer" that miners could run beside an unmodified Bitcoin node | ✅ primary for the date and purpose | GitHub API, LayerTwo-Labs/bip300301_enforcer: created 2024-06-06, "CUSF software enforcing BIP300 and BIP301 rules." https://github.com/LayerTwo-Labs/bip300301_enforcer |
| 46 | No such activation has taken place on Bitcoin | ⚠️ stated plainly; rests on the Draft status and on Sztorc's own September 2026 statements, not on a survey of miners | BIP 300 header; crypto.news (row 47) |
| 47 | September 2026, Sztorc to crypto.news: "Bitcoin cannot activate any soft forks, for the foreseeable future" | ⚠️ single secondary source; quoted with attribution | crypto.news, "Bitcoin cannot activate any soft forks for now" (page shows "Updated Sep 17, 2026"). https://crypto.news/bitcoin-cannot-activate-any-soft-forks-for-now/ |
| 48 | April 2026: Sztorc announced eCash, a hard fork copying Bitcoin's ledger with drivechains on; holders get matching balances | ✅ | CoinDesk, 2026-04-27; ecash.com ("ordinary addresses holding BTC at the fork block receive matching ECX balances"). https://www.coindesk.com/tech/2026/04/27/a-long-time-developer-wants-to-fork-bitcoin-and-reassign-satoshi-coins-the-community-is-calling-it-a-theft |
| 49 | "According to CoinDesk," a share of the new chain's equivalent of Satoshi's coins was to be assigned to early backers | ⚠️ attributed; the mechanism was unclear even in the report ("fewer than half" of the Satoshi-equivalent coins). The script does not repeat critics' harsher words | CoinDesk, 2026-04-27 (as above). ecash.com mentions "special treatment of designated early mining outputs" without figures. **Check the final treatment before publishing** |
| 50 | First pencilled in for block 964,000, in August | ✅ | CoinDesk, 2026-04-27. Block 964,000 was mined 2026-08-25 (mempool.space) |
| 51 | The split came at Bitcoin block 973,728, mined October 29th, 2026 | ✅ | ecash.com (mainnet at block 973,728); mempool.space block 973,728, timestamp 2026-10-29 19:14:58 UTC, hash 0000…2e2c11 |
| 52 | "LayerTwo Labs says" five sidechains were available at launch | ⚠️ the company's own claim, attributed | LayerTwo Labs release as carried by KuCoin News and others (BitNames, BitAssets, Thunder, Truthcoin, zSide) |
| 53 | Within a week, "by one press count," just under one exahash per second | ⚠️ single press source, attributed | news.bitcoin.com (via cryptonews.net), 2026-11-05: about 943 PH/s as of Nov 4. No price is narrated |
| 54 | Bitcoin has about a thousand exahashes per second | [DATA] | mempool.space /api/v1/mining/hashrate/3d: 1,003 EH/s |
| 55 | 2015 post: with sidechains "all hard forks can become soft forks" | ✅ exact words | truthcoin.info, 24 Nov 2015, first paragraph |
| 56 | Liquid's federation holds about 3,400 bitcoin | [DATA] | liquid.network /api/v1/liquid/pegs: 3,433.08 L-BTC |
| 57 | Rootstock went live in January 2018 | ✅ | rootstock.io blog (Bamboo mainnet, January 2018); press |
| 58 | "By Rootstock's own report," pools with about 84% of Bitcoin's hash rate merge-mine it | ⚠️ the project's own figure, attributed | Rootstock x Bitcoin Merged Mining Insights Report Q2 2026 (2026-08-27): 83.96%. https://rootstock.io/blog/rootstock-x-bitcoin-merged-mining-insights-report-q2-2026/ |
| 59 | Rootstock's bridge is still signed by a federation | ✅ | rootstock.io, PowPeg composition-change posts (2025): a fixed signer set of hardware devices operated by named members |
| 60 | Rootstock carries about 1,050 bitcoin | [DATA] derived | Rootstock public node (public-node.rsk.co), block 9,454,500: 21,000,000 minus the bridge contract's balance = 1,045.9 RBTC in circulation |
| 61 | sBTC opened for deposits in December 2024 behind 15 signers | ✅ | stacks.co, "The sBTC Mainnet Release is Live with Bitcoin Deposits" (2024-12-17); Stacks docs sBTC FAQ. https://www.stacks.co/blog/bitcoin-deposits-live |
| 62 | sBTC: about 2,500 bitcoin | [DATA] | DefiLlama, "Stacks sBTC": $149.5M ÷ $59,985 = 2,492 BTC |
| 63 | BitVM published by Robin Linus in October 2023; replaces "trust most of the signers" with "one honest party watching" | ✅ (the security model is summarised in plain words) | bitvm.org, "BitVM: Compute Anything on Bitcoin" (first released 9 Oct 2023; the PDF now on the site is a 12 Dec 2023 revision); HIO154 |
| 64 | January 2026: Citrea opened on Bitcoin's main network with a BitVM-based bridge | ✅ | The Block, "ZK-powered Bitcoin Layer 2 Citrea launches mainnet" (2026-01-27); Citrea blog, "Citrea Mainnet Is Live". https://www.blog.citrea.xyz/citrea-mainnet-is-live |
| 65 | Citrea's applications hold about $7 million | [DATA] | DefiLlama chain TVL, Citrea: $7.3M |
| 66 | Peaks "by DefiLlama's count": Merlin $529M (May 2024), Bitlayer $407M (Dec 2024), Core just over $1B (Dec 2024) | ⚠️ one data provider, attributed | DefiLlama /v2/historicalChainTvl: Merlin $529.1M on 2024-05-04; Bitlayer $406.9M on 2024-12-16; CORE $1.013B on 2024-12-06 |
| 67 | Now: Merlin about $7M; Bitlayer and Core under half a million each | [DATA] ⚠️ same provider | DefiLlama /v2/chains: Merlin $7.2M, Bitlayer $0.40M, CORE $0.35M |
| 68 | Wrapped Bitcoin launched January 2019; custodial | ✅ | BitGo, "WBTC now live on Ethereum" (2019-01-31; live on mainnet Jan 30). https://www.bitgo.com/newsroom/press-releases/wbtc-now-live-on-ethereum |
| 69 | WBTC about 117,000 bitcoin | [DATA] | DefiLlama, WBTC: $7.03B ÷ $59,985 = 117,200 BTC |
| 70 | Coinbase's cbBTC launched September 2024; about 107,000 bitcoin | ✅ month only (the Coinbase page carries a September 2024 date; the day is not narrated) · [DATA] | https://www.coinbase.com/blog/coinbase-wrapped-btc-cbbtc-is-now-live · CoinGecko market cap $6.42B ÷ $59,985 = 107,000 BTC |
| 71 | WBTC + cbBTC more than $13 billion; Liquid + Rootstock + sBTC about $420 million; roughly thirty to one | [DATA] derived | $7.03B + $6.42B = $13.45B; (3,433 + 1,046 + 2,492) BTC × $59,985 = $418M; ratio 32 |
| 72 | Chart only: BTCB (Binance) $4.1B | [DATA] | DefiLlama, "Binance Bitcoin": $4.08B |
| 73 | Bitcoin fees averaged about $172,000 a day over the last seven days | [DATA] | DefiLlama fees overview: Bitcoin 7-day total $1,206,768 |
| 74 | Over the most recent 144 blocks, fees were under 1% of miner revenue | [DATA] | mempool.space /api/v1/mining/reward-stats/144, blocks 977,958–978,101: 3.24 BTC of 453.24 BTC = 0.72% |
| 75 | Eleven Bitcoin sidechains and L2s tracked by DefiLlama: under $4,000 a day combined | [DATA] ⚠️ "eleven" is this script's own list, named in the [DATA] note | DefiLlama fees overview, 7-day totals: Rootstock $6,563; Stacks $4,732; Bitlayer $14,042; BOB $970; CORE $254; Hemi $118; Mezo $116; Merlin $70; BSquared $70; Citrea $61; GOAT $3 = $26,999, or $3,857 a day. Liquid and Lightning are not in that dataset |
| 76 | Ethereum fees now about $211,000 a day (7-day average) | [DATA] | DefiLlama: Ethereum 7-day total $1,478,492 |
| 77 | Sztorc: most transactions were by then USDT on Tron, "enough decentralization for like a huge market segment" | ✅ transcript | HIO158 @ 50:48 |
| 78 | Tron's fees about $667,000 a day, nearly four times Bitcoin's | [DATA] | DefiLlama: Tron 7-day total $4,672,061 → $667k a day; ÷ $172k = 3.9 |
| 79 | A host, asked after the interview about building on drivechains: "Well, they don't exist." | ✅ exact transcript words. Speaker not named in the script | HIO158 @ 84:25 |
| 80 | "Something has to pay Bitcoin's miners"; "on the evidence so far" second layers do not | ⚠️ a judgement, hedged; rests on rows 73–75 | — |
| ✂️ | Cut: "256 sidechain slots" (not found stated in the current BIP text) | ✂️ | — |
| ✂️ | Cut: LayerTwo Labs' December 2022 funding round (not verified) | ✂️ | — |
| ✂️ | Cut: ECX price and market value (single press source, volatile, and the series gives no price talk) | ✂️ | — |
| ✂️ | Cut: "the 2023 mailing-list fights". The 2023 argument was found on GitHub (PR 28311), in Peter Todd's essay and on social media, not in a dated 2023 bitcoin-dev thread about BIP 300. The script says so only by where it places the argument | ✂️ lead not substantiated | BIP 300 header (2017 thread); PR 28311 |
| ☐ | Speaker names on all eight clips, confirmed by ear (clip 7 especially) | still open | — |
| ☐ | Recording date of the HIO158 interview (row 20) | still open | ask the hosts |

### Live data (retrieved 2026-11-29 ~17:55–18:10 UTC; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| Bitcoin price | $59,985 | api.coingecko.com/api/v3/simple/price?ids=bitcoin,wrapped-bitcoin,coinbase-wrapped-btc |
| Bitcoin block height | 978,102 | mempool.space/api/blocks/tip/height |
| Bitcoin hash rate | 1,003 EH/s | mempool.space/api/v1/mining/hashrate/3d |
| Fees, last 144 blocks (977,958–978,101) | 3.24 BTC of 453.24 BTC total reward (0.72%) | mempool.space/api/v1/mining/reward-stats/144 |
| Bitcoin fees | 24h $158,538 · 7d $1,206,768 · 30d $6,073,260 | api.llama.fi/overview/fees?dataType=dailyFees |
| Ethereum fees | 24h $147,150 · 7d $1,478,492 | same |
| Tron fees | 24h $501,183 · 7d $4,672,061 | same |
| Bitcoin sidechain / L2 fees, 7d | Rootstock $6,563 · Stacks $4,732 · Bitlayer $14,042 · BOB $970 · CORE $254 · Hemi $118 · Mezo $116 · Merlin $70 · BSquared $70 · Citrea $61 · GOAT $3 | same |
| October 2023 daily fee averages | Bitcoin $678,358 · Ethereum $3,077,474 | api.llama.fi/summary/fees/bitcoin and /ethereum (dailyFees) |
| Liquid L-BTC | 3,433.08 (Liquid block 4,166,756) | liquid.network/api/v1/liquid/pegs |
| Rootstock RBTC in circulation | 1,045.9 (block 9,454,500) | eth_getBalance of bridge 0x…1000006 at public-node.rsk.co |
| Stacks sBTC | $149.5M | api.llama.fi/protocols ("Stacks sBTC") |
| WBTC · cbBTC · BTCB | $7.03B · $6.42B · $4.08B | api.llama.fi/protocols; CoinGecko market cap for cbBTC |
| Chain TVL now | Rootstock $48.1M · Stacks $47.7M · Citrea $7.3M · Merlin $7.2M · BOB $4.3M · Bitlayer $0.40M · CORE $0.35M | api.llama.fi/v2/chains |
| Chain TVL peaks | Merlin $529.1M (2024-05-04) · Bitlayer $406.9M (2024-12-16) · CORE $1.013B (2024-12-06) | api.llama.fi/v2/historicalChainTvl/<chain> |
| Block 973,728 | 2026-10-29 19:14:58 UTC | mempool.space/api/block/<hash> |

## B. Clip cut sheet

Timestamps are the Whisper segment start holding the first words of the quote; the quote may begin mid-segment. Audio comes from the `audioUrl` in each episode page.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | HIO158 (2024-03-08) | 18:38 | Paul Sztorc | "the winning L2 out of them all" | ~26 s |
| 2 | HIO158 | 37:39 | Paul Sztorc | "they're all in one UTXO" | ~31 s |
| 3 | HIO158 | 40:14 | Paul Sztorc | "the miners can take all of the money" | ~28 s |
| 4a | HIO158 | 42:37 | Paul Sztorc | "all the fees go to the L1 miners" | ~16 s |
| 4b | HIO158 | 43:36 | Paul Sztorc | "grow to a planetary scale" | ~12 s |
| 5 | HIO154 (2024-01-11) | 19:18 | Robin Linus | "at the end of the day, you trust the miners" | ~26 s |
| 6 | HIO51 (2019-07-04) | 45:28 | Andrew Poelstra | "It's a federated side chain" | ~20 s |
| 7 | TBP48 (2016-03-28) | 55:41 | TBP host (not identified) | "I don't think rootstock is decentralized" | ~15 s |
| 8 | HIO158 | 57:34 | Paul Sztorc | "a sort of stalemate in Bitcoin Core" | ~35 s |

Total about 3:29.

## C. Show notes (paste into Spotify / YouTube description)

**Drivechains & Bitcoin L2s | Then / Now, from The Bitcoin Podcast archive**

In November 2015 Paul Sztorc proposed Drivechain: sidechains joined to Bitcoin, with the coins held in an escrow that miners control. Eleven years later the proposal, BIP 300, is still marked Draft. This episode runs it as a planning hearing. The applicant's case in his own words from Hashing It Out in 2024; three objections from the floor (the miners hold the keys, it changes what miners are for, just use a federation), with Robin Linus, Andrew Poelstra, Peter Todd's 2023 essay and a TBP host from 2016; the vote that never came, from a closed Bitcoin Core pull request to a separate hard fork in October 2026; and a site visit to what was built next door without permission: Liquid, Rootstock, Stacks, BitVM, the 2024 wave of "Bitcoin layer twos" and wrapped bitcoin, each with its measured size today. It closes by checking the applicant's fee forecast against the numbers.

**Chapters**
00:00 Clerk's Notice: Application 300
02:00 Item One: The Plans
04:25 Item Two: The Escrow
07:15 First Objection: The Miners Hold the Keys
09:10 Second Objection: What Miners Are For
10:55 Third Objection: Just Use a Federation
13:15 The Vote That Never Came
16:20 Site Visit: The Neighbouring Plots
19:05 The Applicant's Forecast
21:05 The Minute of the Hearing

**Archive episodes quoted**
- Hashing It Out #158: Paul Sztorc of LayerTwo Labs, Drivechains, Scaling Bitcoin without Compromise (March 2024) https://thebitcoinpodcast.com/episodes/hio/158-paul-sztorc-of-layertwo-labs-drivechains-scaling
- Hashing It Out #154: Robin Linus of ZeroSync and BitVM (January 2024) https://thebitcoinpodcast.com/episodes/hio/154-robin-linus-of-zerosync-bitvmorg-pioneering-proof
- Hashing It Out #51: Blockstream, Andrew Poelstra (July 2019) https://thebitcoinpodcast.com/episodes/hio/051-blockstream-andrew-poelstra
- The Bitcoin Podcast #48: Inertia, My Friend! (March 2016) https://thebitcoinpodcast.com/episodes/tbp/047-tbp48-inertia-my-friend
- Referred to: The Bitcoin Podcast #148: Controversial Persona, with Samson Mow (August 2017) https://thebitcoinpodcast.com/episodes/tbp/203-tbp148-controversial-persona

**Sources**
- Paul Sztorc, "Drivechain - The Simple Two Way Peg" (2015-11-24): https://www.truthcoin.info/blog/drivechain/
- BIP 300, Hashrate Escrows (assigned 2017-08-14): https://github.com/bitcoin/bips/blob/master/bip-0300.mediawiki
- BIP 301, Blind Merged Mining (assigned 2019-07-23): https://github.com/bitcoin/bips/blob/master/bip-0301.mediawiki
- Back et al., "Enabling Blockchain Innovations with Pegged Sidechains" (2014-10-22): https://blockstream.com/sidechains.pdf
- Peter Todd, "Drivechains: A Detailed Analysis" (2023-10-13): https://petertodd.org/2023/drivechains
- Bitcoin Core pull request #28311, "[WIP] BIP300 (Drivechains) consensus-level logic" (opened 2023-08-22, closed 2024-03-06): https://github.com/bitcoin/bitcoin/pull/28311
- LayerTwo Labs, bip300301_enforcer (repository created 2024-06-06): https://github.com/LayerTwo-Labs/bip300301_enforcer
- crypto.news, "Bitcoin cannot activate any soft forks for now" (Sept 2026): https://crypto.news/bitcoin-cannot-activate-any-soft-forks-for-now/
- CoinDesk, on the eCash hard fork proposal (2026-04-27): https://www.coindesk.com/tech/2026/04/27/a-long-time-developer-wants-to-fork-bitcoin-and-reassign-satoshi-coins-the-community-is-calling-it-a-theft
- eCash project site and FAQ: https://ecash.com/
- news.bitcoin.com, on the eCash chain's first week (2026-11-05), via https://cryptonews.net/news/market/33704819/
- Blockstream, "The Launch of the Liquid Network" (2018-10-10): https://blog.blockstream.com/en-liquid-launch/
- Rootstock, "Rootstock x Bitcoin Merged Mining Insights Report Q2 2026" (2026-08-27): https://rootstock.io/blog/rootstock-x-bitcoin-merged-mining-insights-report-q2-2026/
- Stacks, "The sBTC Mainnet Release is Live with Bitcoin Deposits" (2024-12-17): https://www.stacks.co/blog/bitcoin-deposits-live
- Robin Linus, "BitVM: Compute Anything on Bitcoin" (Oct 2023): https://bitvm.org/
- The Block, "ZK-powered Bitcoin Layer 2 Citrea launches mainnet" (2026-01-27): https://www.theblock.co/post/387140/zk-powered-bitcoin-layer-2-citrea-launches-mainnet
- BitGo, "WBTC now live on Ethereum" (2019-01-31): https://www.bitgo.com/newsroom/press-releases/wbtc-now-live-on-ethereum
- Coinbase, "Coinbase Wrapped BTC (cbBTC) is now live" (Sept 2024): https://www.coinbase.com/blog/coinbase-wrapped-btc-cbbtc-is-now-live
- DefiLlama API (fees by chain, chain TVL and history, protocol sizes; retrieved 2026-11-29 UTC): https://defillama.com
- mempool.space API and block pages (retrieved 2026-11-29 UTC): https://mempool.space
- liquid.network API (L-BTC in circulation, retrieved 2026-11-29 UTC): https://liquid.network
- Rootstock public node (bridge balance, retrieved 2026-11-29 UTC): https://public-node.rsk.co
- CoinGecko API (prices and market caps, retrieved 2026-11-29 UTC): https://www.coingecko.com

**Footage credits**
- Hoover Dam Bypass Bridge construction, time-lapse video, Federal Highway Administration, Wikimedia Commons, CC BY 2.0
- Screenshots of public pages and code: thebitcoinpodcast.com, truthcoin.info, petertodd.org, github.com (bitcoin/bitcoin, bitcoin/bips, LayerTwo-Labs), blog.blockstream.com, ecash.com, mempool.space, liquid.network, rootstock.io, stacks.co, defillama.com

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
