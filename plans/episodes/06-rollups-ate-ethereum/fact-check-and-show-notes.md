# Episode 6: Fact-check list and show notes

## A. Fact-check status (draft 1, 2026-11-29)

**🟢 checked** = source found in this pass. **🟡 from memory** = believed correct, no source yet. **🔴 [DATA]** = live number or guess to pull on production day. Nothing publishes until every 🟡 and 🔴 row has a source or is cut.

| # | Claim as written in script | Status | Source or where to check |
|---|---|---|---|
| 1 | HIO #67 recorded around late 2019 (page lists 2020-08-22) | 🔴 | Episode mentions "back in June" for Adler's design and Black Friday deals; check the original upload date |
| 2 | Adler: ~2,000 TPS for simple payments with protocol changes | 🟢 (guest, on air) | HIO #67 @ 1:14:12 |
| 3 | Plasma exits had to happen within ~2 weeks on a full main chain | 🟢 (guest, on air) | HIO #67 @ 10:49 |
| 4 | Dencun / EIP-4844 shipped Mar 13, 2024 | 🟡 | ethereum.org/roadmap/dencun |
| 5 | Rollup fees fell ~90% or more after blobs | 🔴 | L2Fees.info / growthepie, Mar 2024 |
| 6 | Blobs pruned after ~18 days (4096 epochs) | 🟡 | EIP-4844 spec |
| 7 | Adler's EIP-2242 "post data" as precursor | 🟢 (guest, on air) / 🟡 lineage | HIO #67 @ 1:10:35; eips.ethereum.org/EIPS/eip-2242 |
| 8 | Pectra (May 2025) raised blob target; Fusaka (Dec 2025) added PeerDAS | 🟡 | ethereum.org roadmap pages |
| 9 | Arbitrum One opened Aug 2021; Optimism open to all Dec 2021; Base Aug 2023 | 🟡 | Offchain Labs, Optimism, Base blogs |
| 10 | Optimistic rollups lead on activity today | 🔴 | L2BEAT on production day |
| 11 | Rollups process many times more tx than L1 | 🔴 | L2BEAT activity |
| 12 | OVM replaced by Bedrock in June 2023 | 🟡 | Optimism blog (Bedrock, 2023-06-06) |
| 13 | Cannon emulates MIPS; Arbitrum disputes use WASM | 🟡 | Optimism specs; Arbitrum docs |
| 14 | LazyLedger became Celestia, mainnet Oct 2023; Adler co-founder | 🟡 | Celestia blog (2023-10-31) |
| 15 | Baylina was a DAO white hat | 🟢 (guest, on air) | HIO #151 @ 0:00 |
| 16 | Polygon announced zkEVM sunset in 2025; shut down Jul 1, 2026 | 🟢 (headlines) / 🔴 announce month | Polygon forum "Sunsetting Polygon zkEVM Mainnet Beta in 2026"; Crypto Times (2026-07-01) |
| 17 | Team spun out as ZisK | 🟢 (headline) | Forklog "Polygon zkEVM team launches independent startup ZisK" |
| 18 | Polygon paid ~$250M for Hermez in 2021 | 🟡 | Polygon blog, Aug 2021 |
| 19 | Real-time proving of Ethereum blocks in 2025 | 🔴 | Succinct / EF blog; name the milestone exactly |
| 20 | EF plan for a ZK-proven Ethereum | 🔴 | EF blog, 2025 |
| 21 | L2BEAT stages; counts of Stage 1 and 2 rollups | 🔴 | l2beat.com/scaling/summary |
| 22 | Optimism permissionless fault proofs Jun 2024; Arbitrum BoLD early 2025 | 🟡 | Optimism blog; Offchain Labs blog |
| 23 | Optimistic withdrawals take ~7 days; fast bridges front the funds | 🟡 | Rollup docs |
| 24 | An optimistic rollup adding ZK proofs (e.g. OP Succinct) | 🔴 | name a live example or cut |
| 25 | Notable rollup incidents were bugs/outages, not broken crypto | 🔴 | cite one or two examples |

---

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by |
|---|---|---|---|---|
| 1 | HIO #67 | 27:46 | John Adler | "exotic new crypto magic" |
| 2 | HIO #67 | 13:32 | John Adler | "Plasma MVP is a dead end" |
| 3 | HIO #67 | 20:10 | John Adler | "first practical design" |
| 4 | HIO #67 | 1:08:00 | John Adler | "verify EVM inside the EVM" |
| 5 | HIO #67 | 1:09:44 | John Adler | "data availability layer" |
| 6 | HIO #67 | 25:58 | John Adler | "governed by people socially" |
| 7 | HIO #151 (2023-11-08) | 51:33 | Jordi Baylina | "without having to run it again" |
| 8 | HIO #151 | 19:03 | Jordi Baylina | "A proof of proof is a proof" |
| 9 | HIO #151 | 39:52 | Jordi Baylina | "100 times more capacity" |
| 10 | HIO #67 | 48:36 | John Adler | "accept it immediately" |
| 11 | HIO #151 | 46:26 | Jordi Baylina | "Poseidon hash function" |

All quotes matched by script against the transcript text ("optimistic raw ups" is the transcript's spelling). Total clip time is about 1:50.

---

## C. Show notes

**Rollups Ate Ethereum | Then / Now, from The Bitcoin Podcast archive**

In 2019, optimistic-rollup designer John Adler told Hashing It Out that Ethereum didn't need zero-knowledge "magic" to scale, and that the chain should become a data layer. In 2023, Jordi Baylina explained how Polygon's zkEVM would make Ethereum 100 times bigger. We check both against what shipped: Arbitrum, Optimism and Base, blobs, fault proofs, L2BEAT's stages, and the shutdown of Polygon zkEVM in 2026.

**Chapters**
00:00 Cold open: "exotic new crypto magic"
00:40 The Brief: three numbers
02:00 Then: the Plasma hangover
06:30 Now: what shipped
12:30 Mechanism: who watches the kitchen
17:00 Signal vs. Noise: six calls, scored
19:30 Close

**Archive episodes quoted**
- Hashing It Out #67: Optimistic Rollups with John Adler [link]
- Hashing It Out #151: Jordi Baylina of Polygon zkEVM (Nov 2023) [link]

**Sources**
[Final list from section A, with dates]

*Narration in this episode is AI-generated. Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
