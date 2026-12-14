# Episode 5: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (the two archive transcripts, Maker's own posts through the Wayback Machine, the open-source contracts, the live contracts on Ethereum, Sky's dashboard, the text of the law), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | Spring 2019: Hashing It Out gave MakerDAO two full episodes; guest Nik Kunkel, Maker's head of backend services; one on economics, one on engineering | ✅ | Episode pages `content/episodes/hio/047-…` (2019-05-30) and `048-…` (2019-06-05); host intro, HIO47 @ 1:11 ("head of backend services for MakerDAO"); HIO48 @ 1:35 |
| 2 | Kunkel said about 80 million Dai existed, all backed by ether | ✅ transcript | HIO47 @ 24:15 ("the die supply is at around 80 million, 81 million"); @ 12:05 ("Right now, we're just using ETH") |
| 3 | As we record, the core contracts stand behind about $6 billion of coins, roughly 75 times as much | [DATA] ✅ | Sky dashboard (Block Analitica), info.skyeco.com, "Total Supply" 6,012,502,689 on 2026-11-29. 6,013M ÷ 80.5M = 74.7. **Other counts differ, see row 62** |
| 4 | Rebuilt piece by piece; renamed Sky in 2024 | ✅ | The Block, "MakerDAO rebrands to Sky" (2024-08-27); new tokens live 2024-09-18 |
| 5 | A host said he came in a pure skeptic and left 75 percent of the way there | ✅ transcript (paraphrased on screen) | HIO48 @ 67:18 ("i came in as a pure skeptic intentionally … i came out … as a person who is uh 75 there") |
| 6 | A host's arithmetic: $150 of ether in, at most 100 Dai out | ✅ transcript | HIO47 @ 4:02; Kunkel confirms @ 5:56 ("That's correct") |
| 7 | No lender on the other side ("a loan from themselves") | ✅ clip 1 | HIO47 @ 4:33–5:03 |
| 8 | 2019: ether only, hard ceiling of 100 million Dai | ✅ transcript | HIO47 @ 24:15 ("Currently for Ethereum, the debt ceiling is 100 million die") |
| 9 | Next version: many collaterals managed like a portfolio; he floated tokenized gold, shares of Amazon, a pilot for borrowing against invoices | ✅ transcript | HIO47 @ 46:35–47:36 (portfolio; Digix gold); @ 43:27 (tokenized Amazon share); HIO48 @ 44:39–47:29 (Tradeshift invoice pilot; the toy-factory example) |
| 10 | Multi-Collateral Dai went live November 18, 2019 | ✅ primary | Maker press release, PR Newswire (2019-11-18); The Block (2019-11-18) |
| 11 | March 17, 2020: holders approved USDC, a dollar token issued by Circle, as collateral | ✅ | Maker blog, "USDC Approved by Maker Governance as the Third Collateral Type" (2020-03-17); CoinDesk; Cointelegraph |
| 12 | October 2022: Maker began moving $500 million into short-term US Treasuries and corporate bonds | ✅ | The Block, "MakerDAO initiates $500 million investment in US treasuries, corporate bonds" (2022-10-06); Blockworks (Oct 2022) |
| 13 | By June 2023, per The Block, Treasury holdings had reached $1.2 billion | ⚠️ attributed | The Block, "MakerDAO purchases $700 million in Treasury bonds, grows holdings to $1.2 billion" (2023-06-21) |
| 14 | "Not a toy maker's invoice… the debt of the United States government" | ✅ framing of rows 9, 12, 13 | The invoice example on the show was a toy manufacturer supplying Walmart (HIO48 @ 45:39) |
| 15 | As we record, loans against ether in the core vaults are about $367 million, a little over 5 percent of the machine's debt | [DATA] ✅ | On chain, `Vat.ilks()`: ETH-A 177.3M + ETH-C 178.0M + ETH-B 1.8M + WSTETH-A 4.3M + WSTETH-B 5.3M = 366.7M. Sky dashboard "Core" group 368.5M (incl. 1.8M WBTC) of 6,778.6M debt = 5.4% |
| 16 | November 12, 2026: Sky's risk adviser BA Labs recommended closing those vaults to new borrowing | ✅ | The Defiant, "Sky Advisor Proposes Halting New Core Vault Borrowing" (2026-11-12), via cryptonews.net: ceilings to zero for ETH-A/B/C and WSTETH-A/B; 376.33M of debt across 771 vaults; existing loans unaffected |
| 17 | "On the chain today, their ceilings read zero" | [DATA] ✅ | `Vat.ilks()` `line` = 0 for ETH-A, ETH-B, ETH-C, WSTETH-A, WSTETH-B at block 26,522,540 (2026-11-29). The script does not say when the change executed; no article on the execution was found |
| 18 | About six-tenths of the debt is credit to a handful of allocators, the largest being the lending protocol Spark; another three-tenths is a reserve of USDC | [DATA] ✅ | Sky dashboard groups, 2026-11-29 18:06 UTC: Spark 38.2%, Grove 19.7%, Obex 3.1%, Osero 0.4% (61.4% together); "Stablecoins" 29.8% = 2,022.7M. Matches `Vat.ilks()` ALLOCATOR-SPARK-A 2,592.7M, ALLOCATOR-BLOOM-A + ALLOCATOR-GROVE-A 1,335.6M, ALLOCATOR-OBEX-A 207.3M |
| 19 | "Allocators… place it elsewhere" is as far as the script goes | ⚠️ deliberately general | What each allocator holds (lending markets, tokenized Treasury funds, credit) was not audited for this episode |
| 20 | Kunkel called himself one of Maker's two oracle guys | ✅ transcript | HIO48 @ 2:05 ("me and Mariano Conti… we're the Oracle's guys") |
| 21 | 15 feeds; the contract takes the median | ✅ clip 2 | HIO48 @ 3:05–3:33 |
| 22 | `median` contract: each price signed by an approved feed, prices sorted, middle one stored | ✅ primary | `median.sol`, `poke()`, lines 109–126: https://github.com/sky-ecosystem/median/blob/master/src/median.sol |
| 23 | The rebuilt machine acts on a price one hour after the feeds report it | ✅ | Maker blog (2020-04-01) refers to "the Protocol's one-hour window"; on chain `PIP_ETH.hop()` = 3600. ✏️ draft said the delay was "added in 2019"; that could not be dated, so the script only says the rebuilt machine has it |
| 24 | March 12, 2020: ether fell 43% in a day, from $194 to $111 | ✅ | Glassnode, "What Really Happened To MakerDAO?" (2020-03-17) |
| 25 | Per Glassnode: fees rose about tenfold; Maker's feed could not get updates through; when one landed the price dropped more than 20% at once | ⚠️ attributed | Same ("gas prices shot up by an order of magnitude"; "the Maker 'Medianizer' failed to update"; "the reported price instantly decreased by over 20%") |
| 26 | 2023: the team behind Maker's oracles set up as a separate outfit, Chronicle Labs; founder Niklas Kunkel | ✅ | The Defiant, interview with "founder Niklas Kunkel"; The Block (2025-03-26), "Why Chronicle, Ethereum's first oracle, is raising a seed round"; Chronicle Labs received a Maker grant in July 2023 and launched publicly Sept 2023 (Token Terminal) |
| 27 | The ether feed's delay read on chain: 3,600 seconds | [DATA] ✅ | `PIP_ETH.hop()` at 0x81FE72B5A8d1A857d176C3E7d5Bd2679A9B85763, 2026-11-29 |
| 28 | Early 2019: collateral sold at a fixed 3% under the feed, first come first served; an auction was to replace it | ✅ transcript | HIO47 @ 28:09 and 29:34 |
| 29 | Kunkel on auctions and "perfect price discovery" | ✅ clip 3 | HIO47 @ 31:12, 31:40 |
| 30 | A host answered that an auction depends on the nature of the participants | ✅ transcript | HIO47 @ 32:05 ("it does depend on the nature of the participants in the auction") |
| 31 | "we have never, ever had an underwater loan" | ✅ clip 4 | HIO48 @ 61:08–61:37, answering the "favorite moment" question @ 60:43 |
| 32 | Black Thursday was nine months after the episode | ✅ | 2019-06-05 to 2020-03-12 |
| 33 | The auction contract that day: a bid had only to beat the bid before it; the opening bid had nothing before it | ✅ primary | `flip.sol` at tag 1.0.1, `tend()`, lines 131–147 (`require(bid > bids[id].bid)`): https://github.com/sky-ecosystem/dss/blob/1.0.1/src/flip.sol |
| 34 | Most bots could not get transactions through; Maker's review counted four keepers; some bidders won with bids a sliver above zero | ✅ primary | Maker blog, "The Market Collapse of March 12-13, 2020: How It Impacted MakerDAO" (2020-04-01): "There were four Keepers operating multiple bots"; "bids decimal points above zero" |
| 35 | 3,994 liquidations on March 12–13; 1,462 (more than a third) went for nothing; about $8.3 million of ether | ⚠️ attributed ("one analysis") | Whiterabbit, "Black Thursday for MakerDAO: $8.32 million was liquidated for 0 DAI" (2020-03-14): "Out of 3994 liquidation transactions, 1462 (36.6%) were realized with 100% discount" |
| 36 | Maker put the hole at more than 5.4 million Dai | ✅ primary | Maker blog (2020-04-01): "a collateral auction shortfall amounting to approximately 5.4M+ Dai". Other counts: 5.67M (Whiterabbit), about 4.5M (Glassnode, The Block) |
| 37 | April 19, 2021: the replacement auction went to a vote; price starts high and falls on a schedule; a Dutch auction | ✅ primary | Maker blog, "The Liquidations 2.0 Upgrade Executive Vote is Live" (2021-04-19), via Wayback; the Dog/Clipper contracts are in today's chainlog |
| 38 | 2019: MKR holders voted on settings, collected fees (through buy-and-burn), and stood behind losses | ✅ transcript | HIO47 @ 8:18–10:41, 12:05, 36:11 |
| 39 | MKR minting to cover bad debt | ✅ clip 5 | HIO47 @ 10:15–10:41 |
| 40 | The mechanism had never fired when he said it | ✅ | No MKR debt auction before March 2020: The Block, "In a first, MakerDAO protocol to auction MKR tokens" (2020-03-12) |
| 41 | From March 19, 2020, over ten days: 20,980 new MKR sold in 106 auctions for 5.3 million Dai | ✅ | Maker blog (2020-04-01): "As of March 29, 20,980 MKR was auctioned for 5.3M Dai"; The Block (2020-03-31): March 19–28, 106 auctions, 36 bidders |
| 42 | The Block reported Paradigm won 72 of them | ⚠️ attributed | The Block (2020-03-31), citing Paradigm's own statement |
| 43 | Dai holders did not pay; MKR holders did through dilution; vault owners whose ether sold for nothing took the worst | ✅ | Maker blog (2020-04-01); Glassnode: liquidated owners "lost 100% of their collateral" |
| 44 | Backstop token is now SKY, 24,000 per MKR | ✅ | The Block (2024-08-27); on chain the governance contract's token is SKY (`MCD_ADM.gov()` = SKY, 2026-11-29) |
| 45 | About 82,600 MKR not yet traded in | [DATA] ✅ | MKR `totalSupply()` = 82,589.18 at block 26,522,540 (MKR is burned on conversion) |
| 46 | 2019: MKR worth about $650 million behind 80 million Dai, about $8 per dollar | ✅ transcript | HIO47 @ 51:15 ("a market cap of like 650 million"); 650 ÷ 80 = 8.1 |
| 47 | Now: SKY worth about $1.1 billion behind $6 billion, about 18 cents | [DATA] ✅ | CoinGecko 2026-11-29 17:53 UTC: SKY market cap $1.095B; Sky dashboard total supply 6.013B; 0.182 |
| 48 | "Collateral is the first line of defense, and this token is the last" | ✅ design | Maker blog (2020-04-01); HIO47 @ 51:43 |
| 49 | 2019: one lever, the borrowing rate; Dai at 96–98 cents; rate raised from 0.5% to 19.5% | ✅ transcript | HIO47 @ 19:38–20:33 |
| 50 | A host had heard the bank-reserve pitch at a meetup in Boston | ✅ clip 6 | HIO47 @ 61:06–61:45 |
| 51 | December 2020: the Peg Stability Module, Dai for USDC one for one | ✅ | Maker governance summary: PSM-USDC-A vote passed 2020-12-19, executed 2020-12-21 (hackmd.io/@govsummaries); Dewiz PSM overview |
| 52 | March 11, 2023: Circle disclosed $3.3B at Silicon Valley Bank; USDC about 87 cents; more than half of Dai's collateral was USDC; Dai about 88 cents | ✅ (secondary) | The Block (2023-03-11, 2023-03-14); FXStreet (2023-03-13); Galaxy Research, "USDC's Fall Below $1 Sent Ripples Across DeFi" |
| 53 | November 19, 2026: CoinDesk published Inca Digital's findings: $518 million in swaps through the module from wallets linked to hackers and sanctioned groups | ⚠️ attributed to CoinDesk and Inca | CoinDesk (2026-11-19, K. Sandor), "North Korean Hackers Used Sky's Stablecoin System…"; 422 wallets; $101.9M tied to North Korean actors. The script does not say the funds were stolen funds and does not say Sky was breached |
| 54 | Sky's foundation: under 0.06% of the module's volume; nearly all through third-party apps | ⚠️ attributed | Same; Sky Frontier Foundation statement as reported by CoinDesk and ForkLog (2026-11-19) |
| 55 | Within hours, by ChainCatcher's count, $1.69 billion of USDC left the reserve | ⚠️ attributed, single source | ChainCatcher via RootData (2026-11-20). Crypto Briefing (2026-11-19) says "more than $1.5 billion", from about $2.5B to under $1B. **Check for a primary account from Sky before publishing** |
| 56 | DefiLlama: USDS supply 5.2 billion on Nov 18, 3.2 billion two days later | [DATA] ✅ | `stablecoins.llama.fi/stablecoin/209`: 5.242B (2026-11-18), 3.207B (2026-11-20) |
| 57 | USDS low of 99.6 cents on CoinGecko's hourly data | [DATA] ✅ | CoinGecko `coins/usds/market_chart?days=14`: low $0.9962 at 2026-11-19 21:00 UTC |
| 58 | "It paid people out at a dollar" | ✅ follows from rows 55–57 | The script does not say why holders left; it says they left after the report |
| 59 | As we record, the reserve is back to about 2 billion USDC | [DATA] ✅ | USDC `balanceOf(0x37305B1cD40574E4C5Ce33f8e8306Be057fD7341)` = 2,021.97M at block 26,522,540; Sky dashboard "Stablecoins" 2,022.7M |
| 60 | Dai Savings Rate as the "lever on demand"; working example 6% paid from borrower fees | ✅ clip 7 + transcript | HIO48 @ 39:14–41:14 |
| 61 | DSR shipped at 2% in Nov 2019; voted to zero in the March 2020 crisis; as high as 8% in Aug 2023; 15% for a while from March 2024 | ✅ | PR Newswire (2019-11-18); Maker blog executive vote, March 2020 ("set the Dai Savings Rate to 0%"); CoinDesk (2023-07-27) and Decrypt (Aug 2023); The Block (2024-03-09, "from 5% to 15%") |
| 62 | Per Blockworks, for most of 2023 the biggest earner was the portfolio of government debt | ⚠️ attributed | Blockworks, "MakerDAO balance sheet now majority crypto-backed loans". Other measures: about 80% of fee income (BeInCrypto, citing IntoTheBlock) |
| 63 | Sky Savings Rate 3.8%, about $2 billion on deposit; Dai Savings Rate 1.25% | [DATA] ✅ | On chain `sUSDS.ssr()` → 3.80% a year; `Pot.dsr()` → 1.25%; Sky dashboard savings TVL $2.05B |
| 64 | Kunkel: the system would work the same if Maker the organization disappeared; MKR holders can upgrade it by vote | ✅ clip 8 | HIO48 @ 15:01, 26:24 |
| 65 | July 20, 2021: the Maker Foundation announced it would dissolve; the contracts kept running | ✅ | Maker blog, "MakerDAO Has Come Full Circle" (2021-07-20); Decrypt (2021-07-20). The post said it would dissolve "within the next few months" |
| 66 | 2019: the biggest vote so far drew 185,000 MKR of a million | ✅ transcript | HIO47 @ 53:15 (he says "1 billion" once, a slip; total supply was 1 million, as he says @ 39:59) |
| 67 | Nov 2024: The Block found four entities cast nearly all the votes on keeping the Sky name | ⚠️ attributed | The Block (2024-11-07) |
| 68 | Aug 2025: S&P Global rated Sky B-minus, reportedly the first such rating for a DeFi protocol; "highly centralized governance"; weak capital; Christensen about 9% of governance tokens, low turnout | ⚠️ attributed | The Block (2025-08-07), quoting S&P; Cointelegraph (2025-08-08) |
| 69 | Emergency shutdown: enough MKR could trigger it, stop the system, let holders claim collateral; a May 2025 vote proposed disabling it by setting the trigger to infinity | ✅ primary | Sky developer docs, "Emergency Shutdown" (marked deprecated); executive vote of 2025-05-15, "MKR-to-SKY Upgrade Phase One…" (vote.makerdao.com) |
| 70 | The trigger is set to the largest number the contract can hold | [DATA] ✅ | `ESM.min()` at 0x09e05fF6142F2f9de8B6B65855A1d56B6cfE4c58 = 2^256 − 1, 2026-11-29 |
| 71 | Aug 2024: word spread USDS would be able to freeze balances; Christensen said not at launch, governance could add it by upgrade | ✅ | Cointelegraph and DL News (2024-08-27/28); Decrypt (2024-09-06) |
| 72 | USDS code: governance-authorized addresses may replace it; transfer checks an address and a balance only | ✅ primary | `Usds.sol` lines 73 and 107–120: https://github.com/sky-ecosystem/usds/blob/master/src/Usds.sol |
| 73 | The live USDS contract still points at the original version | [DATA] ✅ | ERC-1967 implementation slot of 0xdC035D45d973E3EC169d2276DDab16f1e407384F = 0x1923DfeE706A8E78157416C29cBCCFDe7cdF4102, the `USDS_IMP` in Sky's chainlog, 2026-11-29 |
| 74 | Circle can freeze the reserve address, and cannot freeze just a portion of it; it has not done so | ⚠️ attributed to CoinDesk | CoinDesk (2026-11-19) |
| 75 | Kunkel on regulators: "I think they're going to fall in love with it" | ✅ transcript (quoted in narration) | HIO48 @ 34:09 |
| 76 | US stablecoin law passed July 2025 requires issuers to have the technical ability to block and freeze transactions and to obey lawful orders | ✅ primary | Public Law 119-27 (GENIUS Act), approved 2025-07-18: issuers must have "technical capabilities, policies, and procedures to block, freeze, and reject specific or impermissible transactions", plus the lawful-order provisions |
| 77 | "Whether, and how, that reaches a machine like this one is unsettled"; S&P listed regulation among its risks | ⚠️ deliberately open | No ruling or guidance found on DAI/USDS; S&P cited "ongoing uncertainty on future regulatory treatment" (The Block, 2025-08-07) |
| 78 | The two coins come to about $6 billion in a market of 282 billion led by Tether at 173 | [DATA] ✅ | Sky dashboard 6.013B; DefiLlama `stablecoins?includePrices=true`, 2026-11-29: total $282.2B, USDT $173.5B, USDC $69.5B |
| 79 | The host kept the last quarter back because he had more to learn | ✅ transcript | HIO48 @ 67:18 ("i always leave … that little bit extra because i got more to learn") |
| 80 | Closing line of advice ("know what stands behind it, and know who can switch it off") | ✅ the one permitted advice line | (none) |
| (none) | Kunkel's "about 2% of all ether, a little over 2 million" locked in Maker | ✂️ cut for length; not checked independently | HIO48 @ 20:29 |
| (none) | His prediction of wallets, exchanges and an app in Argentina built on the savings rate | ✂️ cut for length; no clean "now" figure | HIO48 @ 42:19–43:44 |
| (none) | A host: "sometimes you won't know until the bad [stuff] happens" | ✂️ cut for length | HIO48 @ 65:51 |
| (none) | The class action by vault owners after Black Thursday, and the later compensation vote | ✂️ not used: not re-verified today | (none) |
| (none) | Total supply: sources disagree. Sky dashboard 6.01B; DefiLlama DAI 3.71B + USDS 3.11B = 6.83B; ERC-20 `totalSupply()` DAI 4.336B + USDS 3.110B = 7.45B (includes about 0.8B of Dai pre-minted and unsold inside the PSM); CoinGecko market caps DAI 4.33B, USDS 6.26B | ⚠️ the script uses Sky's own dashboard figure throughout | sources as named, all 2026-11-29 |
| (none) | Speaker of clip 6, and of the "75 percent" and "more to learn" lines | ☐ **still open: Dee to confirm by ear** (likely Colin Cuche; the two hosts heard are Corey Petty and Colin Cuche, though the episode page lists other authors) | (none) |

### Live data (retrieved 2026-11-29 17:53–18:10 UTC; **refresh on recording day**)
| Item | Value | Source |
|---|---|---|
| Ethereum block | 26,522,540 | `eth_blockNumber`, ethereum-rpc.publicnode.com |
| Dai + USDS total supply | 6,012,502,689 | Sky dashboard, https://info.skyeco.com/ (Block Analitica) |
| Debt by group | total 6,778.6M: Spark 2,592.7M (38.2%), USDC reserve 2,022.7M (29.8%), Grove 1,335.6M (19.7%), core crypto vaults 368.5M (5.4%), Obex 207.3M (3.1%), staking engine 158.9M (2.3%), legacy RWA 67.9M (1.0%), Osero 25.0M (0.4%) | `https://info-sky.blockanalitica.com/groups/share/?format=json` |
| Ether vault debt | ETH-A 177.3M, ETH-C 178.0M, ETH-B 1.8M, WSTETH-A 4.3M, WSTETH-B 5.3M; all five debt ceilings (`line`) = 0 | `Vat.ilks(bytes32)` at 0x35D1b3F3D7966A1DFe207aa4514C12a259A0492B |
| USDC reserve | 2,021.97M USDC | USDC `balanceOf` the PSM pocket 0x37305B1cD40574E4C5Ce33f8e8306Be057fD7341 |
| Savings rates | Sky Savings Rate 3.80%; Dai Savings Rate 1.25%; savings TVL $2.05B | `sUSDS.ssr()` at 0xa3931d71877C0E7a3148CB7Eb4463524FEc27fbD; `Pot.dsr()` at 0x197E90f9FAD81970bA7976f33CbD77088E5D7cf7; Sky dashboard |
| Oracle delay | 3,600 s | `PIP_ETH.hop()` |
| Emergency shutdown trigger | 2^256 − 1 | `ESM.min()` |
| USDS implementation | 0x1923DfeE706A8E78157416C29cBCCFDe7cdF4102 (unchanged) | `eth_getStorageAt`, ERC-1967 slot |
| MKR not yet converted | 82,589 MKR | MKR `totalSupply()` at 0x9f8F72aA9304c8B593d555F12eF6589cC3A579A2 |
| SKY | $0.0471; market cap $1.095B | CoinGecko `simple/price` |
| USDS around the run | supply 5.242B (Nov 18) → 3.207B (Nov 20) → 3.118B (Nov 28); hourly low $0.9962 (Nov 19, 21:00 UTC) | DefiLlama `stablecoin/209`; CoinGecko `coins/usds/market_chart` |
| Stablecoin market | total $282.2B; USDT $173.5B; USDC $69.5B; USDe $4.9B; DAI $3.7B; USDS $3.1B | DefiLlama `stablecoins.llama.fi/stablecoins` |
| Ether | $1,656 | CoinGecko (not narrated) |

---

## B. Clip cut sheet

Timestamps are the Whisper segment start that holds the first words; the quote may begin mid-segment. Audio comes from the `audioUrl` in each episode page.

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | HIO47 (2019-05-30) | 4:33 | Nik Kunkel | "an autonomous set of smart contracts" … "a loan from themselves" | ~21 s |
| 2 | HIO48 (2019-06-05) | 3:05 | Nik Kunkel | "essentially it's federated trust" … "the median of those 15 prices" | ~29 s |
| 3a | HIO47 | 31:12 | Nik Kunkel | "a pure price discovery model" | ~12 s |
| 3b | HIO47 | 31:40 | Nik Kunkel | "theoretically have perfect price discovery" | ~11 s |
| 4 | HIO48 | 61:08 | Nik Kunkel | "never, ever had an underwater loan" | ~27 s |
| 5 | HIO47 | 10:15 | Nik Kunkel | "the MKR token has to cover all of the bad debt" | ~25 s |
| 6 | HIO47 | 61:06 | HIO host (likely Colin Cuche) | "locking up literal digital cash in their bank" | ~15 s |
| 7a | HIO48 | 39:14 | Nik Kunkel | "a lever on DAI demand" | ~5 s |
| 7b | HIO48 | 39:47 | Nik Kunkel | "something called the DAI savings rate" | ~19 s |
| 8a | HIO48 | 15:01 | Nik Kunkel | "even if Maker as an organization were to disappear" | ~14 s |
| 8b | HIO48 | 26:24 | Nik Kunkel | "they can do a governance vote" | ~13 s |

All eleven quote cuts were checked by script: each is a word-for-word run in the transcript JSON at these timestamps. Total clip time is about 3:10. Whisper writes "Dai" as "die" or "DAI" and "ether" as "ETH" or "F"; the quotes keep its spelling.

---

## C. Show notes (paste into Spotify / YouTube description)

**MakerDAO to Sky: The Stablecoin Machine | Then / Now, from The Bitcoin Podcast archive**

In 2019, Hashing It Out spent two episodes with Nik Kunkel, one of the engineers behind MakerDAO, a set of contracts that turns locked-up ether into a dollar coin called Dai. This episode takes that machine apart, one part at a time: the vault, the price feed, the liquidation auction, the backstop token, the peg, the savings rate and the off switch. For each part we play how its builder described it then, and check it against what happened: the zero-bid auctions of March 2020, the arrival of USDC and Treasury bills, the rename to Sky, the freeze-function debate, and the run on its reserve in November 2026.

**Chapters**
00:00 Cover Off
01:50 Part One: The Vault
04:25 Part Two: The Price Feed
06:35 Part Three: The Auction
09:40 Part Four: The Backstop
11:40 Part Five: The Peg
14:25 Part Six: The Savings Rate
16:10 Part Seven: The Off Switch
19:55 Cover Back On

**Archive episodes quoted**
- Hashing It Out #47: MakerDAO pt. 1, with Nik Kunkel (May 2019) https://thebitcoinpodcast.com/episodes/hio/047-makerdao-pt-1-nik-kunkel
- Hashing It Out #48: MakerDAO pt. 2, with Nik Kunkel (June 2019) https://thebitcoinpodcast.com/episodes/hio/048-makerdao-pt-2-nik-kunkel

**Sources**
- Maker, "Multi-Collateral Dai Launches and Introduces the Dai Savings Rate", PR Newswire (2019-11-18): https://www.prnewswire.com/news-releases/multi-collateral-dai-launches-and-introduces-the-dai-savings-rate-300960077.html
- Maker blog, "The Market Collapse of March 12-13, 2020: How It Impacted MakerDAO" (2020-04-01): https://web.archive.org/web/20201205172925/https://blog.makerdao.com/the-market-collapse-of-march-12-2020-how-it-impacted-makerdao/
- Glassnode, "What Really Happened To MakerDAO?" (2020-03-17): https://research.glassnode.com/what-really-happened-to-makerdao/
- Whiterabbit, "Black Thursday for MakerDAO: $8.32 million was liquidated for 0 DAI" (2020-03-14): https://web.archive.org/web/20210205141332/https://medium.com/@whiterabbit_hq/black-thursday-for-makerdao-8-32-million-was-liquidated-for-0-dai-36b83cac56b6
- The Block, "MKR auctions conclude with crypto venture firm Paradigm emerging as the biggest winner" (2020-03-31): https://www.theblock.co/post/60447/mkr-auctions-conclude-with-crypto-venture-firm-paradigm-emerging-as-the-biggest-winner
- Maker blog, "USDC Approved by Maker Governance as the Third Collateral Type of the Maker Protocol" (2020-03-17), archived copy of blog.makerdao.com
- Maker blog, "The Liquidations 2.0 Upgrade Executive Vote is Live" (2021-04-19): https://web.archive.org/web/20210518162222/https://blog.makerdao.com/the-liquidations-2-0-upgrade-executive-vote-is-live/
- Maker governance summary, PSM-USDC-A (December 2020): https://hackmd.io/@govsummaries
- Maker blog, "MakerDAO Has Come Full Circle" (2021-07-20): https://web.archive.org/web/20210720161009/https://blog.makerdao.com/makerdao-has-come-full-circle/
- Decrypt, "Ethereum DeFi Pioneer Maker Foundation Is Shutting Down, DAO Will Take Over" (2021-07-20): https://decrypt.co/76454/ethereum-defi-pioneer-maker-foundation-is-shutting-down-dao-will-take-over
- The Block, "MakerDAO initiates $500 million investment in US treasuries, corporate bonds" (2022-10-06): https://www.theblock.co/post/175311/makerdao-initiates-500-million-investment-in-us-treasuries-corporate-bonds
- The Block, "MakerDAO purchases $700 million in Treasury bonds, grows holdings to $1.2 billion" (2023-06-21): https://www.theblock.co/post/235837/makerdao-purchases-additional-700-million-in-treasury-bonds
- The Block, "MakerDAO launches emergency proposal to limit USDC exposure" (2023-03-11): https://www.theblock.co/post/219039/makerdao-launches-emergency-proposal-to-limit-usdc-exposure
- The Block, "MakerDAO looks to limit volatility after USDC troubles pushed some users to DAI" (2023-03-14): https://www.theblock.co/post/219638/makerdao-looks-to-limit-volatility-after-usdc-troubles-pushed-some-users-to-dai
- Galaxy Research, "USDC's Fall Below $1 Sent Ripples Across DeFi" (March 2023): https://www.galaxy.com/insights/research/usdcs-fall-below-usd1-sends-ripples-across-defi
- CoinDesk, "MakerDAO Looks to Ignite Growth for $4.6B DAI Stablecoin With Up to 8% Reward" (2023-07-27): https://www.coindesk.com/markets/2023/07/27/makerdao-looks-to-ignite-growth-for-46b-dai-stablecoin-with-up-to-8-reward
- The Block, "MakerDAO implements temporary fee hikes to prepare for 'potential Dai demand shock'" (2024-03-09): https://www.theblock.co/post/281500/makerdao-implements-temporary-fee-hikes-to-prepare-for-potential-dai-demand-shock
- Blockworks, "MakerDAO balance sheet now majority crypto-backed loans": https://blockworks.co/news/makerdao-crypto-backed-loans
- The Block, "MakerDAO rebrands to Sky, DAI stablecoin optionally upgradeable to USDS" (2024-08-27): https://www.theblock.co/post/313235/makerdao-mkr-sky-dai-stablecoin-usds
- Cointelegraph, on the criticism of the USDS freeze function (Aug 2024): https://cointelegraph.com/news/maker-sky-usds-stablecoin-criticized-over-freeze-function
- Decrypt, "Christensen Balances New Sky Governance With User Choice Amid Freeze Function Debate" (2024-09-06): https://decrypt.co/248173/christensen-sky-governance-freeze-function-debate
- The Block, "Just four entities account for nearly all the votes to keep MakerDAO's rebranding to Sky" (2024-11-07): https://www.theblock.co/post/325096/just-four-entities-account-for-nearly-all-the-votes-to-keep-makerdaos-rebranding-to-sky
- Sky governance, executive vote "MKR-to-SKY Upgrade Phase One…" (2025-05-15): https://vote.makerdao.com/executive/template-executive-vote-mkr-to-sky-upgrade-phase-one-adding-protego-to-the-chainlog-spark-proxy-spell-may-15-2025
- Sky developer documentation, "Emergency Shutdown" (deprecated): https://developers.skyeco.com/archive/shutdown/emergency-shutdown/
- The Block, "S&P Global gives Sky Protocol 'B-' credit rating, citing centralization and liquidity risks" (2025-08-07): https://www.theblock.co/post/366106/sp-global-sky-protocol
- Public Law 119-27, the GENIUS Act (approved 2025-07-18): https://www.congress.gov/119/plaws/publ27/PLAW-119publ27.htm
- The Defiant, interview with Chronicle founder Niklas Kunkel: https://thedefiant.io/news/defi/chronicle-the-first-oracle-to-deliver-on-scalability-and-cost-efficiency-an-interview-with-founder-niklas-kunkel
- The Block, "Why Chronicle, Ethereum's first oracle, is raising a seed round seven years after launch" (2025-03-26): https://www.theblock.co/post/348308/chronicle-oracle-raises-seed-makerdao-sky-real-world-assets-tokenization
- The Defiant, "Sky Advisor Proposes Halting New Core Vault Borrowing" (2026-11-12), via https://cryptonews.net/news/defi/33744014/
- CoinDesk, "North Korean Hackers Used Sky's Stablecoin System, Putting Billions at Freeze Risk" (2026-11-19): https://www.coindesk.com/business/2026/11/19/north-korean-hackers-used-sky-s-stablecoin-system-putting-billions-at-freeze-risk (republished: https://www.bankless.com/read/news/north-korean-hackers-used-skys-psm-as-an-exit)
- ChainCatcher via RootData, Sky's USDC reserve falls by $1.69 billion within hours (2026-11-20): https://www.rootdata.com/news/837583
- Crypto Briefing, "Sky's USDS stablecoin shrinks 35% as $1.5B exits reserves" (2026-11-19): https://cryptobriefing.com/sky-usds-stablecoin-shrinks-reserves-exit/
- Contracts: median.sol https://github.com/sky-ecosystem/median/blob/master/src/median.sol · flip.sol (tag 1.0.1) https://github.com/sky-ecosystem/dss/blob/1.0.1/src/flip.sol · Usds.sol https://github.com/sky-ecosystem/usds/blob/master/src/Usds.sol · contract addresses from Sky's chainlog https://github.com/sky-ecosystem/chainlog-ui
- Live data (retrieved 2026-11-29 UTC): Sky dashboard https://info.skyeco.com/ · DefiLlama https://defillama.com/stablecoins · CoinGecko https://www.coingecko.com · Ethereum, read through a public RPC node

**Footage credits**
- "How a Watch Works" (1949), Jam Handy Organization for the Hamilton Watch Company, Wikimedia Commons, public domain
- Screenshots of public pages and code: thebitcoinpodcast.com, blog.makerdao.com (via the Internet Archive's Wayback Machine), research.glassnode.com, chroniclelabs.org, bankless.com, decrypt.co, theblock.co, developers.skyeco.com, info.skyeco.com, congress.gov, defillama.com, github.com/sky-ecosystem (median, dss, usds; AGPL-3.0)

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
