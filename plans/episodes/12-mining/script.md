# Episode 12: Mining: From Garages to Gigawatts

**Status:** draft 1 (2026-11-29). Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-30 ~03:35 UTC (evening of Nov 29, US time).
**Shape:** an electricity bill, read line by line. The whole episode is one itemised statement for Bitcoin mining, billing period July 16, 2017 to November 29, 2026, and the narrator is a billing clerk on the phone with the customer: 8 numbered lines (meter reading, tariff, equipment, supplier, location surcharge, halving adjustment, arrears, new service), then the amount due. The clerk gives no verdict; the readings and what the guests said carry it.
**Target runtime:** about 18 minutes (about 2,450 narration words plus about 3:15 of archive clips)
**Archive sources:** TBP123 *AsicBoost Catch 22* (2017-04-09); TBP138 *The 21st Century 49ers* (2017-07-16); The Bitcoin Podcast #317 *Russell Cann, Core Scientific* (2020-08-17). Quoted on screen only: TBP144 *Tomorrow's Electricity Today* (2017-08-06).

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## Statement of Account (0:00–1:55)

**NARRATOR:**
**[BROLL: meter-film — video: a digital electricity meter at night]**
Thank you for holding. I have the account open in front of me now. The account name is Bitcoin mining, and the statement you asked about covers a long billing period: July 16th, 2017, to November 29th, 2026.
**[BROLL: account-header — headline]**
It runs to 8 lines, and I'll go through each one with you. At the bottom we will get to the amount due.

**[BROLL: tbp138-page — archival: thebitcoinpodcast.com, TBP138, July 16, 2017]**
The opening date comes from our own files. On July 16th, 2017, The Bitcoin Podcast published episode 138, "The 21st Century 49ers."
**[BROLL: carlson-intro — headline]**
The guest was Dave Carlson, who had been mining since 2012 and ran a hosting company in central Washington State called Giga Watt. Before anyone asked about chips or pools, he told our hosts which line of the statement to read first:

**[CLIP 1 | TBP138 @ 19:52 then 20:23 | Dave Carlson | ~32s, two cuts]**
> "And power cost is the most important thing that you have to consider if you're going to try to mine long term. Because you're making an investment in expensive hardware and you need that mining server, that mining device to last and be viable for as long as it possibly can."
> "You're spending more on power than you are getting in value in Bitcoin. And at that crossover point, that's when it makes sense to just sort of turn them off and they're done."

**NARRATOR:**
**[BROLL: crossover — quote]**
A mining machine earns bitcoin and spends electricity. When the second number passes the first, the machine is switched off. Every line on this statement moves one of those two numbers.

**[BROLL: brand-line — headline]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. From 2017 to 2020, miners came on our shows and described the bill they expected. This is the bill that arrived.

**[STING]**

---

## Line 1: Meter Reading (1:55–3:50)

**NARRATOR:**
**[BROLL: meter-counts — quote]**
Line 1 is your meter reading. A mining meter counts guesses. Each machine guesses at a number trillions of times a second, and the total across the network is called the hashrate.
**[BROLL: reading-2017 — stat]**
In July 2017 the network averaged about 6 exahashes per second. Carlson gave our hosts an older reading for comparison, from a project his company built in 2013:

**[CLIP 2 | TBP138 @ 25:54 | Dave Carlson | ~17s]**
> "the biggest sort of initial large push was a project called the 100 terahash project. And that was a deployment of 100 terahash when the Bitcoin network itself was 100 terahash in total. that's like seven or eight s9s right now the entire bitcoin network"

**NARRATOR:**
**[BROLL: s9-page — archival: Bitmain's Antminer S9 product page, archived August 14, 2017]**
The arithmetic holds. Bitmain's Antminer S9, the standard machine of 2017, was rated at about 14 terahashes per second. It takes 7 or 8 of them to make 100.
**[BROLL: room-to-shelf — thennow]**
By mempool.space's estimate, the whole network first passed 100 terahashes in late May 2013. Four years later, that fit on one shelf.

**[CHART: compare, the meter reading then and now]**
Now the present reading. Over the 30 days to November 29th, 2026, the network averaged about 998 exahashes per second. `[DATA: mempool.space /api/v1/mining/hashrate/all, 2026-11-30 03:35 UTC: 30-day mean 998.3 EH/s; July 2017 mean 6.0 EH/s]` That is roughly 166 times the July 2017 figure.

**[BROLL: power-draw — thennow]**
The second reading on this line is the one a power company cares about. The Cambridge Bitcoin Electricity Consumption Index puts its best guess for July 16th, 2017 at about 1.5 gigawatts of continuous draw.
**[BROLL: seventeen-gw — stat]**
Its best guess for November 29th, 2026 is about 17 gigawatts, inside a range of 9 to 29. `[DATA: ccaf.io CBECI download, 2026-11-30: 17.02 GW best guess, 9.43 to 28.66]` Usage is up about 166 times. Power is up about 11 times. The difference is the equipment, which has its own line further down.

**[BROLL: slower-meter — stat]**
One note before we move on. The reading is lower than it was a year ago. The same 30 days of 2025 averaged about 1,084 exahashes, so the meter has slowed by about 8 percent. `[DATA: mempool.space, Oct 31 to Nov 29, 2025: 1,083.6 EH/s]` We will come back to that.

---

## Line 2: The Tariff (3:50–6:00)

**NARRATOR:**
**[BROLL: columbia-film — video: "The Columbia", Bonneville Power Administration, 1949]**
Line 2 is your rate: what you pay for each kilowatt-hour, and where. In 2017 Carlson's answer was a river. His machines sat near Wenatchee, Washington, on the Columbia, where the dams are run by public utility districts:

**[CLIP 3 | TBP138 @ 47:33 | Dave Carlson | ~23s]**
> "they offer their power to the local businesses and residents for the cost of production. And the cost of production of hydropower is in that two and a half cent per kilowatt hour range. So this is a unique situation and it's not common in the world to find places that are essentially not trying to make a profit on that power"

**NARRATOR:**
**[BROLL: seven-and-27 — quote]**
Two and a half cents. Three weeks later, on episode 144, a guest from the Australian energy company Power Ledger quoted the household version. Sell your spare solar power to the retailer for 7 cents, he said, and your neighbour buys it back for 27.
**[BROLL: cann-intro — headline]**
That gap is the whole business. In August 2020, Russell Cann of Core Scientific, one of the largest mining hosts in North America, put a number on it:

**[CLIP 4 | TBP317 @ 49:07 | Russell Cann | ~19s]**
> "residential power cost is two or three times more than your big boy costs are. I know for, you know, my own power bill at my house is three times what the rate is that core averages. Actually, it's four times what the rate our fleet-wide power costs at core."

**NARRATOR:**
**[CHART: tiles, the tariff three ways]**
Four times. Here is how that line reads today.
**[BROLL: eia-table — archival: EIA Electric Power Monthly, Table 5.3, data for September 2026]**
The Energy Information Administration's latest table, for September 2026, has the average American home paying 18.17 cents a kilowatt-hour, and the average industrial customer 9.52.
**[BROLL: median-miner — stat]**
The most recent survey of miners themselves comes from the University of Cambridge, published in April 2025. The median miner in it paid 45 dollars a megawatt-hour. That is 4.5 cents, about a quarter of the home rate.

**[BROLL: three-megawatts — stat]**
The river did not stay open, though. Chelan County's utility, in Wenatchee, declared a moratorium on new mining connections on March 19th, 2018. In August 2023 its commissioners capped each one at 3 megawatts.

**[BROLL: credit-vs-coins — thennow]**
And Texas added an entry this line never had in 2017: a credit for switching off. For August 2023, Riot Platforms reported 31.7 million dollars in power and demand response credits. It mined 333 bitcoin that month. By the company's own arithmetic, the credits were worth about 1,136.

---

## Line 3: Equipment Charge (6:00–8:50)

**NARRATOR:**
**[BROLL: chip-bill — quote]**
Line 3 is equipment. Carlson told our hosts that the era of machines improving 5 or 10 times over had ended. Thirty percent, he said, was now the target, and even that mattered. "If the chip is 20% less power efficient," he said, "it's the equivalent to paying 20% more in your power bill."

**[CHART: steps, four generations of machine]**
The record since then is slower than the early years, and faster than 30 percent.
**[BROLL: joules — thennow]**
The S9 used 98 joules for every terahash. The S19 Pro, announced on February 27th, 2020, used 29.5. The chip in the S21 Pro is rated at 15, and retail listings for the S23 Hydro, released in January 2026, quote 9.5.

**[BROLL: maxwell-post — archival: bitcoin-dev mailing list, Gregory Maxwell, April 5, 2017]**
There was a second way to shrink this line, called AsicBoost. On April 5th, 2017, the developer Gregory Maxwell posted to the mailing list used by Bitcoin's developers about a patented shortcut in the mining calculation.
**[BROLL: hundred-million — stat]**
It could save up to 30 percent of a miner's energy costs, he said, and be worth as much as 100 million dollars a year. Used covertly, it also happened to be incompatible with the SegWit upgrade then waiting for miners' approval. Four days later, our hosts sat down to work out what they made of it:

**[CLIP 5 | TBP123 @ 5:26 then 9:39 | TBP hosts | ~31s, two cuts]**
> "that takes advantage of a subtle, I wouldn't call it bug, but consequence of the way proof of work was designed so that you can do some crypto magic, basically, and save about 30% of the work you would need to do in order to prove that you've done some set of work for proof of work"
> "i feel like they're mad at him because he got a better pickaxe it's like dude like just because you can't make the pickaxes like i do"

**NARRATOR:**
**[BROLL: zero-proof — quote]**
The hosts were careful. Maxwell said he had reverse engineered a chip, one of them noted, and had published no evidence of it.
**[BROLL: bitmain-reply — archival: blog.bitmain.com, "Regarding Recent Allegations and Smear Campaigns", April 7, 2017]**
Bitmain, the company that made the S9, answered on April 7th. Its chips supported AsicBoost, it said, and it had tested the method on Bitcoin's test network, but never used it on the real one.
**[BROLL: never-settled — quote]**
Whether anyone did was never settled in public. SegWit activated anyway, on August 24th, 2017, and the covert method lost its cover.

**[BROLL: bitmain-overt — archival: blog.bitmain.com, firmware to activate "overt AsicBoost", October 22, 2018]**
What came next, nobody on the show predicted. The shortcut came out into the open. On October 22nd, 2018, Bitmain released firmware switching on what it called overt AsicBoost for the S9.
**[BROLL: bip320-code — archival: BIP 320, github.com/bitcoin/bips]**
The open version works by changing spare bits in a block's version number. BIP 320 sets aside 16 of them, and names AsicBoost as one use.
**[BROLL: bits-set — stat]**
You can read the result off the chain. Of the 300 most recent blocks as we record, 294 have those bits set. `[DATA: mempool.space /api/v1/blocks, heights 977,848 to 978,147, version & 0x1fffe000 non-zero in 294]` The better pickaxe is now the standard pickaxe.

---

## Line 4: Your Supplier (8:50–10:35)

**NARRATOR:**
**[BROLL: supplier-line — quote]**
Line 4 names your supplier. Hardly any miner deals with the network directly. Machines point at a pool, the pool assembles the blocks, and the pool shares out the pay. Carlson had run a pool of his own, and he had a warning about this line:

**[CLIP 6 | TBP138 @ 23:22 | Dave Carlson | ~19s]**
> "centralization of mining isn't really the biggest risk to to bitcoin and other blockchains it's It's the aggregation of that mining power. So the pools, the largest pools or networks of large pools that have been broken up into small pools, collectively, those are the biggest risk to centralization, not centralized mining."

**NARRATOR:**
**[BROLL: pools-2017 — headline]**
In the week that episode came out, 13 pools each found more than 2 percent of Bitcoin's blocks. The largest, AntPool, found 22 percent. The top 3 together found 44.
**[CHART: compare, the three largest pools then and now]**
Over the 30 days to November 29th, 2026, the top 3 are Foundry USA with 25 percent, AntPool with 21 and F2Pool with 17. Together that is 62, and the largest of them was not on the account when it was opened. `[DATA: mempool.space /api/v1/mining/pools/1m, 2026-11-30: 1,090 + 905 + 733 of 4,380 blocks]`

**[BROLL: b10c-post — archival: b10c.me, "Bitcoin Mining Centralization in 2025", April 15, 2025]**
The name on a block may also understate things. On April 15th, 2025, the developer who publishes as b10c reported that a group of smaller pools appeared to be relaying AntPool's work under their own names.
**[BROLL: forty-percent — stat]**
Counted as one, he estimated, that group made up about 40 percent of the hashrate in 2024.
**[BROLL: broken-up — quote]**
Carlson's phrase in 2017 was "networks of large pools that have been broken up into small pools." It is close to what b10c says he found 8 years later. For balance, a pool does not own the machines, and as Carlson told our hosts, miners will switch pools for 2 percent more revenue.

---

## Line 5: Location Surcharge (10:35–12:35)

**NARRATOR:**
**[BROLL: china-share — stat]**
Line 5 is a location surcharge, and it is the largest correction on the statement. When the account was opened, most of the meter was in one country. Cambridge's index puts China's share of Bitcoin mining at a high of 75.5 percent in September 2019.
**[BROLL: dee-asks — quote]**
In August 2020 our host Dee asked Russell Cann whether any other country could compete. Cann's answer came in two halves:

**[CLIP 7 | TBP317 @ 35:32 | Russell Cann | ~22s]**
> "I think we're going to see this next generation of deployed capital happen here. I don't think anything in China is going to go away. I don't think it's going to move because this infrastructure is expensive, even in China. So you don't move it. But I think once it's, I think new infrastructure is going to be placed here."

**NARRATOR:**
**[BROLL: govcn-notice — archival: gov.cn, State Council Financial Stability and Development Committee, May 21, 2021]**
New money would come to North America, and the machines already in China would stay put. Nine months later, on May 21st, 2021, a committee of China's State Council said it would crack down on Bitcoin mining and trading.
**[BROLL: unplugged — thennow]**
The meter shows what followed. In the week to May 13th the network averaged about 179 exahashes per second. In the week to July 3rd it averaged about 84. More than half the usage on the account had been unplugged.
**[BROLL: difficulty-drop — stat]**
On July 3rd, 2021, Bitcoin's difficulty fell by 27.94 percent. It is still the largest single drop on record.

**[BROLL: cambridge-shift — archival: Cambridge Judge Business School, "Geographic shift", October 13, 2021]**
So the machines did move. On October 13th, 2021, Cambridge published its map to the end of August. Declared mining in mainland China had effectively dropped to zero.
**[BROLL: new-address — headline]**
The United States now led with 35.4 percent, and Kazakhstan was second with 18.1. By December the network's average was higher than it had been in May.
**[BROLL: underground — quote]**
Cann was not entirely wrong about China. In May 2022 Cambridge reported that Chinese mining had reappeared in its data at about 21 percent, and concluded that significant underground activity had formed there.
**[BROLL: seventy-five — thennow]**
But the account had changed address. In Cambridge's April 2025 survey, which covered about half the network, the United States made up 75.4 percent of reported mining. That is almost exactly the share China had held 6 years before.

---

## Line 6: Halving Adjustment (12:35–13:45)

**NARRATOR:**
**[BROLL: printed-in-advance — quote]**
Line 6 is an adjustment. No other line on this statement was printed in advance. Every 210,000 blocks, the new bitcoin paid to whoever finds a block is cut in half.
**[BROLL: three-rates — headline]**
When the account was opened the payment was 12.5 bitcoin. On May 11th, 2020, it became 6.25. On April 20th, 2024, at block 840,000, it became 3.125.
**[BROLL: fee-share — thennow]**
Fees were supposed to fill the gap in time. In July 2017 they were about 10 percent of what a block paid. Over the last 30 days they have been under 1 percent. `[DATA: mempool.space /api/v1/mining/blocks/fees/all and rewards/all, 2026-11-30: 0.68%; July 2017: 9.7%]`
**[BROLL: hashprice — thennow]**
Put the meter and the adjustment together and you get what the industry calls hashprice. By our arithmetic from mempool.space's figures, 1 petahash per second of hashrate earned about 750 dollars a day in July 2017. Today it earns about 27. `[DATA: 3.146 BTC × 144 × $60,330 ÷ 998,300 PH = $27.4]`

---

## Line 7: Arrears (13:45–15:20)

**NARRATOR:**
**[BROLL: last-man — quote]**
Line 7 is arrears, and I'm sorry to say there are some. The first name on the list is the one this account opened with. In 2017 Carlson told our hosts that cheap power "lets you be sort of the last man standing."
**[BROLL: gigawatt-filing — headline]**
Giga Watt filed for Chapter 11 protection in the Eastern District of Washington on November 19th, 2018, 16 months after that episode. Press reports said Carlson had left as chief executive that August.

**[BROLL: core-petition — headline]**
The larger arrears came in 2022. Core Scientific began trading on Nasdaq that January, reporting about 67,000 machines of its own. On December 21st, 11 months later, it filed for Chapter 11 in the Southern District of Texas. Bitcoin was trading near 16,800 dollars that week.
**[BROLL: meter-kept-turning — thennow]**
Here is the detail I would point out to any customer. The meter did not notice. In December 2022 the network averaged about 248 exahashes per second. In January 2024 it averaged about 524.
**[BROLL: plan-confirmed — archival: Core Scientific press release, plan of reorganization confirmed, January 16, 2024]**
That January the court confirmed Core Scientific's plan. The company emerged on January 23rd, 2024, and returned to Nasdaq the next day.
A bankruptcy changes who owns the machines. It does not unplug them.

---

## Line 8: New Service Added (15:20–17:15)

**NARRATOR:**
**[BROLL: donut — quote]**
Line 8 is new. It was not on the account in 2017, though two of our guests described it early. Cann told our hosts in 2020 that Core Scientific's site in Dalton, Georgia, already held a 6 megawatt hall of high-performance computers, the middle of what he called a donut, with 50 megawatts of mining machines around the outside.
**[BROLL: scaffolding — headline]**
And Carlson, 3 years before that, had described mining itself as scaffolding for something else:

**[CLIP 8 | TBP138 @ 31:08 | Dave Carlson | ~19s]**
> "The mining coins is like the bootstrap to this giant build out of of compute infrastructure, essentially a massive global supercomputing layer on which blockchains deliver apps and services to to allow for everything from things like coin generation, but also maybe like scientific task processing, genome sequencing or CGI rendering."

**NARRATOR:**
**[BROLL: building-stays — quote]**
One of our hosts put it more plainly in the same conversation. If the algorithm changes, he said, you still have "the building, the electricity, and so forth."
**[BROLL: two-hundred-mw — headline]**
That is the service on line 8. On June 3rd, 2024, less than 5 months out of bankruptcy, Core Scientific signed 12-year contracts to host about 200 megawatts of high-performance computing for a cloud company called CoreWeave. Not mining machines. Racks of graphics processors.
**[BROLL: merger-terminated — archival: Core Scientific press release, termination of merger agreement with CoreWeave]**
In July 2025 CoreWeave agreed to buy the whole company for about 9 billion dollars in stock. On October 30th, Core Scientific's shareholders voted the deal down.
**[BROLL: second-tenant — headline]**
On July 28th, 2026, the company announced a second tenant, the chipmaker AMD, taking more than 500 megawatts from 2027.
**[BROLL: q3-release — archival: Core Scientific, third quarter 2026 results, November 5, 2026]**
And on November 5th, 2026, it reported its third quarter. Revenue was 232.9 million dollars. Renting space and power to those tenants brought in 215.4 million of that.
**[BROLL: donut-inverted — thennow]**
Mining bitcoin for itself brought in 12.3 million, about 5 percent. A year earlier it had been 71 percent. The donut has turned inside out.
**[BROLL: another-tenant — quote]**
Which returns us to the note on line 1. We cannot tell you from the meter alone why it has slowed. What the filings show is that some of the buildings behind it now have another tenant.

---

## Amount Due (17:15–18:55)

**NARRATOR:**
**[BROLL: home-outlet — quote]**
Before the total, one small item for the customer at home. Cann guessed in 2020 that in 15 years you might plug something the size of a phone into an ordinary outlet and call it a Bitcoin miner.
**[BROLL: bitaxe-repo — archival: github.com/bitaxeorg/bitaxeGamma]**
It took less than 2. The Bitaxe, an open-source miner, first appeared on GitHub in May 2022. Its makers rate the current version at about 1.2 terahashes per second.

**[BROLL: bill-summary — headline]**
So, the total. Usage is up 166 times since the account was opened. Power is up 11 times, to about 17 gigawatts. Pay per block has been cut to a quarter. Three suppliers find 62 percent of all blocks.
**[BROLL: amount-due — stat]**
In money, and this is our own arithmetic, not anyone's filing: Cambridge's best guess works out to about 149 terawatt-hours a year. At the 4.5 cent median, that is roughly 6.7 billion dollars a year for electricity. `[DATA: CBECI 149.2 TWh annualised, 2026-11-29]`
**[BROLL: income-line — thennow]**
Against that, the network paid miners about 453 bitcoin over the last day. At about 60,000 dollars each, that is roughly 10 billion dollars a year. `[DATA: mempool.space reward-stats/144: 453.18 BTC; CoinGecko $60,330, 2026-11-30 03:34 UTC]` On those figures, two thirds of the income goes straight back out on line 2.
**[BROLL: crossover-again — quote]**
Carlson said it at the start. When the power costs more than the bitcoin, you turn the machine off. In 2017 that was advice for a warehouse on the Columbia. In 2026 it is a line in a quarterly report.
**[BROLL: payment-terms — quote]**
Payment is taken automatically, about every 10 minutes. There is no grace period, and nothing on this statement is investment advice.
**[BROLL: next-statement — headline]**
Thank you for calling. Next time, Episode 13. Taproot: The Upgrade That Took Four Years.

**[OUTRO STING]**
