# Episode 12: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Legend: ✅ confirmed · ✏️ corrected in script · ⚠️ softened or attributed · ✂️ cut · `[DATA]` live figure, refresh on recording day · ☐ still open

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | Billing period opens July 16th, 2017: The Bitcoin Podcast published episode 138, "The 21st Century 49ers" | ✅ | Episode page, `content/episodes/tbp/181-tbp138-the-21st-century-49ers.md` (date 2017-07-16); https://thebitcoinpodcast.com/episodes/tbp/181-tbp138-the-21st-century-49ers |
| 2 | Guest Dave Carlson had been mining since 2012 and ran a hosting company in central Washington State called Giga Watt | ✅ | TBP138 transcript 18:02–18:29 ("CEO of Gigawatt"; "It was more like 2012"); the episode page spells him "David Carlson" and names his earlier venture MegaBigPower |
| 3 | A machine is switched off when power costs more than the bitcoin it earns | ✅ | Carlson's own words, clip 1 (TBP138 20:23) |
| 4 | "Between 2017 and 2020, miners came on our shows": TBP123 (2017-04-09), TBP138 (2017-07-16), TBP144 (2017-08-06), #317 (2020-08-17) | ✅ | Episode pages in `content/episodes/tbp/` |
| 5 | In July 2017 the network averaged about 6 exahashes per second | ✅ | mempool.space `/api/v1/mining/hashrate/all`: mean of daily estimates July 1–31, 2017 = 6.01 EH/s (July 16 alone: 5.13) |
| 6 | Carlson's "100 terahash project" was built in 2013, when the whole network was about 100 terahash | ✅ ⚠️ | Carlson's account (clip 2). mempool.space's daily estimate first reaches 100 TH/s on 2013-05-28, consistent with it. The year 2013 is from that estimate and the context of his answer; he does not state the year in the clip |
| 7 | The Antminer S9 was rated at about 14 terahashes per second; 7 or 8 make 100 | ✅ | Bitmain product page archived 2017-08-14 (BM1387 chip, 0.098 J/GH, 189 chips): https://web.archive.org/web/20170814070414/https://shop.bitmain.com/antminer_s9_asic_bitcoin_miner.htm. The 13.5–14 TH/s rating is on the page's Specification tab, which the archived overview text does not show: **confirm on the capture before publishing**. 100 ÷ 14 = 7.1; 100 ÷ 13.5 = 7.4 |
| 8 | The 2013 mine took up a 2,000 square foot space (on-screen only) | ✅ | TBP138 26:24 ("took up a 2 000 square foot space") |
| 9 | Over the 30 days to November 29th, 2026, the network averaged about 998 exahashes per second, roughly 166 times July 2017 | `[DATA]` ✅ | mempool.space `/api/v1/mining/hashrate/all`, pulled 2026-11-30 03:35 UTC: mean Oct 31–Nov 29 = 998.3 EH/s; 998.3 ÷ 6.01 = 166 |
| 10 | Network first passed 1,000 EH/s (1 zettahash) on April 5, 2025 (chart note only) | ✅ | Same series: first daily estimate at or above 1e21 H/s is 2025-04-05 |
| 11 | Cambridge's best guess for July 16th, 2017: about 1.5 gigawatts of continuous draw | ✅ | Cambridge Bitcoin Electricity Consumption Index data download (`ccaf.io/cbeci/api/v1.4.0/download/data?price=0.05`): 1.49 GW best guess (0.58–5.47), 13.1 TWh annualised |
| 12 | Best guess for November 29th, 2026: about 17 gigawatts, inside a range of 9 to 29 | `[DATA]` ✅ | Same download, row 2026-11-29: 17.02 GW (9.43–28.66); 149.2 TWh annualised |
| 13 | Usage up about 166 times; power up about 11 times | ✅ | Rows 5, 9, 11, 12: 17.02 ÷ 1.49 = 11.4 |
| 14 | The same 30 days of 2025 averaged about 1,084 exahashes; the meter has slowed by about 8 percent | `[DATA]` ✅ | mempool.space series: Oct 31–Nov 29, 2025 mean = 1,083.6 EH/s; 998.3 ÷ 1,083.6 = −7.9%. Highest single daily estimate: 1,306 EH/s on 2025-10-25 |
| 15 | Carlson's machines sat near Wenatchee, Washington, on the Columbia, where the dams are run by public utility districts | ✅ | TBP138 47:03–47:33 ("In my area, the power is … managed by municipal governmental agencies called PUD"); episode page; Chelan County PUD (Rocky Reach and Rock Island dams) and Douglas County PUD (Wells Dam) |
| 16 | Hydropower's cost of production "in that two and a half cent per kilowatt hour range" | ✅ | Carlson's words, clip 3. His figure, not checked against a 2017 tariff sheet |
| 17 | On episode 144, three weeks later, a Power Ledger guest: sell to the retailer for 7 cents, the neighbour buys it back for 27 | ✅ ⚠️ | TBP144 transcript 44:48 (exact words on screen). TBP144 is dated 2017-08-06, three weeks after TBP138. Australian cents. The guests were David Martin and Nuno Martins of Power Ledger; which of them is speaking is not confirmed, so the script says "a guest" |
| 18 | Russell Cann of Core Scientific, "one of the largest mining hosts in North America" | ✅ ⚠️ | Core Scientific's own description in its releases ("one of the largest … in North America"); Cann said on the show the company managed "100,000 plus machines". His 2020 title, Chief Customer Success Officer, is in a company release of 2020-12-17 (the host's introduction garbles it), so the script gives no title |
| 19 | Cann: his home power bill was 4 times Core's fleet-wide rate | ✅ | Clip 4 (TBP317 49:07) |
| 20 | EIA, September 2026: average home 18.17 cents a kilowatt-hour; average industrial customer 9.52 | `[DATA]` ✅ | EIA Electric Power Monthly, Table 5.3, data for September 2026, released 2026-11-24 (preliminary): https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03. **Re-read on recording day; the next release replaces it** |
| 21 | Cambridge survey published April 2025: the median miner paid 45 dollars a megawatt-hour, 4.5 cents, about a quarter of the home rate | ✅ ⚠️ | Cambridge Digital Mining Industry Report (April 2025; 49 firms; data to mid-2024): "median costs of $45/MWh (electricity only)": https://www.jbs.cam.ac.uk/faculty-research/centres/alternative-finance/publications/cambridge-digital-mining-industry-report/. 18.17 ÷ 4.5 = 4.0. The two figures are from different dates (mid-2024 vs September 2026); the chart says so |
| 22 | Chelan County's utility declared a moratorium on new mining connections on March 19th, 2018 | ✅ | Chelan County PUD resolution 18-14234 ("the moratorium as adopted on March 19, 2018 is hereby ratified"), copy at mrsc.org; Chelan PUD cryptocurrency pages |
| 23 | In August 2023 its commissioners capped each one at 3 megawatts | ✅ | American Public Power Association, 2023-08-29 (approved August 21; "3 MW per service point size limit for Rates 35 and 36"): https://www.publicpower.org/periodical/article/chelan-pud-commissioners-approve-rate-changes-crypto-miners-data-center-customers |
| 24 | For August 2023, Riot Platforms reported 31.7 million dollars in power and demand response credits; mined 333 bitcoin; credits worth about 1,136 by its own arithmetic | ✅ | Riot, "Riot Announces August 2023 Production and Operations Updates", 2023-09-06: https://www.riotplatforms.com/riot-announces-august-2023-production-and-operations-updates/ ($24.2M power credits + $7.4M demand response; "approximately 1,136 Bitcoin") |
| 25 | Carlson: the era of machines improving 5 or 10 times over had ended; 30 percent was the target | ✅ | TBP138 35:38 ("it's not two and three X anymore or five or 10 X anymore. It's 30% is the target") |
| 26 | "If the chip is 20% less power efficient … it's the equivalent to paying 20% more in your power bill." | ✅ | TBP138 36:09–36:39, exact |
| 27 | The S9 used 98 joules per terahash | ✅ | Bitmain page, row 7 (0.098 J/GH) |
| 28 | The S19 Pro, announced on February 27th, 2020, used 29.5 | ✅ | Bitmain release via PR Newswire, 2020-02-27 (S19 Pro 110 TH/s, 29.5 J/TH ±5%): https://www.prnewswire.com/news-releases/bitmain-announces-specs-for-next-gen-antminer-s19-and-s19-pro-coming-soon-301012293.html |
| 29 | The chip in the S21 Pro is rated at 15 | ✅ ⚠️ | bitaxeGamma README ("Bitmain claims the BM1370 has 15 J/TH efficiency"; S21 Pro nominal 234 TH/s). Bitmain's rating as relayed by a third party |
| 30 | Retail listings for the S23 Hydro, released in January 2026, quote 9.5 | ⚠️ | Third-party listings only (asicminervalue.com, minerstat, whattomine: 580 TH/s, 5,510 W, 9.5 J/TH, released January 2026). No Bitmain page retrieved; the script says "retail listings" |
| 31 | About tenfold in ten years (chart footnote only) | ✅ | 98 ÷ 9.5 = 10.3, 2016 to 2026 |
| 32 | On April 5th, 2017, Gregory Maxwell wrote to the bitcoin-dev mailing list about a patented shortcut | ✅ | "BIP proposal: Inhibiting a covert attack on the Bitcoin POW function", 2017-04-05 21:37 UTC: https://web.archive.org/web/20171228015543/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2017-April/013996.html |
| 33 | Up to 30 percent of a miner's energy costs; as much as 100 million dollars a year | ✅ | Same post: "save up-to 30% of their energy costs (though closer to 20% is more likely…)"; "payoff of as much as $100 million USD per year" |
| 34 | Used covertly, it was incompatible with the SegWit upgrade then waiting for miners' approval | ✅ | Same post (the covert method is "significantly incompatible with virtually any method of extending Bitcoin's transaction capabilities", including SegWit's commitment structure). BIP 9 signalling for SegWit ran from November 2016 |
| 35 | "Four days later" our hosts discussed it | ✅ | TBP123 dated 2017-04-09 |
| 36 | A host noted Maxwell said he reverse engineered a chip and published no evidence | ✅ | TBP123 6:51 ("he provided absolutely zero proof as to reverse engineering a mining ship" [chip]) |
| 37 | Bitmain answered on April 7th: chips support AsicBoost, tested on testnet, never used on mainnet | ✅ | "Regarding Recent Allegations and Smear Campaigns", 2017-04-07: https://web.archive.org/web/20171228015544/https://blog.bitmain.com/en/regarding-recent-allegations-smear-campaigns/ |
| 38 | "Bitmain, the company that made the S9" | ✏️ | First draft said "the largest maker of mining machines", which had no dated source; changed to a fact on the S9 page |
| 39 | Whether anyone used it covertly was never settled in public | ⚠️ | No court, regulator or public audit established use; Bitmain denied it (row 37). Worded as an absence of a finding |
| 40 | SegWit activated on August 24th, 2017 (block 481,824 on screen) | ✅ | mempool.space block 481,824, timestamp 2017-08-24 01:57 UTC (evening of Aug 23 in the U.S.) |
| 41 | On October 22nd, 2018, Bitmain released firmware switching on "overt AsicBoost" for the S9 | ✅ | https://web.archive.org/web/20190101041322/https://blog.bitmain.com/en/new-firmware-activate-overt-asicboost-bm1387-antminer-models/ (dated October 22, 2018; "last night our developers released the firmware") |
| 42 | BIP 320 sets aside 16 version bits and names AsicBoost as one use | ✅ | https://github.com/bitcoin/bips/blob/master/bip-0320.mediawiki (lines 14, 28, 32; author BtcDrak, assigned 2018-03-01, status Draft, proposed replacement BIP 323) |
| 43 | Of the 300 most recent blocks, 294 have those bits set | `[DATA]` ✅ | mempool.space `/api/v1/blocks`, heights 977,848–978,147: `version & 0x1fffe000` non-zero in 294 (98%). Bits set shows version rolling was used; it is the standard reading, not proof of a 4-way collision in each block |
| 44 | Carlson had run a pool of his own | ✅ | TBP138 54:18 ("when I was running my own pool at MegaBigPower") |
| 45 | In the week the episode came out, 13 pools each found more than 2 percent; AntPool 22 percent; top 3 together 44 | ✅ | mempool.space `/api/v1/blocks/{height}`: 1,133 blocks with timestamps July 10–16, 2017 UTC (heights 475,010–476,142). AntPool 252 (22.2%), BTC.TOP 149 (13.2%), F2Pool 103 (9.1%); 13 pools at or above 2.2%. Pool labels are mempool.space's (BTC.com appears under its present name, CloverPool). Saved as `ep12/pools_2017-07-10_16.json` |
| 46 | 30 days to November 29th, 2026: Foundry USA 25, AntPool 21, F2Pool 17; together 62 | `[DATA]` ✅ | mempool.space `/api/v1/mining/pools/1m`, 2026-11-30: 1,090, 905 and 733 of 4,380 blocks (24.9%, 20.7%, 16.7% = 62.3%) |
| 47 | "the largest of them was not on the account when it was opened" | ✅ | Foundry USA has no blocks in the July 2017 count (row 45) |
| 48 | On April 15th, 2025, b10c reported smaller pools appeared to be relaying AntPool's work under their own names; about 40 percent of hashrate in 2024 counted as one | ✅ ⚠️ | https://b10c.me/blog/015-bitcoin-mining-centralization/ ("made up about 40% of the network hashrate"). An inference from matching templates, not confirmed by the pools; the script says "appeared to be" and "he estimated" |
| 49 | Carlson's 2017 phrase "networks of large pools that have been broken up into small pools" | ✅ | TBP138 23:22, exact (inside clip 6) |
| 50 | A pool does not own the machines; miners will switch pools for 2 percent more revenue | ✅ | TBP138 58:55 ("they'll switch from one pool to another if there's 2% more revenue to be had") |
| 51 | China's share of Bitcoin mining at a high of 75.5 percent in September 2019 | ✅ | Cambridge Judge Business School, 2021-10-13 ("from a high of 75.53%" in September 2019): https://www.jbs.cam.ac.uk/2021/geographic-shift/ |
| 52 | In August 2020 our host Dee asked Cann whether any other country could compete | ✅ ☐ | TBP317 30:50 ("Can other countries compete with China?"); Cann answers "sorry about that, D". Speaker to confirm by ear |
| 53 | Nine months later, on May 21st, 2021, a committee of China's State Council said it would crack down on Bitcoin mining and trading | ✅ | State Council Financial Stability and Development Committee, 51st meeting, 2021-05-21: https://www.gov.cn/xinwen/2021-05/21/content_5610192.htm |
| 54 | Week to May 13th about 179 EH/s; week to July 3rd about 84 | ✅ | mempool.space series: May 7–13, 2021 mean 179.0; June 27–July 3 mean 84.3 (−53%) |
| 55 | On July 3rd, 2021, difficulty fell by 27.94 percent, the largest single drop on record | ✅ | mempool.space `/api/v1/mining/difficulty-adjustments/all`: block 689,472, ratio 0.720573; no larger fall in the series |
| 56 | October 13th, 2021: Cambridge's map to end of August; declared mining in mainland China "effectively dropped to zero"; United States 35.4 percent (16.8 in April, on screen); Kazakhstan 18.1 | ✅ | Row 51 source |
| 57 | By December the network's average was higher than in May | ✅ | mempool.space series: December 2021 mean 172.2 EH/s vs May 2021 mean 162.0 |
| 58 | In May 2022 Cambridge reported Chinese mining back in its data at about 21 percent and concluded significant underground activity had formed | ✅ | Cambridge Judge Business School, 2022-05-17 (21.11%; "This strongly suggests that significant underground mining activity has formed in the country"): https://www.jbs.cam.ac.uk/insight/2022/bitcoin-mining-new-data-reveal-a-surprising-resurgence/ |
| 59 | Cambridge's April 2025 survey, covering about half the network: United States 75.4 percent of reported mining; "almost exactly the share China had held 6 years before" | ✅ ⚠️ | https://www.jbs.cam.ac.uk/2025/cambridge-study-sustainable-energy-rising-in-bitcoin-mining/ (2025-04-28; 49 firms, 48% of global activity; U.S. 75.4% of reported activity). Different method from the 2019 map (survey vs pool data); the on-screen note says so. September 2019 to mid-2024 data is closer to 5 years; "6 years" counts to the April 2025 publication |
| 60 | Every 210,000 blocks the new bitcoin per block is halved; 12.5 in July 2017; 6.25 from May 11th, 2020; 3.125 from April 20th, 2024 at block 840,000 | ✅ | mempool.space: block 630,000 at 2020-05-11 19:23 UTC; block 840,000 at 2024-04-20 00:09 UTC (the evening of April 19 in the U.S.) |
| 61 | Fees about 10 percent of what a block paid in July 2017; under 1 percent over the last 30 days | `[DATA]` ✅ | mempool.space `/api/v1/mining/blocks/fees/all` and `/rewards/all`: July 2017 9.7% (1.34 of 13.84 BTC per block); Oct 31–Nov 29, 2026 0.68% (0.021 of 3.146 BTC) |
| 62 | 1 petahash per second earned about 750 dollars a day in July 2017; about 27 today | `[DATA]` ⚠️ | Our arithmetic, said as such. 2017: 13.84 BTC × 144 × $2,255 (mempool.space weekly price for July 16) ÷ 6,010 PH = $748. Now: 3.146 × 144 × $60,330 ÷ 998,300 PH = $27.4. Not a published hashprice index |
| 63 | Giga Watt filed for Chapter 11 in the Eastern District of Washington on November 19th, 2018, 16 months after the episode | ✅ | Case 18-03197 (docket at case.stretto.com/cases/giga watt); Cointelegraph, November 2018: https://cointelegraph.com/news/crypto-mining-firm-giga-watt-files-for-bankruptcy-faces-eviction-in-washington-county |
| 64 | Press reports said Carlson had left as chief executive that August | ⚠️ | Cointelegraph (row 63), citing an iFiberOne report; attributed in the script |
| 65 | Carlson, 2017: cheap power "lets you be sort of the last man standing" | ✅ | TBP138 50:48, exact |
| 66 | Core Scientific began trading on Nasdaq in January 2022, reporting about 67,000 machines of its own | ✅ | Company release 2022-01-20 ("approximately 67,000 … ASICs (6.6 EH/s) and over 80,000 ASICs (6.9 EH/s) for third-party hosting clients" at year-end 2021): https://investors.corescientific.com/news-events/press-releases/detail/37/core-scientific-to-begin-trading-on-nasdaq |
| 67 | On December 21st [2022], 11 months later, it filed for Chapter 11 in the Southern District of Texas | ✅ | Core Scientific 10-K for 2023 (petitions filed December 21, 2022; jointly administered, Case No. 22-90341) |
| 68 | Bitcoin was trading near 16,800 dollars that week | ✅ | mempool.space weekly price in `/rewards/all` for December 15–21, 2022: $16,823.50 |
| 69 | December 2022 average about 248 EH/s; January 2024 about 524 | ✅ | mempool.space series monthly means: 247.8 and 524.5 |
| 70 | That January the court confirmed the plan; the company emerged January 23rd, 2024 and returned to Nasdaq the next day | ✅ | Company release 2024-01-16 (plan confirmed): https://investors.corescientific.com/news-events/press-releases/detail/39/core-scientific-inc-plan-of-reorganization-confirmed-by-bankruptcy-court; 10-K for 2024 (effective date January 23, 2024; trading as CORZ from January 24) |
| 71 | Cann, 2020: Dalton, Georgia held a 6 megawatt hall of high-performance computers, the middle of what he called a donut, with 50 megawatts of mining machines outside | ✅ | TBP317 27:42–28:09, exact words on screen |
| 72 | A host: if the algorithm changes you still have "the building, the electricity, and so forth" | ✅ ☐ | TBP138 33:48, exact. Speaker is a host (probably Corey Petty); confirm by ear |
| 73 | On June 3rd, 2024, less than 5 months out of bankruptcy, Core Scientific signed 12-year contracts to host about 200 megawatts of high-performance computing for CoreWeave | ✅ | Company release 2024-06-03 ("a series of 12-year contracts"; "approximately 200 megawatts"; "to host CoreWeave's NVIDIA GPUs"): https://investors.corescientific.com/news-events/press-releases/detail/74/ |
| 74 | In July 2025 CoreWeave agreed to buy the company for about 9 billion dollars in stock | ✅ | Announced July 7, 2025 (The Register, Fortune, Bloomberg coverage; exchange ratio 0.1235 CoreWeave shares) |
| 75 | On October 30th [2025] Core Scientific's shareholders voted the deal down | ✅ | Company release: https://investors.corescientific.com/news-events/press-releases/detail/124/core-scientific-announces-termination-of-merger-agreement-with-coreweave |
| 76 | On July 28th, 2026, a second tenant, AMD, taking more than 500 megawatts from 2027 | ✅ | Company release 2026-07-28 ("more than 500 megawatts of U.S. capacity … beginning in 2027, with the ability to expand up to 2.5 gigawatts"): https://investors.corescientific.com/news-events/press-releases/detail/138/core-scientific-and-amd-announce-infrastructure-partnership |
| 77 | November 5th, 2026, third quarter: revenue 232.9 million dollars; 215.4 million from colocation | ✅ | Company release 2026-11-05: https://investors.corescientific.com/news-events/press-releases/detail/146/core-scientific-announces-third-quarter-2026-results; Form 10-Q for the quarter |
| 78 | Mining for itself brought in 12.3 million, about 5 percent; a year earlier 71 percent | ✅ | Form 10-Q, quarter ended September 30, 2026: self-mining revenue $12,263K of $232,866K (5.3%); prior-year quarter $57,438K of $81,103K (70.8%) |
| 79 | "We cannot tell you from the meter alone why it has slowed … some of the buildings behind it now have another tenant" | ⚠️ | Deliberately not a causal claim. Rows 14 and 77–78 are the two facts placed side by side |
| 80 | Cann guessed in 2020 that in 15 years a phone-sized miner might plug into an ordinary outlet | ✅ | TBP317 47:35, exact words on screen |
| 81 | The Bitaxe, an open-source miner, first appeared on GitHub in May 2022 ("less than 2" years later); current version rated at about 1.2 terahashes per second | ✅ | GitHub API: `skot/bitaxe` created 2022-05-16; `bitaxeorg/bitaxeGamma` README ("about 1.2 TH/s per bitaxeGamma"; "You can run this at home") |
| 82 | Summary: usage ×166, power ×11 to about 17 gigawatts, pay per block cut to a quarter, three suppliers find 62 percent | ✅ | Rows 9, 12, 13, 46, 60 |
| 83 | About 149 terawatt-hours a year; at the 4.5 cent median, roughly 6.7 billion dollars a year | `[DATA]` ⚠️ | Our arithmetic, said as such: 149.2 TWh (row 12) × $0.045 (row 21) = $6.7B. Mixes a 2026 consumption estimate with a mid-2024 median rate |
| 84 | The network paid miners about 453 bitcoin over the last day; at about 60,000 dollars each, roughly 10 billion dollars a year; two thirds goes back out on electricity | `[DATA]` ⚠️ | mempool.space `/api/v1/mining/reward-stats/144`: 453.18 BTC (fees 3.18); CoinGecko $60,330 at 2026-11-30 03:34 UTC; 453.18 × 365 × 60,330 = $9.98B; 6.7 ÷ 9.98 = 67%. Illustrative only |
| 85 | Payment "about every 10 minutes" | ✅ | Bitcoin's target block interval |
| 86 | Next episode: Episode 13, "Taproot: The Upgrade That Took Four Years" | ✅ | Series plan |

### Cut or softened in drafting

| # | Item | Verdict | Note |
|---|---|---|---|
| C1 | "CoinDesk, citing CoinShares, reported in March 2026 that listed miners had announced more than 70 billion dollars of such contracts" | ✂️ | Seen only in a search summary of https://www.coindesk.com/markets/2026/03/27/bitcoin-miners-are-becoming-ai-companies-and-selling-their-btc-to-fund-the-transition; the article itself was not read. Cut |
| C2 | Compute North's Chapter 11 (September 22, 2022, S.D. Tex., case 22-90272) | ✂️ | Confirmed (The Block, Bloomberg) but cut for length |
| C3 | Carlson's price list: 150 dollars a month per kilowatt at a data centre, 55 at Giga Watt, about 25 for token holders | ✂️ | TBP138 41:29–42:02; his figures; cut for length |
| C4 | Carlson: a new mining chip cost about 20 million dollars to develop | ✂️ | TBP138 36:09; his figure, no second source; cut |
| C5 | Cann: Core Scientific bought nearly 18,000 S19s made in Malaysia because of tariffs on Chinese production | ✂️ | TBP317 43:40; cut for length |
| C6 | Chelan County's mining and data centre customers together used about 9 megawatts in 2023 | ✂️ | APPA article (row 23); cut for length |
| C7 | A Bitaxe would expect to find a block about once every 16,000 years | ✂️ | Our arithmetic (998.3 EH/s ÷ 1.2 TH/s × 10 minutes); cut for length |
| C8 | Next halving at block 1,050,000, about 500 days away | ✂️ | Tip 978,147 on 2026-11-30; cut for length |
| C9 | Core Scientific shareholders received about 60 percent of the new equity | ✂️ | Company release 2024-01-16 ("approximately 60%", after warrants); cut for length |
| C10 | Hosts "had mined at home" | ✂️ | TBP138 20:51 and TBP317 18:59 say they ran "a little mining operation" and stopped over cost; "at home" is not stated. Cut |

### Still open

| # | Item | Status |
|---|---|---|
| O1 | Speaker names on all 8 clips, confirmed by ear. Clip 5 is labelled "TBP hosts": the 5:26 explanation is probably Corey Petty, the 9:39 "better pickaxe" line another host | ☐ |
| O2 | Clips 1 and 5 are two cuts each; check the joins by ear | ☐ |
| O3 | `columbia-film`: the 1949 film has not been viewed; choose the `start:` second by eye (a dam or the river) | ☐ |
| O4 | None of the 13 page captures has been test-captured headless (no captures were run on the Mac for this draft). Each URL returned HTTP 200 to a plain request on 2026-11-29. Watch `jbs.cam.ac.uk` (possible cookie banner) and `gov.cn` (Chinese-language page, slow from the U.S.) | ☐ |

### Live data (retrieved 2026-11-30 ~03:35 UTC, the evening of November 29 U.S. time; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| Block height | 978,147 | `https://mempool.space/api/blocks/tip/height` |
| Hashrate, 30-day mean (Oct 31–Nov 29, 2026) | 998.3 EH/s | `https://mempool.space/api/v1/mining/hashrate/all` |
| Hashrate, same 30 days of 2025 | 1,083.6 EH/s | same |
| Hashrate, July 2017 mean | 6.01 EH/s | same |
| CBECI power, best guess (range), 2026-11-29 | 17.02 GW (9.43–28.66); 149.2 TWh annualised | `https://ccaf.io/cbeci/api/v1.4.0/download/data?price=0.05` |
| Pools, 30 days | Foundry USA 1,090 · AntPool 905 · F2Pool 733 · ViaBTC 393 · SpiderPool 306 of 4,380 blocks | `https://mempool.space/api/v1/mining/pools/1m` |
| Reward, last 144 blocks | 453.18 BTC, of which fees 3.18 BTC | `https://mempool.space/api/v1/mining/reward-stats/144` |
| Fee share of block reward, 30 days | 0.68% | `https://mempool.space/api/v1/mining/blocks/fees/all`, `/rewards/all` |
| Blocks with BIP 320 bits set | 294 of 300 (heights 977,848–978,147) | `https://mempool.space/api/v1/blocks/{height}` |
| Last difficulty adjustment | +7.61% at block 977,760 (2026-11-27) | `https://mempool.space/api/v1/mining/difficulty-adjustments/all` |
| Bitcoin price | $60,330 | `https://api.coingecko.com/api/v3/simple/price?ids=bitcoin&vs_currencies=usd` (03:34 UTC) |
| U.S. average retail price, September 2026 | residential 18.17¢, industrial 9.52¢ per kWh | EIA Electric Power Monthly, Table 5.3 (released 2026-11-24) |

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | TBP138 *The 21st Century 49ers* (2017-07-16) | 19:52 then 20:23 | Dave Carlson | "And power cost is the most important thing" … "as long as it possibly can." / "You're spending more on power" … "turn them off and they're done." | ~32 s, two cuts |
| 2 | TBP138 | 25:54 | Dave Carlson | "the biggest sort of initial large push" … "the entire bitcoin network" | ~17 s |
| 3 | TBP138 | 47:33 | Dave Carlson | "they offer their power to the local businesses" … "make a profit on that power" | ~23 s |
| 4 | The Bitcoin Podcast #317 *Russell Cann, Core Scientific* (2020-08-17) | 49:07 | Russell Cann | "residential power cost is two or three times" … "power costs at core." | ~19 s |
| 5 | TBP123 *AsicBoost Catch 22* (2017-04-09) | 5:26 then 9:39 | TBP hosts (two different hosts) | "that takes advantage of a subtle" … "for proof of work" / "i feel like they're mad at him" … "pickaxes like i do" | ~31 s, two cuts |
| 6 | TBP138 | 23:22 | Dave Carlson | "centralization of mining isn't really" … "not centralized mining." | ~19 s |
| 7 | #317 | 35:32 | Russell Cann | "I think we're going to see this next generation" … "going to be placed here." | ~22 s |
| 8 | TBP138 | 31:08 | Dave Carlson | "The mining coins is like the bootstrap" … "or CGI rendering." | ~19 s |

Total: 8 clips, about 3:05.

## C. Show notes (paste into Spotify / YouTube description)

**Mining: From Garages to Gigawatts | Then / Now, from The Bitcoin Podcast archive**

In July 2017 a miner from Washington State told The Bitcoin Podcast that one thing decides who survives in Bitcoin mining: the power bill. So this episode reads the industry's bill, line by line, from that conversation to today. The meter reading (about 166 times higher). The rate (2.5 cents on the Columbia River then; 4.5 cents for the median miner in the latest Cambridge survey). The equipment, and how the AsicBoost row of 2017 ended with nearly every block using it. The suppliers, three of which now find 62 percent of blocks. The address, which moved out of China in 2021. Two halvings. The arrears, including Giga Watt and Core Scientific. And a new line nobody was billed for in 2017: mining sites rented out for high-performance computing.

**Chapters**
0:00 Statement of Account
1:55 Line 1: Meter Reading
3:50 Line 2: The Tariff
6:00 Line 3: Equipment Charge
8:50 Line 4: Your Supplier
10:35 Line 5: Location Surcharge
12:35 Line 6: Halving Adjustment
13:45 Line 7: Arrears
15:20 Line 8: New Service Added
17:15 Amount Due

**Archive episodes quoted**
- TBP123, AsicBoost Catch 22 (April 9, 2017): https://thebitcoinpodcast.com/episodes/tbp/143-tbp123-asicboost-catch-22
- TBP138, The 21st Century 49ers (July 16, 2017): https://thebitcoinpodcast.com/episodes/tbp/181-tbp138-the-21st-century-49ers
- TBP144, Tomorrow's Electricity Today (August 6, 2017; quoted on screen): https://thebitcoinpodcast.com/episodes/tbp/194-tbp144-tomorrows-electricity-today
- The Bitcoin Podcast #317, Russell Cann, Core Scientific (August 17, 2020): https://thebitcoinpodcast.com/episodes/tbp/809-the-bitcoin-podcast-317-russell-cann-core

**Sources**
- Hashrate, difficulty, pools, fees and blocks: mempool.space (https://mempool.space/graphs/mining/hashrate-difficulty, https://mempool.space/graphs/mining/pools)
- Cambridge Bitcoin Electricity Consumption Index: https://ccaf.io/cbnsi/cbeci
- Cambridge Judge Business School, "Geographic shift" (October 13, 2021): https://www.jbs.cam.ac.uk/2021/geographic-shift/
- Cambridge Judge Business School, mining resurgence in China (May 17, 2022): https://www.jbs.cam.ac.uk/insight/2022/bitcoin-mining-new-data-reveal-a-surprising-resurgence/
- Cambridge Digital Mining Industry Report (April 2025): https://www.jbs.cam.ac.uk/2025/cambridge-study-sustainable-energy-rising-in-bitcoin-mining/
- U.S. Energy Information Administration, Electric Power Monthly, Table 5.3: https://www.eia.gov/electricity/monthly/epm_table_grapher.php?t=epmt_5_03
- American Public Power Association on Chelan PUD's rate changes (August 29, 2023): https://www.publicpower.org/periodical/article/chelan-pud-commissioners-approve-rate-changes-crypto-miners-data-center-customers
- Riot Platforms, August 2023 production and operations update: https://www.riotplatforms.com/riot-announces-august-2023-production-and-operations-updates/
- Bitmain, Antminer S9 product page (archived August 14, 2017): https://web.archive.org/web/20170814070414/https://shop.bitmain.com/antminer_s9_asic_bitcoin_miner.htm
- Bitmain, Antminer S19 and S19 Pro announcement (February 27, 2020): https://www.prnewswire.com/news-releases/bitmain-announces-specs-for-next-gen-antminer-s19-and-s19-pro-coming-soon-301012293.html
- Gregory Maxwell, bitcoin-dev mailing list (April 5, 2017): https://web.archive.org/web/20171228015543/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2017-April/013996.html
- Bitmain, "Regarding Recent Allegations and Smear Campaigns" (April 7, 2017): https://web.archive.org/web/20171228015544/https://blog.bitmain.com/en/regarding-recent-allegations-smear-campaigns/
- Bitmain, overt AsicBoost firmware (October 22, 2018): https://web.archive.org/web/20190101041322/https://blog.bitmain.com/en/new-firmware-activate-overt-asicboost-bm1387-antminer-models/
- BIP 320, nVersion bits for general purpose use: https://github.com/bitcoin/bips/blob/master/bip-0320.mediawiki
- b10c, "Bitcoin Mining Centralization in 2025" (April 15, 2025): https://b10c.me/blog/015-bitcoin-mining-centralization/
- State Council Financial Stability and Development Committee, 51st meeting (May 21, 2021): https://www.gov.cn/xinwen/2021-05/21/content_5610192.htm
- Giga Watt Chapter 11 (case 18-03197, Bankr. E.D. Wash.), as reported by Cointelegraph: https://cointelegraph.com/news/crypto-mining-firm-giga-watt-files-for-bankruptcy-faces-eviction-in-washington-county
- Core Scientific press releases (Nasdaq listing, January 20, 2022; plan confirmed, January 16, 2024; CoreWeave contracts, June 3, 2024; merger agreement terminated, October 30, 2025; AMD partnership, July 28, 2026; third quarter 2026 results, November 5, 2026): https://investors.corescientific.com/news-events/press-releases
- Core Scientific annual and quarterly reports: https://www.sec.gov/cgi-bin/browse-edgar?action=getcompany&CIK=1839341
- Bitaxe open-source miner: https://github.com/bitaxeorg/bitaxeGamma
- Bitcoin price: CoinGecko (https://www.coingecko.com/en/coins/bitcoin)

**Footage credits**
- "Digital Electricity Meter for TSSPDCL", Bssasidhar, Wikimedia Commons, CC0
- "The Columbia", Bonneville Power Administration, 1949, Wikimedia Commons, public domain

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
