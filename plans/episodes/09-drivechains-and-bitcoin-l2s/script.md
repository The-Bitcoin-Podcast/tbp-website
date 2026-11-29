# Episode 9: Drivechains and the Bitcoin Layer 2 Race

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source. The eCash fork section is fast-moving: re-check it the week of recording.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft (2):** about 1,760 narration words, roughly 14 to 17 minutes with clips. Add spare clips from the cut sheet to reach 20:00.
**Archive source:** HIO #158 *Paul Sztorc of LayerTwo Labs: Drivechains and Scaling* (published 2024-03-08; likely recorded in late 2023, see fact-check row 2)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic for the YouTube cut.
- `[DATA]`: a number to pull on production day, or an unverified claim.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | HIO #158 @ 1:04:59 | Paul Sztorc | ~8s]**
> "So all of the biggest problems in Bitcoin were actually created as a result of our victory in the block size war. the victory is a pathway to many defeats"

**NARRATOR:**
Paul Sztorc has spent about a decade trying to get one change into Bitcoin. He came on Hashing It Out to argue that winning the block size war made Bitcoin too afraid to change.

Bitcoin didn't adopt his idea. So in 2026, he is backing a fork of Bitcoin that does. `[DATA: confirm eCash fork status on production day]`

This is *Then / Now*, from The Bitcoin Podcast archive. Today: drivechains, and the race to build on top of Bitcoin.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers.

**[CHART: three tiles]**

**300.** As in BIP 300, the Bitcoin Improvement Proposal for drivechains, first written up in 2017. `[DATA: confirm year]` It has never been activated.

**46 months.** How long it took Taproot, Bitcoin's last upgrade, to go from proposal to activation, by Sztorc's count on the show.

**Five years.** How long it's been since Taproot activated in November 2021, with no soft fork since. `[DATA: confirm no soft fork has activated by production day]`

The thesis: Bitcoin has two ways to grow. It can change its base layer, which is slow and political. Or people can build layers on top. Drivechains were one plan for the second path that still needed a change to the first. While that change stalled, a dozen other projects found ways to build on Bitcoin without asking. The question is which ones are really secured by Bitcoin, and who gets paid.

---

## THEN: THE SECURITY GUARD WITH THE KEYS (2:00–6:30)

**NARRATOR:**
Start with what a sidechain is. It's a separate blockchain that uses bitcoin as its money. You send your bitcoin "over," the sidechain lets you do something Bitcoin can't, like private payments or smart contracts, and later you send it back.

The hard part is the bridge. On the Bitcoin side, someone has to hold the coins while they're away, and someone has to decide when to release them. Most sidechains use a small group of trusted signers. Drivechains hand that job to Bitcoin's miners.

Here's how. All the bitcoin sent to a drivechain sits in one pot on the main chain. To withdraw, the sidechain proposes a bundle of payments. Then miners vote on it, block by block, for about three months. If enough of them approve, the money is released. `[DATA: confirm 13,150 blocks and the approval threshold in BIP 300]`

Sztorc was frank that this sounds alarming:

**[CLIP 2 | HIO #158 @ 37:13 | Paul Sztorc | ~6s]**
> "I have what would be probably described conventionally as the weakest security model of the L2s."

**NARRATOR:**
He compared it to the double doors at a prison: slow, deliberate, with every step visible. And then he said the part that makes people nervous:

**[CLIP 3 | HIO #158 @ 40:41 | Paul Sztorc | ~4s]**
> "So the miners can take this money and move it wherever they wish."

**NARRATOR:**
His argument for why that's acceptable had two parts. First, miners with most of the hash rate can already cause trouble for every layer 2, including Lightning, by censoring transactions. Drivechains just admit it out loud. Second, the incentives:

**[CLIP 4 | HIO #158 @ 42:37 | Paul Sztorc | ~6s]**
> "In BIP300, it's an L2, but all the fees go to the L1 miners."

**NARRATOR:**
That's the real core of the idea. Bitcoin's security budget comes from the new coins miners earn plus transaction fees, and the new coins get cut in half every four years. If activity moves to layers that pay someone else, like Lightning node operators, miners get less. Sztorc's design pays miners for the sidechain activity, so the people guarding the pot are paid to keep it safe.

He was also blunt about Lightning. On the week of the recording, a new attack on Lightning channels had just been revealed, and he argued Bitcoin needed more options:

**[CLIP 5 | HIO #158 @ 20:30 | Paul Sztorc | ~8s]**
> "We must fight against the mistaken view of that everything has already been fixed in Bitcoin and that lightning is perfect and is a scaling messiah"

**NARRATOR:**
And the problem he kept coming back to was speed:

**[CLIP 6 | HIO #158 @ 22:21 | Paul Sztorc | ~6s]**
> "It was activated, but it wasn't until November 2021, 46 months."

---

## NOW: THE LAYERS THAT DIDN'T WAIT (6:30–12:30)

**NARRATOR:**
So what happened?

**[CHART: bars, "Months from proposal to activation, and the wait since": SegWit ~20 / Taproot ~46 / since Taproot activated ~60 and counting]**

**No soft fork.** Bitcoin has not activated a soft fork since Taproot. Drivechains never got the support they needed among developers, and a newer set of proposals, such as OP_CTV and OP_CHECKSIGFROMSTACK, also known as CSFS, has been debated without activation. `[DATA: status of CTV and CSFS on production day]`

**The fight moved somewhere else.** The biggest argument in Bitcoin in 2025 wasn't about scaling at all. Bitcoin Core version 30, released in October 2025, relaxed the limit on how much data a transaction can carry with OP_RETURN, and some node runners switched to an alternative client, Bitcoin Knots, in protest. `[DATA: Knots node share, coin.dance or bitnodes]` It was a reminder of Sztorc's point: even small changes are now fought over hard.

**Layer 2s got built anyway.** Without a soft fork, builders used what Bitcoin already has:

- **BitVM**, proposed in 2023 by Robin Linus, the guest Sztorc mentions on the show, lets you verify any computation on Bitcoin through a challenge game. It's the basis of several bridges. `[DATA: which BitVM bridges are live]`
- **Rollups** like Citrea post their proofs to Bitcoin. `[DATA: Citrea mainnet date]`
- **Babylon** lets bitcoin holders stake their coins to help secure other chains. `[DATA: BTC staked]`
- **Ark** and **Spark** offer Lightning-like payments with a different trade-off. `[DATA: launch status]`
- Older sidechains like **Liquid** and **Rootstock** kept running with groups of trusted signers. `[DATA: BTC locked]`

Most of these, by Sztorc's argument, pay their fees to someone other than miners. `[DATA: L2BEAT-style "Bitcoin layers" risk ratings, e.g. bitcoinlayers.org]`

**And then the fork.** In April 2026, Sztorc announced a hard fork of Bitcoin, called eCash, to launch that August with drivechains built in. Bitcoin holders would get matching coins on the new chain. It drew strong criticism, especially over a plan to reassign the new chain's copies of coins linked to Satoshi Nakamoto. Sztorc's side pointed out that nothing on Bitcoin itself would be touched. `[DATA: read the CoinDesk and Decrypt pieces in full and match their wording]` The launch went ahead, and Bitcoin holders received eCash. `[DATA: status, exchanges listing, hash rate, price on production day]`

That's a striking turn. On the show, Sztorc called himself the person who "picked up" Blockstream's sidechain idea after they abandoned it. Now he's picked up the whole chain.

**NARRATOR:**
It's worth being fair to the other side of this argument, because Bitcoin's caution isn't just stubbornness.

Bitcoin's pitch to the world is that its rules don't change under your feet. Twenty-one million coins, the same today as in 2009. Every upgrade, however clever, asks holders to trust that the people making the change got it right, and that the next change won't be the one that breaks something. For an asset worth well over a trillion dollars, "we tried something and it mostly worked" is not good enough. `[DATA: Bitcoin market cap on production day]`

Critics of drivechains had a specific worry too. If miners can vote to move sidechain money, then miners have a new way to make money by misbehaving, and a reason to coordinate. Sztorc's answer was that the slow, public vote makes theft obvious and self-defeating. His critics' answer was: why add the temptation at all? `[DATA: cite one or two named critiques, e.g. from the bitcoin-dev mailing list]`

Both sides were arguing about the same thing: what the miners will do once the block reward is small.

---

## MECHANISM: WHO HOLDS THE KEYS, WHO GETS THE FEES (12:30–17:00)

**NARRATOR:**
Every way to build on Bitcoin answers two questions. Who can release the coins? And who gets paid?

**[CHART: steps, "Four ways to hold bitcoin on a layer 2": "A federation: a group of known signers (Liquid)" → "Miners vote, slowly and in public (drivechains)" → "Anyone can challenge a bad withdrawal (BitVM)" → "You hold your own exit (Lightning, Ark)"]**

Think of four different coat checks.

In the first, a group of known people hold the keys. It works as long as most of them are honest, and you know who to blame if they aren't. That's Liquid.

In the second, the building's security guards decide, and every decision is posted on the wall for three months first. That's drivechains. The guards could, in theory, walk off with your coat. But they're paid well to stay, and everyone would see it coming.

In the third, anyone in the room can stop a fake claim ticket, as long as at least one honest person is watching. That's BitVM. It's clever, but it's complex, and today the set of people who can challenge is often small. `[DATA: confirm permissioned challenger sets]`

In the fourth, you hold your own ticket, and you can always walk out with your coat, but you have to watch the door. That's Lightning, and its newer relative, Ark.

None of these is free. The difference is whose honesty you're relying on, and how much it costs to leave.

Sztorc's answer was the clearest of anyone's: rely on the miners, because they already secure everything, and pay them, so they want to. The rest of the Bitcoin world mostly answered: don't change the base layer to do it. Build the bridge with what we have.

He summed up his whole philosophy in nine words:

**[CLIP 7 | HIO #158 @ 1:16:52 | Paul Sztorc | ~5s]**
> "When devs compete, users win. fees align miners incentives"

**NARRATOR:**
The irony is that developers did compete, on top of Bitcoin, without drivechains.

**NARRATOR:**
Here's the money problem underneath all of this, in plain numbers.

Every four years, the number of new bitcoin paid to miners is cut in half. It was fifty coins per block at the start. Since April 2024, it's been 3.125. `[DATA: confirm; next halving expected 2028]` Miners' other income is transaction fees. For Bitcoin to stay secure decades from now, fees have to grow to replace the shrinking reward, or the price has to keep doubling to make up for it.

Think of a toll bridge whose government grant is cut in half every four years. Eventually, the tolls have to pay for the guards. If most of the traffic moves to a second bridge built on top, and that bridge keeps its own tolls, the guards on the bottom bridge have a problem.

That's Sztorc's argument in one picture. You can disagree with his fix and still agree he's pointing at a real gap. `[DATA: fees as a share of miner revenue, last 12 months, mempool.space or Glassnode]`

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Five calls, scored.

**[CHART: scorecard, five rows]**

**One. "The victory is a pathway to many defeats."** Sztorc, on the block size war. Partly right. Bitcoin has stayed very resistant to change, and its 2025 fights were bitter. Whether that's a defeat depends on who you ask.

**Two. Bitcoin needs to get soft forks back down to months.** Sztorc wanted the 46-month wait shortened. The opposite happened. It's been about five years with no soft fork.

**Three. Drivechains will be adopted.** Sztorc expected a stalemate as long as the idea stayed controversial. That's exactly what happened. Not adopted, and now on a fork. Miss for adoption, hit for his read on Bitcoin Core.

**Four. Layer 2 fees will grow and leave miners out.** Sztorc, on the show. Too early to call. Layer 2 activity grew, but miner fees have mostly been driven by the base layer. `[DATA: fee share of miner revenue, 2024 to 2026]`

**Five. "Lightning is not a scaling messiah."** Sztorc again. Fair. Lightning kept growing, but newer designs like Ark, and dozens of other layer 2s, show the builders agreed it wasn't the whole answer. `[DATA: Lightning capacity trend]`

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from drivechains?

Building on Bitcoin always means trusting someone to guard the bridge. Sztorc wanted that someone to be Bitcoin's miners, paid with the fees from the layers above. Bitcoin's developers weren't willing to change the base layer to do it, so builders found other ways, and Sztorc took his idea to a fork.

Whether eCash succeeds or fades, the question he raised hasn't gone away. As the block reward keeps shrinking, someone has to pay Bitcoin's security guards. Sztorc said it out loud on our show. The rest of Bitcoin will have to answer it eventually.

Every fact in this episode is dated and sourced in the show notes, along with a link to the archive episode we quoted.

Next time on *Then / Now*: BTCPay, and what self-custody payments look like at scale. In 2019, Nicolas Dorier told us Bitcoin's real strength for merchants wasn't low fees. It was being able to accept money from anyone, anywhere. We'll see how that held up.

**[OUTRO STING]**
