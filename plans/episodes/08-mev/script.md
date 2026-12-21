# Episode 8: MEV: The Invisible Tax

**Status:** draft 1 (2026-11-29). Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-29 ~18:00 UTC.
**Shape:** a tax code read aloud. MEV is treated as a tax nobody voted for, and the narrator, a clerk reading a schedule of fees into the record, asks of it what you would ask of any tax, one question per section: what is taxed, who pays, who collects, at what rate, who gets a rebate, where the loopholes are, and which reforms are on file. No verdict is given; the measured figures and the guests' own words do that work.
**Target runtime:** about 18 minutes (about 2,400 narration words plus about 3:10 of archive clips)
**Archive sources:** Hashing It Out #89 *Optimism – Karl Floersch* (2020); #91 *Paradigm – Dan Robinson* (2020-08-28); #105 *Optimism* (2021-07-08); #114 *Personals: Ari Juels* (2022-08-28); #176 *Pol Lanski: Dappnode | MEV Smoothing Protocol* (2024-10-09). Quoted on screen only: The Bitcoin Podcast #361 (2021-07-26).

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## Preamble: A Tax Nobody Voted For (0:00–2:05)

**NARRATOR:**
**[BROLL: toll-plaza — video: O'Hare toll plaza, 1988]**
There is a tax on Ethereum that appears in no law. No legislature passed it. No agency collects it. There is no form to file, and no receipt is issued.
**[BROLL: no-receipt — quote]**
It is assessed in the moment between a transaction being sent and that transaction being written into a block. Most of the people who pay it are never told.

**[BROLL: paradigm-post — archival: paradigm.xyz, "Ethereum is a Dark Forest", August 28, 2020]**
On August 28th, 2020, Dan Robinson, a research partner at the investment firm Paradigm, published an account of meeting it in person.
A stranger had about 12,000 dollars in tokens stuck in a contract. Robinson and a colleague found a way to get them out. The trouble was that anyone who saw their rescue coming could use it too.
He told the story on Hashing It Out, one of our network's shows, the day after it happened:

**[CLIP 1 | HIO91 @ 17:45 then 18:17 | Dan Robinson | ~18s, two cuts]**
> "And this is an issue because Ethereum is is basically a dark forest."
> "If you try to submit a transaction, anyone can see it, and they can inspect it, see what it does, and if it would be profitable for them to front run it and change it in some way, they do that."

**NARRATOR:**
**[BROLL: pair-code — archival: UniswapV2Pair.sol, the burn function]**
The rescue was one call to one function, and that function does not check who is calling. A program neither man had ever seen ran their transaction for itself, with its own address where theirs had been, and arrived first.
**[BROLL: devoured — quote]**
The 12,000 dollars went to the program. That payment has a name. It is called M-E-V.

**[BROLL: schedule-cover — headline]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. Between 2020 and 2024, guests on our shows described this tax while it was still being designed.
What follows is the schedule, read into the record. What is taxed. Who pays. Who collects. At what rate. Who gets a rebate. Where the loopholes are. And which reforms are on file. Each entry is checked against the figures as they stand on November 29th, 2026.

**[STING]**

---

## Section 1. What Is Taxed (2:05–3:55)

**NARRATOR:**
**[BROLL: block-is-a-list — quote]**
A block is a list. Whoever assembles the list decides what goes on it, and in what order. On an exchange, order is money. The trade that goes first gets the better price.

**[BROLL: reddit-2014 — headline]**
The objection was filed before Ethereum existed. On August 11th, 2014, nearly a year before the network launched, a thread on Ethereum's Reddit forum, titled "Miners Frontrunning," asked what would stop a miner from jumping the line in any marketplace built on it.
**[BROLL: flashboys-arxiv — archival: arXiv 1904.05234, "Flash Boys 2.0", April 10, 2019]**
The tax got its name on April 10th, 2019, in a paper titled "Flash Boys 2.0." Eight researchers, led by Philip Daian of Cornell Tech, documented bots bidding against each other for position inside a block. They called the prize "miner extractable value."
**[BROLL: tbp361-question — quote]**
In July 2021, a host of The Bitcoin Podcast put the definition as a question: "how much value can the miners extract from the users?"
**[BROLL: m-for-maximal — thennow]**
By then the M was being restated as "maximal." In September 2022 Ethereum retired its miners altogether. The tax stayed.

**[CHART: steps, the three taxable events]**
The schedule lists three taxable events.
**[BROLL: event-arbitrage — quote]**
One. Arbitrage. Two markets disagree on a price, and a bot closes the gap and keeps the difference. No user is billed directly.
**[BROLL: event-liquidation — quote]**
Two. Liquidation. A loan slips below its required collateral. The first bot to close it out is paid a bonus.
**[BROLL: sandwich-film — video: making a peanut butter and jelly sandwich]**
Three. The sandwich. A bot sees a purchase waiting to be processed. It buys first, which pushes the price up. The purchase goes through at the worse price. The bot sells immediately after. The difference comes out of the buyer.
Robinson, in 2020, called the first kind benign. Someone has to correct the price, he said. It is the third kind that people mean when they say tax.

---

## Section 2. Who Pays (3:55–6:05)

**NARRATOR:**
**[BROLL: payer-one — headline]**
First payer: the trader in the middle of the sandwich.
**[BROLL: sixty-million — stat]**
The analytics firm EigenPhi counts these on Ethereum. By its figures, published by Cointelegraph on December 4th, 2025, traders were losing about 60 million dollars a year.
The monthly take fell over that period, from nearly 10 million dollars in late 2024 to about 2.5 million in October 2025.
**[BROLL: jared — stat]**
One operator, known by the name jaredfromsubway.eth, was associated with roughly 70 percent of the attacks.
The average profit on a sandwich was just over three dollars. This is, for the most part, a tax collected in small change.

**[BROLL: march-12 — headline]**
There are exceptions. On March 12th, 2025, a trader sent 220,800 dollars of one dollar-pegged token through Uniswap, to be exchanged for another. By EigenPhi's account the order was visible to the public and carried no minimum price.
**[BROLL: eigenphi-post — archival: EigenPhi, "1 Builder, 1 Searcher, 6 Sandwiches in 5 Minutes", March 19, 2025]**
What came back was 5,273 dollars.

Second payer: everyone else on the network.
**[BROLL: auction-hall — video: Dutch auction hall newsreel]**
In the 2019 paper, the bots competed by outbidding each other on fees, in public, and the bidding raised the price of block space for whoever happened to be transacting at the time.
**[BROLL: limits-post — archival: Flashbots, "MEV and the Limits of Scaling", June 16, 2025]**
On newer, cheaper networks the cost shows up as congestion instead. On June 16th, 2025, Flashbots published a study of Base, the network run by Coinbase. Across about a million blocks in February 2025, bots probing for arbitrage used about 56 percent of the gas and paid 14 percent of the fees.
**[BROLL: twelve-cents — stat]**
One winning trade it examined earned twelve cents.
To land it, the bot sent roughly 350 attempts that failed, and consumed about 132 million units of gas.
That is about four full Ethereum blocks of capacity, spent to collect twelve cents. Capacity is not free. The other users of the chain carry it.

---

## Section 3. Who Collects (6:05–9:00)

**NARRATOR:**
**[BROLL: collectors-2020 — headline]**
In 2020 the collectors were anonymous bots. The miners, who actually built the blocks, were paid only by accident. Robinson described the arrangement, and said where he expected it to go:

**[CLIP 2 | HIO91 @ 22:44 then 23:16 | Dan Robinson | ~26s, two cuts]**
> "right now, MEV isn't actually directly extracted by miners, although that seems like a frontier that's potentially opening up. It's mostly bots. And the money often ends up in the hands, or some of the money ends up in the hands of miners because of high gas prices and these gas auctions that happen between these bots."
> "And I think ultimately, yes, we'll probably see miners extracting some of this value directly."

**NARRATOR:**
**[BROLL: fb-crisis — archival: Flashbots, "Frontrunning the MEV Crisis", November 23, 2020]**
It took three months. On November 23rd, 2020, a group that included Philip Daian announced Flashbots: a private channel through which bots could bid to miners directly for a place in the block, instead of fighting for it in the open.
On September 15th, 2022, Ethereum replaced its miners with validators, and the channel was rebuilt around them as a program called MEV-Boost.
**[BROLL: four-links — quote]**
Collection now has four links. Searchers find the opportunities. Builders pack them into complete blocks. Relays pass along whichever block pays the most. And the validator whose turn it is signs for it, sight unseen.

**[BROLL: hio176-page — archival: the Hashing It Out episode page, Pol Lanski: Dappnode | MEV Smoothing Protocol]**
In October 2024, Pol Lanski of Dappnode, which makes equipment for people who run validators at home, explained the validator's end of it on Hashing It Out:

**[CLIP 3 | HIO176 @ 19:04 | Pol Lanski | ~22s]**
> "if you are the lucky person that is chosen to propose a block At a moment where one of these searchers has discovered a very juicy opportunity to extract a lot of ETH and become rich, they will be willing to pay you. So you include their block and not the one that you would build locally with your execution layer client."

**NARRATOR:**
**[BROLL: relayscan-live — archival: relayscan.io, builder and relay shares, last 7 days]**
As we record, the tracker relayscan.io counts about 92 percent of Ethereum's blocks over the past seven days arriving this way. `[DATA: relayscan.io, 7 days to slot 15,762,530, 2026-11-29 ~17:50 UTC: 46,551 MEV-Boost blocks of 50,400 slots]`
**[CHART: tiles, who builds Ethereum's blocks]**
A single builder, Titan, assembled 54 percent of them. The top three assembled 87 percent. `[DATA: relayscan.io 7d: Titan 54.13%, Quasar 20.08%, BuilderNet 12.36%]`
**[BROLL: titan-kept — stat]**
By DefiLlama's accounting, Titan kept about 110 million dollars over the past twelve months, after its payments to validators. `[DATA: DefiLlama, Titan Builder dailyRevenue, total1y $110.5M, 2026-11-29]`

**[BROLL: six-sandwiches — headline]**
For the division of a single haul, return to March 12th, 2025. EigenPhi traced six sandwiches that landed inside five minutes. The six victims lost about 714,000 dollars between them.
**[BROLL: split-bot — stat]**
The bot that did the work cleared about 29,000.
The builder that carried its trades kept about 427,000.
The validators who signed the blocks received about 194,000.
**[BROLL: four-percent — quote]**
The party that did the taking kept four percent. The rest was paid upward, for the right to be included.

---

## Section 4. The Rate (9:00–10:50)

**NARRATOR:**
No rate is published. It has to be measured afterwards, and every measurement comes with a definition attached.
**[BROLL: mev-explore — stat]**
Flashbots' own dashboard, since retired, counted about 675 million dollars taken on Ethereum between January 2020 and the switch to validators in September 2022. It described its figures as a lower bound.
**[BROLL: hundredth — stat]**
For sandwiches alone, there is EigenPhi's 60 million dollars a year. Monthly trading on Ethereum's decentralized exchanges ran between about 65 billion and more than 100 billion dollars during 2025. Spread across all of that, the rate is under one hundredth of one percent.
**[CHART: tiles, the rate, three ways]**
Nobody pays the average. The trader of March 12th paid 97.6 percent.

The receipts are just as lopsided. On Hashing It Out, Lanski said there had been single blocks worth 400 and 500 ether to the validator who signed them.
**[BROLL: big-blocks — thennow]**
The record supports him. Cointelegraph reported a payment of 689 ether in April 2023. Another, of 584 ether, arrived on July 30th, 2023, in the middle of an attack on the exchange Curve.

**[BROLL: solana-tips — stat]**
The tax is not confined to Ethereum. On Solana, the equivalent payments are tips, routed through a company called Jito. DefiLlama counts 1.44 billion dollars of them since January 2023. `[DATA: DefiLlama, Jito MEV Tips dailyFees, totalAllTime $1.440B, 2026-11-29]`
On the busiest day, January 20th, 2025, they came to about 24 million dollars. Over the past thirty days they came to 3.3 million. `[DATA: DefiLlama, Jito MEV Tips: 2025-01-20 $24.4M; total30d $3.32M]`

---

## Section 5. Rebates and Credits (10:50–14:00)

**NARRATOR:**
A tax implies a treasury. In 2020, somebody proposed one.
**[BROLL: meva-post — archival: ethresear.ch, "MEV Auction", January 15, 2020]**
Karl Floersch was building the network that became Optimism. On January 15th, 2020, he posted a design: auction off the right to order transactions, and put the proceeds to public use. The same year he explained it on Hashing It Out, and reached for the obvious comparison:

**[CLIP 4 | HIO89 @ 52:46 then 53:13 | Karl Floersch | ~30s, two cuts]**
> "You now have a pot of money that you can use for something. And that pot of money could is a perfect, the way to use it really, the only reasonable way to use is for funding public goods and solving tragedy of the commons."
> "But then hopefully we have social coordination, similar to the social coordinations of taxes and government that kind of push money back into the center layer and provide money to secure the network."

**NARRATOR:**
Optimism has not held that auction. Its transactions are still ordered by a single operator, though by its own documents the fees that operator earns go mainly to grants for public goods.
**[BROLL: timeboost — headline]**
The closest thing to Floersch's design ran on a competitor. In April 2025, the Arbitrum network began auctioning a fast lane, called Timeboost, with the proceeds paid to its treasury.
In fourteen months it raised about 7.5 million dollars.
**[BROLL: arbitrum-aip — archival: Arbitrum governance forum, proposal of June 3, 2026]**
On June 3rd, 2026, Arbitrum's own developers proposed switching it off, and returning to priority gas auctions. That is the mechanism the 2019 paper set out to document. DefiLlama shows no Timeboost revenue in the past thirty days. `[DATA: DefiLlama, Arbitrum Timeboost, total30d $0, totalAllTime $7.74M, 2026-11-29]`

Rebates arrived by a different route. If a transaction is never shown to the public, nobody can step in front of it.
**[BROLL: april-2023 — headline]**
In April 2023 two services opened on that principle: MEV-Share, from Flashbots, and MEV Blocker, from the exchange CoW Swap and two partners. A user's transaction goes to them privately. Bots bid for the right to trade directly behind it. Most of the winning bid is sent back to the user.
**[BROLL: mevblocker-site — archival: mevblocker.io, rebate counter]**
MEV Blocker puts the user's share at 90 percent, and reports more than 5,500 ether returned so far. `[DATA: mevblocker.io, 2026-11-29: "5.5K+" ETH rebated, "$219B+" volume protected]`

For validators, the available credit is pooling. A validator working alone might wait years for a large block, or never see one. Dappnode's pool, called Smooth, shares them out. This was his pitch:

**[CLIP 5 | HIO176 @ 21:58 | Pol Lanski | ~25s]**
> "And because I cannot possibly know when it's going to be me that will have a big lottery block, I basically, my trade-off here to participate in a smoothing pool or not is, will I be one of the 0.01% people that gets a lottery block and I'll be able to keep it for myself, or I want for sure a hundred percent double my rewards from now."

**NARRATOR:**
**[BROLL: smooth-site — archival: smooth.dappnode.io]**
Smooth publishes its books, so the pitch can be audited. Since November 15th, 2023, its members have proposed 11,253 blocks. `[DATA: sp-api.dappnode.io/memory/allblocks and /statistics, 2026-11-29 ~18:00 UTC]`
**[BROLL: median-mean — thennow]**
The median block paid 0.019 ether. The average block paid 0.050 ether, about two and a half times as much.
The top one percent of blocks carried 27 percent of the money. That is the gap he was describing.
**[BROLL: smooth-ledger — quote]**
The largest block the pool has received paid 13.8 ether. As we record, 457 validators are subscribed, and 565 ether has been paid out in all. The 400-ether block has not arrived.

---

## Section 6. Loopholes (14:00–16:35)

**NARRATOR:**
**[BROLL: one-promise — quote]**
The whole arrangement rests on one promise. The validator commits to a block before seeing what is inside it.
**[BROLL: postmortem — archival: Flashbots forum, post mortem of the April 3rd, 2023 relay incident]**
On April 2nd, 2023, a validator found a way around that. It signed for a block using a header built to be invalid. Because of a bug, the relay handed over the contents anyway.
Inside were sandwich trades, half assembled. The validator took the bots' opening purchases, left out the rest, and published a block of its own.
**[BROLL: twenty-million — stat]**
Flashbots, which maintained the relay software, put the bots' losses at about 20 million dollars, and patched it.

**[BROLL: indictment — headline]**
In May 2024, federal prosecutors in Manhattan charged two brothers, Anton and James Peraire-Bueno, with wire fraud, conspiracy to commit wire fraud, and conspiracy to commit money laundering. Both had studied at MIT. The government's figure was 25 million dollars, taken in twelve seconds.
**[CHART: steps, United States v. Peraire-Bueno]**
The trial, in the autumn of 2025, ran nearly four weeks. The jury deliberated for three days and could not agree. The judge declared a mistrial.
**[BROLL: acquittal — archival: The Block, "Peraire-Bueno brothers acquitted…", November 16, 2026]**
On November 16th, 2026, thirteen days before this recording, Judge Jessica Clarke entered a judgment of acquittal on every count.
**[BROLL: order-quote-1 — quote]**
The question, she wrote, was "not whether the Peraire-Buenos' conduct was right or moral," but only whether the evidence could support the charges.
**[BROLL: order-quote-2 — quote]**
Her finding was that the government "failed to prove that the Peraire-Buenos made any material misrepresentations."
The order has a line for the other side as well. The bots' operators, it says, "engaged in a controversial practice," sandwich trading, which let them "profit off of others."
The clerk of court was directed to close the case. For the record, then: a 25 million dollar collection, made from the collectors themselves, was not, on that evidence, wire fraud.

**[BROLL: jito-mempool — headline]**
A second loophole, on Solana. On March 8th, 2024, Jito shut down its public waiting room for transactions, saying its attempts to block sandwiches had become a game of cat and mouse.
**[BROLL: private-rooms — stat]**
The sandwiches moved to private channels. At a Solana conference in May 2025, researchers from the firm Ghostlogs estimated that sandwich bots there had made between 370 and 500 million dollars in sixteen months.

---

## Section 7. Reforms on File (16:35–19:20)

**NARRATOR:**
**[BROLL: two-schools — headline]**
Reform comes in two schools, and both came out of the same laboratory. Ari Juels of Cornell Tech co-wrote the 2019 paper. Its lead author, Philip Daian, was his student. In August 2022, Juels described the split on Hashing It Out:

**[CLIP 6 | HIO114 @ 32:41 | Ari Juels | ~23s]**
> "So Phil, indeed, co-founded Flashbots with the idea that MEV is unavoidable and the best we can do is to democratize it. And I'm somewhat simplifying his point of view here. That's not my preferred approach to the problem. I would prefer to see us start with an approach that tries to reduce the negative consequences of MEV from the outset."

**NARRATOR:**
The first school is the one that got built. It carried a risk that Robinson had named two years earlier:

**[CLIP 7 | HIO91 @ 23:47 | Dan Robinson | ~21s]**
> "But there are kinds of MEV that are really catastrophic. So a double spend could be an example, is basically an example of MEV when you think about it. And censoring transactions, if you censor transactions, you can manipulate all kinds of protocols on chain. And so that becomes a really, not just kind of an inconvenience, but really a threat potentially to the stability of Ethereum itself."

**NARRATOR:**
**[BROLL: sanctions — headline]**
On August 8th, 2022, the US Treasury placed Tornado Cash, a service that obscures the trail of transactions, on its sanctions list. Five weeks later, MEV-Boost went live. Its most-used relays declined to carry blocks that touched the sanctioned addresses.
**[BROLL: seventy-nine — thennow]**
On November 21st, 2022, by the tracker MEV Watch, 79 percent of Ethereum's blocks were coming through relays that filtered. Validators moved to relays that did not. By May 2023 the share was 27 percent.
**[BROLL: treasury-delist — headline]**
A federal appeals court ruled against the sanctions in November 2024. The Treasury withdrew them on March 21st, 2025.

The second school, reducing the tax at the source, is mostly still on file.
**[BROLL: eip-7732 — archival: EIP-7732, Enshrined Proposer-Builder Separation, Motivation]**
Proposal 7732 would write the builder's role into Ethereum's own rules. Its text says this "removes the need to use trusted middleware."
**[BROLL: glamsterdam — archival: ethereum.org roadmap, Glamsterdam]**
It is scheduled for an upgrade named Glamsterdam. As we record, Ethereum's roadmap lists that upgrade as in testing, with no date set for the main network. `[DATA: ethereum.org/roadmap/glamsterdam, 2026-11-29: "Testing on testnets", "Mainnet date not yet set"]`
Lanski mentioned the same change in 2024, in the future tense. Two years on, the tense has not changed.
**[BROLL: hegota — headline]**
A companion rule, known as FOCIL, would let a committee of validators require that a transaction be included, whether the builder wants it or not. It is assigned to the upgrade after that one, expected in 2027.
**[BROLL: buildernet — headline]**
And on November 26th, 2024, Flashbots and partners opened BuilderNet, a builder operated jointly by several parties. Over the past week it assembled 12 percent of the blocks.

---

## Closing Entry (19:20–20:30)

**NARRATOR:**
One more entry from the archive. In July 2021, a guest from Optimism weighed, on Hashing It Out, whether this tax should be collected or abolished:

**[CLIP 8 | HIO105 @ 34:38 | Optimism guest | ~17s]**
> "extract the MEV, prevent the MEV, right? The answer is going to be both. It seems very unlikely that we'll just get rid of all MEV. In fact, I think it's probably impossible. And at the point in which that's the case, we need to have an economic grasp on what that is."

**NARRATOR:**
**[BROLL: summary-taxed — quote]**
The schedule, then, as it stands. The thing taxed is order.
The payer is whoever shows a hand in public.
The collectors are a short list of builders, and whichever validator has the turn.
**[BROLL: summary-rate — quote]**
The rate is whatever the block will bear. Rebates are available, to those who know to ask.
Reform is pending.
**[BROLL: one-note — quote]**
One practical note, and it is the only one in this document. Before sending a large trade, find out who will see it first, and set the lowest price you will accept.
**[BROLL: end-of-schedule — headline]**
End of schedule.

**[OUTRO STING]**
