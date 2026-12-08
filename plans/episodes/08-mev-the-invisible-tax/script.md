# Episode 8: MEV, the Invisible Tax

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft (2):** about 1,787 narration words, roughly 14 to 17 minutes with clips. Add spare clips from the cut sheet to reach 20:00.
**Archive source:** HIO #176 *Pol Lanski of DAppNode: the MEV Smoothing Protocol* (2024-10-09)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic for the YouTube cut.
- `[DATA]`: a number to pull on production day, or an unverified claim.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | HIO #176 @ 9:41 | Pol Lanski | ~6s]**
> "there's no strict definition of lottery blocks, but there's been blocks with 400 and 500 E"

**NARRATOR:**
Four or five hundred ether. Over a million dollars, paid to whoever happened to be chosen to make one Ethereum block. `[DATA: pick one real example block and its value at the time]`

Where does that money come from? Mostly from people like you, every time you trade, through a cost you never see on the receipt.

This is *Then / Now*, from The Bitcoin Podcast archive. Today: MEV, the invisible tax.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers.

**[CHART: three tiles]**

**2019.** The year a research paper called *Flash Boys 2.0* showed that bots were paying to cut in line ahead of ordinary traders on Ethereum, and gave the problem a name. `[DATA: confirm April 2019, Daian et al.]`

**About nine in ten.** The share of Ethereum blocks that are built by outside specialists instead of the validator who proposes them, through a system called MEV-Boost. `[DATA: refresh, mevboost.pics or relayscan.io]`

**Two and a half.** The number of blocks a single home validator could expect to propose in a whole year, back in 2024. That's the part of this story that the big players don't talk about.

The thesis: MEV is money that exists because someone gets to choose the order of transactions. You can't make it disappear. You can only decide who pays it and who collects it. And in 2024, a guest on Hashing It Out argued that the way it gets collected quietly pushes Ethereum toward a few big operators.

---

## THEN: THE LOTTERY BLOCK (2:00–6:30)

**NARRATOR:**
First, what MEV is. It stands for maximal extractable value: the extra money you can make by choosing which transactions go into a block, and in what order.

Here's the classic example. You send an order to swap a thousand dollars of ether for a token, and you say you'll accept a price up to one percent worse than the current one. A bot sees your order waiting in public. It buys the token right before you, which pushes the price up. Your trade goes through at the worse price. Then the bot sells right after you, at a profit. You're the slice of meat in the middle, which is why it's called a sandwich attack.

Then there's the gentler kind: when prices on two exchanges drift apart, bots race to buy on one and sell on the other. That keeps markets in line, and nobody is directly harmed. Both kinds are MEV.

In October 2024, Pol Lanski, the chief operating officer of DAppNode, which makes software for people who run Ethereum validators at home, came on Hashing It Out. He walked through how blocks get built today:

**[CLIP 2 | HIO #176 @ 19:04 | Pol Lanski | ~10s]**
> "they will be willing to pay you. So you include their block and not the one that you would build locally with your execution layer client."

**NARRATOR:**
Specialists called searchers find the profitable trades. Builders package them into a full block. Then they bid to have the validator sign it. The validator doesn't build anything. It just picks the highest bid. Pol summed up the old way of doing it:

**[CLIP 3 | HIO #176 @ 19:37 | Pol Lanski | ~5s]**
> "forget about building blocks on the mempool. This is so, so 2022."

**NARRATOR:**
Most blocks pay a little. A few pay a lot, during a market crash, a big hack, or a hot token launch. Those are the lottery blocks. And here is Pol's problem. Ethereum picks the next block proposer at random. A giant like Lido or Coinbase runs so many validators that it wins the lottery all the time, and the winnings average out. A person running one validator at home gets very few tickets:

**[CLIP 4 | HIO #176 @ 12:21 | Pol Lanski | ~8s]**
> "So two and a half blocks per year. And actually you're like, it's completely random. So you might actually not propose a block in an entire year."

**NARRATOR:**
That gap matters for more than fairness. When a big pool wins a lottery block, the winnings get reinvested in more validators, and the pool gets bigger. When a home staker wins one, one person gets lucky. Pol put it plainly:

**[CLIP 5 | HIO #176 @ 9:16 | Pol Lanski | ~5s]**
> "So MEV has a centralization effect"

**NARRATOR:**
And he explained why that should bother anyone who cares about Ethereum. Big operators run thousands of validators in the same data centers. Home stakers are spread across different countries, internet providers and power grids:

**[CLIP 6 | HIO #176 @ 34:22 then 35:19 | Pol Lanski | ~12s, two cuts]**
> "home staking is the absolute gold standard of the decentralization"
> "we're paying the most valuable resources for ethereum less than centralized players"

---

## NOW: WHAT CHANGED SINCE 2024 (6:30–12:30)

**NARRATOR:**
So what happened next?

**Building stayed in a few hands.** A small number of builders still make most Ethereum blocks. `[DATA: top two or three builders' share, e.g. Titan and Beaverbuild, relayscan.io]` That's because the best builders get the best private order flow, which lets them bid more, which wins them more blocks. Concentration feeds itself.

**Private order flow grew.** To avoid sandwich attacks, wallets increasingly send trades through private channels, like Flashbots Protect or MEV Blocker, instead of the public waiting room. That protects users, but it also means fewer and fewer parties see the flow. `[DATA: share of Ethereum transactions sent privately]`

**Censorship got a test.** After Tornado Cash was sanctioned in 2022, some relays, the middlemen between builders and validators, refused to pass along blocks touching sanctioned addresses. At the peak, a large share of blocks came through these filtering relays. `[DATA: OFAC-compliant block share, peak and today, mevwatch.info]` The network still included those transactions, just more slowly. We covered how those sanctions ended in Episode 7.

**Sandwiches got cheaper, not gone.** On Ethereum, much trading moved to layer 2 networks, where a single company usually orders the transactions, so classic sandwiches are rarer there. On Solana, sandwich bots became a big story of their own. `[DATA: EigenPhi or Dune figures for Ethereum sandwich volume; Solana sandwich reporting]`

**The protocol started to take over.** The idea Pol's host mentioned in 2024 is called proposer-builder separation:

**[CLIP 7 | HIO #176 @ 20:32 | host | ~6s]**
> "will be sort of like enshrined with proposer builder separation"

**NARRATOR:**
Enshrined means built into Ethereum itself, so validators wouldn't need to trust outside relays. A version called ePBS, EIP-7732, is planned for Ethereum's Glamsterdam upgrade, which was in testing in late 2026. Another proposal, FOCIL, would let many validators force transactions into blocks, so no single builder can leave them out. `[DATA: status of Glamsterdam, ePBS and FOCIL on production day]`

**And smoothing pools kept going.** DAppNode's Smooth, the subject of the interview, pools the execution rewards of home stakers. Its live numbers at the time showed participants earning a lot more, on average, than they would alone:

**[CLIP 8 | HIO #176 @ 47:46 | host | ~6s]**
> "in execution rewards per year you're getting 0.14943 eth and then compared with and smooth you're getting 0.2806647"

**NARRATOR:**
That's close to double, though it depends on the period. `[DATA: current Smooth participant count and reward comparison, smooth.dappnode.io]` Meanwhile, Ethereum's Pectra upgrade in May 2025 let big operators merge many validators into one larger validator, which changes how the lottery is counted. `[DATA: confirm EIP-7251 effect and Pectra date]`

**NARRATOR:**
It helps to put a size on this. MEV is hard to measure, because the best trades are the ones nobody announces. But the payments from builders to validators are public, and they add up to hundreds of thousands of ether since the Merge. `[DATA: cumulative MEV-Boost payments, mevboost.pics]` That's the visible part of the tax.

Who pays it? Mostly traders on decentralized exchanges, through slightly worse prices. If you've ever set a "slippage tolerance" in a wallet, that setting is the most you're willing to lose to exactly this. Set it wide on a thin market and you're leaving money on the table for a bot. Set it tight and your trade may fail. Most people never touch the setting, which is part of why the tax is invisible.

There's a fair defense of some of it. Arbitrage bots keep prices in line across exchanges, and liquidation bots keep lending markets solvent. That work has to be paid for somehow. The trouble is that the same pipes carry the useful trades and the predatory ones.

---

## MECHANISM: THE MEDIAN, NOT THE AVERAGE (12:30–17:00)

**NARRATOR:**
Why does a smoothing pool help, if it doesn't create any new money? Pol had a great way to explain it.

**[CHART: compare, "One company, two numbers": left "Median salary: $1,000. What a typical worker gets." / right "Average salary: $10,000. Pulled up by the owner's $91,000."]**

Picture a company with ten people. Everybody, including the owner, earns a thousand dollars. The median, the person in the middle, earns a thousand. The average is also a thousand. Then the owner takes a ninety thousand dollar bonus. Now the average is ten thousand. The median is still one thousand.

**[CLIP 9 | HIO #176 @ 25:51 | Pol Lanski | ~8s]**
> "Now, this number is completely meaningless to you. You, as an employee, you get paid 1,000."

**NARRATOR:**
Ethereum staking yields work the same way. The average validator reward includes the rare lottery blocks. But most solo validators never hit one in a given year, so the typical, median home staker earns less than the average suggests. Big pools earn the average, because they hold so many tickets.

A smoothing pool is a lottery syndicate. Everyone agrees to send their execution rewards to one shared pot, and the pot is split evenly. Nobody gets a 500 ether jackpot, but everybody gets close to the average, every month.

**[CHART: steps, "How MEV money flows": "You send a trade" → "A searcher spots the profit" → "A builder bids for the block" → "The validator takes the highest bid" → "Smooth splits it among home stakers"]**

There are trade-offs. A smoothing pool only works if members can't cheat by keeping a big block for themselves, so Smooth bans validators that don't pay in. `[DATA: confirm ban rule]` And it doesn't fix the cost to the trader at the start of the chain. It only changes who collects the money at the end.

That's the honest summary of MEV in 2026. The tax still exists. The fights are about who sees your order, who orders the block, and who keeps the profit. Ethereum's answer has been to move those choices into the protocol, step by step.

**NARRATOR:**
One more way to see the lottery problem: think about paychecks.

Imagine two jobs with the same average pay. In the first, you get a steady check every month. In the second, you get almost nothing most months, and once every few years you might get a huge bonus, or you might not. Most people with rent to pay take the first job, even though the averages match. Steady income is worth more than lumpy income.

That's the choice a new staker faces. Join a giant pool and get the steady check. Or stake at home and take the lumpy one. Every person who picks the steady check makes the big pools bigger. Nobody is being greedy. They're being sensible, and the network gets more concentrated anyway.

A smoothing pool tries to offer the steady check without the giant company. That's the whole pitch. And proposals that change how block rewards work at the protocol level are trying to remove the lottery itself. `[DATA: status of MEV-burn or similar proposals]`

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Five calls, scored.

**[CHART: scorecard, five rows]**

**One. "MEV has a centralization effect."** Pol, 2024. Holds. Block building is still concentrated in a few builders.

**Two. Validators will stop building their own blocks.** Pol called local building "so 2022." Right. Most blocks are still built by outside specialists. `[DATA: refresh MEV-Boost share]`

**Three. Proposer-builder separation will be enshrined.** The host, 2024. On the way, not done. ePBS is planned for Glamsterdam. `[DATA: score on production day]`

**Four. Home stakers deserve to be paid at least as much as big pools.** Pol, 2024. Smooth closes the gap for its members, but Lido and the big exchanges still run a large share of all staked ether. `[DATA: Lido share, Dune or rated.network]`

**Five. Smoothing pools bring home stakers "at par" with big players.** Pol, 2024. Mixed. It works for members, but only a small share of home stakers join. `[DATA: Smooth participant count vs. estimated home stakers]`

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from MEV?

Somebody always gets to decide the order of transactions, and that choice is worth money. In 2019, researchers showed bots were cashing in. By 2024, a whole industry of searchers, builders and relays had grown around it, and the profits were landing in a way that helped the biggest players grow. Smooth is one answer. Built-in separation of proposers and builders is another. Neither makes the tax go away.

Pol had a ten-word answer for what his project does:

**[CLIP 10 | HIO #176 @ 51:34 then 51:59 | Pol Lanski | ~6s, two cuts]**
> "smooth brings homestakers at par"
> "with big players in terms of rewards"

**NARRATOR:**
Every fact in this episode is dated and sourced in the show notes, along with a link to the archive episode we quoted.

Next time on *Then / Now*: drivechains and Bitcoin layer 2s. In 2024, Paul Sztorc told us how to scale Bitcoin without changing what makes it Bitcoin. Two years later, he is backing a fork of his own. `[DATA: confirm eCash fork status]` We'll find out why.

**[OUTRO STING]**
