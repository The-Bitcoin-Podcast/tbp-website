# Episode 6: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (EIP texts, the Ethereum research forum, project blogs and docs, ETHBEAT's project pages and API, DefiLlama's API, an Ethereum RPC node), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
ETHBEAT is the site known as L2BEAT until November 4, 2026; `l2beat.com` now redirects to `ethbeat.org`. Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | A rollup runs transactions elsewhere and posts the data to Ethereum; optimistic = assumed valid, challenged with a fraud proof inside a window; ZK = every batch carries a validity proof | ✅ | John Adler on HIO #67 (28:38–30:53, 37:49–39:40); Jordi Baylina on HIO #151 (15:19–17:35); ethereum.org rollup docs |
| 2 | HIO #67 came out in November 2019; host Corey Petty; guest John Adler, "then a researcher at ConsenSys" | ✅ ✏️ the archive page is dated 2020-08-22 (a catalogue date); the release date is 2019-11-21 | Everand listing "Hashing It Out #67 – Optimistic Rollups – John Adler", released Nov 21, 2019; internal evidence in the transcript (Devcon just past, Black Friday deals, "I created … back in June, they released theirs in August"); episode page description |
| 3 | "That June, Adler had posted a design … 'Minimal Viable Merged Consensus'" | ✅ primary | ethresear.ch topic 5617, created 2019-06-15 by `adlerjohn`. https://ethresear.ch/t/minimal-viable-merged-consensus/5617 |
| 4 | "By the end of that summer it had the name that stuck: the optimistic rollup" | ⚠️ timing rests on Adler's own account on the tape ("I think it was back in June, they released theirs in August"); the script names no author for the name and takes no side on who was first | HIO #67 @ 39:14–39:40 |
| 5 | Clip 1 (two cuts): "first practical design"; "exotic new crypto magic … trusted setup … extremely expensive computers" | ✅ exact transcript words | HIO #67 @ 20:39 and 28:11 |
| 6 | HIO #151, November 2023; Jordi Baylina "led the team behind Polygon zkEVM, a ZK rollup then seven months old"; he "wrote Circom" | ✅ | Episode page (2023-11-08); transcript @ 1:20–2:46 ("I wrote Circom and Snark.js … we have been building the Polygon ZKVM"); Polygon zkEVM Mainnet Beta launched 2023-03-27 (row 14) |
| 7 | Clip 2: a validity proof means "you don't have to run the program again" | ✅ exact transcript words | HIO #151 @ 15:19 |
| 8 | Ten-point scoring: 10 to the winner of a round, 9 to the loser, 10–10 for an even round; a point can be deducted from both; "split draw" is a real result (one card each way, one even) | ✅ | Association of Boxing Commissions unified rules; standard usage |
| 9 | "In December 2019, within weeks of that interview, the exchange protocol Loopring went live on Ethereum, checked by ZK proofs" | ✅ (Loopring's own "first", not repeated in the script) | Loopring, "Loopring Deployed Protocol 3.0 on Ethereum" (Dec 2019); Loopring bi-weekly update 2019-12-01 |
| 10 | "On June 18th, 2020, Matter Labs launched zkSync. It could move tokens, and little else." | ✅ ✏️ softened from "nothing else" (deposits and withdrawals also worked) | The Block, 2020-06-18: "the main functionality available via zkSync is token transfer" |
| 11 | Buterin on the show in 2020: "ZK roll-ups, huge progress. We have two of them on mainnet" and optimistic rollups "can support full smart contracts" | ✅ exact transcript words. ⚠️ year: the archive page is dated 2020-08-24 (catalogue date); the tape mentions the "polynomial commitment revolution … September last year", which puts it in 2020. The script does not say which two | HIO "Ethereum Founder Vitalik Buterin" (hio/086-…) @ 39:16 |
| 12 | "The first optimistic rollup arrived on December 31st, 2020. It was called Fuel, and it came from Adler's own camp. It, too, was built for payments." | ✅ | ETHBEAT, Fuel v1 milestone "Fuel v1 is live on Mainnet" 2020-12-31, "First trustless Optimistic Rollup is live on Mainnet"; Fuel docs; Adler on HIO #67 @ 78:19 ("I'm involved with Fuel Labs … specifically targeting payments") |
| 13 | Optimism soft-launched January 2021; Arbitrum One opened to everyone August 31, 2021 | ✅ | ETHBEAT OP Mainnet milestones (2021-01-16 "Mainnet Soft Launch"); ETHBEAT Arbitrum One (2021-08-31 "Mainnet for everyone"); The Block 2021-08-31 |
| 14 | ZKsync Era opened March 24, 2023; Polygon zkEVM March 27, 2023, Buterin sending the first transaction; "nearly nineteen months behind Arbitrum" | ✅ (Aug 31, 2021 → Mar 24, 2023 = 18 months 24 days) | The Block 2023-03-24; CoinDesk 2023-03-27; ETHBEAT milestones |
| 15 | Round 1 scored 10–10 | editorial verdict, stated as such | rows 9–14 |
| 16 | Clip 3: Adler, "you can't do a fraud proof of EVM inside the EVM … Hopefully not." | ✅ exact transcript words | HIO #67 @ 68:26 |
| 17 | "In 2020, Optimism's Karl Floersch described that very design on the same show, a fraud proof that executes a full EVM step on layer one" | ✅ paraphrase of "we have a fraud proof that executes a full … EVM state transition function" and "actually play that transaction on L1". Release date 2020-07-30 per Everand; archive page dated 2020-08-24 | HIO #89 @ 21:56–22:30 |
| 18 | "In November 2021, Optimism tore it out." | ✅ | ETHBEAT OP Mainnet, 2021-11-12: "OVM 2.0 upgrade … the OVM fraud-proof system was removed" |
| 19 | Floersch later told CoinDesk, "We made a fatal error." | ✅ | CoinDesk, "Optimism Finally Starts Testing 'Fault Proofs' at Heart of Design – and of Criticism" (2024-03-19) |
| 20 | "For the next two years and seven months, the chain with 'optimism' in its name had no fraud proofs at all. Its users were trusting the operator." | ✅ (2021-11-12 → 2024-06-10) | ETHBEAT OP Mainnet milestones; Optimism blog 2024-06-10 |
| 21 | Permissionless proofs live June 10, 2024; "two months later they were switched off for twenty-six days, after audits found bugs" | ✅ | Optimism, "Permissionless Fault Proofs and Stage 1 Arrive to the OP Stack" (2024-06-10); ETHBEAT incident 2024-08-16 "Fallback to permissioned proposals for 26 days"; The Block (Aug 2024) |
| 22 | Arbitrum used an interactive challenge game; only an approved list of validators could use it "until an upgrade called BoLD, in February 2025" | ✅ ✏️ day removed: The Block reports the mainnet release on 2025-02-12, ETHBEAT logs 2025-02-15 | Arbitrum docs, "A gentle introduction: BoLD"; The Block 2025-02-12; ETHBEAT |
| 23 | "A ZK rollup cannot post a batch without a proof." | ✅ by design; ⚠️ note Polygon zkEVM stopped validating full state in Dec 2025 (row 52), which is why ETHBEAT moved it out of the rollup category | Baylina on HIO #151; ETHBEAT state-validation definitions |
| 24 | ETHBEAT "known until this month as L2BEAT"; grades Stage 0 to Stage 2 | ✅ rename announced 2026-11-04 | Crypto Briefing and RootData (2026-11-04); ethbeat.org title "ETHBEAT (formerly L2BEAT)" |
| 25 | "twelve of the fourteen ZK rollups it lists sit at Stage 0" | [DATA] ✅ | ETHBEAT summary API 2026-11-29: ZK rollups 12 × Stage 0, 1 × Stage 1 (Starknet), 1 × Stage 2 (Aztec v6); optimistic 2 / 5 / 2 |
| 26 | "On July 30th, 2025, ZKsync Era paused its own proof system by hand, over a vulnerability." | ✅ | ETHBEAT ZKsync Era incident 2025-07-30 |
| 27 | Round 2 scored 10–9 to ZK | editorial verdict; the narration also states the counter-evidence (Stage 0 ratings, the pause) | rows 16–26 |
| 28 | Clip 4: EIP-2242, "post data"; "created August 16th, 2019, status 'Stagnant'. It was never adopted." | ✅ primary | https://eips.ethereum.org/EIPS/eip-2242 (author John Adler, created 2019-08-16, status Stagnant) |
| 29 | "With it, Adler said, payments could reach about 2,000 transactions a second." | ✅ his estimate, attributed | HIO #67 @ 74:40–75:08 ("with the post data and so on … about 2,000 transactions per second … just for simple payments") |
| 30 | EIP-4844 "written in 2022 by Buterin and six co-authors" gave rollups blobs: "data Ethereum stores but never executes" | ✅ primary (seven authors; created 2022-02-25; status Final) | https://eips.ethereum.org/EIPS/eip-4844 |
| 31 | Clip 5: Baylina, "100 times more capacity and faster than Ethereum"; "He named the piece: EIP-4844" | ✅ exact transcript words; the clip stops before Whisper's garbled "EAP4844 and tank sharding" | HIO #151 @ 40:20–40:50 |
| 32 | EIP-4844 shipped March 13, 2024, in Dencun | ✅ | ethereum.org; The Block 2024-03-14 |
| 33 | Base median fee from about 50 cents to about a tenth of a cent; Starknet average swap from more than $6.80 to 4 cents | ✅ attributed ("on The Block's reading of Dune data"); Starknet figure is Argent's, via the same article | The Block, "Ethereum Layer 2s show a dramatic drop in transaction fees after Dencun" (2024-03-14) |
| 34 | "On the day Adler's interview came out, Ethereum handled about nine transactions a second." | ✅ 762,896 transactions on 2019-11-21 = 8.8/s | ETHBEAT activity API, Ethereum, range=max |
| 35 | "As we record, Ethereum itself averages about 23, and Base alone about 102." | [DATA] ✅ 30 days to 2026-11-28: Ethereum 22.6 tx/s (1.95M/day), Base 102.5 tx/s (8.86M/day) | ETHBEAT activity API |
| 36 | Lighter, "built to run a single trading exchange, averages about 2,100 operations a second, some ninety times Ethereum" | [DATA] ✅ 2,103/s over the same 30 days (≈93×). ⚠️ these are exchange operations on an app-specific rollup, which the script says | ETHBEAT activity API and Lighter project page (ZK rollup, Stage 0; public mainnet 2025-10-02) |
| 37 | "On the day he spoke, Polygon zkEVM carried about 59,000 transactions. Ethereum carried more than a million." | ✅ 2023-11-08: 59,277 vs 1,066,274. zkEVM's busiest day ever: 122,136 (2023-08-04) | ETHBEAT activity API, range=max |
| 38 | Round 3 scored 10–10 | editorial verdict | rows 28–37 |
| 39 | Adler "used two weeks as his example"; Floersch: the period "is like a week", from three days of congestion, doubled, plus one | ✅ exact words "is like a week"; "It's been DOS for three days … multiply that by two and add a day" | HIO #67 @ 39:40, 49:05; HIO #89 @ 31:37–32:06 |
| 40 | Arbitrum One: challenge period six days eight hours. OP Mainnet: seven days "in two halves" | [DATA] ✅ ("6d 8h"; 3d 12h challenge + 3d 12h execution delay) | ETHBEAT Arbitrum One and OP Mainnet pages, 2026-11-29 |
| 41 | "ZKsync Era adds a safety delay of about a day. Mantle runs twelve hours." | [DATA] ✅ ("1d execution delay"; Mantle delay changed from 7 days to 12 hours on 2025-09-24) | ETHBEAT ZKsync Era and Mantle pages |
| 42 | Clip 6: Adler on liquidity providers and instant withdrawals | ✅ exact transcript words | HIO #67 @ 49:05–49:30 |
| 43 | "Bridges such as Across pay you out of their own pocket, by their own account in a minute or two, then sit through the window themselves and keep a fee." | ✅ attributed to Across | Across, "How Is Across Protocol So Fast?" (1–2 minutes; relayers front funds; LPs wait out the challenge period) |
| 44 | "The workaround Adler described in 2019 is now a standard way out of an optimistic rollup." | ⚠️ ✏️ softened from "how most people leave"; no share-of-withdrawals figure was found | Across, Hop and similar bridges; row 43 |
| 45 | Round 4 scored 10–9 to ZK | editorial verdict | rows 39–44 |
| 46 | Clip 7: Adler, "I wanted something that was both permissionless and trustless and scalable." | ✅ exact transcript words | HIO #67 @ 3:10 |
| 47 | The Optimism team in July 2021: the sequencer "which is currently run by Optimism"; "you only have one sequencer at a time" | ✅ exact transcript words; attributed to "the Optimism team" because the speaker is Ben Jones or John Marlin (confirm by ear) | HIO #105 (2021-07-08) @ 18:10 and 21:18 |
| 48 | ETHBEAT's Base page describes a "single Sequencer actor"; "Coinbase, which built Base, runs it"; Base is "the biggest rollup there is" | ✅ quote from ETHBEAT; Base is Coinbase's chain; biggest by value secured (row 55) | ETHBEAT Base page; The Block 2025-08-05 (Base's post-mortem) |
| 49 | August 5, 2025: sequencer handoff failed; no blocks for thirty-three minutes | ✅ | The Block, "Base network says sequencer handoff failure caused 33-minute mainnet outage"; Cointelegraph; ETHBEAT incident 2025-08-05 |
| 50 | "ZKsync Era's operators are permissioned too. And in March 2024, a bug stalled Baylina's own Polygon zkEVM for thirteen hours." | ✅ per ETHBEAT (logged 2024-03-25, "stalled the chain for 13 hours"; press at the time reported 10+ hours from 2024-03-23, so the script gives the month only) | ETHBEAT ZKsync Era and Polygon zkEVM pages |
| 51 | Forced transactions through Ethereum: "from twelve hours to a day" | [DATA] ✅ Base and OP Mainnet up to 12 h, Arbitrum One up to 1 d | ETHBEAT summary API, "Sequencer Failure" |
| 52 | "ETHBEAT rates three rollups at Stage 2 … Together they hold about 85,000 dollars." | [DATA] ✅ Aztec Network v6 $83,843; Cartesi PRT Honeypot v2 $985; Facet $87 | ETHBEAT summary API 2026-11-29 |
| 53 | Round 5 scored 9–9 | editorial verdict | rows 46–52 |
| 54 | "24.3 billion dollars secured by optimistic rollups. ZK rollups hold 2.6 billion." | [DATA] ✅ sum of ETHBEAT's "Optimistic Rollup" and "ZK Rollup" categories. ETHBEAT's headline total ($34.9B) also counts chains it files under "Other" | ETHBEAT summary API 2026-11-29 16:00 UTC |
| 55 | Base 13.7 billion; Arbitrum One about 8.4 billion | [DATA] ✅ $13.71B; $8.35B | same |
| 56 | Mantle: biggest chain on the ZK side, about 950 million; runs on optimistic-rollup software; switched to validity proofs September 2025 | [DATA] ✅ $946M; OP Stack; 2025-09-16 "Mantle upgrades to OP Succinct, integrating ZK proofs for state validation" | ETHBEAT Mantle page |
| 57 | August 2021: Polygon bought Hermez "in a deal worth about 250 million dollars" | ✅ 250 million MATIC | The Block 2021-08-13; CoinDesk 2021-08-13 |
| 58 | Polygon zkEVM "peaked at about 185 million dollars in March 2024. That same day, Arbitrum One held more than 19 billion." | ✅ $184.8M on 2024-03-14; Arbitrum One $19.6B | ETHBEAT TVS API, range=max |
| 59 | June 11, 2025: Polygon Labs announced the shutdown; "We own that we fell short in several ways" | ✅ primary | Polygon forum, "Sunsetting Polygon zkEVM Mainnet Beta in 2026" (Marc Boiron, 2025-06-11) |
| 60 | "A week later, Baylina left with seven developers to build a new prover, called ZisK." | ✅ (2025-06-18; he said he would stay on as an adviser to Polygon, which the script leaves out for length) | Cointelegraph and Forklog (June 2025), quoting Baylina's post |
| 61 | "In July 2026, the sequencer was switched off." | ✅ ✏️ month only: the forum set July 1, Polygon's page says "As of July 3, 2026" | polygon.technology/polygon-zkevm; Polygon forum "Mainnet Beta Sunset: Claim Your Funds" |
| 62 | "About seven and a half million dollars is still inside, and owners have until the end of 2027 to claim it." | [DATA] ✅ $7.47M; claims interface to 2027-12-31 (self-custodied wallets only; funds in contracts are not covered) | ETHBEAT TVS API; polygon.technology/polygon-zkevm |
| 63 | "Fuel's current network holds about 14 million dollars, and ETHBEAT no longer files it under rollups." | [DATA] ✅ Fuel Ignition $13.6M, category "Other" (peak $416M, 2024-12-17) | ETHBEAT summary and TVS API |
| 64 | LazyLedger "launched in 2023 as Celestia" | ✅ renamed 2021; mainnet beta 2023-10-31 | Celestia blog, "LazyLedger is now Celestia"; The Block 2023-10-31; Adler on HIO #67 @ 78:19 |
| 65 | Round 6 scored 10–8 to optimistic ("nine dollars to one") | editorial verdict; 24.32 ÷ 2.60 = 9.4 | rows 54–63 |
| 66 | "In 2020, with not one general-purpose rollup live, Karl Floersch put the question on the show himself" + Clip 8 | ✅ exact transcript words; HIO #89 released 2020-07-30, before Optimism's January 2021 soft launch | HIO #89 @ 50:36–51:01 |
| 67 | Ethereum fees: 9.9 billion in 2021, about 2.5 billion in 2024, 523 million in 2025, 158 million in 2026 "with a month to go" | [DATA] ✅ $9.91B; $2.47B; $523.2M; $157.8M (Jan 1 – Nov 28, 2026) | DefiLlama fees API, `summary/fees/ethereum?dataType=dailyFees` |
| 68 | March 2024: 605 million; last thirty days: 13.6 million; Base 2.9 million | [DATA] ✅ $605.2M; $13.58M; $2.90M | DefiLlama fees API, Ethereum and Base |
| 69 | "In 2025, Ethereum doubled the room in its blocks, from 30 million gas to 60 million." | ✅ 30M at the start of 2025; 60M reached late November 2025; still 60M at block 26,522,550 | The Block 2025-11-27; Ethereum RPC `eth_getBlockByNumber` 2026-11-29 |
| 70 | "the base fee sits near five hundredths of a gwei, and a plain transfer on the main chain costs a fraction of a cent" | [DATA] ✅ median 0.046 gwei over 7,168 blocks; 21,000 gas × 0.046 gwei × $1,660 ≈ $0.002 (base fee only, before any tip) | Ethereum RPC `eth_feeHistory` (publicnode), 2026-11-29 17:56 UTC; ETH price from ETHBEAT |
| 71 | The narration says fees fell with rollups but does not claim rollups are the only cause | ⚠️ deliberate: the gas-limit increase and lower demand also matter, and the script says the house "cut its own prices" | rows 67–70 |
| 72 | Floersch: security "massively overfunded"; one day it "might be underfunded" | ✅ exact transcript words | HIO #89 @ 53:13 |
| 73 | Final card 57–57 | ✅ arithmetic: optimistic 10+9+10+9+9+10; ZK 10+10+10+10+9+8 | rounds 1–6 |
| 74 | May 26, 2026: Base's proposals are backed by secure hardware, a ZK proof, or both; with both, the wait drops to one day | ✅ ETHBEAT dates the multiproof activation 2026-05-26 (one secondary source says May 28); one proof = 5 days, both = 1 day | ETHBEAT Base page; Base docs, "Azul: Proofs"; Succinct blog |
| 75 | ETHBEAT still files Base as an optimistic rollup; state validation reads "fraud proofs, ZK" | [DATA] ✅ "Fraud proofs (1R, ZK)" | ETHBEAT summary API 2026-11-29 |
| 76 | December 2025: proving an Ethereum block fell "from sixteen minutes to sixteen seconds"; 99% of blocks under ten seconds; the plan is to bring the proofs to Ethereum itself | ✅ primary. ⚠️ these are benchmarks on target hardware, not yet part of Ethereum's consensus; the script says "could be proved" and "its plan" | Ethereum Foundation blog, "Shipping an L1 zkEVM #2: The Security Foundations" (2025-12-18) |
| 77 | February 3, 2026, Buterin: "the original vision of L2s and their role in Ethereum no longer makes sense, and we need a new path"; L2s decentralized far more slowly, the main chain scaled | ✅ quoted from The Block's report of his X post | The Block, 2026-02-03 |
| 78 | Summary lines on Adler and Baylina | editorial, each clause backed by rows above (13–14; 22; 43; 47–53 / 76; 59–61) | — |
| — | Who coined "optimistic rollup" and who published first (Adler vs. Plasma Group) | ✂️ not adjudicated; Adler's own claim on the tape ("when I created Optimistic Roll-Ups") is not repeated | — |
| — | Adler's remark that Matic and OmiseGO "don't understand" Plasma's limits | ✂️ cut: opinion about named teams, not checkable | HIO #67 @ 12:40 |
| — | "No fraud proof has ever been needed on a major rollup" | ✂️ not used: could not be sourced | — |
| — | ZisK's place among the provers in the Ethereum Foundation's benchmarks | ✂️ not used: not verified | — |
| — | Speaker names on all eight clips, and the HIO #105 speaker quoted in narration | ☐ **still open: Dee to confirm by ear** (clips 1, 3, 4, 6, 7 Adler; 2, 5 Baylina; 8 Floersch) | — |
| — | Release years of the Buterin episode and HIO #89 | ☐ **check the original feed dates before publishing** (archive pages carry 2020-08-24) | — |

### Live data (retrieved 2026-11-29, 16:00–18:00 UTC; **refresh on recording day**)
| Item | Value | Source |
|---|---|---|
| Value secured, optimistic rollups | $24.32B (9 chains) | `https://ethbeat.org/api/scaling/summary` (also served at l2beat.com/api/…), sum of category "Optimistic Rollup" |
| Value secured, ZK rollups | $2.60B (14 chains) | same, category "ZK Rollup" |
| Largest chains | Base $13.71B · Arbitrum One $8.35B · OP Mainnet $1.33B · Mantle $0.95B · Lighter $0.89B · Starknet $0.27B · Linea $0.24B · ZKsync Era $0.16B | same |
| Stages | Optimistic: 2 Stage 2, 5 Stage 1, 2 Stage 0. ZK: 1 Stage 2, 1 Stage 1, 12 Stage 0 | same |
| Stage 2 rollups | Aztec Network v6 $83,843 · Cartesi PRT Honeypot v2 $985 · Facet $87 | same |
| Base state validation | "Fraud proofs (1R, ZK)"; sequencer failure "Self sequence" (12 h) | same |
| Polygon zkEVM | $7.47M; category "Other"; peak $184.8M (2024-03-14) | `…/api/scaling/tvs/polygonzkevm?range=max` |
| Fuel Ignition | $13.6M; category "Other" | `…/api/scaling/tvs/fuel?range=max` |
| Activity, 30 days to Nov 28 | Ethereum 22.6 tx/s · Base 102.5 · Arbitrum One 14.0 · Lighter 2,103 | `…/api/scaling/activity/<project>` |
| Activity, history | Ethereum 762,896 tx on 2019-11-21; 1,066,274 on 2023-11-08. Polygon zkEVM 59,277 on 2023-11-08 | `…/api/scaling/activity/<project>?range=max` |
| Ethereum fees by year | 2021 $9.91B · 2022 $4.30B · 2023 $2.41B · 2024 $2.47B · 2025 $0.52B · 2026 to Nov 28 $0.158B | `https://api.llama.fi/summary/fees/ethereum?dataType=dailyFees` |
| Fees, last 30 days | Ethereum $13.58M · Base $2.90M · Arbitrum $0.48M · OP Mainnet $0.07M | same endpoint per chain |
| Ethereum block | 26,522,550 (17:56 UTC); gas limit 60,000,000; median base fee 0.046 gwei (mean 0.060) over 7,168 blocks | `eth_getBlockByNumber`, `eth_feeHistory` on ethereum-rpc.publicnode.com |
| ETH price used | $1,660 | ETHBEAT summary chart, 2026-11-29 16:00 UTC |

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1a | HIO #67 Optimistic Rollups – John Adler | 20:39 | John Adler | "What we want is something that's scalable, trust minimized" … "in the history of blockchain" | ~20s |
| 1b | HIO #67 | 28:11 | John Adler | "The assumption was always we need to use ZK proofs" … "generate proofs, etc., etc." | ~17s |
| 2 | HIO #151 Jordi Baylina of Polygon zkEVM | 15:19 | Jordi Baylina | "if I run the program and I give you the result" … "some few milliseconds" | ~29s |
| 3 | HIO #67 | 68:26 | John Adler | "It turns out that's a terrible idea" … "Hopefully not." | ~24s |
| 4 | HIO #67 | 71:05 | John Adler | "The first one is EIP 2242" … "not accessible to the EVM." | ~19s |
| 5 | HIO #151 | 40:20 | Jordi Baylina | "i will be happy when at least the the network is 100 times more capacity" … "for example, in Ethereum." | ~19s |
| 6 | HIO #67 | 49:05 | John Adler | "And if you want instant withdrawals" … "withdraw a bunch of the money." | ~23s |
| 7 | HIO #67 | 3:10 | John Adler | "people were saying, okay, we can have a system that can't steal your funds" … "permissionless and trustless and scalable." | ~12s |
| 8 | HIO #89 Optimism – Karl Floersch | 50:36 | Karl Floersch | "if we're all using roll-ups which it seems very possible" … "question and who knows?" | ~21s |

Total about 3:04. Clip 2 runs across two transcript segments (15:19 and 15:44); clips 6 and 8 likewise.

## C. Show notes (paste into Spotify / YouTube description)

**Rollups Ate Ethereum | Then / Now, from The Bitcoin Podcast archive**

In 2019 John Adler came on Hashing It Out to explain a new way to scale Ethereum: the optimistic rollup. In 2023 Jordi Baylina came on to make the case for its rival, the zero-knowledge rollup. This episode puts the two designs in the ring for seven rounds and scores each one against the record: who shipped first, whose proofs were real, what a transaction costs, how long a withdrawal takes, who runs the sequencer, where the money went, and what all of it did to Ethereum's own fee income.

**Chapters**
0:00 Tale of the Tape
3:15 Round 1: First Bell
4:40 Round 2: Show Me the Proof
6:55 Round 3: The Price of a Punch
9:25 Round 4: The Long Count
11:10 Round 5: Who Rings the Bell
12:50 Round 6: The Gate
14:25 Round 7: The House's Cut
16:15 The Cards

**Archive episodes quoted**
- Hashing It Out #67, Optimistic Rollups – John Adler (2019): https://thebitcoinpodcast.com/episodes/hio/067-optimistic-rollups-john-adler
- Hashing It Out #151, Jordi Baylina of Polygon zkEVM (2023): https://thebitcoinpodcast.com/episodes/hio/151-jordi-baylina-of-polygon-zkevm-zero-knowledge
- Hashing It Out #89, Optimism – Karl Floersch (2020): https://thebitcoinpodcast.com/episodes/hio/089-optimism-karl-floersch
- Hashing It Out, Ethereum Founder Vitalik Buterin (2020): https://thebitcoinpodcast.com/episodes/hio/086-ethereum-founder-vitalik-buterin
- Hashing It Out #105, Optimism (2021): https://thebitcoinpodcast.com/episodes/hio/105-optimism

**Sources**
- John Adler, "Minimal Viable Merged Consensus", Ethereum research forum (2019-06-15): https://ethresear.ch/t/minimal-viable-merged-consensus/5617
- Vitalik Buterin, "On-chain scaling to potentially ~500 tx/sec through mass tx validation" (2018-09-22): https://ethresear.ch/t/on-chain-scaling-to-potentially-500-tx-sec-through-mass-tx-validation/3477
- EIP-2242, Transaction Postdata (John Adler, 2019-08-16, Stagnant): https://eips.ethereum.org/EIPS/eip-2242
- EIP-4844, Shard Blob Transactions (2022-02-25, Final): https://eips.ethereum.org/EIPS/eip-4844
- Everand listing, Hashing It Out #67 (released 2019-11-21): https://www.everand.com/podcast/448123693/
- Loopring, "Loopring Deployed Protocol 3.0 on Ethereum" (Dec 2019): https://medium.com/loopring-protocol/loopring-deployed-protocol-3-0-on-ethereum-a33103c9e5bf
- The Block, "Matter Labs deploys zkRollup-based scaling tool on Ethereum's mainnet" (2020-06-18): https://www.theblock.co/post/68584/matter-labs-deploys-scaling-solution-zkrollup-on-ethereum-mainnet
- ETHBEAT (formerly L2BEAT), Fuel v1: https://ethbeat.org/scaling/projects/fuelv1
- The Block, Arbitrum One mainnet launch (2021-08-31): https://www.theblock.co/post/116148/ethereum-scaling-solution-arbitrum-launches-mainnet-raises-120-million-funding
- The Block, "zkSync Era, first zkEVM, goes live" (2023-03-24): https://www.theblock.co/post/222596/zksync-era-first-zkevm-goes-live-in-major-development-for-ethereum
- CoinDesk, "Polygon zkEVM Mainnet Beta Goes Live; Ethereum's Buterin Sends First Transaction" (2023-03-27): https://www.coindesk.com/tech/2023/03/27/polygon-zkevm-mainnet-beta-goes-live-ethereums-buterin-to-process-first-transaction
- CoinDesk, "Optimism Finally Starts Testing 'Fault Proofs' at Heart of Design – and of Criticism" (2024-03-19): https://www.coindesk.com/tech/2024/03/19/optimism-finally-starts-testing-fault-proofs-at-heart-of-design-and-of-criticism
- Optimism, "Permissionless Fault Proofs and Stage 1 Arrive to the OP Stack" (2024-06-10): https://optimism.io/blog/permissionless-fault-proofs-and-stage-1-arrive-to-the-op-stack
- The Block, "Optimism Foundation disables permissionless fraud proofs" (Aug 2024): https://www.theblock.co/post/311702/optimism-foundation-disables-permissionless-fraud-proofs-plans-hard-fork-following-security-audits
- Arbitrum docs, "A gentle introduction: BoLD": https://docs.arbitrum.io/how-arbitrum-works/bold/gentle-introduction
- The Block, "Offchain Labs releases Arbitrum BoLD on mainnet" (2025-02-12): https://www.theblock.co/post/340278/offchain-labs-releases-arbitrum-bold-on-mainnet-for-permissionless-validation
- ETHBEAT project pages (stages, milestones, incidents, challenge periods): https://ethbeat.org/scaling/projects/op-mainnet · https://ethbeat.org/scaling/projects/arbitrum · https://ethbeat.org/scaling/projects/base · https://ethbeat.org/scaling/projects/zksync-era · https://ethbeat.org/scaling/projects/mantle · https://ethbeat.org/scaling/projects/lighter · https://ethbeat.org/scaling/projects/polygonzkevm
- ETHBEAT, value secured and activity (retrieved 2026-11-29): https://ethbeat.org/scaling/summary · https://ethbeat.org/scaling/activity
- Crypto Briefing, "L2BEAT rebrands as ETHBEAT" (2026-11-04): https://cryptobriefing.com/l2beat-rebrands-ethbeat-privacy-staking/
- The Block, "Ethereum Layer 2s show a dramatic drop in transaction fees after Dencun" (2024-03-14): https://www.theblock.co/post/282417/ethereum-layer-2s-show-dramatic-drop-in-transaction-fees-after-dencun
- Across, "How Is Across Protocol So Fast?": https://across.to/blog/How-Is-Across-Protocol-So-Fast
- The Block, "Base network says sequencer handoff failure caused 33-minute mainnet outage" (2025-08-05): https://www.theblock.co/post/365732/base-network-sequencer-failure
- The Block, "Polygon acquires Hermez in $250 million deal" (2021-08-13): https://www.theblock.co/post/114479/polygon-hermez-merger-matic-hez-tokens-ethereum-projects
- Polygon forum, "Sunsetting Polygon zkEVM Mainnet Beta in 2026" (2025-06-11): https://forum.polygon.technology/t/sunsetting-polygon-zkevm-mainnet-beta-in-2026/21020
- Polygon, zkEVM sunset notice and claims: https://polygon.technology/polygon-zkevm
- Cointelegraph, "Polygon co-founder launches ZisK" (June 2025): https://cointelegraph.com/news/polygon-cofounder-launches-zisk-zkevm
- Celestia, "LazyLedger is now Celestia": https://blog.celestia.org/lazyledger-is-now-celestia/ · The Block, Celestia mainnet (2023-10-31): https://www.theblock.co/post/260167/modular-network-celestia-goes-live-on-mainnet
- DefiLlama, fees paid on Ethereum and Base (retrieved 2026-11-29): https://defillama.com/fees/chain/ethereum
- The Block, "Ethereum raises block gas limit to 60M" (2025-11-27): https://www.theblock.co/post/380687/ethereum-block-gas-limit-fusaka
- Base docs, "Azul: Proofs": https://docs.base.org/upgrades/azul/proofs · Succinct, "Base Adds ZK Proofs to Base Azul with SP1": https://blog.succinct.xyz/base-sp1/
- Ethereum Foundation, "Shipping an L1 zkEVM #1: Realtime Proving" (2025-07-10): https://blog.ethereum.org/2025/07/10/realtime-proving
- Ethereum Foundation, "Shipping an L1 zkEVM #2: The Security Foundations" (2025-12-18): https://blog.ethereum.org/2025/12/18/zkevm-security-foundations
- The Block, "Vitalik Buterin reevaluates rollup-centric roadmap" (2026-02-03): https://www.theblock.co/post/388285/vitalik-buterin-reevaluates-rollup-centric-roadmap-arguing-l2s-decentralized-far-slower-while-ethereum-base-layer-advanced

**Footage credits**
- Leonard–Cushing Fight (1894), W. K. L. Dickson, Edison Manufacturing Company, Wikimedia Commons, public domain
- Corbett and Courtney Before the Kinetograph (1894), W. K. L. Dickson, Wikimedia Commons, public domain
- Screenshots of public pages and code: thebitcoinpodcast.com, ethresear.ch, eips.ethereum.org and github.com/ethereum/EIPs, ethbeat.org, optimism.io, docs.arbitrum.io, docs.base.org, forum.polygon.technology, polygon.technology, blog.ethereum.org

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
