# Episode 6: Rollups Ate Ethereum

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft (2):** about 2,038 narration words, roughly 14 to 17 minutes with clips. Add spare clips from the cut sheet to reach 20:00.
**Archive sources:** HIO #67 *Optimistic Rollups, John Adler* (listed 2020-08-22; the conversation itself sounds like late 2019 `[DATA: confirm recording date]`); HIO #151 *Jordi Baylina of Polygon zkEVM* (2023-11-08)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic for the YouTube cut.
- `[DATA]`: a number to pull on production day, or an unverified claim. Never hard-code a live number.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | HIO #67 @ 27:46 | John Adler | ~15s]**
> "The assumption was always we need to use ZK proofs. We need to use this exotic new crypto magic that no one really knows how it works."

**NARRATOR:**
That's John Adler, one of the people who designed optimistic rollups, on Hashing It Out. His point: you don't need zero-knowledge magic to scale Ethereum. You just need to stop making every computer re-run every transaction.

Four years later, the same show interviewed the engineer behind one of the biggest bets on that "magic." Today, one of those approaches carries most of Ethereum's activity, and one of those products has already been switched off.

This is *Then / Now*, from The Bitcoin Podcast archive. Today: how rollups ate Ethereum.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers.

**[CHART: three tiles]**

**About 2,000 transactions per second.** That's what Adler estimated optimistic rollups could reach on Ethereum, for simple payments, with a few protocol changes.

**March 13th, 2024.** That's the day Ethereum shipped "blobs," a cheap new lane for rollup data. Rollup fees dropped by roughly 90 percent or more almost overnight. `[DATA: confirm fee drop range, L2Fees / growthepie]`

**July 1st, 2026.** That's the day Polygon shut down its zkEVM, the product our 2023 guest built. `[DATA: confirm date, Polygon forum]`

The thesis: Ethereum didn't scale by getting bigger. It scaled by turning itself into a court and a filing cabinet, and letting other chains do the work. That plan worked. The fight over *how* to prove the work was honest is still going, and it's a lot more interesting than "optimistic versus ZK."

---

## THEN: THE PLASMA HANGOVER (2:00–6:30)

**NARRATOR:**
To understand why rollups felt like a breakthrough, you need to know what came before. Around 2018, Ethereum's big scaling hope was something called Plasma: side chains that could post short summaries to Ethereum and let users escape if something went wrong.

The catch was the escape hatch. If a Plasma operator hid its data, everyone had to rush out at once, within about two weeks, by posting their own proofs on a main chain that was already full. Adler's verdict was blunt:

**[CLIP 2 | HIO #67 @ 13:32 | John Adler | ~10s]**
> "So Plasma MVP is a dead end. No one that knows what they're doing uses it anymore."

**NARRATOR:**
His fix was a change of attitude. A rollup posts *all* of its transaction data to Ethereum, not just a summary. Then anyone can rebuild the rollup's state from that data, and nobody can hide anything.

Here's an analogy. Picture a busy restaurant where the owner used to taste every single dish before it left the kitchen. That's a normal blockchain: every node re-runs every transaction. A rollup changes the rule. The kitchen cooks on its own, but it has to post every order slip on a public board. If anyone spots a bad dish, they can prove it from the slips, and the cook loses a deposit.

That's an **optimistic** rollup. Results are assumed honest unless someone proves fraud within a challenge window, usually about a week. A **ZK** rollup works differently: the kitchen hands over a mathematical receipt, a validity proof, that proves every dish was cooked correctly. Nobody has to wait for a challenge.

In late 2019, Adler argued the savings didn't come from the fancy math at all:

**[CLIP 3 | HIO #67 @ 20:10 | John Adler | ~10s]**
> "optimistic roll ups is kind of the first practical design that actually gives us this in the history of blockchain"

**NARRATOR:**
And he made a specific technical warning. If you want rollups to run full Ethereum smart contracts, don't try to check them by re-running Ethereum's virtual machine inside Ethereum:

**[CLIP 4 | HIO #67 @ 1:08:00 | John Adler | ~15s]**
> "It turns out that's a terrible idea because you can't easily verify EVM inside the EVM non-interactively."

**NARRATOR:**
The better route, he said, was the multi-round "interactive" approach the Arbitrum team was building, where two sides narrow a dispute down to a single step.

His biggest idea was about data. Ethereum charged rollups as if their data had to live forever in its most expensive storage. Adler said rollups only need the data to be *published*, not kept in the virtual machine. He had already written a proposal for a separate kind of transaction data that the EVM could never read:

**[CLIP 5 | HIO #67 @ 1:09:44 | John Adler | ~10s]**
> "using blockchains as a data availability layer is kind of a new design paradigm"

**NARRATOR:**
He was also clear-eyed about what keeps any of this safe in the end. The rollup's challenge window only works if Ethereum itself won't censor fraud proofs for a week:

**[CLIP 6 | HIO #67 @ 25:58 | John Adler | ~8s]**
> "this is how blockchains work they it's not governed by math it's governed by people socially"

---

## NOW: WHAT ACTUALLY HAPPENED (6:30–12:30)

**NARRATOR:**
Let's score the plan.

**Optimistic rollups shipped first, and won on usage.** Arbitrum One opened in August 2021. Optimism opened to everyone in December 2021. Coinbase launched Base, built on Optimism's code, in August 2023. `[DATA: confirm dates]` Today the biggest rollups by activity are optimistic ones. `[DATA: top 3 rollups by activity and value secured, L2BEAT, on production day]`

**[CHART: bars, rollup activity vs. Ethereum mainnet, transactions per day [DATA, growthepie or L2BEAT]]**

That's the "ate Ethereum" part. On a typical day now, rollups process many times more transactions than Ethereum's main chain. `[DATA: ratio, L2BEAT activity]`

**Adler's EVM warning came true.** Optimism's first design, the "OVM," tried to make a modified EVM checkable on Ethereum. It was hard to work with, and in June 2023 Optimism replaced it with the "Bedrock" upgrade. `[DATA: confirm Bedrock date]` Today both big optimistic rollups check disputes with interactive games over a tiny, simple machine, not the full EVM. Optimism's Cannon emulates a basic MIPS processor. Arbitrum's dispute system uses WebAssembly. That's close to exactly the route Adler recommended.

**The data idea became Ethereum's roadmap.** On March 13th, 2024, the Dencun upgrade shipped EIP-4844, nicknamed proto-danksharding. It added "blobs": data that rollups pay for separately, that the EVM can't read, and that nodes delete after about 18 days. `[DATA: confirm 4096 epochs ≈ 18 days]` That's Adler's 2019 "post data" idea, refined and renamed. Rollup fees fell from dollars to cents. Ethereum then raised the number of blobs per block in the Pectra upgrade in May 2025, and added PeerDAS, which lets nodes check blob data by sampling it, in the Fusaka upgrade in December 2025. `[DATA: confirm both dates and blob targets]`

Adler took the idea further himself. He co-founded LazyLedger, the data-only chain he mentioned on our show. It launched in October 2023 under a new name: Celestia. `[DATA: confirm]`

**Now the ZK side.** In November 2023, Jordi Baylina came on Hashing It Out to talk about Polygon's zkEVM. He was one of the white hats in the DAO rescue from our first episode. His explanation of ZK is the cleanest we've ever had:

**[CLIP 7 | HIO #151 @ 51:33 | Jordi Baylina | ~6s]**
> "You can verify a program without having to run it again."

**NARRATOR:**
And the trick that makes it scale is recursion. You prove a batch of transactions, then prove a batch of proofs, and so on, until one small proof covers a whole chain:

**[CLIP 8 | HIO #151 @ 19:03 | Jordi Baylina | ~4s]**
> "A proof of proof is a proof."

**NARRATOR:**
He set himself a clear target:

**[CLIP 9 | HIO #151 @ 39:52 | Jordi Baylina | ~10s]**
> "I will be happy when at least the network is 100 times more capacity and faster than Ethereum."

**NARRATOR:**
That target wasn't met by his product. In June 2025, Polygon announced it would sunset the zkEVM mainnet beta, and it shut down on July 1st, 2026. Baylina's team spun out on its own as a new project called ZisK. `[DATA: confirm dates and the ZisK spin-out, Polygon forum / Forklog]` Polygon had paid about 250 million dollars for Hermez, the team behind it, back in 2021. `[DATA: confirm]`

But here's the twist: ZK proving itself had a huge couple of years. Proving got so fast and cheap that teams started proving *Ethereum's own blocks* in close to real time, inside the 12-second slot. `[DATA: confirm "real-time proving" milestone, 2025, e.g. Succinct SP1 Hypercube]` The Ethereum Foundation has since made a ZK-proven Ethereum part of its plan. `[DATA: confirm EF announcement]` The product lost. The math won.

**NARRATOR:**
One more change is easy to miss, because it's about money, not technology. In 2019, Adler assumed rollups would pay Ethereum for the space their data takes up, and that this rent would be the main chain's reward for securing them. For a while, that's how it worked. Rollups were some of Ethereum's biggest fee payers.

Then blobs arrived, and the rent collapsed. Rollups got a cheap lane of their own, and they filled it for pennies. `[DATA: total blob fees paid per month, 2024 to 2026, Dune or ultrasound.money]` Users on rollups won. Holders of ether asked a harder question: if the activity and the fees move to the layer on top, what's left for the layer underneath? That argument ran through 2025, and it's part of why Ethereum's developers turned back to making the main chain itself faster. `[DATA: confirm L1 gas limit increases and dates]`

Think of a city that builds fast suburbs with cheap highways into town. The suburbs boom. The city's own shops get quieter. Nobody planned that. It's just what cheap roads do.

---

## MECHANISM: WHO WATCHES THE KITCHEN (12:30–17:00)

**NARRATOR:**
So which kind of rollup is safer? The honest answer is that the label tells you less than three other questions.

**[CHART: steps, "Three questions to ask any rollup": "Can you leave without permission?" → "Who can change the code?" → "Who can prove fraud or validity?"]**

**Question one: can you leave without anyone's permission?** Most rollups today have a single company, the sequencer, putting transactions in order. That's fine until it isn't. What matters is whether you can force your withdrawal through Ethereum if the sequencer ignores you.

**Question two: who can change the code?** Many rollups can be upgraded instantly by a small group with a multisig. If that's true, it doesn't matter how elegant the proof system is. The people with the keys can change the rules. The research group L2BEAT grades this with "stages." Stage 0 means training wheels are on. Stage 1 means a security council can still step in, but users have real protections. Stage 2 means the code is in charge. `[DATA: how many rollups are Stage 1 and Stage 2 today, L2BEAT]`

**Question three: who can actually check the work?** For years, the big optimistic rollups had fraud proofs that only approved parties could submit. That changed in 2024 and 2025. Optimism turned on permissionless fault proofs in June 2024, and Arbitrum switched on its BoLD dispute protocol in early 2025. `[DATA: confirm dates]` Adler's "anyone can submit a fraud proof" design took about five years to reach mainnet.

Now, the two styles really do differ in one way users feel: **withdrawals**. An optimistic rollup makes you wait out the challenge window, about seven days, to move funds back to Ethereum. Adler predicted that market makers would front you the money for a fee, and he was right. Fast bridges do exactly that today.

**[CLIP 10 | HIO #67 @ 48:36 | John Adler | ~8s]**
> "So you don't actually wait two weeks to accept a transaction. You can accept it immediately."

**NARRATOR:**
A ZK rollup can finalize as soon as its proof is checked on Ethereum. That's the main reason many people expect ZK proofs to win in the long run, even on rollups that started optimistic. `[DATA: name any optimistic rollup that has added ZK proofs, e.g. OP Succinct]`

Baylina made a point about risk on our show that's worth repeating, because it runs against intuition. People worry the cryptography will break. He said the bigger danger is ordinary bugs:

**[CLIP 11 | HIO #151 @ 46:26 | Jordi Baylina | ~10s]**
> "Probably it's still a much biggest risk that, for example, Poseidon hash function is broken."

**NARRATOR:**
In context, he means a smart contract bug or a missing constraint in a circuit is far more likely than a broken hash function. That has held up. The rollup incidents people remember were bugs, upgrades and outages, not broken math. `[DATA: cite one or two rollup incidents, e.g. sequencer outages, from L2BEAT or Rekt]`

**NARRATOR:**
There's a simple test you can run on any rollup yourself, and it follows straight from what Adler said in 2019. Ask what happens on the worst day.

Suppose the company running the rollup disappears overnight. Can you still get your money back to Ethereum, using only data that's already on the main chain? If yes, it's working the way Adler described. If you need the company's permission, or its servers, it's closer to a bank with a blockchain logo.

Then ask what happens if the code has a bug. Almost every rollup today keeps an emergency group that can pause or upgrade the system. That's a sensible seat belt for new software. It's also exactly the "governed by people socially" risk Adler named. The honest rollups publish who is in that group and how many signatures it takes. `[DATA: example security council sizes and thresholds, L2BEAT]`

A good way to hold both ideas: the math decides the normal days, and people still decide the emergencies. The whole project of the last few years has been shrinking the list of emergencies.

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Six calls, scored.

**[CHART: scorecard, six rows]**

**One. "Plasma MVP is a dead end."** Adler, 2019. Right. Plasma faded, and rollups replaced it on Ethereum's roadmap.

**Two. Optimistic rollups are the first practical design.** Right. They shipped first and still carry most of the activity.

**Three. Don't verify the EVM inside the EVM.** Right. The OVM was retired, and today's fault proofs run on small, simple machines through interactive games.

**Four. Use the chain as a data availability layer.** Right, and it's the biggest hit of the episode. Blobs are that idea, live since March 2024.

**Five. About 2,000 transactions per second.** `[DATA: combined rollup throughput, L2BEAT "UOPS"]` Score this one on production day.

**Six. "100 times more capacity than Ethereum."** Baylina, 2023. Wrong for the product, which shut down in 2026. Right about the technology, which now aims to prove Ethereum itself.

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from rollups?

The real breakthrough wasn't optimistic or ZK. It was the idea that a blockchain doesn't have to do the work. It only has to publish the evidence and settle the arguments. Ethereum became the court and the filing cabinet, and the work moved out.

What's left is the part Adler named in 2019: it's governed by people. Who holds the upgrade keys, who orders the transactions, and who gets to raise an objection. The math is getting faster every year. The governance is the part to watch.

Every fact in this episode is dated and sourced in the show notes, along with links to both archive interviews.

Next time on *Then / Now*: privacy. In 2017, a Bitcoin cryptographer told our network almost nobody used Zcash's privacy. We'll check how that changed, and who went to court over it.

**[OUTRO STING]**
