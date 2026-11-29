# Episode 2: narration read-aloud copy

Read only this text, top to bottom. Clips, charts and [DATA] notes are already removed. Each ▶ marks where an archive clip plays, so leave a breath there.


## Cold Open

▶ (clip 1 plays)

September 2016. Bitcoin can handle about seven payments a second, and the hosts of The Bitcoin Podcast are talking to one of the engineers building the fix. It's called the Lightning Network, and the hope is that it scales Bitcoin to the whole world, almost immediately. Ten years later, Lightning works. You can pay for a burger with it. And all the bitcoin locked inside it would fit in a rounding error. This is Then / Now, from The Bitcoin Podcast archive. Today: Lightning, promise versus capacity.


## The Brief

Three numbers. Eighteen months. The gap between this 2016 interview and the first Lightning software declared ready for real money, in March 2018. About 5,600 bitcoin. The record for how much bitcoin has been locked in public Lightning channels at once. Out of 21 million that will ever exist, that's less than three hundredths of one percent. Under ten dollars. The size of payment our hosts said Lightning was really built for, back in 2019. The thesis: Lightning was sold as the way Bitcoin scales to everyone. What got built is something narrower and still useful: a fast payment rail that works very well for small amounts, mostly run by companies on your behalf. To see why, you have to understand what a payment channel is, and what it costs to keep one open.


## Then: a Network, Surprise

In 2016, Bitcoin had a traffic problem. Every payment had to be written into a block, blocks had a fixed size, and a new one came about every ten minutes. Our guest that day goes by Roasbeef. His name is Olaoluwa Osuntokun, and he was building Lightning's first major software at a new company called Lightning Labs. The idea is simple to state. Two people lock some bitcoin together in a shared account on the blockchain. That's a channel. After that, they can pay each other back and forth as many times as they like, just by updating a private scorecard. Only the opening and the closing touch the blockchain.

▶ (clip 2 plays)

And you don't need a channel with everyone. If you have a channel with a coffee shop, and the coffee shop has one with a bookstore, your payment can hop through. That's the network part. People at the time worried that money in a channel wasn't real bitcoin, just an IOU. Roasbeef pushed back:

▶ (clip 3 plays)

What stops your channel partner from cheating, by publishing an old scorecard where they had more money? A penalty. If they try it and you catch them, you can take everything in the channel:

▶ (clip 4 plays)

He called the blockchain the judge. Most of the time, nobody goes to court. The threat is enough. On fees, he expected them to start near nothing:

▶ (clip 5 plays)

And then he did something unusual for 2016. He listed the weak points himself. To catch a cheater, somebody has to be watching the blockchain. And if your partner disappears, getting your money back isn't instant:

▶ (clip 6 plays)

His hope was that all of that complexity would end up hidden, the way nobody thinks about how a web page loads:

▶ (clip 7 plays)


## Now: What Actually Happened

Let's check each of those. "Almost immediately" took a while. Lightning needed a change to Bitcoin first, called SegWit, which activated in August 2017 after a long fight. That's Episode 3. Lightning Labs released its first version for real money on March 15th, 2018, a year and a half after this interview. It works. By 2019, our own hosts were using it. One of them described buying a four dollar fridge magnet in about three seconds. And when the network came up on the show that October, the verdict was clear about what it was good for:

▶ (clip 8 plays)

Their guest, Norman Moore, built ready-made Lightning nodes for people's homes, and he'd stopped running into failures:

▶ (clip 9 plays)

That matches later data. Payment companies that publish numbers report that small Lightning payments succeed nearly every time. But the capacity stayed small. The amount of bitcoin in public channels grew for years, passed 5,000, and has moved up and down since. The record is about 5,600. The number of channels actually fell from its peak, as the network settled around fewer, bigger, better-run nodes. One caution: that chart only counts public channels. Private channels aren't visible, and capacity measures how much money is parked, not how much moves through. A small pipe can carry a lot of water if it flows fast. Most people don't run it themselves. The dream was that you'd run your own node and hold your own keys. In practice, most Lightning payments go through companies: apps like Cash App and Strike, and exchanges like Coinbase and Binance, which added Lightning for fast deposits and withdrawals. The watching job Roasbeef described, he called it an outsourcer, did get built, under the name watchtower. Most users never see it, because a company is doing it for them. And the merchants came, slowly. In May 2025, Steak 'n Shake started taking Lightning payments at its US restaurants, and Block began rolling out bitcoin payments to Square merchants. In January 2025, Tether announced it would bring its dollar stablecoin to Lightning, which means the network may end up moving more dollars than bitcoin.


## Mechanism: Why the Pipes Stay Narrow

So why did a network that works stay so small? The answer is in how a channel holds money. Picture an abacus with ten beads on one wire. You and the coffee shop each own some of the beads. When you pay, you slide a bead to their side. You can keep sliding beads back and forth forever, but there are only ever ten beads on that wire, and you can only pay with beads that are on your side. That gives Lightning three limits that the base chain doesn't have. First, money has to be parked in advance. To receive a hundred dollars, somebody has to have already locked a hundred dollars on the other side of a channel pointing at you. This is called inbound liquidity, and it's the single hardest thing to explain to a new user. A shop that only receives payments ends up with all the beads, and can't receive more until it moves some out. Second, big payments are hard. A payment has to find a path where every hop has enough beads on the correct side. Five dollars almost always finds a path. Fifty thousand often doesn't. That's exactly what our hosts noticed in 2019. Third, somebody has to stay awake. Your node has to be online to receive money and to catch cheating. Phones sleep. That's the biggest reason people hand the job to a company. Put those together and you can see why the network grew the way it did. Running a good Lightning node is a real business, a bit like running a small bank branch: you need capital, uptime and skill. So the nodes that do it well got big, and ordinary users connected to them through apps. None of this means Lightning failed. It means the 2016 picture, where everyone runs a node and the fees are nearly zero, was a picture of the technology and not of the economics. Roasbeef named the user experience as the hard part on the day. He was right about which part would be hard. There are fixes in progress. Newer designs let a service open a channel for you the moment you first receive money, split a large payment across many paths, or let many users share one on-chain transaction. We'll come back to those in Episode 9.


## Signal vs. Noise

Rapid fire. Five calls, scored. One. Lightning will scale Bitcoin to a world payment network "almost immediately." The hosts, 2016. Miss on the timing. It took eighteen months to launch and, ten years on, holds a tiny share of all bitcoin. Two. "It's Bitcoin," not an IOU. Roasbeef, 2016. Hit, if you run it yourself. Money in your own channel is real bitcoin that you can pull back to the chain. In a custodial app, it's an IOU again. Three. Fees will start near zero. Roasbeef, 2016. Hit. Routing fees on Lightning are still usually a fraction of a cent on small payments. The cost that matters turned out to be opening and closing channels when the base chain is busy. Four. The hard part will be the user experience. Roasbeef, 2016. Hit. Inbound liquidity, staying online and waiting periods are why most people use a company's app. Five. Lightning is for the five dollar coffee. Our hosts, 2019. Hit. Small payments are what it does best, and the first big retail users were fast food and point-of-sale payments.


## Close

So what's the one thing to take from Lightning? It delivered the payment and not the revolution. Paying over Lightning is fast, cheap and reliable for small amounts, just as described in 2016. But it didn't turn everyone into their own bank, and it didn't absorb most of Bitcoin's activity. It became plumbing: something apps and exchanges use behind the scenes. In 2019, Norman Moore gave our hosts the cleanest summary anyone has offered since:

▶ (clip 10 plays)

Most people keep a lot more in savings than in checking. That's the capacity chart in one sentence. Every fact in this episode is dated and sourced in the show notes, along with links to the two archive episodes we quoted. Next time on Then / Now: the block size war. Before Lightning could exist, Bitcoin spent two years fighting about one number. We'll replay the argument as it happened.
