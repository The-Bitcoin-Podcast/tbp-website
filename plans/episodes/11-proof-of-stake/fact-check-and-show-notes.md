# Episode 11: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (Ethereum Foundation blog posts, the EIP texts, the core developers' meeting notes, the go-ethereum source at a tagged release, a public beacon node's own configuration, the archive transcripts), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | The service "was first scheduled to depart in 2016. It left the platform in 2020, and it reached its destination in 2022." | ✅ summary of rows 3, 38 and 52 | see those rows |
| 2 | The first timetable was printed August 4, 2015, five days after Ethereum went live; the Foundation's blog described code that would make mining steadily harder until the chain froze; the post called it an "Ice Age" | ✅ primary. Ethereum launched July 30, 2015 (ethereum.org/history, Frontier). Post: "eventually will reach an 'Ice Age' of sorts" | https://blog.ethereum.org/2015/08/04/ethereum-protocol-update-1 |
| 3 | The scheme "elegantly guarantees a hard-fork point in the next 16 months", putting the departure at about December 2016 | ✅ primary quote; August 2015 + 16 months = December 2016 | same post |
| 4 | Three days earlier, on the same blog, Vlad Zamfir introduced Casper, "the friendly ghost" | ✅ primary. "Introducing Casper “the Friendly Ghost”", posted by Vlad Zamfir, August 1, 2015 | https://blog.ethereum.org/2015/08/01/introducing-casper-friendly-ghost |
| 5 | At the start of 2017 Danny Ryan dropped his clients and gave himself a year to make Ethereum his job; he told Hashing It Out in 2024 | ✅ transcript, HIO #157 at 17:40 ("beginning 2017 i got rid of my clients and i gave myself a year") | Transcript `hio/157-danny-ryan-permissionless-coordination` (2024-03-06) |
| 6 | Proof of stake "did not launch that year, or the next" | ✅ beacon chain genesis December 1, 2020 (row 38) | rows 38, 52 |
| 7 | Ryan "became one of the people who drove the train in" | ✅ co-author of EIP-1011, EIP-2982 (Serenity Phase 0), EIP-3675 (the Merge) and EIP-4895 (withdrawals); author of the Foundation's eth2 update posts | EIP front matter, github.com/ethereum/EIPs; blog.ethereum.org |
| 8 | March 2015: the Foundation laid out four releases, Frontier, Homestead, Metropolis and Serenity; Serenity was the switch; the post called proof of work "a brutal waste of computing power" | ✅ primary. "The Ethereum Launch Process", March 3, 2015: "Release Step Four: Serenity ... Proof of Work is a brutal waste of computing power" | https://blog.ethereum.org/2015/03/03/ethereum-launch-process |
| 9 | Proof of work: miners burn electricity for the right to add the next block. Proof of stake: validators lock up ether and lose part of it if caught signing two versions of history | ✅ general description (slashing for equivocation) | https://ethereum.org/developers/docs/consensus-mechanisms/pos/ |
| 10 | October 16, 2017: Byzantium pushed the freeze back for the first time | ✅ Byzantium, block 4,370,000, Oct 16, 2017; EIP-649 "Metropolis Difficulty Bomb Delay and Block Reward Reduction" | https://ethereum.org/history/ ; https://eips.ethereum.org/EIPS/eip-649 |
| 11 | Further postponements in February 2019, January 2020, August 2021, December 2021 | ✅ Constantinople Feb 28, 2019 (EIP-1234); Muir Glacier Jan 2, 2020 (EIP-2384); London Aug 5, 2021 (EIP-3554); Arrow Glacier Dec 9, 2021 (EIP-4345) | https://ethereum.org/history/ ; the four EIPs |
| 12 | The last was June 30, 2022, Gray Glacier, "whose only change was the delay"; six postponements in under five years; the proposal's title is "Delaying Difficulty Bomb to mid-September 2022" | ✅ primary. Gray Glacier, block 15,050,000, June 30, 2022. ethereum.org: "This is the only change introduced in this upgrade". October 2017 to June 2022 is 4 years 8 months | https://eips.ethereum.org/EIPS/eip-5133 ; https://ethereum.org/history/ |
| 13 | May 2021, Hong Kong conference: Buterin, "as Cointelegraph reported his words": "We thought it would take one year to do the proof-of-stake, but it actually takes six years." | ⚠️ attributed. No primary recording found. Fortune's version of the same remark reads "[We thought] it would take one year to [implement] POS… but it actually [has] taken around six years" | https://cointelegraph.com/news/even-vitalik-buterin-is-surprised-at-just-how-long-eth2-is-taking ; https://fortune.com/2021/05/27/ethereum-founder-vitalik-buterin-proof-of-stake-environment-carbon/ |
| 14 | Casper FFG, "the Friendly Finality Gadget"; paper by Buterin and Virgil Griffith, October 25, 2017 | ✅ primary. arXiv 1710.09437, submitted 25 Oct 2017 | https://arxiv.org/abs/1710.09437 |
| 15 | A hybrid: miners keep producing blocks; every 50 blocks validators vote on a checkpoint; with two-thirds of the stake behind it, history can be made final | ✅ paper abstract (overlay on proof of work); EIP-1011: `EPOCH_LENGTH`: 50 blocks. Simplified: finality needs two consecutive justified checkpoints | arXiv 1710.09437; EIP-1011 |
| 16 | April 20, 2018: EIP-1011, Hybrid Casper FFG, by Danny Ryan and Chih-Cheng Liang; to live in one smart contract on the existing chain; epoch length 50 blocks; minimum deposit 1,500 ether | ✅ primary. `created: 2018-04-20`; `MIN_DEPOSIT_SIZE`: 1.5e21 wei (1500 ETH) | https://eips.ethereum.org/EIPS/eip-1011 ; raw file lines 60–68 |
| 17 | The authors estimated about 900 validators at any one time | ✅ primary. "we estimate that with 1500 ETH minimum deposit at an assumed ~10M in total deposits there will be approximately 900 validators at any given time" | EIP-1011, Rationale |
| 18 | June 19, 2018: Hashing It Out #12, no guest; hosts Corey Petty and Collin Cusce read a fresh set of research notes | ✅ episode page (date, description) and transcript 0:30 ("it's me and Colin") | Episode page `hio/012-full-casper-chain-v2-casper-plus-sharding` |
| 19 | "Two months later" (April 20 to June 19, 2018) | ✅ 60 days | rows 16, 18 |
| 20 | EIP-1011 was never switched on; its page is marked Stagnant | ✅ status field "Stagnant" as read 2026-11-29; no fork in ethereum.org/history includes EIP-1011 | https://eips.ethereum.org/EIPS/eip-1011 ; https://ethereum.org/history/ |
| 21 | Casper CBC: "correct by construction", Vlad Zamfir's line of research; "No Ethereum upgrade has ever carried it" | ⚠️ a negative, supported by the complete fork list on ethereum.org/history (no CBC upgrade) and by the docs describing today's consensus as Gasper. The transcript calls CBC "the final holy grail" (HIO #12, 2:16) | https://ethereum.org/history/ ; https://github.com/ethereum/cbc-casper |
| 22 | Today's consensus is called Gasper; the documentation describes it as Casper FFG combined with a rule for choosing between forks | ✅ primary. "Gasper is a combination of Casper the Friendly Finality Gadget (Casper-FFG) and the LMD-GHOST fork choice algorithm." | https://ethereum.org/developers/docs/consensus-mechanisms/pos/gasper/ |
| 23 | The change was announced June 15, 2018, on a core developers' call; in the public notes Buterin describes a proof of stake chain that hangs off the main one, the beacon chain | ✅ primary. Meeting 40, "Fri, June 15, 2018 14:00 UTC": "It's a beacon chain that's a PoS chain · Hangs off main chain so it's like a shard chain". These are notes, not a transcript | https://github.com/ethereum/pm/blob/master/AllCoreDevs-EL-Meetings/Meeting%2040.md |
| 24 | The notes record: "Danny: we're deprecating EIP-1011 in favor of new design." The proposal was 56 days old | ✅ primary (line 164 of the notes). April 20 to June 15, 2018 = 56 days | same notes |
| 25 | September 2018: Danny Ryan on Hashing It Out #22 explained the decision to the same two hosts and gave three reasons | ✅ transcript 3:36 ("Three are really the top relevant ones"). Episode dated 2018-09-13 | Transcript `hio/022-caspersharding-danny-ryan` |
| 26 | Reason one: checking signatures in the virtual machine was so slow it forced the 1,500 ether minimum | ✅ transcript 4:03–5:03 ("on the order of 1,000 to 1,500 ETH ... almost entirely ... because of the limitations of being able to process signatures in the EVM") | same |
| 27 | Reason two: proof of stake and sharding were being built as separate systems with their own validators and rewards | ✅ transcript 5:33–6:19 ("two really kind of competing games") | same |
| 28 | Reason three, which he said few outside had heard: a flaw in how his own contract handled votes | ✅ transcript 6:19–7:16 ("it wasn't something that had really been out in the community very much ... This premise, as the CASPer contract was written, was flawed") | same |
| 29 | New design: a separate chain; 32 ether instead of 1,500; phase 0 the beacon chain alone, phase 1 shard chains that only carry data, phase 2 shards that run programs | ✅ transcript 21:11–23:55 (phases), 53:14 (32 ETH); meeting notes ("minimum staking amount goes down from 1000 -> 32 ETH") | same; Meeting 40 notes |
| 30 | Ether would go to the new system "and not necessarily back, at least on the short to medium term" | ✅ transcript 28:48, exact | same |
| 31 | First printed time for phase 0: June 13, 2019, developers' call, Justin Drake proposed January 3, 2020, 11 years to the day after Bitcoin's first block; "Reports at the time stressed that nothing was settled" | ⚠️ press reports of the call, not the call recording. Cointelegraph (June 19, 2019) dates the call June 13; The Block noted the date "isn't a done deal" | https://cointelegraph.com/news/ethereum-20s-phase-zero-scheduled-to-launch-on-january-3-2020-devs ; https://www.theblock.co/linked/27639/ethereum-2-0-phase-0-set-to-launch-on-3rd-january-2020 |
| 32 | January 3, 2020 "came and went without a launch" | ✅ genesis was December 1, 2020 (row 38) | row 38 |
| 33 | July 2020: Drake wrote that the earliest practical date looked like January 3, 2021; Buterin publicly disagreed and argued for going sooner | ⚠️ press reports of a Reddit question-and-answer thread; the thread itself was not opened. **Open the thread before publishing** | https://www.theblock.co/news/ecosystems/2020-07-10-eth-2-phase-0-ama-2021-71155 ; https://cryptoslate.com/ethereum-dev-says-eth-2-0-delayed-until-2021-but-vitalik-buterin-denies/ |
| 34 | October 2, 2020: Hashing It Out #93 with Mehdi Zerouali, co-founder of Sigma Prime, the firm behind the Lighthouse client | ✅ episode page (date); transcript 8:34 ("Paul, my co-founder") | Episode page `hio/093-sigma-prime-mehdi-zerouali` |
| 35 | "A month later" the Foundation published: a deposit contract on the old chain; earliest start noon UTC, December 1; threshold 16,384 deposits of 32 ether, seven days ahead | ✅ primary. "eth2 quick update no. 19", Danny Ryan, November 4, 2020: MIN_GENESIS_TIME 1606824000; "at least 16384 32-ETH validator deposits 7 days prior to December 1" | https://blog.ethereum.org/2020/11/04/eth2-quick-update-no-19 |
| 36 | That is 524,288 ether, "sent one way" | ✅ 16,384 × 32 = 524,288; one way until April 2023 (row 60) | arithmetic |
| 37 | "The threshold was met in the final week" | ✅ primary. "eth2 quick update no. 21", November 27, 2020: "This week, the deposit contract hit the minimum threshold" | https://blog.ethereum.org/2020/11/27/eth2-quick-update-no-21 |
| 38 | At 12:00 and 23 seconds UTC on December 1, 2020, the beacon chain produced its first block | ✅ primary. genesis_time 1606824023, read from a public beacon node, 2026-11-30; same figure in update no. 21 | https://ethereum-beacon-api.publicnode.com/eth/v1/beacon/genesis |
| 39 | Against the January 2020 target, 333 days late; against Zerouali's "certainly this year", on time with 30 days in hand | ✅ January 3 to December 1, 2020 (leap year) = 333 days; December 1 to December 31 = 30 days | arithmetic |
| 40 | The new chain "carried no transactions, and nobody who boarded could get off" | ✅ phase 0 had no execution or withdrawals (EIP-2982; HIO #98 at 49:06: "we have no mechanism to do that until we've done this merge") | https://eips.ethereum.org/EIPS/eip-2982 ; transcript HIO #98 |
| 41 | Two weeks after launch, a Hashing It Out panel; Ben Edgington of ConsenSys | ✅ episode dated 2020-12-15; recorded December 10 by a panellist's remark at 4:44; Edgington introduces himself and ConsenSys at 4:44–5:13 | Transcript `hio/098-eth-20-panel-after-the-launch` |
| 42 | "In the original plan, the old chain was folded in last, after the shards. By late 2020 that junction had been moved up the line, ahead of sharding, and given a name: the Merge" | ✅ transcript HIO #98 at 49:36–50:59 (linear roadmap; "that merge has kind of moved forward ... we don't even have to wait for sharding") | same |
| 43 | May 2021: The Bitcoin Podcast #350 interviewed Paul Hauner of Sigma Prime, who worked on Lighthouse; that week, he said, client teams expected to run a test network moving the old chain's transactions onto the new one | ✅ episode page (2021-05-03); transcript 1:29:14 ("Lighthouse, which is what I work on"), 2:00:00 ("literally this week ... a multi-client testnet") | Transcript `tbp/850-the-bitcoin-podcast-350-paul-hauner-sigma-prime` |
| 44 | December 9, 2021: the fifth postponement of the Ice Age | ✅ Arrow Glacier, block 13,773,000 | https://ethereum.org/history/ |
| 45 | January 24, 2022: the name Eth2 is retired; the two halves are the execution layer and the consensus layer | ✅ primary. "The great renaming: what happened to Eth2?", January 24, 2022 | https://blog.ethereum.org/2022/01/24/the-great-eth2-renaming |
| 46 | April 2022: Tim Beiko, who ran the core developers' calls: "It won't be June, but likely in the few months after." | ⚠️ his post as quoted in press; the original post was not opened | https://www.fxstreet.com/cryptocurrencies/news/ethereum-merge-a-few-months-after-june-dev-clears-up-whats-going-on-202204140228 (Cointelegraph syndication, April 14, 2022) |
| 47 | June 30, 2022: the sixth postponement, and the last | ✅ row 12; the bomb was removed at the Merge (EIP-3675) | https://eips.ethereum.org/EIPS/eip-3675 |
| 48 | August 24, 2022 announcement: the switch triggered by total difficulty reaching 58,750 followed by 18 zeros, expected between September 10 and 20 | ✅ primary. "The Terminal Total Difficulty value triggering The Merge is 58750000000000000000000, expected between Sept 10-20, 2022" | https://blog.ethereum.org/2022/08/24/mainnet-merge-announcement |
| 49 | That number is one constant in the Go Ethereum client | ✅ primary. `MainnetTerminalTotalDifficulty ... "58_750_000_000_000_000_000_000"`, params/config.go line 58 at tag v1.10.23 | https://github.com/ethereum/go-ethereum/blob/v1.10.23/params/config.go |
| 50 | September 15, 2022, 06:42:42 UTC: block 15,537,393 is the last ever mined on Ethereum | ✅ primary. Block read from a public node 2026-11-30: timestamp 2022-09-15 06:42:42, difficulty non-zero | https://etherscan.io/block/15537393 ; RPC `eth_getBlockByNumber` |
| 51 | 17 seconds later block 15,537,394 is proposed by a validator; "The chain did not stop" | ✅ primary. Block 15,537,394: timestamp 06:42:59, difficulty 0 | https://etherscan.io/block/15537394 |
| 52 | Against Hauner's hoped-for end of 2021, 258 days late; against his warning that timelines "always tend to blow out", on time | ✅ December 31, 2021 to September 15, 2022 = 258 days; his words in Clip 6 | arithmetic; Clip 6 |
| 53 | Against Ben Edgington's range of one to two years, 21 months | ✅ panel recorded December 10, 2020; Merge September 15, 2022 = 21 months | Clip 5; row 50 |
| 54 | Against the first timetable (August 2015 + 16 months = December 2016), 5 years and 9 months late | ✅ December 4, 2016 to September 15, 2022 = 5 years, 9 months, 11 days (2,111 days) | rows 3, 50 |
| 55 | The Foundation's site puts the network's electricity use at about 0.0026 terawatt-hours a year | ✅ as read 2026-11-29 (the site cites the Crypto Carbon Ratings Institute: 2,601 MWh) | https://ethereum.org/energy-consumption/ |
| 56 | After the Merge, staked ether still could not be taken out; Danny Ryan in 2018: "Validators can't even withdraw yet. So you have to really be like an early adopter" | ✅ transcript HIO #22 at 78:21, exact | Transcript `hio/022-caspersharding-danny-ryan` |
| 57 | August 2022, a month before the Merge: The Bitcoin Podcast roundtable; a guest named Joe had been listening to the developers' calls | ✅ episode page TBP #399 (2022-08-15); transcript 31:22 ("Get in here, Joe"), 33:14 ("i also listened to some of the eth dev calls") | Transcript `tbp/944-the-bitcoin-podcast-399-sir-you-cannot-do-that` |
| 58 | October 2022, a month after the Merge: Vitalik Buterin on Hashing It Out called withdrawals "the last very simple and dumb thing that's not yet enabled", left out to get the Merge done faster, and said "it's going to be enabled soon" | ✅ transcript HIO #121 at 35:14–35:40, exact ("because we just wanted to get the merge out as fast as possible"). Episode dated 2022-10-16 | Transcript `hio/121-consensus-infrastructure-pt-2` |
| 59 | March 28, 2023: Shapella announced for epoch 194,048, April 12 at 22:27 UTC | ✅ primary. "epoch 194048, scheduled for 22:27:35 UTC on Apr. 12, 2023" | https://blog.ethereum.org/2023/03/28/shapella-mainnet-announcement |
| 60 | Arrived 209 days after the Merge, just under seven months; "The six to twelve that our guest had heard, and doubted, held up" | ✅ September 15, 2022 to April 12, 2023 = 209 days; live node reports CAPELLA_FORK_EPOCH 194048 | arithmetic; beacon node config (Live data) |
| 61 | For the first depositors of November 2020 the one-way ticket lasted 29 months | ✅ deposit contract announced November 4, 2020 (row 35); withdrawals April 12, 2023 | rows 35, 59 |
| 62 | May 11 and 12, 2023: the chain stopped finalizing twice; "Cointelegraph timed the first at around 25 minutes and the second at more than an hour"; blocks kept coming and it recovered without intervention | ⚠️ attributed to press. The client teams' post-mortem was not reachable by script. **Check the Prysm post-mortem before publishing** | https://cointelegraph.com/news/month-old-ethereum-client-bug-blamed-prysm-outage (recap paragraph) ; https://medium.com/offchainlabs/post-mortem-report-ethereum-mainnet-finality-05-11-2023-95e271dfd8b2 |
| 63 | In the 2021 interview Hauner also gave a time for sharding (Clip 8) | ✅ transcript 2:01:24 | Transcript TBP #350 |
| 64 | June 2020: Danny Ryan's status report: "we expect there to be 64 shards to start" | ✅ primary. "The State of Eth2, June 2020", June 2, 2020: "Today, we expect there to be 64 shards to start" | https://blog.ethereum.org/2020/06/02/the-state-of-eth2-june-2020 |
| 65 | October 2, 2020: Buterin posted "A rollup-centric ethereum roadmap": outside networks compute, Ethereum holds their data | ✅ primary (post date and title); the one-line summary is ours | https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698 |
| 66 | Today the roadmap says: "Shard chains are no longer part of the roadmap." | ✅ primary, as read 2026-11-29 | https://ethereum.org/roadmap/danksharding/ |
| 67 | March 13, 2024: Dencun let rollups post data in cheap, temporary packets (blobs); the proposal's title is "Shard Blob Transactions" | ✅ primary. Dencun at epoch 269568, March 13, 2024, 13:55 UTC; EIP-4844 title | https://blog.ethereum.org/2024/02/27/dencun-mainnet-announcement ; https://eips.ethereum.org/EIPS/eip-4844 |
| 68 | December 3, 2025: Fusaka added PeerDAS, so nodes check data by sampling | ✅ primary. Slot 13,164,544, December 3, 2025, 21:49:11 UTC; EIP-7594 | https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement |
| 69 | The limit has stepped up from 6 blobs a block at launch to 21 | ✅ primary. Live node config: MAX_BLOBS_PER_BLOCK 6, MAX_BLOBS_PER_BLOCK_ELECTRA 9, BLOB_SCHEDULE 15 (epoch 412672) and 21 (epoch 419072) | beacon node `/eth/v1/config/spec` (Live data) |
| 70 | Hours after Fusaka went live, a bug in one client, Prysm, stalled its nodes and participation fell to 75 percent; finality needs two-thirds, and it held | ⚠️ figures as reported by Cointelegraph from Prysm's post-mortem ("participation dropping to 75% ... 382 ETH"); the post-mortem page did not load for the script. **Open Prysm's post-mortem before publishing** | https://cointelegraph.com/news/month-old-ethereum-client-bug-blamed-prysm-outage (Dec 15, 2025) |
| 71 | May 2025: Pectra raised the most a single validator can hold from 32 ether to 2,048; the 2018 design asked 1,500 as a minimum | ✅ primary. Pectra May 7, 2025, epoch 364032; EIP-7251; live node: MAX_EFFECTIVE_BALANCE_ELECTRA 2048000000000 gwei | https://blog.ethereum.org/2025/04/23/pectra-mainnet ; https://eips.ethereum.org/EIPS/eip-7251 |
| 72 | As we record the beacon chain is at slot 15,765,472; it has run for 2,189 days; in under two days it turns six | [DATA] ✅ head slot read 2026-11-30 03:35 UTC; 15,765,472 × 12 s = 2,189.6 days since genesis; sixth anniversary December 1, 2026, 12:00 UTC | Live data table |
| 73 | About 44.7 million ether staked, a little over 36 percent of all there is, across 756,511 active validators | [DATA] ✅ validatorqueue.com: "Staked ETH: 44.7M (36.55%)", "Active Validators: 756,511". Cross-check: ultrasound.money beacon balances sum 44.76M ETH | Live data table |
| 74 | The queue to get in holds about 555,000 ether and takes more than nine days; the queue to get out takes one | [DATA] ✅ entry queue 554,973 ETH, wait 9 days 15 hours; exit queue 7,628 ETH, wait 1 day 0 hours | Live data table |
| 75 | In 2018, "with the numbers ... very much up in the air", Ryan sketched: 10 million ether staked, about 5 percent a year; 40 million, two and a half | ✅ transcript HIO #22 at 77:52–78:21 ("So these are numbers are very much up in the air ... If 40 million ETH is validating, validators make two and a half percent") | Transcript `hio/022-caspersharding-danny-ryan` |
| 76 | Tonight, with 44.7 million staked, the rate is 2.43 percent | [DATA] ✅ validatorqueue.com "APR: 2.43%". Cross-check: ultrasound.money issuance APR 2.49% plus tips and MEV 0.08% | Live data table |
| 77 | The rows: Serenity arrived September 2022; FFG contract cancelled, "though its gadget finalizes the chain today"; CBC never given a platform; phase 0, the Merge and withdrawals all arrived; 64 shard chains cancelled, replacement running | ✅ recap of rows 20–22, 38, 50, 60, 66–68 | those rows |
| 78 | Single slot finality: a block still takes about 15 minutes to become final; the roadmap lists the fix without a date | ✅ as read 2026-11-29 ("It takes about 15 minutes for an Ethereum block to finalize"). Live node: 12-second slots, finalized epoch two behind the head | https://ethereum.org/roadmap/single-slot-finality/ |
| 79 | Glamsterdam ran on the Sepolia test network on October 6 | ✅ primary. Hoodi announcement, October 16, 2026: "Following its activation on Sepolia on October 6" | https://blog.ethereum.org/2026/10/16/glamsterdam-hoodi-announcement |
| 80 | Its second rehearsal, set for October 26, was postponed four days beforehand, to study how its new gas pricing interacts with contracts already deployed | ✅ primary. "Glamsterdam on Hoodi Postponed", October 22, 2026: "previously scheduled for October 26, 2026 at 17:42:48 UTC ... to allow for further investigation of interactions of EIP-8037 with mainnet smart contracts" | https://blog.ethereum.org/2026/10/22/glamsterdam-hoodi-delay ; https://blog.ethereum.org/2026/11/06/glamsterdam-8037-8038 |
| 81 | The Foundation's page reads "Mainnet date not yet set" | [DATA] ✅ as read 2026-11-29 (page last updated October 16, 2026). Live node config: GLOAS_FORK_EPOCH 18446744073709551615, i.e. not scheduled. **Check for a mainnet date before publishing** | https://ethereum.org/roadmap/glamsterdam/ |
| 82 | "Almost every time printed years ahead was missed. Almost every time printed weeks ahead was kept." | ⚠️ our summary. Missed: December 2016 (row 3), 2017 (row 5), January 3, 2020 (row 31), end of 2021 (row 52), shards in 2022–23 (rows 63, 66). Kept: December 1, 2020 (row 35), September 10–20, 2022 (row 48), April 12, 2023 (row 59), March 13, 2024, December 3, 2025. Exception on the short side: the October 26, 2026 test-network date (row 80) | those rows |
| 83 | "the people who gave the dates on our shows mostly warned, as they gave them, that the dates would slip" | ✅ Hauner (Clip 6), Edgington ("I hope it's going to be shorter than that", 49:36), Ryan ("numbers are very much up in the air", "This stuff takes time"), Zerouali ("hopefully") | transcripts |
| 84 | Danny Ryan signed off in September 2018: "This stuff takes time, but we're doing it right. It's coming." Four years later, it came | ✅ transcript HIO #22 at 100:36–101:03, exact; September 2018 to September 2022 | Transcript `hio/022-caspersharding-danny-ryan` |

### Cut or held back

| Item | Why |
|---|---|
| ✂️ Client market shares and the largest staking pools | Not needed for the timetable; no single neutral source pulled |
| ✂️ The Medalla test network (August 4, 2020) and the "threshold met hours before the deadline" line | Cut for length; sources kept: https://blog.ethereum.org/2020/08/03/eth2-quick-update-no-14 ; https://cointelegraph.com/news/eth-2-0-confirmed-for-dec-1-launch-just-hours-before-deadline |
| ✂️ EIP-4895 named in narration | Cut for length; still the mechanism behind row 59 |
| ✂️ "99.95% less energy" | The ethereum.org page read on 2026-11-29 gives the absolute figure only, so the script uses that |
| ✂️ A separate network that uses the Casper name | Its lineage from CBC research could not be confirmed from the paper's abstract (arXiv 2101.02159) |
| ✂️ Peak validator count before consolidation | No dated source pulled |

### Still open

| Item | Status |
|---|---|
| ☐ Speakers on Clips 2, 5 and 7 | Confirm by ear. Clip 2 is written `HIO host` (by context it is Collin Cusce answering Corey Petty). Clip 5 is Ben Edgington by context (UK voice, ConsenSys, explains slashing). Clip 7 is the guest addressed as "Joe"; no surname in the transcript or on the episode page |
| ☐ Rows 31, 33, 46, 62, 70 | Open the primary source named in the row before publishing |
| ☐ Page and code captures | None has been run. `update-1` needs its `start_y` set after the first capture (the paragraph is near the foot of the post). All twelve page URLs returned full HTML to a plain request on 2026-11-29, with no login or consent wall |

### Live data (retrieved 2026-11-30 03:35 UTC; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| Beacon chain head slot | 15,765,472 | `https://ethereum-beacon-api.publicnode.com/eth/v1/beacon/headers/head` |
| Finalized / justified epoch | 492,669 / 492,670 | `.../eth/v1/beacon/states/head/finality_checkpoints` |
| Genesis time | 1606824023 (2020-12-01 12:00:23 UTC) | `.../eth/v1/beacon/genesis` |
| Fork schedule (epochs) | 0 · 74240 Altair · 144896 Bellatrix · 194048 Capella · 269568 Deneb · 364032 Electra · 411392 Fulu | `.../eth/v1/config/fork_schedule` |
| Next fork | GLOAS_FORK_EPOCH = 18446744073709551615 (not scheduled) | `.../eth/v1/config/spec` |
| Slot time; max balance; blob limits | 12 s; 2,048 ETH (Electra); 6 → 9 → 15 → 21 per block | `.../eth/v1/config/spec` |
| Staked ETH; share of supply | 44.7M; 36.55% | https://www.validatorqueue.com/ |
| Active validators | 756,511 | https://www.validatorqueue.com/ |
| Staking APR | 2.43% | https://www.validatorqueue.com/ |
| Entry queue | 554,973 ETH; wait 9 days 15 hours; churn 256 per epoch | https://www.validatorqueue.com/ |
| Exit queue | 7,628 ETH; wait 1 day 0 hours | https://www.validatorqueue.com/ |
| Cross-check: beacon balances sum | 44,759,124.66 ETH at slot 15,765,471 | `https://ultrasound.money/api/v2/fees/supply-parts` |
| Cross-check: issuance APR | 2.49% (plus tips 0.04%, MEV 0.04%) | `https://ultrasound.money/api/v2/fees/validator-rewards` |
| Glamsterdam status line | "Testing on testnets · Mainnet date not yet set" (page last updated October 16, 2026) | https://ethereum.org/roadmap/glamsterdam/ |
| EIP-1011 status | Stagnant | https://eips.ethereum.org/EIPS/eip-1011 |

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | Hashing It Out #157, *Danny Ryan: Permissionless Coordination & Contribution* (2024-03-06) | 18:06 | Danny Ryan | "I will start contributing to random repos" … "It's going to launch this year." | ~26 s |
| 2 | Hashing It Out #12, *Full Casper Chain v2 - Casper + Sharding* (2018-06-19) | 2:16 then 3:15 | HIO host (by context, Collin Cusce) | "so everybody knows casper ffg is the first iteration" / "they have talked about deprecating" … "come together quicker." | ~29 s, two cuts |
| 3 | Hashing It Out #22, *Casper+Sharding - Danny Ryan* (2018-09-13) | 7:16 | Danny Ryan | "And so that was going to set back the FFG effort" … "Let's Do it right." | ~28 s |
| 4 | Hashing It Out #93, *Sigma Prime - Mehdi Zerouali* (2020-10-02) | 9:02 | Mehdi Zerouali | "We'll be shipping ETH2 in various phases." … "that's what we're aiming for." | ~14 s |
| 5 | Hashing It Out #98, *ETH 2.0 Panel After The Launch* (2020-12-15) | 29:19 then 50:06 | Ben Edgington | "and your ETH is the remaining stake" … "two years away" / "but the pressure is on honestly" … "onto proof of stake" | ~21 s, two cuts |
| 6 | The Bitcoin Podcast #350, *Paul Hauner Sigma Prime: ETH-2* (2021-05-03) | 2:00:56 | Paul Hauner | "So I think the timeline for that is probably the end of this year" … "going a bit longer." | ~20 s |
| 7 | The Bitcoin Podcast #399, *Sir, You Cannot Do That Here* (2022-08-15) | 32:48 then 33:14 | Joe, roundtable guest | "there's no code after the merge to take your eth out" … "give me my stake back" / "they say it's going to happen within six to twelve months" … "seven years ago right" | ~26 s, two cuts |
| 8 | The Bitcoin Podcast #350 (2021-05-03) | 2:01:24 | Paul Hauner | "and then after that our next big goal is to implement charting" … "maybe the year after" | ~19 s |

Total archive audio: about 3:03. In Clip 7 the transcript's "ethos proof of stake seven years ago" is the recogniser's rendering of the guest's aside; in Clip 8 "charting" is its rendering of "sharding". Both are left as transcribed so the cutter can find them.

On-screen quotes that are not audio clips, all exact transcript words: HIO #22 at 28:48, 77:52, 78:21 and 100:36 (Danny Ryan); HIO #121 at 35:40 (Vitalik Buterin).

## C. Show notes (paste into Spotify / YouTube description)

**The Long Road to Proof of Stake | Then / Now, from The Bitcoin Podcast archive**

In August 2015, five days after Ethereum launched, its foundation promised a switch from mining to staking within 16 months. It took until September 2022. This episode reads that journey as a railway departure board: every service was announced on The Bitcoin Podcast Network by the engineers building it, and each one is marked the way it turned out. Casper FFG as a contract: cancelled. Casper CBC: never given a platform. The beacon chain: 333 days late on its first target, and 30 days early on the one given on our show. The Merge, withdrawals, the 64 shard chains that never ran, and the two rows on tonight's board that still show no time.

**Chapters** (estimates; replace with `chapters.txt` after the build)
0:00 Announcement: The Service to Proof of Stake
2:20 Scheduled 2016 · Serenity · Delayed
4:10 Scheduled 2018 · Casper FFG · Cancelled
6:35 Platform Change · The Beacon Chain
9:00 Scheduled Jan 3, 2020 · Phase 0 · Arrived Dec 1
11:50 Scheduled Late 2021 · The Merge · Arrived Sept 15, 2022
15:00 Doors Locked · Withdrawals · Arrived April 12, 2023
17:05 Scheduled 2022–23 · 64 Shards · Cancelled
19:35 The Board Tonight

**Archive episodes quoted**
- Hashing It Out #12, Full Casper Chain v2 - Casper + Sharding (June 19, 2018): https://thebitcoinpodcast.com/episodes/hio/012-full-casper-chain-v2-casper-plus-sharding
- Hashing It Out #22, Casper+Sharding - Danny Ryan (September 13, 2018): https://thebitcoinpodcast.com/episodes/hio/022-caspersharding-danny-ryan
- Hashing It Out #93, Sigma Prime - Mehdi Zerouali (October 2, 2020): https://thebitcoinpodcast.com/episodes/hio/093-sigma-prime-mehdi-zerouali
- Hashing It Out #98, ETH 2.0 Panel After The Launch (December 15, 2020): https://thebitcoinpodcast.com/episodes/hio/098-eth-20-panel-after-the-launch
- The Bitcoin Podcast #350, Paul Hauner Sigma Prime: ETH-2 (May 3, 2021): https://thebitcoinpodcast.com/episodes/tbp/850-the-bitcoin-podcast-350-paul-hauner-sigma-prime
- The Bitcoin Podcast #399, Sir, You Cannot Do That Here (August 15, 2022): https://thebitcoinpodcast.com/episodes/tbp/944-the-bitcoin-podcast-399-sir-you-cannot-do-that
- Hashing It Out #121, Consensus infrastructure Pt. 2 (October 16, 2022): https://thebitcoinpodcast.com/episodes/hio/121-consensus-infrastructure-pt-2
- Hashing It Out #157, Danny Ryan: Permissionless Coordination & Contribution (March 6, 2024): https://thebitcoinpodcast.com/episodes/hio/157-danny-ryan-permissionless-coordination

**Sources**
- Ethereum Foundation, "Ethereum Protocol Update 1", August 4, 2015: https://blog.ethereum.org/2015/08/04/ethereum-protocol-update-1
- Vlad Zamfir, "Introducing Casper “the Friendly Ghost”", August 1, 2015: https://blog.ethereum.org/2015/08/01/introducing-casper-friendly-ghost
- Ethereum Foundation, "The Ethereum Launch Process", March 3, 2015: https://blog.ethereum.org/2015/03/03/ethereum-launch-process
- History and timeline of all Ethereum forks: https://ethereum.org/history/
- EIP-649, EIP-1234, EIP-2384, EIP-3554, EIP-4345, EIP-5133 (the six difficulty bomb delays): https://eips.ethereum.org/EIPS/eip-5133
- Buterin and Griffith, "Casper the Friendly Finality Gadget", October 25, 2017: https://arxiv.org/abs/1710.09437
- EIP-1011, Hybrid Casper FFG, April 20, 2018: https://eips.ethereum.org/EIPS/eip-1011
- Ethereum Core Devs Meeting 40 notes, June 15, 2018: https://github.com/ethereum/pm/blob/master/AllCoreDevs-EL-Meetings/Meeting%2040.md
- Gasper, ethereum.org developer docs: https://ethereum.org/developers/docs/consensus-mechanisms/pos/gasper/
- Cointelegraph, "Ethereum 2.0's Phase Zero Scheduled to Launch on January 3, 2020: Devs", June 19, 2019: https://cointelegraph.com/news/ethereum-20s-phase-zero-scheduled-to-launch-on-january-3-2020-devs
- The Block, "Ethereum 2.0's Phase 0 may not go live until 2021, project researcher says", July 10, 2020: https://www.theblock.co/news/ecosystems/2020-07-10-eth-2-phase-0-ama-2021-71155
- Danny Ryan, "The State of Eth2, June 2020": https://blog.ethereum.org/2020/06/02/the-state-of-eth2-june-2020
- Danny Ryan, "eth2 quick update no. 19", November 4, 2020: https://blog.ethereum.org/2020/11/04/eth2-quick-update-no-19
- Danny Ryan, "eth2 quick update no. 21", November 27, 2020: https://blog.ethereum.org/2020/11/27/eth2-quick-update-no-21
- EIP-2982, Serenity Phase 0: https://eips.ethereum.org/EIPS/eip-2982
- Vitalik Buterin, "A rollup-centric ethereum roadmap", October 2, 2020: https://ethereum-magicians.org/t/a-rollup-centric-ethereum-roadmap/4698
- Cointelegraph, "Even Vitalik Buterin is surprised at just how long Eth2 is taking", May 2021: https://cointelegraph.com/news/even-vitalik-buterin-is-surprised-at-just-how-long-eth2-is-taking
- ethereum.org, "The great renaming: what happened to Eth2?", January 24, 2022: https://blog.ethereum.org/2022/01/24/the-great-eth2-renaming
- Cointelegraph via FXStreet, "Ethereum Merge a 'few months after' June", April 14, 2022: https://www.fxstreet.com/cryptocurrencies/news/ethereum-merge-a-few-months-after-june-dev-clears-up-whats-going-on-202204140228
- Ethereum Foundation, "Mainnet Merge Announcement", August 24, 2022: https://blog.ethereum.org/2022/08/24/mainnet-merge-announcement
- EIP-3675, Upgrade consensus to Proof-of-Stake: https://eips.ethereum.org/EIPS/eip-3675
- go-ethereum v1.10.23, params/config.go: https://github.com/ethereum/go-ethereum/blob/v1.10.23/params/config.go
- Blocks 15,537,393 and 15,537,394: https://etherscan.io/block/15537393
- Ethereum's energy consumption: https://ethereum.org/energy-consumption/
- Ethereum Foundation, "Shapella Mainnet Announcement", March 28, 2023: https://blog.ethereum.org/2023/03/28/shapella-mainnet-announcement
- Cointelegraph, "Month-old Ethereum client bug blamed for Prysm outage", December 15, 2025: https://cointelegraph.com/news/month-old-ethereum-client-bug-blamed-prysm-outage
- Danksharding, ethereum.org roadmap: https://ethereum.org/roadmap/danksharding/
- EIP-4844, Shard Blob Transactions: https://eips.ethereum.org/EIPS/eip-4844
- Ethereum Foundation, "Dencun Mainnet Announcement", February 27, 2024: https://blog.ethereum.org/2024/02/27/dencun-mainnet-announcement
- Ethereum Foundation, "Pectra Mainnet Announcement", April 23, 2025: https://blog.ethereum.org/2025/04/23/pectra-mainnet
- Ethereum Foundation, "Fusaka Mainnet Announcement", November 6, 2025: https://blog.ethereum.org/2025/11/06/fusaka-mainnet-announcement
- Single slot finality, ethereum.org roadmap: https://ethereum.org/roadmap/single-slot-finality/
- Glamsterdam, ethereum.org roadmap: https://ethereum.org/roadmap/glamsterdam/
- Ethereum Foundation, "Glamsterdam on Hoodi Postponed", October 22, 2026: https://blog.ethereum.org/2026/10/22/glamsterdam-hoodi-delay
- Ethereum Foundation, "EIP-8037/EIP-8038 Glamsterdam", November 6, 2026: https://blog.ethereum.org/2026/11/06/glamsterdam-8037-8038
- Validator queue, staked ether and staking rate: https://www.validatorqueue.com/
- Supply and issuance cross-check: https://ultrasound.money/

**Footage credits**
- "Split-flap display at German train station", Runner1928, Wikimedia Commons, CC0: https://commons.wikimedia.org/wiki/File:Split-flap_display_at_German_train_station.webm
- "Matangi train departing Paremata railway station", Panamitsu, Wikimedia Commons, CC BY-SA 4.0: https://commons.wikimedia.org/wiki/File:Matangi_train_departing_Paremata_railway_station.webm

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
