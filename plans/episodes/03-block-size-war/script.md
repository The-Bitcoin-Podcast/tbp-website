# Episode 3: The Block Size War

**Status:** draft 2 (2026-11-22), a rewrite from scratch for approval. Same research as draft 1: every claim, number and date is a row in `fact-check-and-show-notes.md` (rows 42–44 are new in this draft). `[DATA]` pulled 2026-11-23 ~03:00 UTC (evening of Nov 22, US time).
**Shape:** a political history in nine acts, told as dispatches from a civil war over one number. The narration takes no side and gives no verdict; the outcome and the archive voices carry that.
**Target runtime:** about 19 minutes (about 2,400 narration words plus about 3:20 of archive clips)
**Archive sources:** TBP88 *Bitcoin Bike-Shed* (2016-09-22); TBP126 *Litecoin's SegWit Activation* (2017-05-01); TBP137 *Countdown to SegWit* (2017-07-09); TBP139 *Surviving the BIP 148 UASF* (2017-07-17)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## July 15, 2010: One Line of Code (0:00–2:15)

**NARRATOR:**
**[BROLL: satoshi-commit — archival: commit a30b56e, July 15, 2010]**
July 15th, 2010. Bitcoin is eighteen months old, and its creator, Satoshi Nakamoto, pushes an update to the code. The note attached to it reads: "fix openssl linkage problems."
**[BROLL: one-line — v10 quote]**
Inside is a line that nobody remarks on. A maximum block size of one million bytes. One megabyte.
**[BROLL: five-years — v10 headline]**
Five years later, that line would set developers, miners and businesses against each other. Seven years later, the network itself would break in two.

**[BROLL: nuclear — video]**
There's an old theory about fights like this one. In 1957, the historian C. Northcote Parkinson imagined a committee with two decisions to make: a nuclear reactor, and a shed for bicycles.
**[BROLL: bikeshed — video]**
The reactor is approved in minutes. It's too complicated for anyone to challenge. The bike shed takes the rest of the day, because everyone can picture a bike shed, and everyone has an opinion about it. Programmers call this bikeshedding.
**[BROLL: tbp88-title — v10 headline]**
In September 2016, with Bitcoin's own argument at full volume, The Bitcoin Podcast titled an episode "Bitcoin Bike-Shed."
**[BROLL: reactor — v10 quote]**
One megabyte was a number anyone could argue about. Underneath it sat the reactor: who gets to change Bitcoin, and how.

By 2017, the creator of Litecoin, Charlie Lee, was describing what the fight had revealed about Bitcoin itself:

**[CLIP 1 | TBP126 @ 18:08 | Charlie Lee | ~36s]**
> "if Bitcoin never like changes, it's still like the best store value, right? It's not, and it might be the feature of Bitcoin is just it resists change, right? It just won't change for anyone. And in some sense, that's bad. It won't improve. But in another sense, it's like kind of good because it wouldn't, no one could, no single group can kind of mold Bitcoin into what they want as opposed to what it is good for right now, which is the best store value."

**NARRATOR:**
**[BROLL: flaw-or-point — v10 quote]**
A system that resists change. Depending on which camp you were in, that was either the flaw or the whole point.

**[BROLL: tapes — video]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. This is the story of the block size war, told by the people who were in the middle of it, and checked against how it actually ended.

**[STING]**

---

## 2015: The Camps Form (2:15–4:40)

**NARRATOR:**
**[BROLL: ceiling — v10 thennow]**
For years the limit didn't matter. Then it did. In 2015, the average Bitcoin block was about half a megabyte. By 2016, it was close to eight-tenths. The ceiling was in sight.

**[BROLL: big-blocks — v10 quote]**
One camp looked at that ceiling and saw a choke point. Bitcoin, they said, was built to be electronic cash. Raise the limit, keep fees low, and let the world pay on-chain.
**[BROLL: small-blocks — v10 quote]**
The other camp saw a safeguard. Every byte in every block has to be downloaded, checked and stored by every full node, forever. Make blocks bigger, and fewer people can afford to run one. Fewer people checking means more trust in whoever is left.
**[BROLL: gatekeepers — v10 quote]**
And between them stood the miners. Changes like these were designed to switch on only when nearly all of them signaled they were ready. Whatever the developers wrote, the miners held the switch.

**[BROLL: xt — v10 headline]**
The first shot was fired in August 2015. Two of Bitcoin's best-known developers, Gavin Andresen and Mike Hearn, released an alternative client called Bitcoin XT. It carried BIP 101: 8 megabytes, then doubling every two years. It needed 75 percent of miners to turn on. It never got them.

**[BROLL: core-roadmap — archival: bitcoincore.org, "Capacity increases for the Bitcoin system", December 7, 2015]**
The answer came in December, at a conference called Scaling Bitcoin, in Hong Kong. Developer Pieter Wuille presented a proposal called Segregated Witness, or SegWit. The same day, Gregory Maxwell published a scaling roadmap for Bitcoin Core, with SegWit at its centre. It would add room without ever touching the one-megabyte line.

**[BROLL: hearn-exit — v10 quote]**
A month later, Mike Hearn walked away. He sold his coins and published an essay titled "The resolution of the Bitcoin experiment." His verdict was that the experiment had failed.
**[BROLL: classic — v10 headline]**
In February 2016, another client, Bitcoin Classic, shipped a one-time increase to 2 megabytes. The camps had their banners now. XT. Classic. Bitcoin Unlimited. Each was a different answer to the same question: who writes the rules?

---

## Hong Kong: The First Truce (4:40–7:45)

**NARRATOR:**
**[BROLL: roundtable — v10 headline]**
February 21st, 2016. Back in Hong Kong, at Cyberport, a roundtable of mining pools, exchanges and some Bitcoin Core contributors hammers out a truce. SegWit first. Then a hard fork, to roughly 2 megabytes of ordinary transaction data.
**[BROLL: truce-fails — v10 quote]**
The truce had dates in it. Neither timeline was met. That May, Antpool's Jihan Wu said his pool was still waiting for the promised hard-fork code before it would run SegWit.

**[BROLL: tbp88-page — archival: the TBP88 episode page, "Bitcoin Bike-Shed", September 2016]**
That September, our hosts sat down with Christopher Jeffrey, the developer known as JJ, at the shopping site Purse. He had built bcoin, a full Bitcoin node written in JavaScript. In a war fought between competing clients, a new, independent implementation of the rules was no small thing. After JJ stepped out, a host said this:

**[CLIP 2 | TBP88 @ 47:55 | TBP host | ~20s]**
> "And it's those little things that will make a difference in the implementation that you use later on down the line that people really have to make sure they understand and everything's working correctly for the whole network to work properly. Because if one implementation ends up ruling them all, you want that implementation to make sure it's technically correct."

**NARRATOR:**
**[BROLL: release-0131 — archival: bitcoincore.org, Bitcoin Core 0.13.1 release notes, October 27, 2016]**
Five weeks later, on October 27th, 2016, Bitcoin Core released version 0.13.1. SegWit was in it.

To see why one side called it a breakthrough and the other called it a dodge, you have to look at how it worked. Here's Aaron van Wirdum of Bitcoin Magazine, asked by our hosts to explain it in four sentences:

**[CLIP 3 | TBP139 @ 5:37 | Aaron van Wirdum | ~26s]**
> "And it essentially separates signature data from all of the other transaction data into a new structure within a Bitcoin block. This has several advantages. One of them is it would effectively increase the block size a bit so there would be more room for transactions. but probably more importantly it fixes a long time bug which is called a malleability bug"

**NARRATOR:**
**[BROLL: bip141-code — archival: BIP 141, "Block size" section, github.com/bitcoin/bips]**
The trick is in BIP 141, which replaces the one-megabyte rule with a new measurement called weight. A block's weight is its base size times three, plus its total size. The limit is 4 million.
**[BROLL: witness-discount — v10 quote]**
Work it through, and ordinary transaction data costs four weight units per byte. Signature data, the "witness," costs one.
**[BROLL: old-nodes — v10 quote]**
Nodes that never upgrade never see the witness data. To them, every block still looks smaller than one megabyte. So SegWit was a soft fork: it tightened the rules instead of loosening them, and old nodes stayed on the same chain.
**[BROLL: vbytes — v10 quote]**
That's also where today's fee unit comes from. A virtual byte is weight divided by four. "Sats per vbyte" is the new ruler, in the language of a fee.
**[BROLL: malleability — v10 headline]**
And the malleability fix meant a transaction's ID could no longer be altered by a third party. That made it safer to build payment channels on top of Bitcoin, like Lightning.

**[BROLL: a-dodge — v10 quote]**
To the small-block camp, this was capacity without risk. To the big-block camp, it was a complicated workaround for a one-line fix, and it still left the base limit where it was.

**[BROLL: bip9-95 — v10 headline]**
To activate, 95 percent of the blocks in a two-week window had to signal support. The window opened on November 15th, 2016, and it would close a year later.
**[BROLL: stalled — v10 quote]**
The signals didn't come. By May 2017, by one count, only about 30 percent of miners supported SegWit.

---

## The Side Door: Litecoin (7:45–9:40)

**NARRATOR:**
**[BROLL: litecoin-coindesk — archival: CoinDesk, "Litecoin Successfully Activates SegWit", May 10, 2017]**
So Charlie Lee tried another way in. Litecoin was a near-copy of Bitcoin's code. If SegWit could run there first, it would be a live test, in public.
**[BROLL: litecoin-pools — v10 quote]**
He told our hosts it was harder than he expected. Many of the pools mining Litecoin also mined Bitcoin, and in his account, some of them didn't want SegWit to succeed anywhere, because it would undercut their position on Bitcoin. He said it seemed Bitmain's Jihan Wu was among those blocking it.
**[BROLL: lockstep — v10 quote]**
Lee's breakthrough was F2Pool. He persuaded its owner, Wang Chun, to start signaling. In Lee's telling, from then on Litecoin's price moved in lockstep with the signaling percentage. Up when it rose. Down when it dropped.
**[BROLL: sold-as — v10 quote]**
Part of the problem, Lee said, was the pitch itself. SegWit had been sold as a scaling solution, and people only saw it as one.
**[BROLL: litecoin-lockin — v10 headline]**
It worked. On May 10th, 2017, at block 1,201,536, SegWit went live on Litecoin. But Lee came away with a harder question than whether SegWit worked. He wanted to know why miners were the ones deciding:

**[CLIP 4 | TBP126 @ 25:09 then 34:20 | Charlie Lee | ~35s, two cuts]**
> "And that's why like this whole miner signaling or miner voting for protocol changes is kind of a silly idea to begin with because miners they're getting paid to to mine right and they're getting paid to secure the network that's their job"
> "when I first talked about Segwit, I mentioned to people that if everyone wants Segwit on Litecoin, a few pool owners should not be able to stop that from happening."

**NARRATOR:**
**[BROLL: traffic — stock: congestion time lapse]**
On Bitcoin, the queue kept growing. That summer, the show's guest was Jonathan Chester, whose company Bitwage pays workers across borders. His view from the front line was pragmatic:

**[CLIP 5 | TBP137 @ 61:01 | Jonathan Chester | ~25s]**
> "Since the company is now just paying another domestic bank account, and then we get the money to the workers through the speed and cost of Bitcoin, which is pretty great. I mean, sure, it's currently expensive to buy some coffee with Bitcoin, but to get your entire wage in it, it's actually incredibly cheap."

---

## New York, May 23, 2017 (9:40–10:55)

**NARRATOR:**
**[BROLL: nyc — video]**
May 23rd, 2017. The Consensus conference, New York. The firm Digital Currency Group announces a deal.
**[BROLL: nya-medium — archival: Digital Currency Group, "Bitcoin Scaling Agreement at Consensus 2017", May 23, 2017]**
Activate SegWit, but at a lower bar: 80 percent. Then, within six months, a hard fork to 2 megabytes. Each camp gets half. It becomes known as the New York Agreement, and its software as SegWit2x.
**[BROLL: n-58 — v10 stat]**
By the group's own count, 58 companies in 22 countries signed, representing 83 percent of Bitcoin's hash power.
**[BROLL: no-devs — v10 quote]**
What the room didn't hold was most of Bitcoin's protocol developers, or the ordinary users who run nodes. Critics called it a deal made about Bitcoin, without the people who verify it. Its backers called it the only way to break the deadlock.

---

## Countdown to August 1st (10:55–13:55)

**NARRATOR:**
**[BROLL: bip148-code — archival: BIP 148, the flag-day rule, github.com/bitcoin/bips]**
Charlie Lee's idea already had a name on Bitcoin: a user-activated soft fork, or UASF. Its version was BIP 148, written by a pseudonymous developer who went by Shaolin Fry. The code is a few lines long. From midnight on August 1st, 2017, any block that doesn't signal for SegWit is rejected.
**[BROLL: chicken — v10 quote]**
If enough exchanges and users ran it, miners who ignored it would be mining blocks the economy refused to accept. If too few did, its own supporters could end up on a chain of their own. Nobody could count the sides in advance.

**[BROLL: three-plans — v10 headline]**
So by July there were three plans, on three clocks: the miners' 95 percent, New York's 80 percent, and the users' deadline. Aaron van Wirdum summed up the absurdity:

**[CLIP 6 | TBP139 @ 6:57 | Aaron van Wirdum | ~13s]**
> "And now there's a next sort of debate, which if you think about it, it's kind of crazy, but now everyone's kind of fighting about how to activate this upgrade."

**NARRATOR:**
**[CHART: steps, how SegWit was finally switched on]**

**[BROLL: bip91 — v10 headline]**
The way out was BIP 91. It let miners make SegWit signaling mandatory among themselves at 80 percent, which kept New York's deal and the users' deadline on the same chain. It locked in on July 21st, and activated at block 477,120, two days later.
**[BROLL: keys — v10 quote]**
Nobody knew if it would hold. On the show that July, the hosts and their guest gave listeners one instruction: before August 1st, hold your own private keys. If the chain splits, you'll have coins on both sides.
**[BROLL: split-coming — v10 quote]**
And one host saw a split coming, whatever happened to SegWit:

**[CLIP 7 | TBP139 @ 22:53 then 24:53 | TBP host | ~34s, two cuts]**
> "There's nothing that guarantees that secondary hard fork. It's only a matter of people keeping their word on what they've said they're going to do, which you can't put 100% trust into."
> "My personal opinion is that SegWit will happen. People will fork off the network due to strong ideological differences and will have something similar to the ethereum ethereum classic split where a percentage of the network splits off based on their ideological difference and they both continue on"

**NARRATOR:**
**[BROLL: bch-split — archival: CoinDesk, "Bitcoin Cash Just Mined its First Block…", August 1, 2017]**
August 1st, 2017. The deadline arrives, and miners are already signaling. The user-activated fork has nothing left to reject.
**[CHART: fork, block 478,558]**
But the split comes from the other direction. After block 478,558, the mining pool ViaBTC mines the first block of a new chain, Bitcoin Cash: an 8 megabyte limit, and no SegWit. The big-block camp now has a Bitcoin of its own. That chain's own story is for a later episode.

---

## Block 481,824 (13:55–14:35)

**NARRATOR:**
**[BROLL: lockin-479808 — v10 headline]**
August 9th, block 479,808. Every block in the two-week window has signaled. SegWit is locked in.
**[BROLL: mempool-481824 — archival: block 481,824 on mempool.space]**
August 24th, 2017, at block 481,824, Segregated Witness activates on Bitcoin. After nine months of stalled signaling, two plans and a deadline had pushed it through in under five weeks.
**[BROLL: half-done — v10 quote]**
Half of the New York deal was done. The other half was scheduled for November.

---

## November 8th: The Deal Breaks (14:35–16:30)

**NARRATOR:**
**[BROLL: target-494784 — v10 headline]**
The 2 megabyte hard fork was set for block 494,784, expected around the middle of November.
**[BROLL: belshe-email — archival: Mike Belshe, "Segwit2x Final Steps", bitcoin-segwit2x list, November 8, 2017]**
On November 8th, about a week out, BitGo's Mike Belshe sent an email to the SegWit2x mailing list. It carried six names, among them Bitmain's Jihan Wu and developer Jeff Garzik.
**[BROLL: together — v10 quote]**
"It is clear," it read, "that we have not built sufficient consensus for a clean blocksize upgrade at this time." The plan was suspended, they wrote, to keep the community together.

**[BROLL: btc1-bug — archival: Bitcoin Magazine, "Now the SegWit2x Hard Fork Has Really Failed to Activate", November 2017]**
A few nodes ran the SegWit2x software, called btc1, anyway. According to Bitcoin Magazine, an off-by-one error stopped them at block 494,782, short of the fork they were built to make. In 2016, a host on our show had said the one implementation that ruled them all had better be technically correct.

**[BROLL: one-bitcoin — v10 quote]**
In July, with the split still ahead, Aaron van Wirdum had made a call about where all this would settle:

**[CLIP 8 | TBP139 @ 24:25 | Aaron van Wirdum | ~11s]**
> "But I think the markets will figure out, you know, one Bitcoin is better than two. So it's probably going to sort of settle on one Bitcoin relatively fast"

**NARRATOR:**
**[BROLL: tn-bch — v10 thennow]**
As we record, Bitcoin's market value is about 310 times that of Bitcoin Cash. `[DATA: CoinGecko, 2026-11-23: BTC $1.22T, BCH $3.93B]` Both chains are still running.

**[BROLL: fee-spike — v10 headline]**
Then, the next month, the fees arrived. In December 2017, the average Bitcoin transaction fee briefly topped 55 dollars.
**[BROLL: as-fees-rise — v10 quote]**
The SegWit2x email had seen it coming: "As fees rise on the blockchain, we believe it will eventually become obvious that on-chain capacity increases are necessary." The fees rose. Bitcoin's block limit has not been raised since.

---

## The Long Quiet (16:30–19:10)

**NARRATOR:**
**[BROLL: taproot — v10 headline]**
After the war, the peace was strangely calm. Bitcoin's next big soft fork, Taproot, used a short miner signaling window called Speedy Trial. Miners cleared its 90 percent bar in June 2021, and Taproot activated on November 14th, 2021, at block 709,632.

**[BROLL: ordinals — v10 headline]**
Then the ruler was put to a use nobody had argued about. In January 2023, developer Casey Rodarmor launched Ordinals, a way to inscribe data, like images, into the witness, the part of a block that SegWit had made cheap.
**[BROLL: mempool-774628 — archival: block 774,628 on mempool.space, February 1, 2023]**
On February 1st, 2023, the pool Luxor mined block 774,628. About 3.96 megabytes, with just 63 transactions, one of them a single picture: the "Taproot Wizard." At the time, it was the largest block Bitcoin had ever produced.
**[BROLL: halving-fees — v10 stat]**
Inscriptions, and then a token system called Runes, brought the fees back. On April 20th, 2024, the halving block, block 840,000, paid its miner about 37.7 bitcoin in fees. That day, the average fee reached about 128 dollars.

**[BROLL: core-v30 — v10 headline]**
And the old question found a new bike shed. In October 2025, Bitcoin Core version 30 raised its default limit on data in OP_RETURN outputs from 80 bytes to 100,000. Critics switched to an alternative client, Bitcoin Knots, which by some counts reached between a sixth and a fifth of nodes. Supporters said the data was going into blocks anyway, and the defaults shouldn't pretend otherwise.
**[BROLL: same-question — v10 quote]**
Different shed. Same reactor. Who decides what block space is for?

**[BROLL: mempool-now — archival: mempool.space, live, November 2026]**
And tonight? As we record, the chain is at block 977,137. Getting into the next block costs about 1 satoshi per virtual byte. Across the last day of blocks, the average transaction paid about 316 satoshis, roughly 19 cents. `[DATA: mempool.space, last 144 blocks to height 977,137]`
**[BROLL: n-sub1 — v10 stat]**
Tens of thousands of transactions wait in line offering a tenth of a satoshi per byte, after Bitcoin Core lowered its default minimum in 2025.

**[CHART: tiles, block space today]**
`[DATA: mempool.space, Oct 23–Nov 23, 2026: average block weight 3.93M of 4M (98%), average size 1.65 MB]`

**[BROLL: full-cheap — v10 quote]**
Over the last month, blocks used about 98 percent of their weight limit, averaging 1.65 megabytes. Full, and cheap, at the same time.

**[CHART: average fees per block, December 2017 vs. November 2026]**
`[DATA: mempool.space; Dec 2017 avg 3.96 BTC per block; Oct 23–Nov 23, 2026 avg 0.024 BTC per block]`

In December 2017, miners collected about 4 bitcoin in fees for every block. Over the last month, about two-hundredths of one.
**[BROLL: security-budget — v10 thennow]**
That was about a quarter of what miners earned then. Over the last day, it was under half a percent. `[DATA: mempool.space reward stats, last 144 blocks: 1.98 BTC fees of 451.98 BTC total]`
**[BROLL: two-bets — v10 quote]**
Here is the bet each camp made, still open. The small-block side wagered that a market for scarce block space would pay for Bitcoin's security as the new-coin subsidy shrinks. The big-block side wagered that volume would. Nine years on, neither wager has been settled.

**[BROLL: bikeshed-2 — video]**
The one-megabyte line from 2010 is gone, replaced by a ruler of 4 million weight units. It was never raised by a hard fork. It was redrawn by a soft one.
**[BROLL: lee-callback — v10 quote]**
And the system Charlie Lee described in 2017 is still the one we have. "It just won't change for anyone."

**[BROLL: sources — v10 headline]**
The sources for every date and number in this story are in the description, with links to the four archive episodes it was built from.
**[BROLL: next-time — v10 headline]**
Next on TBP's: Then to Now, the other great craze of 2017: ICO mania.

**[OUTRO STING]**
