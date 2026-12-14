# Episode 2: Lightning: Promise vs. Capacity

**Status:** draft 2 (rewrite, 2026-11-22), for approval. The spine is one ordinary payment, a cup of coffee, followed from the 2016 pitch to the 2026 register. Every claim, number and date is one of the facts in `fact-check-and-show-notes.md`. `[DATA]` values retrieved 2026-11-22/23. The v1 draft is kept as `script.md.v1-template`.
**Target runtime:** about 18:45 (about 2,380 narration words plus about 3:00 of archive clips)
**Archive sources:** TBP83 *Lightning Network Deep Dive* (2016-09-01); TBP #276 *Alex Bosworth and the Lightning Loop* (2019-10-02); TBP #280 *Norm: Lightning in a Box* (2019-10-30)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, data in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## A COFFEE, SOMEDAY (0:00–1:30)

**[CLIP 1 | TBP #276 @ 31:20 then 31:46 | Dee (Demetrick Ferguson) | ~22s, two cuts]**
> "We're still kind of, we had this unicorn in our head that you could pay for your coffee with Bitcoin. I hate that analogy, but it is what it is."
> "And I drink a lot of coffee and I'd like to make that a reality. So to me, it seems like there's a lot of steps right there. like it's not just like going to starbucks and talking to missy and her getting my name wrong it's i could i gotta launch i gotta open a channel"

**NARRATOR:**
**[BROLL: espresso — video]**
A cup of coffee. For years, that was the test everybody in Bitcoin reached for, even the people who were tired of it.
**[BROLL: dee-coffee — v10 quote]**
Our own host, Dee, asked it in October 2019, and he was honest about the problem. He didn't want to open a channel. He wanted to walk into a coffee shop, order, and have the barista get his name wrong.

**[BROLL: storm — video]**
The technology that was supposed to make that work is called the Lightning Network. When this show first covered it in depth, in September 2016, it wasn't running on Bitcoin yet. It was a paper, a handful of test nodes, and a very big promise.

**[BROLL: cup-question — v10 headline]**
So this episode follows one small payment. The coffee. How it was imagined, how people first tried to buy it, why it turned out to be harder than it looked, and who actually pours it in 2026.

This is *TBP's: Then to Now*, from The Bitcoin Podcast archive.

**[STING]**

---

## PENNIES PER SECOND (1:30–5:00)

**NARRATOR:**
**[BROLL: ln-paper — archival: the Lightning Network white paper site, lightning.network, 2016]**
The coffee came later. The first dream was smaller than that.
In January 2016, Joseph Poon and Thaddeus Dryja put out a draft paper, version 0.5.9.2, called "The Bitcoin Lightning Network."
**[BROLL: n-7tps — v10 stat]**
Bitcoin, they wrote, could handle fewer than seven transactions a second. Visa, they noted, had peaked at 47,000 a second over the 2013 holidays.
**[BROLL: billions — v10 quote]**
Their fix was to take most payments off the blockchain and into private channels between people, settling up on the chain only now and then. Do that across a network, they said, and Bitcoin "can scale to billions of transactions per day."
**[BROLL: n-133mb — v10 stat]**
They even sized it for the whole planet. Seven billion people, two channels each a year: you'd need blocks of 133 megabytes.
**[BROLL: custodian — v10 quote]**
And they named the thing they wanted to replace. At the time, the usual way to handle tiny payments was to give them to a custodian, a company holding your coins and keeping score. Lightning would make that unnecessary.

**[BROLL: tbp83-page — archival: the TBP83 episode page, "Lightning Network Deep Dive", September 2016]**
On September 1st, 2016, with bitcoin at about 574 dollars, The Bitcoin Podcast gave Lightning a whole episode. The hosts opened with the sales pitch:

**[CLIP 2 | TBP83 @ 5:26 then 7:32 | TBP host | ~19s, two cuts]**
> "it promises to support a virtually unlimited number of off-chain transactions among users at nearly no cost while leveraging the security offered by bitcoin"
> "The thing is that the transactions will travel through the Lightning Network on the path of the least resistance, I believe, which allows the transactions to scale to infinity."

**NARRATOR:**
**[BROLL: micro — v10 quote]**
The people at the table had concrete plans for it. Valerian Bennett of the video site PopChest wanted to charge "pennies per minute," even "sub-pennies per second." Steven McKie of the social site Yours wanted readers to tip posts "one, two penny and up."
**[BROLL: tom-dick — v10 quote]**
One host had a worry, though. If people inside the community didn't understand Lightning yet, he asked, how were Tom, Dick and Harry going to stand a chance?

**[BROLL: roasbeef — v10 headline]**
The guest who could answer that was Olaoluwa Osuntokun, Laolu to his friends, Roasbeef online, then building Lightning at Lightning Labs. He'd just tested two nodes, one in New York and one in San Francisco, running flat out. And in the same conversation, he named the costs:

**[CLIP 3 | TBP83 @ 14:44 then 19:00 then 36:42 then 37:09 | Olaoluwa Osuntokun | ~39s, four cuts]**
> "I got to run 1,000 HTLCs a second, which is not bad for now."
> "where you have to commit funds up front. So, you know, if I have like one Bitcoin in there and I push it all to the other side, that's exhausted until I can get, you know, one Bitcoin back in this way."
> "we expect that fee to be very, very low initially just because, you know, maybe it'll be zero at first."
> "So with that, you can basically have an internet connection, have a Bitcoin, have some Bitcoin, and have a computer, plug it in, download the software, and you can make money passively."

**NARRATOR:**
**[BROLL: htlc-idea — v10 quote]**
An HTLC, by the way, is a payment with two strings attached: a secret, and a deadline. More on that when we get to the café.
**[BROLL: exhausted — v10 quote]**
For now, notice the word "exhausted." Money in a channel only moves one way until something moves it back. It's a tiny detail in a happy conversation. It turned out to be the whole job.
**[BROLL: passive — v10 quote]**
And notice the other promise. Plug in a computer, route other people's payments, earn a little. A network run by its users, for nearly free.

---

## THE FIRST CUPS (5:00–8:30)

**NARRATOR:**
**[BROLL: segwit — v10 headline]**
Before anyone could buy anything, Bitcoin itself had to change. Lightning needed a fix called Segregated Witness, or SegWit, which activated on August 24th, 2017, at block 481,824.
**[BROLL: lnd-beta — archival: Lightning Labs, "lnd 0.4-beta", March 15, 2018]**
Seven months later, on March 15th, 2018, Lightning Labs released the first beta of its software for real bitcoin. It came with a warning to start with small amounts. The same day, the company announced 2.5 million dollars in funding.

**[BROLL: torch — v10 headline]**
The most charming test came in January 2019. A pseudonymous user called Hodlonaut sent a small Lightning payment to someone he trusted, and asked them to add a little and pass it on. The Lightning Torch went hand to hand around the world until April, through dozens of countries.

**[BROLL: norm — v10 headline]**
One of those hands belonged to Norman Moore. By day he worked for a payroll company in Rochester, New York. In his spare time, at home in western New York, he built Lightning nodes you could plug in and run, and sold them as Lightning in a Box.
**[BROLL: torch-87 — v10 quote]**
By his account, he held the torch as number 87, and passed it to Nicolas Dorier, the creator of the payment software BTCPay.
**[BROLL: early-node — v10 quote]**
Norm got in early. He remembered one Android Lightning wallet, Eclair, having maybe 500 downloads when he set up his first node, and figured he was among the first few hundred nodes on the real network. He'd built it on a tiny hobby computer and carried it to local meetups to show people what a Lightning payment looked like.

**[BROLL: tbp280-page — archival: the TBP #280 episode page, "Norm: Lightning in a Box", October 2019]**
In October 2019, Norm came on this show. But before his interview, the roundtable turned into an argument.
**[BROLL: n-10k — v10 stat]**
Bitcoin had just jumped back toward 10,000 dollars. And Collin Cusce, one of the hosts of our sister show Hashing It Out, said he'd sold all of his. Lightning was part of the reason:

**[CLIP 4 | TBP #280 @ 9:19 then 13:39 | Collin Cusce | ~30s, two cuts]**
> "the fact we can't run these clients on our phones is a strong indicator that there's something wrong with the way it's designed if we're going to align with the vision of a world payment mechanism."
> "when they talk about things like global payment systems and stuff and they have to literally go to a layer 2 solution which doesn't really work that well and has a bunch of other problems it's introducing and makes a big user experience mess out of it"

**NARRATOR:**
**[BROLL: magnet — v10 quote]**
Dee had a receipt. Earlier that year he'd bought something small with Lightning, and he wasn't going to let "doesn't work" stand:

**[CLIP 5 | TBP #280 @ 14:05 then 14:05 then 30:51 | Dee (Demetrick Ferguson) | ~23s, three cuts]**
> "I would like to correct the myth that the layer 2 the lightning network doesn't work that well"
> "you're supposed to buy your coffee on the lightning network a five dollar purchase"
> "i used lightning payments with it i bought a refrigerator magnet for four dollars and some odd cents and that payment took about three seconds to do and it was smooth"

**NARRATOR:**
**[BROLL: two-camps — v10 quote]**
A fridge magnet, not a coffee. Close enough. He told the roundtable the receipt landed in his email, and the whole thing felt smooth.
The funny thing about that argument is that neither of them was wrong. Collin was describing what it took to run Lightning. Dee was describing what it felt like to use it once someone had set it up. Those turned out to be two very different things.

---

## THE CAFÉ THAT COULDN'T GET PAID (8:30–12:30)

**NARRATOR:**
**[BROLL: cafe — video]**
So let's buy the coffee properly, and watch where it gets stuck.

**[CHART: steps, one coffee over Lightning]**

You don't have a channel to the café. That's normal. You have one to someone else, call him Bob, and Bob has one to the café.
**[BROLL: bolt3 — archival: BOLT #3, the received-HTLC script, on GitHub]**
The café's till makes up a secret and puts a scrambled fingerprint of it, a hash, on the invoice you scan.
**[BROLL: hop — v10 quote]**
You pay Bob, on one condition: he only gets the money if he can show that secret before a deadline. Bob pays the café on the same terms.
**[BROLL: unlock — v10 quote]**
The café reveals the secret to collect, and that same secret lets Bob collect from you. If the secret never shows up, the deadlines run out and everyone keeps their money. Nobody had to trust anybody.
**[BROLL: onion — v10 quote]**
The route is wrapped in layers of encryption, too, so Bob only knows who's on either side of him. Osuntokun walked through all of this on our show in 2016, before any of it was live.

**[BROLL: tbp276-page — archival: the TBP #276 episode page, "Alex Bosworth and the Lightning Loop", October 2019]**
Now for the part that trips everyone up. When Dee asked his coffee question in 2019, the man answering it was Alex Bosworth, an engineer at Lightning Labs. And he happened to sell coffee himself:

**[CLIP 6 | TBP #276 @ 32:12 then 32:12 then 30:51 then 31:46 | Alex Bosworth | ~22s, four cuts]**
> "for me i bought my coffee today with lightning it worked great"
> "i'm even a coffee merchant i sell coffee in palo alto"
> "When you make a normal channel in the Lightning Network, the funds start on your side and you're not able to receive."
> "i still say we're a ways away from like the end user part of the equation"

**NARRATOR:**
**[BROLL: inbound — v10 quote]**
That's the café's problem in one sentence. A new channel can pay, but it can't be paid. Someone has to push money onto the café's side before the first customer walks in. Osuntokun's word from 2016 again: until it flows back, it's exhausted.
**[BROLL: loop — page]**
Bosworth's own answer was Lightning Loop, which launched in March 2019. It swaps Lightning money for ordinary bitcoin and back, so a node can refill or empty a channel without closing it. A reverse version, Loop In, followed that June. Bosworth was careful to say it didn't ask you to trust Lightning Labs with the money. The swap either completes, or you get your funds back.
**[BROLL: traffic — video]**
It works. But look at what the café now has to think about. Which peers to connect to. When to rebalance. What to charge. What the on-chain fees will be this week. That's not a coffee shop's job. It's a small bank's. And all Dee wanted was for the barista to get his name wrong.

**[BROLL: watching — v10 headline]**
There's one more chore: staying awake. If the other side of a channel goes quiet or tries to cheat, you get your money back, but only after a wait, and only if you're watching. Osuntokun warned in 2016 it could take "a day or two," or "up to a week."
**[BROLL: n-2016 — v10 stat]**
In Lightning Labs' software today, that wait is set when the channel opens, from about a day up to two weeks, depending on its size.
**[BROLL: watchtower — page]**
His fix from 2016, someone who watches the chain on your behalf, arrived too. Lightning Labs added "watchtowers" in July 2019.

**[BROLL: n-100ppm — v10 stat]**
And the passive income? The fees did stay tiny. The median routing fee in mempool's latest published snapshot, from August, is 100 parts per million. On a five dollar coffee, that's a twentieth of a cent.
**[BROLL: roi — v10 quote]**
Wonderful for you. Not much of a living for Bob. A 2019 study that simulated the network's traffic put annual returns "way below 5%" for almost every node. So the network of hobbyists earning a little on the side mostly didn't materialize.

---

## COUNTING THE PIPES (12:30–15:10)

**NARRATOR:**
So how big did all this get? Trackers crawl the network and add up every public channel they can find.
**[BROLL: n-record — v10 stat]**
At the end of December 2025, their totals reached a record of more than 5,600 bitcoin.

**[CHART: public capacity, record vs. today]**
`[DATA: refresh on production day. As of 2026-11-22 (mempool.emzy.de, mempool software): 3,056 BTC; record 5,851 BTC on 2025-12-28; −47% since Jan 1, 2026]`

Today it's about 3,060 bitcoin, roughly 185 million dollars. Down by almost half in under a year.
**[BROLL: channels-down — v10 stat]**
`[DATA: refresh. 2026-11-22: 26,333 channels; peak 82,825 on 2022-03-28 (mempool.space)]`
The channel count has fallen further, to about 26,300, less than a third of its peak in March 2022. There are about 13,800 public nodes.
**[BROLL: onem-l — archival: 1ML network statistics, November 2026]**
Treat those as estimates. Another tracker, 1ML, sees only about 2,200 bitcoin. And private channels don't show up anywhere.

**[BROLL: boltz — page]**
The slide came during a bruising few months. On August 3rd, 2026, Boltz, a swap service several wallets relied on to get money in and out of Lightning, suspended its swaps indefinitely, after attacks it said its small team couldn't keep up with.
**[BROLL: cln — page]**
On August 28th, the team behind Core Lightning, one of the main node programs, shipped an emergency security release after a surge of vulnerability reports. In October it warned that attackers were going after nodes that hadn't upgraded.
**[BROLL: cause — v10 quote]**
Did that drive the drop? Possibly. The numbers line up. But nobody has shown cause and effect.

**[BROLL: tn-supply — v10 thennow]**
Either way, it's small. 3,060 bitcoin is about 0.015 percent of all the bitcoin there is.
**[BROLL: pipes — v10 quote]**
But capacity is the width of the pipes, not the amount of water. One coin can cross a channel and come back many times a day.
**[BROLL: river-2023 — archival: River, "The Lightning Network Grew by 1212% in 2 Years", 2023]**
The company River, which tracks Lightning usage from data shared by big node operators, estimated about 6.6 million routed payments in August 2023, up from about half a million two years before.
**[BROLL: tn-volume — v10 thennow]**
In November 2025, by River's estimate, more than a billion dollars moved over Lightning in a single month for the first time. About 1.17 billion, across 5.2 million payments. That's more than twice what all the public channels together were worth at the time.

**[CHART: test bench vs. network]**

Now set that next to the 2016 demo. Osuntokun's two nodes did a thousand payments a second. River's 5.2 million a month works out to about two a second, across the whole network. River has said its counts likely miss some of the traffic. Still. Infinity was optimistic.
**[BROLL: n-223 — v10 stat]**
One more detail matters for our coffee. The average payment in River's November numbers was about 223 dollars, up from 118 a year earlier. That's a lot of lattes.

---

## WHO'S HOLDING THE CUP (15:10–17:25)

**NARRATOR:**
**[BROLL: who-pours — v10 headline]**
So who's sending those payments? Increasingly, companies that do the hard parts for you.
**[BROLL: bosworth-year — v10 quote]**
Back in 2019, Bosworth set himself a goal: a wallet "that's non-custodial that just works," "within one year."
**[BROLL: phoenix — page]**
He was nearly spot on. On December 12th, 2019, the French company ACINQ released Phoenix, a phone wallet with a real Lightning node inside and the keys on your device. The catch: at launch, it only connected to ACINQ's own nodes. Somebody still had to run the café's side of the plumbing.
**[BROLL: coinbase — page]**
Bigger players took a simpler route. On April 30th, 2024, Coinbase switched on Lightning for its customers, built with a company called Lightspark. Coinbase holds the keys; Lightspark runs the node. Customers never see a channel.
**[BROLL: coinbase-15 — motion (`rescue`)]**
By April 2025, Coinbase said 15 percent of its bitcoin transaction volume went over Lightning.
**[BROLL: tether — page]**
In January 2025, Tether said its dollar stablecoin, USDT, would travel over Lightning too, using Taproot Assets, a protocol from Lightning Labs. It's built on Taproot, a Bitcoin upgrade that activated on November 14th, 2021, and it reached Lightning in July 2024. So a network built for bitcoin is being set up to carry dollars, too.
**[BROLL: el-salvador — v10 headline]**
The country that bet the most on everyday bitcoin payments, El Salvador, made bitcoin legal tender on September 7th, 2021. On January 29th, 2025, its legislators voted 55 to 2 to make accepting it voluntary, as part of a 1.4 billion dollar deal with the IMF.

**[BROLL: square — page]**
And then, finally, the coffee. In May 2025, Block announced bitcoin payments for merchants on Square, running over Lightning.
**[BROLL: n-1m — v10 stat]**
On March 30th, 2026, Square turned the feature on by default for eligible U.S. sellers. By May, about a million merchants had it. A customer pays in bitcoin, over Lightning, and the café, by default, gets dollars.
**[BROLL: custodial-quote — v10 quote]**
That's not quite the picture in the white paper, which hoped to make custodians unnecessary. It is pretty much what a roundtable guest called Exiled Surfer predicted on that same 2019 episode: "The average person wants a custodial solution."
**[BROLL: tom-dick-2 — v10 quote]**
Which answers the 2016 worry about Tom, Dick and Harry. They never had to understand Lightning. Someone else runs it for them.

---

## SAVINGS AND CHECKING (17:25–18:45)

**NARRATOR:**
**[BROLL: storm-2 — video]**
Ten years after the promise of infinity, Lightning is smaller than its pitch, and more useful than its harshest critics allowed. It does what Dee said it would: small payments, in seconds, for almost nothing. And a lot of the time, it does it behind someone else's counter.
**[BROLL: diy — v10 quote]**
The people who run their own nodes are still out there, keeping the channels balanced and the watchtowers on.
Norm was one of them. When we asked him to describe Bitcoin in ten words or less, he didn't reach for infinity:

**[CLIP 7 | TBP #280 @ 43:20 then 60:27 | Norman Moore | ~16s, two cuts]**
> "I have a node that's running BTCPay server. I connect Zap to it from my desktop and my phone, and I've yet to find an invoice I can't pay."
> "Right now, Bitcoin on a base layer is a savings account. On Lightning, it's a checking account."

**NARRATOR:**
**[BROLL: tn-checking — v10 thennow]**
A checking account. Not a revolution in how the world pays. A useful place to keep spending money, quick to use, and, like most checking accounts, often held at a company.
**[BROLL: nyc — video]**
Dee's coffee is real now. It's just not quite the coffee anyone pictured in 2016.

**[BROLL: sources — v10 headline]**
The show notes have the dates and sources for every number you heard, plus links to all three archive episodes.
**[BROLL: next-ep — v10 headline]**
Coming up next on *TBP's: Then to Now*: the Block Size War.

**[OUTRO STING]**
