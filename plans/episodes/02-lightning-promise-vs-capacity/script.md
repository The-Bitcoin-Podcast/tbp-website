# Episode 2: Lightning, Promise vs. Capacity

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass, and not yet signed off by a human. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft:** about 1,560 narration words, roughly 12 minutes with clips.
**Archive sources:** TBP83 *Lightning Network Deep Dive* (2016-09-01); TBP #280 *Norm, Lightning in a Box* (2019-10-30)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic for the YouTube cut.
- `[DATA]`: a number to pull on production day, or an unverified claim.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | TBP83 @ 16:08 | host | ~8s]**
> "why it allows us to scale almost immediately into a world network level payment system"

**NARRATOR:**
September 2016. Bitcoin can handle about seven payments a second, and the hosts of The Bitcoin Podcast are talking to one of the engineers building the fix. It's called the Lightning Network, and the hope is that it scales Bitcoin to the whole world, almost immediately.

Ten years later, Lightning works. You can pay for a burger with it. And all the bitcoin locked inside it would fit in a rounding error. `[DATA: Lightning capacity as a share of 21M BTC on production day]`

This is *Then / Now*, from The Bitcoin Podcast archive. Today: Lightning, promise versus capacity.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers.

**[CHART: three tiles]**

**Eighteen months.** The gap between this 2016 interview and the first Lightning software declared ready for real money, in March 2018.

**About 5,600 bitcoin.** The record for how much bitcoin has been locked in public Lightning channels at once. `[DATA: confirm record and date, and pull today's figure, mempool.space or bitcoinvisuals.com]` Out of 21 million that will ever exist, that's less than three hundredths of one percent.

**Under ten dollars.** The size of payment our hosts said Lightning was really built for, back in 2019.

The thesis: Lightning was sold as the way Bitcoin scales to everyone. What got built is something narrower and still useful: a fast payment rail that works very well for small amounts, mostly run by companies on your behalf. To see why, you have to understand what a payment channel is, and what it costs to keep one open.

---

## THEN: A NETWORK, SURPRISE (2:00–6:30)

**NARRATOR:**
In 2016, Bitcoin had a traffic problem. Every payment had to be written into a block, blocks had a fixed size, and a new one came about every ten minutes. Our guest that day goes by Roasbeef. His name is Olaoluwa Osuntokun, and he was building Lightning's first major software at a new company called Lightning Labs.

The idea is simple to state. Two people lock some bitcoin together in a shared account on the blockchain. That's a channel. After that, they can pay each other back and forth as many times as they like, just by updating a private scorecard. Only the opening and the closing touch the blockchain.

**[CLIP 2 | TBP83 @ 25:28 | Olaoluwa "Roasbeef" Osuntokun | ~10s]**
> "So we only make one transaction on-chain to get onto the network itself, and then once we're on the network, we can basically do as many transactions as we want back and forth."

**NARRATOR:**
And you don't need a channel with everyone. If you have a channel with a coffee shop, and the coffee shop has one with a bookstore, your payment can hop through. That's the network part.

People at the time worried that money in a channel wasn't real bitcoin, just an IOU. Roasbeef pushed back:

**[CLIP 3 | TBP83 @ 17:00 | Olaoluwa "Roasbeef" Osuntokun | ~7s]**
> "They're backed by real Bitcoin. Some people say it's like, oh, they're not real Bitcoin. No, it's Bitcoin."

**NARRATOR:**
What stops your channel partner from cheating, by publishing an old scorecard where they had more money? A penalty. If they try it and you catch them, you can take everything in the channel:

**[CLIP 4 | TBP83 @ 18:06 | Olaoluwa "Roasbeef" Osuntokun | ~8s]**
> "if you try to cheat me in any way, basically I take your money because that's part of the contract"

**NARRATOR:**
He called the blockchain the judge. Most of the time, nobody goes to court. The threat is enough.

On fees, he expected them to start near nothing:

**[CLIP 5 | TBP83 @ 36:42 | Olaoluwa "Roasbeef" Osuntokun | ~8s]**
> "we expect that fee to be very, very low initially just because, you know, maybe it'll be zero at first"

**NARRATOR:**
And then he did something unusual for 2016. He listed the weak points himself. To catch a cheater, somebody has to be watching the blockchain. And if your partner disappears, getting your money back isn't instant:

**[CLIP 6 | TBP83 @ 39:30 | Olaoluwa "Roasbeef" Osuntokun | ~10s]**
> "you get your money back, but you may need to wait like a day or two or, you know, or like maybe up to a week"

**NARRATOR:**
His hope was that all of that complexity would end up hidden, the way nobody thinks about how a web page loads:

**[CLIP 7 | TBP83 @ 44:57 | Olaoluwa "Roasbeef" Osuntokun | ~7s]**
> "hopefully we get to that point where it's just like, you know, download the app on your phone"

---

## NOW: WHAT ACTUALLY HAPPENED (6:30–12:30)

**NARRATOR:**
Let's check each of those.

**"Almost immediately" took a while.** Lightning needed a change to Bitcoin first, called SegWit, which activated in August 2017 after a long fight. That's Episode 3. Lightning Labs released its first version for real money on March 15th, 2018, a year and a half after this interview.

**It works.** By 2019, our own hosts were using it. One of them described buying a four dollar fridge magnet in about three seconds. And when the network came up on the show that October, the verdict was clear about what it was good for:

**[CLIP 8 | TBP #280 @ 14:05 | TBP host | ~6s]**
> "you're supposed to buy your coffee on the lightning network a five dollar purchase"

**NARRATOR:**
Their guest, Norman Moore, built ready-made Lightning nodes for people's homes, and he'd stopped running into failures:

**[CLIP 9 | TBP #280 @ 43:20 | Norman Moore | ~5s]**
> "and I've yet to find an invoice I can't pay"

**NARRATOR:**
That matches later data. Payment companies that publish numbers report that small Lightning payments succeed nearly every time. `[DATA: River Lightning report, success rate and payment count, with date]`

**But the capacity stayed small.**

**[CHART: bars, bitcoin locked in public Lightning channels: Oct 2019 [DATA] / record high about 5,600 BTC [DATA] / today [DATA]]**

The amount of bitcoin in public channels grew for years, passed 5,000, and has moved up and down since. The record is about 5,600. `[DATA: confirm; some of the record came from exchanges such as Binance and OKX adding channels]` The number of channels actually fell from its peak, as the network settled around fewer, bigger, better-run nodes. `[DATA: channel count peak and today]`

One caution: that chart only counts public channels. Private channels aren't visible, and capacity measures how much money is parked, not how much moves through. A small pipe can carry a lot of water if it flows fast. `[DATA: any estimate of monthly Lightning payment volume]`

**Most people don't run it themselves.** The dream was that you'd run your own node and hold your own keys. In practice, most Lightning payments go through companies: apps like Cash App and Strike, and exchanges like Coinbase and Binance, which added Lightning for fast deposits and withdrawals. `[DATA: dates for Cash App (2022) and Coinbase (2024); share of Lightning usage that is custodial]` The watching job Roasbeef described, he called it an outsourcer, did get built, under the name watchtower. Most users never see it, because a company is doing it for them.

**And the merchants came, slowly.** In May 2025, Steak 'n Shake started taking Lightning payments at its US restaurants, and Block began rolling out bitcoin payments to Square merchants. `[DATA: confirm Square uses Lightning and its rollout status]` In January 2025, Tether announced it would bring its dollar stablecoin to Lightning, which means the network may end up moving more dollars than bitcoin. `[DATA: status of USDT on Lightning today]`

---

## MECHANISM: WHY THE PIPES STAY NARROW (12:30–17:00)

**NARRATOR:**
So why did a network that works stay so small? The answer is in how a channel holds money.

Picture an abacus with ten beads on one wire. You and the coffee shop each own some of the beads. When you pay, you slide a bead to their side. You can keep sliding beads back and forth forever, but there are only ever ten beads on that wire, and you can only pay with beads that are on your side.

**[CHART: steps, "Life of a Lightning channel": "Open: lock bitcoin on-chain (one fee)" → "Pay: slide the balance back and forth, instantly" → "Run dry: one side has all the beads" → "Rebalance or close: back on-chain (another fee)"]**

That gives Lightning three limits that the base chain doesn't have.

First, **money has to be parked in advance.** To receive a hundred dollars, somebody has to have already locked a hundred dollars on the other side of a channel pointing at you. This is called inbound liquidity, and it's the single hardest thing to explain to a new user. A shop that only receives payments ends up with all the beads, and can't receive more until it moves some out.

Second, **big payments are hard.** A payment has to find a path where every hop has enough beads on the correct side. Five dollars almost always finds a path. Fifty thousand often doesn't. That's exactly what our hosts noticed in 2019.

Third, **somebody has to stay awake.** Your node has to be online to receive money and to catch cheating. Phones sleep. That's the biggest reason people hand the job to a company.

**[CHART: compare, "Two ways to use Lightning": left "Your own node: you hold the keys, you manage the channels" / right "A custodial app: it just works, the company holds the money"]**

Put those together and you can see why the network grew the way it did. Running a good Lightning node is a real business, a bit like running a small bank branch: you need capital, uptime and skill. So the nodes that do it well got big, and ordinary users connected to them through apps.

None of this means Lightning failed. It means the 2016 picture, where everyone runs a node and the fees are nearly zero, was a picture of the technology and not of the economics. Roasbeef named the user experience as the hard part on the day. He was right about which part would be hard.

There are fixes in progress. Newer designs let a service open a channel for you the moment you first receive money, split a large payment across many paths, or let many users share one on-chain transaction. `[DATA: confirm status of LSPs, multi-path payments, splicing and Ark]` We'll come back to those in Episode 9.

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Five calls, scored.

**[CHART: scorecard, five rows]**

**One. Lightning will scale Bitcoin to a world payment network "almost immediately."** The hosts, 2016. Miss on the timing. It took eighteen months to launch and, ten years on, holds a tiny share of all bitcoin.

**Two. "It's Bitcoin," not an IOU.** Roasbeef, 2016. Hit, if you run it yourself. Money in your own channel is real bitcoin that you can pull back to the chain. In a custodial app, it's an IOU again.

**Three. Fees will start near zero.** Roasbeef, 2016. Hit. Routing fees on Lightning are still usually a fraction of a cent on small payments. The cost that matters turned out to be opening and closing channels when the base chain is busy. `[DATA: typical routing fee; channel-open cost at peak 2024 fees]`

**Four. The hard part will be the user experience.** Roasbeef, 2016. Hit. Inbound liquidity, staying online and waiting periods are why most people use a company's app.

**Five. Lightning is for the five dollar coffee.** Our hosts, 2019. Hit. Small payments are what it does best, and the first big retail users were fast food and point-of-sale payments.

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from Lightning?

It delivered the payment and not the revolution. Paying over Lightning is fast, cheap and reliable for small amounts, just as described in 2016. But it didn't turn everyone into their own bank, and it didn't absorb most of Bitcoin's activity. It became plumbing: something apps and exchanges use behind the scenes.

In 2019, Norman Moore gave our hosts the cleanest summary anyone has offered since:

**[CLIP 10 | TBP #280 @ 1:00:27 | Norman Moore | ~7s]**
> "Bitcoin on a base layer is a savings account. On Lightning, it's a checking account."

**NARRATOR:**
Most people keep a lot more in savings than in checking. That's the capacity chart in one sentence.

Every fact in this episode is dated and sourced in the show notes, along with links to the two archive episodes we quoted.

Next time on *Then / Now*: the block size war. Before Lightning could exist, Bitcoin spent two years fighting about one number. We'll replay the argument as it happened.

**[OUTRO STING]**
