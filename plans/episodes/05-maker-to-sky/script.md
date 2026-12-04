# Episode 5: MakerDAO to Sky: The Stablecoin Machine

**Status:** draft 1 (2026-11-29), for approval. Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-29 ~17:55–18:10 UTC (Ethereum block 26,522,540; Sky's dashboard at info.skyeco.com).
**Shape:** an engineer's teardown. The cover comes off, and seven parts go on the bench one at a time (vault, price feed, auction, backstop, peg, savings rate, off switch). Each part gets the same three looks: how its builder described it in 2019, what broke or was swapped out, and what is in the case today. The narrator is a patient mechanic: plain, exact, no verdict on the whole machine.
**Target runtime:** about 18 minutes (about 2,400 narration words plus about 3:10 of archive clips)
**Archive sources:** Hashing It Out #47 *MakerDAO pt. 1 - Nik Kunkel* (2019-05-30); Hashing It Out #48 *MakerDAO pt. 2 - Nik Kunkel* (2019-06-05)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## Cover Off (0:00–1:50)

**NARRATOR:**
**[BROLL: watch-open — video: "How a Watch Works", 1949, the case coming apart]**
Here is a machine that makes dollars. Nobody runs it from an office. You feed collateral in at one end, and a coin worth one dollar comes out the other.
Its builders called it MakerDAO, and they called the coin Dai.
**[BROLL: hio47-page — archival: the Hashing It Out #47 episode page, May 30, 2019]**
In the spring of 2019, Hashing It Out, the engineering show on this network, gave it two full episodes. The guest was Nik Kunkel, Maker's head of backend services. One on the economics, one on the engineering.
**[BROLL: n-80m — stat]**
At the time, Kunkel said, about 80 million Dai existed, all of it backed by one kind of collateral: ether.
**[BROLL: tn-supply — thennow]**
As we record, the same core contracts stand behind about 6 billion dollars of coins. That is roughly 75 times as much. `[DATA: Sky dashboard (Block Analitica), 2026-11-29 18:06 UTC: total supply 6.013B]`
**[BROLL: renamed — headline]**
Along the way it was rebuilt, piece by piece, and in 2024 it was renamed Sky.
**[BROLL: skeptic — quote]**
One of our hosts closed those two hours by saying he had walked in a pure skeptic and was walking out 75 percent of the way there.
**[BROLL: method — quote]**
So this episode does what a mechanic would. Cover off, and the parts on the bench, one at a time. For each one: how did its builder describe it in 2019? What broke, or got swapped out? And what is bolted in there today?

Seven parts. This is TBP's: Then to Now, from The Bitcoin Podcast archive.

**[STING]**

---

## Part One: The Vault (1:50–4:25)

**NARRATOR:**
**[BROLL: vault-math — quote]**
First part out of the case: the vault. You lock ether inside a contract, and the contract lets you create Dai against it, up to a limit. A host worked the arithmetic on air. Put in 150 dollars of ether, take out at most 100 Dai.
And there is no lender on the other side of that loan. Kunkel was firm about it:

**[CLIP 1 | HIO47 @ 4:33 | Nik Kunkel | ~21s]**
> "What we've done here is we've created an autonomous set of smart contracts, right, that operate completely independently from everything we do, right? So when you say, for example, someone comes and locks up their ETH and we give them die, it's not us giving it to them. It's basically we've enabled people to take out a loan from themselves."

**NARRATOR:**
**[BROLL: ceiling-100m — headline]**
The 2019 machine burned a single fuel. Ether only, with a hard ceiling of 100 million Dai.
**[BROLL: portfolio — quote]**
The next version, he said, would accept many kinds of collateral, and token holders would manage them like a portfolio. He floated tokenized gold, shares of Amazon, and a pilot for borrowing against unpaid invoices.
**[BROLL: mcd-live — headline]**
That version, Multi-Collateral Dai, went live on November 18th, 2019.
**[BROLL: usdc-added — headline]**
On March 17th, 2020, in the middle of a crisis we'll get to, holders approved a collateral nobody had pitched on the show. USDC: a dollar token issued by a company, Circle.
**[BROLL: treasuries — headline]**
In October 2022, Maker began moving 500 million dollars into short-term U.S. Treasuries and corporate bonds. By June 2023, The Block reported, its Treasury holdings had reached 1.2 billion.
So real-world collateral did arrive. Mostly it was not a toy maker's invoice. It was the debt of the United States government.

**[CHART: tiles, what stands behind the debt today]**
`[DATA: Sky dashboard (Block Analitica) groups, 2026-11-29 18:06 UTC, debt 6.78B: Spark 38.2%, USDC reserve 29.8%, Grove 19.7%, core crypto vaults 5.4%, Obex 3.1%, staking engine 2.3%, legacy RWA 1.0%, Osero 0.4%; cross-checked against Vat.ilks()]`

**[BROLL: eth-share — stat]**
And the original fuel? As we record, loans against ether in the core vaults come to about 367 million dollars. That is a little over 5 percent of the machine's debt.
**[BROLL: ba-labs — headline]**
On November 12th, 2026, Sky's risk adviser, BA Labs, recommended closing those vaults to new borrowing altogether. On the chain today, their ceilings read zero.
**[BROLL: allocators — quote]**
About six-tenths of the debt is now credit extended to a handful of allocators, the largest being the lending protocol Spark. Another three-tenths is a reserve of USDC. Remember that reserve. It comes back twice.

---

## Part Two: The Price Feed (4:25–6:35)

**NARRATOR:**
**[BROLL: blind — quote]**
Second part: the price feed. A vault is only safe if the machine knows what the collateral is worth, and a blockchain cannot see a market. Something has to tell it. Builders call that something an oracle.
**[BROLL: hio48-page — archival: the Hashing It Out #48 episode page, June 5, 2019]**
Kunkel called himself one of Maker's two oracle guys. Here is how he said it worked:

**[CLIP 2 | HIO48 @ 3:05 | Nik Kunkel | ~29s]**
> "So essentially it's federated trust. So we talked in the last episode how MKR holders make all of the decisions. Well, they also decide who they want to be an Oracle. So who is allowed to be pushing prices? So right now we have 15 Oracles that are all kind of pushing prices for Ethereum. And what the smart contract effectively does is it takes the median of those 15 prices And that's the price that's used by the system."

**NARRATOR:**
**[BROLL: median-code — archival: median.sol, the poke function, github.com/sky-ecosystem/median]**
Fifteen feeds, and keep the one in the middle. You can still read that logic in Maker's `median` contract. Each price must carry the signature of an approved feed. The prices must arrive sorted. The contract stores the middle one.
**[BROLL: one-hour — headline]**
The rebuilt machine also has a safety catch. It acts on a price one hour after the feeds report it, which gives vault owners and governance time to react.
**[BROLL: feed-stalls — archival: Glassnode, "What Really Happened To MakerDAO?", March 17, 2020]**
Then came March 12th, 2020. Ether fell 43 percent in one day, from 194 dollars to 111. The Ethereum network jammed. According to the analytics firm Glassnode, transaction fees rose about tenfold, and Maker's price feed could not get its updates through. When an update finally landed, the reported price dropped more than 20 percent in a single step.
**[BROLL: chronicle — archival: chroniclelabs.org]**
The feed is still in there today, and so, in a way, is the man who built it. In 2023, the team behind Maker's oracles opened up shop as a separate outfit, Chronicle Labs. Its founder is Niklas Kunkel.
**[BROLL: hop-now — stat]**
And the safety catch? We read it off the ether feed's contract as we record. 3,600 seconds. One hour. `[DATA: Ethereum, PIP_ETH.hop(), 2026-11-29]`

---

## Part Three: The Auction (6:35–9:40)

**NARRATOR:**
**[BROLL: trigger — quote]**
Third part: the one that fires when a vault runs short. If your ether falls until it no longer covers your Dai with room to spare, the machine seizes the collateral and sells it.
**[BROLL: three-percent — headline]**
In early 2019 that sale was crude: a fixed price, 3 percent under the feed, to whoever got there first. Kunkel said an auction was about to replace it, and he explained why:

**[CLIP 3 | HIO47 @ 31:12 then 31:40 | Nik Kunkel | ~23s, two cuts]**
> "So this way, auctions are kind of a pure price discovery model. And I think not having liquidations linked to Oracle's is going to be a lot more flexible when there's liquidity crunches."
> "Well, if you sell that at a fixed price. Right. You may not get enough buyers. But if you have auctions, then for every single auction, you theoretically have perfect price discovery."

**NARRATOR:**
**[BROLL: who-shows-up — quote]**
Perfect price discovery, in theory. A host answered on the spot that an auction depends on the nature of the people taking part in it.
And near the end of part two, asked for his favorite moment at Maker, Kunkel gave the machine's safety record:

**[CLIP 4 | HIO48 @ 61:08 | Nik Kunkel | ~27s]**
> "And in that entire time, and even up to today, we have never, ever had an underwater loan. Not once. And that is because in our parameters, on how we, you know, that minimum collateralization ratio of ETH, like, yeah, sure, ETH drops 20% some days, but it doesn't drop 50% in an hour. or it's not very likely to drop 50% in one hour. And so that's what keeps the system solvent."

**NARRATOR:**
**[BROLL: black-thursday — headline]**
Nine months after that episode: March 12th, 2020. Traders named it Black Thursday.
**[BROLL: flip-code — archival: flip.sol, the tend function, github.com/sky-ecosystem/dss tag 1.0.1]**
Here is the auction contract that was running that day. Read the rule for a bid. It has to be higher than the bid before it. The opening bid has nothing before it.
**[BROLL: bt-maker — archival: Maker blog, "The Market Collapse of March 12-13, 2020: How It Impacted MakerDAO", April 1, 2020]**
With the network jammed, most bidding bots could not get a transaction through. Maker's own review counted four keepers operating. A few bidders worked out that they were alone in the room. They offered a sliver above zero Dai. Nobody answered. They won.
**[BROLL: n-1462 — stat]**
One analysis of the chain data counted 3,994 liquidations across March 12th and 13th. 1,462 of them, more than a third, went for nothing.
About 8.3 million dollars of ether left the machine that way.
**[BROLL: record-over — quote]**
Maker put the hole at more than 5.4 million Dai with no collateral behind it. The record Kunkel described on air was over. The auction had failed on the very point our host raised. It depended on who showed up, and almost nobody could.
**[BROLL: liq2 — headline]**
So the part was torn out. On April 19th, 2021, its replacement went to a vote. In the new design the machine names a high price and lowers it on a schedule until somebody takes the deal.
Engineers call that a Dutch auction. It doesn't need a crowd. It needs one buyer.

---

## Part Four: The Backstop (9:40–11:40)

**NARRATOR:**
**[BROLL: mkr-role — quote]**
Fourth part: the one that pays when an auction comes up short. In 2019 that was a token called MKR. Its holders voted on the machine's settings and collected its fees. In exchange, they stood behind its losses.

**[CLIP 5 | HIO47 @ 10:15 | Nik Kunkel | ~25s]**
> "So the MKR token has to cover all of the bad debt. So for example, in the previous example, I said, you know, your $150 worth of ETH dropped to $97 and your loan was $100. That means there's a $3 difference that MKR holders need to cover. The way they cover that is that the system automatically starts minting new MKR and then selling that MKR until the debt is covered."

**NARRATOR:**
When he said that, the mechanism had never fired.
**[BROLL: debt-auction — headline]**
On March 19th, 2020, it fired. Over the next ten days the machine created 20,980 new MKR and sold them in 106 auctions, raising 5.3 million Dai.
The Block reported that a single venture firm, Paradigm, won 72 of them.
**[BROLL: who-paid — quote]**
People holding Dai did not pay for the hole. MKR holders did, through dilution, the way the drawing said they would. The ones who took the worst of it were the vault owners whose ether had sold for nothing.
**[BROLL: sky-token — headline]**
This part has a new nameplate as well. Since the 2024 rename the backstop token is SKY, exchanged at 24,000 for each MKR.
As we record, about 82,600 MKR have still not been traded in. `[DATA: Ethereum, MKR totalSupply(), 2026-11-29: 82,589]`
**[BROLL: tn-cushion — thennow]**
Now measure the cushion. In 2019, Kunkel said, MKR was worth about 650 million dollars and stood behind 80 million Dai. That is about 8 dollars of backstop for every dollar issued. As we record, SKY is worth about 1.1 billion dollars and stands behind 6 billion. About 18 cents. `[DATA: CoinGecko, 2026-11-29: SKY market cap $1.095B; Sky dashboard total supply 6.013B]`
Collateral is the first line of defense, and this token is the last. The last line is thinner than it was.

---

## Part Five: The Peg (11:40–14:25)

**NARRATOR:**
**[BROLL: one-lever — headline]**
Fifth part: the one that holds a Dai at a dollar. In 2019 the machine had a single lever for that, the interest rate charged to borrowers. Raise it, people repay, Dai gets scarcer, and its price comes up.
When Kunkel came on the show, Dai had been trading at 96 to 98 cents, and holders had pushed that rate from half a percent to 19 and a half.
**[BROLL: bank-pitch — quote]**
There was another way to hold a peg: keep real dollars in a bank and issue tokens against them. One of our hosts had just heard that pitch at a meetup in Boston. He was not buying:

**[CLIP 6 | HIO47 @ 61:06 | HIO host | ~15s]**
> "they were talking about like locking up literal digital cash in their bank. And that was what they're going to use to collateralize a stable coin for, you know, for Bitcoin. And I'm like, that just doesn't fly. It doesn't work."

**NARRATOR:**
**[BROLL: psm — headline]**
In December 2020, Maker bolted on a part called the Peg Stability Module. It swaps Dai for USDC, the company-issued token, one for one, in either direction.
As a peg, it works. Above a dollar, anyone can mint more Dai with USDC. Below, anyone can cash out at par, for as long as the reserve lasts.
**[BROLL: svb — headline]**
The cost showed up on March 11th, 2023. Circle disclosed that 3.3 billion dollars of USDC's reserves sat at the failed Silicon Valley Bank. USDC fell to about 87 cents. More than half of Dai's collateral was USDC by then, and Dai went to about 88 cents with it.
**[BROLL: inca-report — archival: CoinDesk report as republished by Bankless, November 19, 2026]**
The part was tested again ten days ago. On November 19th, 2026, CoinDesk published findings from the analytics firm Inca Digital: 518 million dollars in swaps through the module, from wallets linked to hackers and sanctioned groups. Sky's foundation replied that this was under 0.06 percent of the module's volume, and that nearly all of it arrived through third-party apps.
**[BROLL: outflow — headline]**
Holders did not wait for the argument to finish. Within hours, by ChainCatcher's count, 1.69 billion dollars of USDC had left the reserve. On DefiLlama, the supply of USDS, the machine's newer dollar, went from 5.2 billion on November 18th to 3.2 billion two days later.
**[BROLL: held — stat]**
And the price? On CoinGecko's hourly data, the low was 99.6 cents. The part did the job it was built for. It paid people out at a dollar.
**[BROLL: pocket-now — stat]**
As we record, the reserve is back to about 2 billion USDC. `[DATA: Ethereum, USDC balance of the PSM pocket 0x3730…7341, 2026-11-29: 2.022B]`

---

## Part Six: The Savings Rate (14:25–16:10)

**NARRATOR:**
Sixth part. Kunkel's own fix for the peg was a second lever, on the other side of the market:

**[CLIP 7 | HIO48 @ 39:14 then 39:47 | Nik Kunkel | ~24s, two cuts]**
> "What we do not have right now is a lever on DAI demand."
> "something called the DAI savings rate. And it's effectively this lever on demand. And so what the DAI savings rate is, is just like how you can go to your local bank and you can put some dollars in a savings account and earn some interest, it's going to work the same way."

**NARRATOR:**
**[BROLL: six-percent — quote]**
His working example was 6 percent a year, paid out of what borrowers were charged.
**[BROLL: dsr-launch — headline]**
The Dai Savings Rate shipped with the 2019 rebuild, at 2 percent. In the March 2020 crisis, holders voted it down to zero.
**[BROLL: dsr-eight — headline]**
Its moment came when ordinary interest rates rose and those Treasury bills started paying. In August 2023 the rate went as high as 8 percent. In March 2024 it was set, for a while, at 15.

**[CHART: steps, the savings rate, 2019 to 2026]**

**[BROLL: who-funds — quote]**
Notice who was paying. In the 2019 drawing, savers were paid by people borrowing against ether. According to Blockworks, for most of 2023 the machine's biggest earner was its portfolio of government debt.
**[BROLL: ssr-now — archival: Sky's dashboard, info.skyeco.com, as we record]**
As we record, the Sky Savings Rate is 3.8 percent, with about 2 billion dollars on deposit. The older Dai rate still runs beside it, at 1.25 percent. `[DATA: Ethereum, sUSDS.ssr() and Pot.dsr(), 2026-11-29; Sky dashboard savings TVL $2.05B]`

---

## Part Seven: The Off Switch (16:10–19:55)

**NARRATOR:**
**[BROLL: hard-to-see — quote]**
Last part, and the hardest one to see: who can stop this machine, or change it. Kunkel's answer in 2019 came in two halves.

**[CLIP 8 | HIO48 @ 15:01 then 26:24 | Nik Kunkel | ~27s, two cuts]**
> "So everything is on chain by design and that's to make it decentralized to the point where even if Maker as an organization were to disappear, the system would completely work the same way that it works right now."
> "The system has ownership over the DAI token and the MKR token, right? So they can mint and destroy them. And if MKR holders want to upgrade the system, they can do a governance vote."

**NARRATOR:**
**[BROLL: foundation-gone — archival: Decrypt, "Ethereum DeFi Pioneer Maker Foundation Is Shutting Down, DAO Will Take Over", July 20, 2021]**
Take the first half. Could the organization disappear? It did. On July 20th, 2021, the Maker Foundation announced it would dissolve and leave everything to the token holders. The contracts kept running. That claim held.
The second half is the switch itself. Whoever commands enough governance tokens can change any part on this bench.
**[BROLL: turnout-2019 — stat]**
In 2019, Kunkel said the biggest vote so far had drawn 185,000 MKR out of a million.
**[BROLL: four-entities — archival: The Block, November 7, 2024]**
In November 2024, holders voted on whether to keep the Sky name. The Block found that four entities cast nearly all of the votes.
**[BROLL: sp-rating — archival: The Block, "S&P Global gives Sky Protocol 'B-' credit rating", August 7, 2025]**
In August 2025, S&P Global rated Sky, reportedly the first such rating for a DeFi protocol. The grade was B-minus. Its reasons included weak capital and, in its words, "highly centralized governance." It said co-founder Rune Christensen held about 9 percent of the governance tokens, and that low turnout magnified that share.
**[BROLL: esm-docs — archival: Sky developer documentation, "Emergency Shutdown", marked deprecated]**
There used to be a literal off switch, called emergency shutdown. Enough MKR could trigger it, stop the machine, and let everyone claim a share of the collateral. A May 2025 governance vote proposed disabling it, by setting the trigger amount to infinity.
**[BROLL: esm-now — stat]**
We read the contract as we record. The trigger is set to the largest number it can hold. `[DATA: Ethereum, ESM.min(), 2026-11-29: 2^256 − 1]`
**[BROLL: freeze-debate — archival: Decrypt, "Christensen Balances New Sky Governance With User Choice Amid Freeze Function Debate", September 6, 2024]**
Then there is a switch on the coin itself. When Sky announced USDS in August 2024, word spread that it would be able to freeze a holder's balance, the way USDC and Tether can. Christensen answered that the function would not be in the token at launch, and that governance could add it later through an upgrade.
**[BROLL: usds-code — archival: Usds.sol, github.com/sky-ecosystem/usds]**
Here is the USDS code. One line sets the rule for replacing it: anyone governance authorizes can do that.
**[BROLL: usds-code-2 — archival: Usds.sol, the transfer function]**
Further down, the transfer function checks an address and a balance, and nothing else. As we record, the live contract still points at the original version. `[DATA: Ethereum, USDS proxy implementation slot, 2026-11-29: 0x1923…4102, unchanged since launch]`
**[BROLL: circle-switch — quote]**
Now go back to part five. That reserve of USDC sits at a single address. As CoinDesk's report pointed out, Circle can freeze that address, and cannot freeze just a portion of it. Circle has not done so.
So the dollar with no freeze switch leans on a dollar that has one.
**[BROLL: fall-in-love — quote]**
Kunkel expected regulators to come around. Once they saw how transparent a system like this was, he said, "I think they're going to fall in love with it."
**[BROLL: genius-act — archival: Public Law 119-27, the GENIUS Act, congress.gov]**
The stablecoin law the United States passed in July 2025 requires an issuer to have the technical ability to block and freeze transactions, and to obey lawful orders. Whether, and how, that reaches a machine like this one is unsettled. S&P listed regulation among its risks.

---

## Cover Back On (19:55–21:20)

**NARRATOR:**
**[BROLL: watch-close — video: "How a Watch Works", 1949, the movement running]**
So, cover back on. What is actually in the case, late in 2026?

**[CHART: steps, seven parts, then and now]**

**[BROLL: recap-a — quote]**
The vault is there, with ether a sliver of what's inside. The price feed keeps its 2019 design. The auction was torn out and replaced.
**[BROLL: recap-b — quote]**
The backstop fired once, did its job, and is thinner now. The peg rests on a reserve of someone else's dollars. The savings rate runs as drawn.
**[BROLL: recap-c — quote]**
And the old off switch has been disconnected, while a different one, at Circle, sits within reach of the reserve.
**[BROLL: rank — archival: DefiLlama stablecoins table, as we record]**
Together, the machine's two coins come to about 6 billion dollars, in a market of 282 billion led by Tether at 173. `[DATA: Sky dashboard total supply 6.013B; DefiLlama stablecoins, 2026-11-29: total $282.2B, USDT $173.5B]`
**[BROLL: last-quarter — quote]**
The host who left three-quarters convinced in 2019 kept the last quarter back because, he said, he had more to learn. Seven years on, that still looks like a sensible margin.
**[BROLL: one-line — quote]**
One piece of advice. Whatever dollar token you hold, know what stands behind it, and know who can switch it off.

**[BROLL: notes — headline]**
Every figure in this teardown has its source listed in the show notes. Both Hashing It Out episodes are linked there too.
Next time, we open up Ethereum's rollups.

**[OUTRO STING]**
