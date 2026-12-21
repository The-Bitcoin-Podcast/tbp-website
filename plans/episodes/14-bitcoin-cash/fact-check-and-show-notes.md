# Episode 14: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29; live figures pulled 2026-11-30 ~03:35 UTC)

Each claim was checked against primary sources where they could be reached (the fork specifications, block data from explorers and node APIs, court judgments, Department of Justice releases, the archive transcripts) and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | The first Bitcoin Cash block is number 478,559, dated August 1, 2017, 6:12 p.m. universal time, produced by ViaBTC | ✅ primary | Block header: time 2017-08-01 18:12:41 UTC, miner tag "/ViaBTC/". Blockchair API `bitcoin-cash/blocks?q=id(478559)`; https://www.blockchain.com/explorer/blocks/bch/478559 |
| 2 | It held 6,985 transactions and came to 1.9 megabytes, nearly twice what the parent's rules allowed | ✅ primary | Same block: `transaction_count` 6985, `size` 1,915,175 bytes (parent limit: 1,000,000 bytes of base block) |
| 3 | The miner's note: "Welcome to the world, Shuya Yang!" | ✅ primary | Coinbase data of block 478,559, hex `…2f5669614254432f57656c636f6d6520746f2074686520776f726c642c2053687579612059616e6721…` = "/ViaBTC/Welcome to the world, Shuya Yang!" |
| 4 | "The record does not say who Shuya Yang is" | ⚠️ deliberately unstated | Press at the time reported a family connection to ViaBTC's founder; not verified against a primary source, so the script says only what the block says |
| 5 | Our hosts explained the fork on August 4, 2017 (TBP143) | ✅ | Episode page front matter: `date: '2017-08-04'`; transcript 71:34–73:25 |
| 6 | Bitcoin's first block: January 3, 2009 | ✅ primary | Genesis block timestamp 2009-01-03 18:15:05 UTC |
| 7 | "Two years arguing about one rule, the one-megabyte limit"; the story is Episode 3 | ✅ | Episode 3 (*The Block Size War*) rows 2–20; Bitcoin XT (BIP 101) released August 2015 |
| 8 | A specification dated July 24, 2017 sets the hour: 12:20 universal time on August 1 | ✅ primary | UAHF Technical Specification v1.6, front matter `date: 2017-07-24`, `activation: 1501590000`; REQ-2: "1501590000 (epoch time corresponding to Tue 1 Aug 2017 12:20:00 UTC)". https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/uahf-technical-spec.md |
| 9 | The first block after that hour had to be larger than one megabyte; every node had to accept at least 8 | ✅ primary | Same spec, REQ-3 ("shall enforce a block size larger than 1,000,000 bytes for the fork block") and REQ-4-1 ("at least 8,000,000 (bytes)") |
| 10 | The software was Bitcoin ABC; lead developer Amaury Séchet; it left out Segregated Witness | ✅ | TBP143 transcript 72:02 ("Bitcoin ABC The software implementation"); TBP148, Samson Mow 54:54 ("they ripped out segwit"); Decrypt 2020-11-16 and e.cash 2021-07-02 name Séchet as lead of Bitcoin ABC |
| 11 | Block 478,558 is the last block the two chains share | ✅ primary | Bitcoin block 478,558 (2017-08-01 13:16:14 UTC, BTC.com) is on both chains; 478,559 differs. https://www.blockchain.com/explorer/blocks/btc/478558 |
| 12 | Every coin on the books before the split existed on both chains | ✅ | Consequence of a chain split with shared history; stated the same way by the hosts in Clip 1 |
| 13 | Coinbase first said it would not support the new chain | ✅ primary | Coinbase blog, David Farmer, July 27, 2017: "In the event of two separate blockchains after August 1, 2017 we will only support one version." https://www.coinbase.com/blog/update-for-customers-with-bitcoin-stored-on-coinbase |
| 14 | On August 3 it changed course: Bitcoin Cash for customers by January 1, 2018 | ✅ primary | Coinbase blog, "Update on Bitcoin Cash", Aug 3, 2017 (Wayback copy of Sept 5, 2017): https://web.archive.org/web/20170905081745/https://blog.coinbase.com/update-on-bitcoin-cash-8a67a7e8dbdf ; read aloud in TBP143 at 74:21–76:48 |
| 15 | Coinbase opened trading on December 19, 2017 and within a day said it was investigating whether staff had traded ahead of the announcement | ✏️ ("the next day" changed to "within a day": the report is dated the 19th, US time) | TechCrunch, 2017-12-19, on the Coinbase chief executive's statement, https://techcrunch.com/2017/12/19/coinbase-inside-information-bitcoin-cash-launch/ ; Yahoo Finance 2017-12-19. The outcome of that review is not stated in the script |
| 16 | CoinMarketCap's December 31, 2017 snapshot: one Bitcoin Cash at 2,533 dollars, ranked fourth | ✅ primary | https://coinmarketcap.com/historical/20171231/ (archived copy: https://web.archive.org/web/20190320103947/https://coinmarketcap.com/historical/20171231/ ; the January 2018 archive shows $2,459.32, before CoinMarketCap revised its snapshot) : BCH $2,533.01, rank 4, market cap $42.8B |
| 17 | The host had said "It could be worth thousands" before guessing "closer to nothing" | ✅ | Clip 2, TBP143 77:14 |
| 18 | Block 478,559 carries a difficulty of about 860 billion, inherited from Bitcoin | ✅ primary | Block 478,559 `difficulty` 860,221,984,436.22 (identical to Bitcoin's at that height) |
| 19 | "Only a fraction of that industry had come along" | ✅ | The first block took about 5 hours after the last shared block (13:16 to 18:12 UTC); Samson Mow on TBP148 put the new chain's hash power at "175 petahash or something" (his figure, not verified) |
| 20 | If six blocks took more than twelve hours, difficulty fell 20 percent | ✅ primary | UAHF spec REQ-7: "In case the MTP of the tip of the chain is 12h or more after the MTP 6 block before the tip, the proof of work target is increased by a quarter, or 25%, which corresponds to a difficulty reduction of 20%" |
| 21 | Samson Mow had just become Blockstream's chief strategy officer | ✅ | TBP148 episode page description: "Blockstream's New Chief Strategy Officer" (2017-08-20) |
| 22 | "Blockstream was firmly of the parent's household" | ⚠️ characterisation | Mow's own words in TBP148 (49:43–55:54) argue for Bitcoin Core's road map; the phrase is the narrator's shorthand for that |
| 23 | Charlie Shrem, a week earlier, found the new chain's blocks at about 300 kilobytes | ✅ | TBP146 (2017-08-13) transcript 41:21: "bitcoin cash blocks are are like tiny like nothing in them 300 their biggest 300 kilobytes … they're like at 370 kilobytes" |
| 24 | On November 13, 2017 Bitcoin Cash replaced the emergency rule with a difficulty formula that adjusts every block | ✅ primary | "November 13th Bitcoin Cash Hardfork Technical Details", activation timestamp 1510600000 (2017-11-13 19:06:40 UTC): "A replacement for the emergency difficulty adjustment". https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/nov-13-hardfork-spec.md |
| 25 | "The emergency rule made blocks come in bursts" | ✅ | Widely documented; the cause is also why BCH reached its halving height early (rows 77–78) |
| 26 | The November 12, 2017 snapshot valued Bitcoin Cash at about 23 percent of Bitcoin | ✅ primary | https://coinmarketcap.com/historical/20171112/ : BCH $23.3B, BTC $99.2B = 23.5% |
| 27 | "In the records we pulled, it never stood closer" | ⚠️ softened | Checked against the Sunday snapshots we pulled (2017-08-06, 11-12, 12-17, 12-24, 12-31; 2018-01-07, 05-13, 11-11, 11-18, 11-25; 2019-11-17; 2020-11-15, 11-22). Not checked against every week or against intraday prices |
| 28 | Roger Ver had been buying Bitcoin since 2011, nicknamed "Bitcoin Jesus" | ✅ | Ver on TBP #202 (25:29, 27:15: "back in February of 2011"); nickname used in the hosts' introduction (22:25) and in the Department of Justice release of 2025-10-14 |
| 29 | His company ran Bitcoin.com; by 2018 he had moved his support to Bitcoin Cash; the interview is dated May 13, 2018 | ✅ | TBP #202 transcript 52:42 ("at Bitcoin.com now we have almost 100 people on the payroll"), 43:35 ("I moved it into Bitcoin Cash"); episode page `date: '2018-05-13'` |
| 30 | When Ver says "Bitcoin Core" he means Bitcoin (BTC) | ✅ | Usage throughout the interview |
| 31 | Lightning held 17 bitcoin that day, "by his count" | ⚠️ attributed | Ver's figure in Clip 4; not independently checked for May 2018 |
| 32 | As we record Lightning holds about 3,054 bitcoin | [DATA] | mempool.emzy.de `/api/v1/lightning/statistics/latest`, added 2026-11-30: `total_capacity` 305,381,608,271 sats, 26,395 channels. (mempool.space's own copy of this endpoint was stale, dated 2026-08-30, 3,753.9 BTC) |
| 33 | "The hundred thousand sites we could not trace to a list, and no one publishes a comparable count now" | ⚠️ softened | No source found for Ver's "100,000-plus sites". BitPay's public stats page (bitpay.com/stats) loads its per-coin charts dynamically and gave no figures to a plain fetch. The script tests on-chain transactions instead |
| 34 | Ver's forecast: Bitcoin Cash would pass Bitcoin in value stored in "another year and a year and a half" | ✅ | Clip 5, TBP #202 44:03 |
| 35 | The May 13, 2018 snapshot: Bitcoin Cash 25.6 billion dollars, Bitcoin 149 billion, so 17 percent | ✅ primary | https://coinmarketcap.com/historical/20180513/ : BCH $1,493.12, $25.6B, rank 4; BTC $8,723.94, $149B |
| 36 | On November 17, 2019 it stood at 3 percent | ✅ primary | https://coinmarketcap.com/historical/20191117/ : BCH $4.87B, BTC $155B = 3.1% |
| 37 | As we record, about a third of 1 percent | [DATA] | CoinGecko simple price, 2026-11-30 03:33 UTC: BCH $4.260B, BTC $1,212.7B = 0.35% |
| 38 | On May 15, 2018 the block limit rose to 32 million bytes | ✅ primary | "May 2018 Hardfork Specification" v1.1, activation 1526400000 (2018-05-15 16:00 UTC): "Blocksize increase to 32,000,000 bytes". https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/may-2018-hardfork.md |
| 39 | Host Corey Petty told Ver that size would not be enough | ✅ | Clip 6, TBP #202 55:54 and 56:51; speaker identified by context ("my background as a computational scientist"); **confirm by ear** |
| 40 | Ver: "at least 10 years" before on-chain capacity is filled | ✅ | Clip 7, TBP #202 60:53 |
| 41 | September 1, 2018 stress test: about 2.1 million transactions in a day by BitInfoCharts' count, average fees under a cent | ✅ (press) | Cointelegraph, "Bitcoin Cash 'Stress Test' Results: 2.1 Million Transactions Cause No Surge in Fees" (Sept 2018), citing BitInfoCharts and an average fee of about $0.0017. Other outlets reported 2.2 to 2.3 million; the script uses the lowest and names the counter |
| 42 | Over the 31 days to November 29, 2026 the average Bitcoin Cash block was a tenth of a megabyte, about a third of 1 percent of the limit | [DATA] | Blockchair aggregate `bitcoin-cash/blocks?a=avg(size),max(size),sum(transaction_count),count()&q=time(2026-10-30..2026-11-29)`: avg 100,158 bytes over 4,465 blocks (largest 8.86 MB); 100,158 ÷ 32,000,000 = 0.31% |
| 43 | About 20,600 transactions a day over that month; about 20,400 in the first 13 days of May 2018 | [DATA] / ✅ | Same query: 639,151 transactions ÷ 31 days = 20,618. Blockchair, `q=time(2018-05-01..2018-05-13)`: 264,551 ÷ 13 = 20,350 (average block 71,570 bytes) |
| 44 | Bitcoin over the same windows: about 203,000 a day to about 580,000 | [DATA] / ✅ | blockchain.info chart API `n-transactions`: 2018-05-01..05-14 average 202,635; 2026-10-30..11-26 average 580,291 (the chart lags three days) |
| 45 | "Ver said ten years. Eight and a half have passed." | ✅ | May 13, 2018 to November 29, 2026 = 8 years 6.5 months |
| 46 | Bitcoin Cash upgraded on a calendar, every May and November; for November 15, 2018 Bitcoin ABC planned canonical transaction ordering and a new script instruction | ✅ primary | "2018 November 15 Network Upgrade Specification" (activation 1542300000): "enforce canonical transaction order", "Enable OP_CHECKDATASIG and OP_CHECKDATASIGVERIFY". https://upgradespecs.bitcoincashnode.org/2018-nov-upgrade/ |
| 47 | A second camp, announced by nChain where Craig Wright was chief scientist, backed by Calvin Ayre's mining pools | ✅ | The Block, 2018-11-04, "Summing up the Bitcoin Cash hard-fork debate": Bitcoin SV announced by nChain CEO Jimmy Nguyen, "brain-child of Craig Wright", supported by CoinGeek and SV Pool. Wright's nChain role is also set out in the COPA judgment. Ayre is CoinGeek's owner (Bitcoin Magazine, 2018-11-23) |
| 48 | Bitcoin SV wanted old script rules restored and the limit raised from 32 MB to 128 | ✅ | The Block, 2018-11-04 ("raise the block size from 32MB to a maximum of 128MB") |
| 49 | Block 556,766 is the last shared block, stamped 5:52 p.m. universal time; ten minutes later Bitcoin.com's pool mined the first ABC block | ✅ primary | Haskoin BCH API: 556,766 at 2018-11-15 17:52:01 UTC; 556,767 (BCH) at 18:02:16 UTC. WhatsOnChain: BSV 556,766 identical, mined by SVPool. First ABC block by Bitcoin.com: The Block, 2018-11-15 |
| 50 | The first SV block followed fifteen minutes after that, at 13.6 megabytes | ✅ primary | WhatsOnChain BSV block 556,767: 2018-11-15 18:16:57 UTC, 13,627,001 bytes, 68,705 transactions, miner "Mempool" |
| 51 | Both sides mined at a loss for days; Bitcoin Magazine, citing BitMEX Research, put the cost in the millions | ✅ (press) | Bitcoin Magazine, 2018-11-23, "One Week Later: The Latest Developments in the Bitcoin Cash Split" |
| 52 | Panel on TBP #232 (Nov 18, 2018): the BCH ticker "is dead"; "nobody really won" | ✅ | Clip 8, TBP #232 5:28 and 5:55. Speaker not certain (Taylor Monahan was the fourth host that day): script says "the panel", cut sheet says `TBP host`; **confirm by ear** |
| 53 | "Within about a week, by Bitcoin Magazine's account, most exchanges and wallets were treating the ABC chain as Bitcoin Cash" | ⚠️ attributed | Bitcoin Magazine 2018-11-23: most existing infrastructure "adopted Bitcoin Cash ABC as the new Bitcoin Cash", while names "still vary between exchanges" |
| 54 | "About eleven days in, the SV camp said it would stop contesting the name and trade as Bitcoin SV, BSV" | ⚠️ softened date | news.bitcoin.com, "Hash Wars Battle Comes to an End as BSV Plans to Add Replay Protection"; Bitcoin Magazine; Yahoo Finance/CCN ("BSV Backer Calvin Ayre Now Wants a Permanent Split"). Coverage places it on the 11th day (about Nov 26, 2018); CoinGeek's original statement was not retrieved, so no exact date is given |
| 55 | One Bitcoin Cash: 533 dollars on Nov 11, 2018; 185 on Nov 25; Bitcoin fell about 37 percent over the same two weeks | ✅ primary | CoinMarketCap snapshots 20181111 (BCH $533.34; BTC $6,411.27) and 20181125 (BCH $184.58; BTC $4,009.97 = −37.5%) |
| 56 | February 4, 2020: Bitcoin SV's "Genesis" upgrade removed the default block size limit | ✅ (project) | BSV Association wiki, "History of Bitcoin" (hub.bsvblockchain.org); Crypto.com summary. Project's own description |
| 57 | April 15, 2019: Binance, then the largest exchange by reported volume, announced it would delist the coin within the week; Kraken followed a day later | ✅ | Bloomberg, 2019-04-15, "Bitcoin Offshoot Slumps After Biggest Crypto Exchange Delisting" (delisting effective April 22); FXStreet 2019-04-17 and Decrypt on Kraken's April 16 announcement |
| 58 | Since 2016 Craig Wright had said publicly that he was Satoshi Nakamoto | ✅ | COPA v Wright [2024] EWHC 1198 (Ch), background section (public claim May 2016) |
| 59 | The Crypto Open Patent Alliance asked the High Court of England and Wales to rule | ✅ primary | Claim IL-2021-000019. https://www.judiciary.uk/judgments/copa-v-wright/ |
| 60 | March 14, 2024: Mr Justice Mellor declared Wright is not the author of the white paper and not the person who operated as Satoshi Nakamoto | ✅ primary (date via hearing record) | [2024] EWHC 1198 (Ch), para 7: declarations made "at the conclusion of closing submissions"; hearing dates end 14 March 2024; press of that day. Four declarations; the script gives the first two |
| 61 | Written judgment May 20, 2024: Wright "lied to the Court extensively and repeatedly"; documents forged "on a grand scale" | ✅ primary | [2024] EWHC 1198 (Ch), paras 2 and 5. https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/1198 |
| 62 | December 2024: the same court held Wright in contempt for bringing a further claim; twelve months, suspended two years | ✅ primary | [2024] EWHC 3315 (Ch) (contempt found, 19 Dec 2024) and [2024] EWHC 3316 (Ch) (sentencing: "a sentence of imprisonment of 12 months, suspended for 2 years"). https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/3315 and https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/3316 ; Law Gazette 2024-12-19 |
| 63 | Bitcoin SV's last 144 blocks carried about 547,000 transactions | [DATA] | WhatsOnChain `/v1/bsv/main/chain/stats`, 2026-11-30 ~03:35 UTC: `window_tx_count` 546,680 over 144 blocks; height 977,728 |
| 64 | One block was 43 megabytes with 3,846 transactions, about 11 kilobytes apiece | [DATA] | WhatsOnChain block 977,728 (2026-11-30 03:10:50 UTC): 43,183,277 bytes, 3,846 transactions = 11,228 bytes each |
| 65 | The market values Bitcoin SV at about 285 million dollars | [DATA] | CoinGecko `bitcoin-cash-sv`, 2026-11-30: $284.8M at $14.18 |
| 66 | Bitcoin ABC: from November 15, 2020 every block must pay 8 percent of the reward to an address ABC controlled | ✅ | Decrypt, 2020-11-16, "Bitcoin Cash Hard Fork: Here's What Happened"; CoinDesk 2020-11-15 (Nasdaq mirror) |
| 67 | Bitcoin Cash Node: the same software with that rule removed | ✅ | Same; BCHN November 2020 upgrade spec |
| 68 | Block 661,647 is the last shared block | ✅ primary | Haskoin BCH API: 661,647 at 2020-11-15 14:13:29 UTC; 661,648 at 14:16:57 UTC. Decrypt gives the same height and hash |
| 69 | More than 80 percent of miners had signalled for the client without the rule; a day later that chain was 121 blocks ahead | ✅ (press) | Decrypt, 2020-11-16 |
| 70 | The name and ticker BCH stayed with the majority; the ABC chain traded as BCHA | ✅ | Binance support announcement on the November 2020 fork; CoinMarketCap listed BCHA |
| 71 | July 1, 2021: BCHA became eCash, ticker XEC; one old coin became one million new units | ✅ primary | e.cash blog, 2021-07-02: "the token will be renamed from BCHA to XEC on July 1 at 12 PM UTC"; project FAQ: 1,000,000 XEC = 1 BCHA (a display change, not a token swap). https://e.cash/blog/bitcoin-abc-rebrands-to-ecash-becomes-the-first-bitcoin-based-network-to-offer-staking |
| 72 | Avalanche went live September 2022; staking rewards from each block began November 2023; since November 2025, final in about three seconds "by the project's account" | ✅ (project) / ⚠️ attributed | e.cash blog, "preconsensus-launch": post-consensus live September 14, 2022; pre-consensus activated November 15, 2025; "within 3 seconds". Staking rewards live November 15, 2023 (CoinMarketCap project description; e.cash/blog/avalanche) |
| 73 | eCash carried about 2,600 transactions in a day, at a market value of about 102 million dollars | [DATA] | Blockchair `ecash/stats`, 2026-11-30 03:33 UTC: `transactions_24h` 2,595; CoinGecko `ecash` $102.0M |
| 74 | Bitcoin Cash: one upgrade every May 15th. 2023: tokens on the chain itself | ✅ primary | BCHN upgrade specs index, https://upgradespecs.bitcoincashnode.org/ (2023-05-15 upgrade: CHIP-2022-02 CashTokens). Yearly May upgrades since 2021; May and November before that |
| 75 | 2024: a block limit that keeps 32 MB as its floor and rises by itself | ✅ primary | CHIP-2023-04 Adaptive Blocksize Limit Algorithm, activated 2024-05-15 12:00 UTC (timestamp 1715774400). https://upgradespecs.bitcoincashnode.org/2024-05-15-upgrade/ ; https://gitlab.com/0353F40E/ebaa |
| 76 | May 2026: loops and functions for its scripting language | ✅ (spec; activation per secondary reports) | BCHN 2026-05-15 upgrade specification and BCHN v29.0.0 release notes (four CHIPs: loops, functions, pay-to-script, bitwise). **Check a primary activation notice before publishing** |
| 77 | Bitcoin Cash reached block 840,000, its fourth halving, on April 3, 2024; Bitcoin 16 days later | ✅ primary | Haskoin BCH: block 840,000 at 2024-04-03 22:45:15 UTC. mempool.space: Bitcoin block 840,000 at 2024-04-20 00:09:27 UTC |
| 78 | "Largely because of those early bursts of fast blocks" | ⚠️ softened | The 2017 emergency rule is the accepted cause of BCH's lead in block height; "largely" because later algorithm drift also contributes |
| 79 | The median fee on Bitcoin Cash is less than a tenth of one cent; on Bitcoin about one cent | [DATA] | Blockchair stats, 2026-11-30: BCH `median_transaction_fee_usd_24h` 0.00076, average 0.0037; BTC median 0.0097, average 0.31 |
| 80 | The child was born with a difficulty of about 860 billion; tonight about 520 billion; the parent's has multiplied about 169 times | [DATA] | Block 478,559: 860.22 billion. Blockchair 2026-11-30: BCH `difficulty` 520,383,731,449; BTC 145,088,938,867,954 = 168.7 × 860.22 billion |
| 81 | April 30, 2024: the Department of Justice announced an indictment charging Roger Ver with mail fraud, tax evasion and filing false tax returns | ✅ primary | DOJ/IRS-CI release, "Early Bitcoin Investor Charged with Tax Fraud", April 30, 2024. https://www.irs.gov/compliance/criminal-investigation/early-bitcoin-investor-charged-with-tax-fraud . The release states: "An indictment is merely an allegation" |
| 82 | It concerned bitcoin held when he gave up his citizenship in 2014 and alleged a loss of at least 48 million dollars; he was arrested in Spain | ✅ primary | Same release: "caused a loss to the IRS of at least $48 million"; "Ver was arrested this weekend in Spain" |
| 83 | October 14, 2025: deferred prosecution agreement; Ver admitted willful failure to report all his bitcoin, paid nearly 50 million dollars in taxes, penalties and interest; the government moved to dismiss | ✅ primary | DOJ release 25-1032, "Roger Ver Admits to Misconduct and Enters into Deferred Prosecution Agreement", Oct 14, 2025. https://www.justice.gov/opa/pr/roger-ver-admits-misconduct-and-enters-deferred-prosecution-agreement . **Check for updates (whether the dismissal was entered) before publishing** |
| 84 | "All four chains are still adding blocks" | [DATA] | Heights 2026-11-30 ~03:35 UTC: Bitcoin 978,147; Bitcoin Cash 979,594; eCash 977,780; Bitcoin SV 977,728 |
| 85 | Market values: Bitcoin about 1.21 trillion dollars; Bitcoin Cash 4.3 billion; Bitcoin SV 285 million; eCash 102 million | [DATA] | CoinGecko simple price, 2026-11-30 03:33 UTC |
| 86 | The three descendants together: less than half of 1 percent of the parent | [DATA] | ($4.260B + $0.285B + $0.102B) ÷ $1,212.7B = 0.38% |
| 87 | One bitcoin held on July 31, 2017 and never touched is now four entries: 1 BTC about $60,300; 1 BCH about $212; 1 BSV about $14; 1,000,000 XEC about $5 | [DATA] | CoinGecko: BTC $60,297; BCH $211.82; BSV $14.18; XEC $0.00000508 (× 1,000,000 = $5.08). Assumes the holder controlled the keys through all three splits |
| 88 | On its first Sunday, August 6, 2017, one Bitcoin Cash was 221 dollars; tonight 212 | ✅ primary / [DATA] | https://coinmarketcap.com/historical/20170806/ : BCH $220.66 (BTC $3,213.94); CoinGecko now $211.82 |
| 89 | Ver said his site might one day list Bitcoin Cash simply as Bitcoin | ✅ | TBP #202 54:04: "Maybe one day if Bitcoin Cash gets even more traction, we'll switch the entire website over to calling Bitcoin Cash just Bitcoin parentheses BCH" |
| 90 | "The market's own registers have not made that change. BTC is Bitcoin, and BCH is Bitcoin Cash." | ✅ | CoinGecko and CoinMarketCap listings, 2026-11-30 |
| 91 | "Three times this family split, and three times the name went where most miners and most exchanges went" | ✅ (summary) | Rows 11, 53–54, 69–70 |
| 92 | "Cheap payments held. Merchant adoption we could not measure. The overtaking did not happen." | ✅ (summary) | Rows 79, 33, 35–37 |
| 93 | "Corey Petty's objection has not been tested either" | ✅ (summary) | Row 42: blocks at about 0.3% of the limit |

**Cut or not used**

| Item | Verdict | Why |
|---|---|---|
| Hash-rate comparison in exahashes (Bitcoin about 940–990 EH/s, Bitcoin Cash about 4.2 EH/s) | ✂️ | Sources disagreed by window (Blockchair 24 h vs mempool.space 3-day); difficulty (row 80) is exact and was used instead |
| Bitcoin ABC's ten-block "checkpoint" rule of November 2018 | ✂️ | True (Bitcoin Magazine 2018-11-23; BitMEX Research) but cut for length |
| Reported attacks on Bitcoin SV in mid-2021 | ✂️ | Sources disagree on how to characterise them |
| Binance's chief executive's 2019 remarks about Craig Wright | ✂️ | An individual's characterisation, not a court finding |
| Coinbase ending Bitcoin SV support (notice Nov 7, 2023; effective Jan 9, 2024) | ✂️ | Sources conflict on what support remained after 2021 |
| The Kleiman and McCormack cases | ✂️ | Outside the scope of the chain's family tree; COPA v Wright is the ruling on the identity claim |
| "BCC" versus "BCH" as the first ticker | ✂️ | No primary source retrieved |
| Ver's sale of bitcoin in November 2017 (in the 2024 indictment) | ✂️ | An allegation in a dismissed-on-motion case; not needed |

**Still open**

| Item | Status |
|---|---|
| Speaker names on Clips 1, 2 and 8 (`TBP host`) and Clip 6 (Corey Petty, from context) | ☐ confirm by ear |
| "Ver" and "Mow" pronunciations | ☐ confirm by ear against the archive audio |
| Page capture of blockchain.com's explorer (a script-rendered page) | ☐ check the capture is not blank; fallback `https://bch.loping.net/block-height/478559` |
| Page capture of justice.gov (the April 2024 release returned an empty page to one fetch; the IRS mirror is used for that one) | ☐ check; fallback for the October 2025 release: `https://www.irs.gov/compliance/criminal-investigation/roger-ver-admits-to-misconduct-and-enters-into-deferred-prosecution-agreement` |

### Live data (retrieved 2026-11-30 ~03:35 UTC, i.e. evening of 2026-11-29 US; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| Bitcoin price / market value | $60,297 / $1,212.7B | `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,bitcoin-cash,bitcoin-cash-sv,ecash&vs_currencies=usd,btc&include_market_cap=true` |
| Bitcoin Cash price / market value | $211.82 / $4.260B (0.00351 BTC) | same |
| Bitcoin SV price / market value | $14.18 / $284.8M | same (`bitcoin-cash-sv`) |
| eCash price / market value | $0.00000508 / $102.0M | same (`ecash`) |
| Block heights | BTC 978,147 · BCH 979,594 · XEC 977,780 · BSV 977,728 | `https://api.blockchair.com/{bitcoin,bitcoin-cash,ecash}/stats`; `https://api.whatsonchain.com/v1/bsv/main/chain/info` |
| Difficulty | BTC 145,088,938,867,954 · BCH 520,383,731,449 · BSV 38,504,037,631 · XEC 6,670,079,427 | same |
| Bitcoin Cash, 24 h | 17,105 transactions; median fee $0.00076; average fee $0.0037 | Blockchair `bitcoin-cash/stats` |
| Bitcoin, 24 h | 581,214 transactions; median fee $0.0097; average fee $0.31 | Blockchair `bitcoin/stats` |
| Bitcoin Cash, 31 days to Nov 29 | 639,151 transactions (20,618 a day); average block 100,158 bytes; 4,465 blocks; largest 8.86 MB | Blockchair `bitcoin-cash/blocks?a=avg(size),max(size),sum(transaction_count),count()&q=time(2026-10-30..2026-11-29)` |
| Bitcoin, Oct 30 – Nov 26 | 580,291 transactions a day | `https://api.blockchain.info/charts/n-transactions?timespan=31days&format=json&sampled=false` |
| Bitcoin SV, last 144 blocks | 546,680 transactions; block 977,728 = 43.18 MB, 3,846 transactions | `https://api.whatsonchain.com/v1/bsv/main/chain/stats`; `/block/height/977728` |
| eCash, 24 h | 2,595 transactions | Blockchair `ecash/stats` |
| Lightning capacity | 3,053.8 BTC in 26,395 channels | `https://mempool.emzy.de/api/v1/lightning/statistics/latest` |

Note: Blockchair's free API began refusing aggregate queries (HTTP 430) partway through the research. The Bitcoin Cash 31-day and May 2018 aggregates were retrieved before that; allow time between calls when refreshing.

---

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | TBP143 (2017-08-04) | 72:02, then 72:29 | TBP host | "They said we don't like this piece of software upgrade" / "so if you had like two bitcoins" | ~27 s, two cuts |
| 2 | TBP143 | 77:14 | TBP host | "Now, if you had one Bitcoin, that means you have one Bitcoin cash" | ~17 s |
| 3 | TBP148 (2017-08-20) | 54:54 | Samson Mow (guest) | "the media has been saying that the bitcoin cash fork is a split" | ~27 s |
| 4 | TBP #202 (2018-05-13) | 28:09, then 29:05, then 29:05 | Roger Ver (guest) | "And right now, I think Bitcoin cash is in the pole position" / "Lightning Network doesn't exist today" / "And there's, what, maybe three web shops" | ~30 s, three cuts |
| 5 | TBP #202 | 44:03 | Roger Ver | "And it will only take maybe another year and a year and a half" | ~26 s |
| 6 | TBP #202 | 55:54, then 56:51 | Corey Petty (host; from context) | "Yeah, you can't have a worldwide network use a single blockchain" / "and I don't feel in terms of my personal scientific background" | ~34 s, two cuts |
| 7 | TBP #202 | 60:53 | Roger Ver | "Today is 2018. Look at how much better computers are than 2008" | ~16 s |
| 8 | TBP #232 (2018-11-18) | 5:28, then 5:55 | TBP host (panel; possibly Taylor Monahan) | "it seems like bch as a ticker at least is dead" / "so to have a hard fork where the sort of original name dies" | ~25 s, two cuts |

Total about 3:22. All quotes verified word for word against the transcript JSON (`clipcheck.py`: OK on all eight). Clip 1's first cut begins mid-segment at 72:02; the second begins mid-segment at 72:29. Clip 4's second and third cuts are both inside the 29:05 segment, about eight seconds apart.

---

## C. Show notes (paste into Spotify / YouTube description)

**The Bitcoin Cash Split | Then / Now, from The Bitcoin Podcast archive**

On August 1, 2017, block 478,559 began a second Bitcoin. This episode reads the family tree that followed: Bitcoin Cash in 2017, the split into Bitcoin ABC and Bitcoin SV in November 2018, and the November 2020 split that produced eCash. For each birth we record the date, who kept the name and the ticker, and what was inherited. Then we hold what was said on The Bitcoin Podcast in 2017 and 2018, by our hosts, by Samson Mow and by Roger Ver, against today's block sizes, transaction counts, fees, mining difficulty and market values.

**Chapters**
0:00 Entry One: A Birth Notice
1:40 The Parent: Bitcoin, Through Block 478,558
2:55 First Generation: Bitcoin Cash, Born August 1, 2017
5:25 The Child's Advocate: May 13, 2018
9:10 Second Generation: The Twins of November 15, 2018
11:05 The Branch That Claimed the Founder
12:35 Third Generation: November 15, 2020
13:50 The One That Kept the Name
15:30 The Tree As It Stands: November 29, 2026
(estimates; replace with `chapters.txt` after the build)

**Archive episodes quoted**
- TBP143, Damned If You Do, Bored If You Don't (August 4, 2017): https://thebitcoinpodcast.com/episodes/tbp/192-tbp143-damned-if-you-do-bored-if-you-dont
- TBP148, Controversial Persona, with Samson Mow (August 20, 2017): https://thebitcoinpodcast.com/episodes/tbp/203-tbp148-controversial-persona
- TBP #202, Roger Ver (May 13, 2018): https://thebitcoinpodcast.com/episodes/tbp/359-tbp-202-roger-ver
- The Bitcoin Podcast #232, Matthew Aaron (November 18, 2018): https://thebitcoinpodcast.com/episodes/tbp/507-the-bitcoin-podcast-232-matthew-aaron
- Also cited: TBP146, The Rise and Rise of Charlie Shrem (August 13, 2017): https://thebitcoinpodcast.com/episodes/tbp/198-tbp146-the-rise-and-rise-of-charlie-shrem

**Sources**
- Bitcoin Cash block 478,559 (August 1, 2017): https://www.blockchain.com/explorer/blocks/bch/478559
- UAHF Technical Specification, v1.6, July 24, 2017: https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/uahf-technical-spec.md
- November 13th Bitcoin Cash Hardfork Technical Details (2017): https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/nov-13-hardfork-spec.md
- May 2018 Hardfork Specification (32 MB): https://github.com/bitcoincashorg/bitcoincash.org/blob/master/spec/may-2018-hardfork.md
- 2018 November 15 Network Upgrade Specification: https://upgradespecs.bitcoincashnode.org/2018-nov-upgrade/
- Bitcoin Cash Node upgrade specifications, 2017–2026: https://upgradespecs.bitcoincashnode.org/
- CHIP-2023-04, Adaptive Blocksize Limit Algorithm for Bitcoin Cash: https://gitlab.com/0353F40E/ebaa
- Coinbase, "Update for customers with bitcoin stored on Coinbase" (July 27, 2017): https://www.coinbase.com/blog/update-for-customers-with-bitcoin-stored-on-coinbase
- Coinbase, "Update on Bitcoin Cash" (August 3, 2017), archived: https://web.archive.org/web/20170905081745/https://blog.coinbase.com/update-on-bitcoin-cash-8a67a7e8dbdf
- TechCrunch on Coinbase's Bitcoin Cash launch and its internal investigation (December 19, 2017): https://techcrunch.com/2017/12/19/coinbase-inside-information-bitcoin-cash-launch/
- CoinMarketCap historical snapshots: https://coinmarketcap.com/historical/20170806/ · /20171112/ · /20171231/ · /20180513/ · /20181111/ · /20181125/ · /20191117/
- Cointelegraph, "Bitcoin Cash 'Stress Test' Results: 2.1 Million Transactions Cause No Surge in Fees" (September 2018): https://cointelegraph.com/news/bitcoin-cash-stress-test-results-21-million-transactions-cause-no-surge-in-fees
- The Block, "Summing up the Bitcoin Cash hard-fork debate" (November 4, 2018): https://www.theblock.co/news/markets/2018-11-04-summing-up-the-bitcoin-cash-hard-fork-debate-2749
- The Block, "Bitcoin Cash hard fork activates, splitting the chain in two" (November 15, 2018): https://www.theblock.co/linked/3408/bitcoin-cash-hard-fork-activates-splitting-the-chain-in-two
- Bitcoin Magazine, "One Week Later: The Latest Developments in the Bitcoin Cash Split" (November 23, 2018): https://bitcoinmagazine.com/technical/one-week-later-latest-developments-bitcoin-cash-split
- Bitcoin.com News, "Hash Wars Battle Comes to an End as BSV Plans to Add Replay Protection" (November 2018): https://news.bitcoin.com/hash-wars-battle-comes-to-an-end-as-bsv-plans-to-add-replay-protection
- Bloomberg, "Bitcoin Offshoot Slumps After Biggest Crypto Exchange Delisting" (April 15, 2019): https://www.bloomberg.com/news/articles/2019-04-15/bitcoin-offshoot-slumps-after-biggest-crypto-exchange-delisting
- FXStreet, "Cryptocurrency exchange Kraken announces Bitcoin SV delisting" (April 17, 2019): https://www.fxstreet.com/cryptocurrencies/news/cryptocurrency-exchange-kraken-announces-bitcoin-sv-delisting-201904170957 ; Decrypt on the April 2019 delistings: https://decrypt.co/6537/binance-kraken-shapeshift-bitcoin-sv
- BSV Association, "History of Bitcoin" (Genesis upgrade, February 4, 2020): https://hub.bsvblockchain.org/wiki/introduction/history-of-bitcoin
- COPA v Wright, High Court of England and Wales, [2024] EWHC 1198 (Ch), May 20, 2024: https://www.judiciary.uk/judgments/copa-v-wright/ and https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/1198
- COPA v Wright, contempt, [2024] EWHC 3315 (Ch) and sentencing, [2024] EWHC 3316 (Ch), December 2024: https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/3315 · https://caselaw.nationalarchives.gov.uk/ewhc/ch/2024/3316
- Decrypt, "Bitcoin Cash Hard Fork: Here's What Happened" (November 16, 2020): https://decrypt.co/48409/bitcoin-cash-hard-fork-heres-what-happened
- e.cash, "Bitcoin ABC Rebrands to eCash" (July 2, 2021): https://e.cash/blog/bitcoin-abc-rebrands-to-ecash-becomes-the-first-bitcoin-based-network-to-offer-staking
- e.cash, Avalanche Pre-Consensus launch (November 2025): https://e.cash/blog/preconsensus-launch
- U.S. Department of Justice, "Early Bitcoin Investor Charged with Tax Fraud" (April 30, 2024): https://www.irs.gov/compliance/criminal-investigation/early-bitcoin-investor-charged-with-tax-fraud
- U.S. Department of Justice, "Roger Ver Admits to Misconduct and Enters into Deferred Prosecution Agreement" (October 14, 2025): https://www.justice.gov/opa/pr/roger-ver-admits-misconduct-and-enters-deferred-prosecution-agreement
- Live figures (November 30, 2026, about 03:35 UTC): CoinGecko price API; Blockchair statistics for Bitcoin, Bitcoin Cash and eCash; WhatsOnChain for Bitcoin SV; blockchain.info transaction chart; mempool.emzy.de Lightning statistics; Haskoin and mempool.space for block timestamps

**Footage credits**
- "One Year. One Tree. One Drone." by Marius Arnesen, Wikimedia Commons, CC BY 3.0
- "Lima Bean Time Lapse" by David Marvin, Wikimedia Commons, CC BY 3.0

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
