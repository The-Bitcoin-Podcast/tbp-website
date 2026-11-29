# Episode 6: Rollups Ate Ethereum

**Status:** draft 1 (2026-11-29). Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-29, 16:00–18:00 UTC.
**Shape:** a title fight between two rollup designs, optimistic and zero-knowledge, scored round by round on the ten-point system by a ringside commentator. Each round is one question: what each corner claimed on the show, the evidence since, a scored verdict. The archive guests speak for their own corners. The final card is a draw, and says so.
**Target runtime:** about 18 and a half minutes (2,354 narration words plus about 3:05 of archive clips)
**Archive sources:** Hashing It Out #67 *Optimistic Rollups – John Adler* (released 2019-11-21; the archive page carries a later catalogue date); HIO #151 *Jordi Baylina of Polygon zkEVM* (2023-11-08); HIO #89 *Optimism – Karl Floersch* (2020). Quoted in narration only: HIO *Ethereum Founder Vitalik Buterin* (2020) and HIO #105 *Optimism* (2021-07-08).

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull again on production day from the source named.

---

## Tale of the Tape (0:00–3:15)

**NARRATOR:**
**[BROLL: fight-film — film: Leonard–Cushing fight, 1894]**
Good evening from ringside. Tonight's bout was seven years in the making, and it was fought for one prize: the right to carry Ethereum's traffic.
The rules first. A rollup runs transactions somewhere cheaper, then posts the data back to Ethereum, where anyone can check the work. The whole fight is over how that work gets checked.
**[BROLL: red-corner — quote]**
In the red corner, the optimistic rollup. It assumes every batch is honest, and gives the world a window of days to prove otherwise, with what's called a fraud proof.
**[BROLL: blue-corner — quote]**
In the blue corner, the zero-knowledge rollup, ZK for short. It takes nobody's word. Every batch arrives with a piece of mathematics, a validity proof, showing the work was done right.

**[BROLL: hio67-page — archival: the Hashing It Out #67 episode page]**
Both corners made their case on Hashing It Out, the engineering show on The Bitcoin Podcast Network. The red corner went first. In November 2019, host Corey Petty sat down with John Adler, then a researcher at ConsenSys.
**[BROLL: adler-post — archival: ethresear.ch, "Minimal Viable Merged Consensus", June 15, 2019]**
That June, Adler had posted a design on the Ethereum research forum under the title "Minimal Viable Merged Consensus." By the end of that summer it had the name that stuck: the optimistic rollup. He told the show what it was for, and what he made of the other corner:

**[CLIP 1 | HIO67 @ 20:39 then 28:11 | John Adler | ~38s, two cuts]**
> "What we want is something that's scalable, trust minimized, so close to trustless, or that has a trust minimized two-way peg and permissionless. We want all three of these properties. and optimistic raw ups is kind of the first practical uh design that actually gives us this in the history of blockchain"
> "The assumption was always we need to use ZK proofs. We need to use this exotic new crypto magic that no one really knows how it works. It has a bunch of weird assumptions. It requires a trusted setup. It requires extremely expensive computers to generate proofs, etc., etc."

**NARRATOR:**
**[BROLL: hio151-page — archival: the Hashing It Out #151 episode page]**
The blue corner waited four years for its turn. In November 2023, the guest was Jordi Baylina, who led the team behind Polygon zkEVM, a ZK rollup then seven months old.
Baylina wrote Circom, one of the standard tools for building these proofs. Here is his corner's case, in his own words:

**[CLIP 2 | HIO151 @ 15:19 | Jordi Baylina | ~35s]**
> "if I run the program and I give you the result and you want to check that this result is valid, the only way you have to do it right now is run the program again. But with this validity proof or generating this zero-knowledge proof, the days I can run the program and I can generate this proof and then you don't have to run the program again. You just need to validate this proof. Maybe running a program can take a week and verifying this proof may take you some few milliseconds."

**NARRATOR:**
**[BROLL: brand-bell — headline]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. Seven rounds tonight. Each round is one question with an answer on the record.
**[BROLL: ten-point — quote]**
We score it the way boxing does. Ten points to the corner that takes the round, nine to the corner that drops it, and ten apiece when nobody earns it.

**[STING]**

---

## Round 1: First Bell (3:15–4:40)

**NARRATOR:**
Round one. Who actually got into the ring first?
**[BROLL: r1-claim — quote]**
Adler called his design the first practical one. On paper, he had a case. In practice, the blue corner climbed through the ropes before him.
**[BROLL: loopring — headline]**
In December 2019, within weeks of that interview, the exchange protocol Loopring went live on Ethereum, checked by ZK proofs. On June 18th, 2020, Matter Labs launched zkSync. It could move tokens, and little else.
**[BROLL: vitalik-two — quote]**
That year Ethereum's co-founder, Vitalik Buterin, came on the show with the count: "ZK roll-ups, huge progress. We have two of them on mainnet."
**[BROLL: fuel-v1 — archival: ETHBEAT, Fuel v1 project page]**
The first optimistic rollup arrived on December 31st, 2020. It was called Fuel, and it came from Adler's own camp. It, too, was built for payments.

**[CHART: steps, who reached Ethereum mainnet first]**

But payments were the undercard. The title was smart contracts, the programs that run exchanges and lending markets.
**[BROLL: contracts-prize — quote]**
Buterin had said it in the same breath: optimistic rollups "can support full smart contracts."
**[BROLL: optimistic-evm — headline]**
They got there. Optimism soft-launched in January 2021. Arbitrum One opened to everyone on August 31st of that year.
**[BROLL: zkevm-week — headline]**
The ZK corner needed until March 2023. ZKsync Era opened on the 24th. Polygon zkEVM, Baylina's chain, opened on the 27th, with Buterin sending the first transaction. That is nearly nineteen months behind Arbitrum.
**[BROLL: r1-score — stat]**
ZK was first through the ropes. Optimistic was first at the weight that mattered. Round one is even: ten, ten.

---

## Round 2: Show Me the Proof (4:40–6:55)

**NARRATOR:**
Round two. Are the proofs actually live, and can anyone throw one?
**[BROLL: r2-setup — quote]**
Start with a warning Adler gave in 2019. The obvious way to build an optimistic rollup, he said, was to rerun Ethereum's own engine, the EVM, inside a fraud proof on Ethereum. He did not rate it:

**[CLIP 3 | HIO67 @ 68:26 | John Adler | ~23s]**
> "It turns out that's a terrible idea because you can't easily verify EVM inside the EVM non-interactively. You can't do a fraud proof of EVM inside the EVM. It's way too expensive. You have to make a whole bunch of changes to the point that it's no longer even the same solidity. It's no longer anything. I don't know if there's any groups crazy out there that are trying to do this. Hopefully not."

**NARRATOR:**
**[BROLL: ovm-attempt — quote]**
One group was. In 2020, Optimism's Karl Floersch described that very design on the same show, a fraud proof that executes a full EVM step on layer one.
**[BROLL: ovm-removed — headline]**
In November 2021, Optimism tore it out. Floersch later told CoinDesk, "We made a fatal error."
**[BROLL: no-proofs — stat]**
For the next two years and seven months, the chain with "optimism" in its name had no fraud proofs at all. Its users were trusting the operator.
**[BROLL: op-fault-proofs — archival: Optimism blog, "Permissionless Fault Proofs and Stage 1 Arrive to the OP Stack", June 10, 2024]**
Proofs that anyone could use went live on June 10th, 2024. Two months later they were switched off for twenty-six days, after audits found bugs.
**[BROLL: arbitrum-bold — archival: Arbitrum docs, "A gentle introduction: BoLD"]**
Arbitrum had taken the route Adler said would work, a back-and-forth challenge game, and its proofs did run. But only an approved list of validators could use them, until an upgrade called BoLD, in February 2025.

**[BROLL: zk-always — quote]**
The blue corner never had that gap. A ZK rollup cannot post a batch without a proof. No proof, no batch, from the first day.
**[BROLL: zk-keys — quote]**
It has a soft spot of its own: who holds the keys to change the verifier. The rating site ETHBEAT, known until this month as L2BEAT, grades rollups from Stage 0 to Stage 2. As we record, twelve of the fourteen ZK rollups it lists sit at Stage 0. `[DATA: ETHBEAT summary API, 2026-11-29: ZK rollups 12 Stage 0, 1 Stage 1, 1 Stage 2; optimistic 2 / 5 / 2]`
**[BROLL: zksync-pause — headline]**
And on July 30th, 2025, ZKsync Era paused its own proof system by hand, over a vulnerability.
**[BROLL: r2-score — stat]**
Still, one corner's proofs were real while the other's were a promise. Round two to ZK: ten, nine.

---

## Round 3: The Price of a Punch (6:55–9:25)

**NARRATOR:**
Round three. What does a transaction cost, and how many fit?
**[BROLL: r3-setup — quote]**
A rollup's biggest bill is rent: the price of parking its data on Ethereum. In 2019, Adler told the show he had a fix on file.

**[CLIP 4 | HIO67 @ 71:05 | John Adler | ~19s]**
> "The first one is EIP 2242, which introduces a new field in the transaction, which I call post data, name subject to change. I'm not great at naming things, but it's essentially for data that's posted on chain for these kind of, you know, roll-up type schemes. And the post data is not accessible to the EVM."

**NARRATOR:**
**[BROLL: eip2242-code — archival: EIP-2242, "Transaction Postdata", the specification]**
EIP-2242 is still on the books: created August 16th, 2019, status "Stagnant." It was never adopted. With it, Adler said, payments could reach about 2,000 transactions a second.
**[BROLL: eip4844-page — archival: EIP-4844, "Shard Blob Transactions"]**
The idea won anyway, under a better name. EIP-4844, written in 2022 by Buterin and six co-authors, gave rollups "blobs": data Ethereum stores but never executes. In November 2023 it was still four months away, and Baylina knew what his corner was waiting on:

**[CLIP 5 | HIO151 @ 40:20 | Jordi Baylina | ~18s]**
> "i will be happy when at least the the network is 100 times more capacity and faster than Ethereum. That's the goal of this overall project. And it requires some pieces. Some of the pieces depends on us. Some of the pieces depends, for example, in Ethereum."

**NARRATOR:**
**[BROLL: dencun — headline]**
He named the piece: EIP-4844. It shipped on March 13th, 2024, in an upgrade called Dencun.
**[BROLL: fee-drop — thennow]**
On Base, an optimistic rollup, the median fee fell overnight from about 50 cents to about a tenth of a cent, on The Block's reading of Dune data. On Starknet, a ZK rollup, the average swap went from more than 6 dollars 80 to 4 cents. Both corners, same day.
**[BROLL: activity-page — archival: ETHBEAT, activity, as we record]**
Now capacity. On the day Adler's interview came out, Ethereum handled about nine transactions a second. As we record, Ethereum itself averages about 23, and Base alone about 102. `[DATA: ETHBEAT activity API, 30 days to 2026-11-28: Ethereum 22.6 tx/s, Base 102.5 tx/s; Ethereum 2019-11-21: 762,896 tx]`
**[BROLL: lighter — stat]**
And Baylina's hundred times? One ZK rollup is close. Lighter, built to run a single trading exchange, averages about 2,100 operations a second, some ninety times Ethereum. `[DATA: ETHBEAT, same window: Lighter 2,103/s]`
**[BROLL: zkevm-day — thennow]**
It was not his. On the day he spoke, Polygon zkEVM carried about 59,000 transactions. Ethereum carried more than a million.
**[BROLL: r3-score — stat]**
Both corners got cheap through the same door, and neither built it. Round three is even: ten, ten.

---

## Round 4: The Long Count (9:25–11:10)

**NARRATOR:**
Round four. How long until you can take your money home?
**[BROLL: week-formula — quote]**
This is the optimistic corner's glass jaw, and it never hid it. The challenge window is the wait. Adler used two weeks as his example. In 2020, Floersch told the show the period "is like a week," and gave the arithmetic: Ethereum had once been jammed for three days, so double it, and add one.
**[BROLL: clocks-now — thennow]**
That sum still runs the clock. As we record, a withdrawal from Arbitrum One waits out a challenge period of six days and eight hours. OP Mainnet takes seven days, in two halves. `[DATA: ETHBEAT project pages, 2026-11-29]`
**[BROLL: zk-clock — stat]**
The ZK corner has no window to wait out. ZKsync Era adds a safety delay of about a day. Mantle runs twelve hours.
But Adler had told the show the wait would not matter, because somebody would sell you a way around it:

**[CLIP 6 | HIO67 @ 49:05 | John Adler | ~28s]**
> "And if you want instant withdrawals because you don't want to wait two weeks to withdraw your coins, you can actually just use atomic swaps with liquidity providers. So someone, say, on the main chain can provide liquidity and will atomic swap you out of the sidechain. So they essentially now have funds on the sidechain. You have funds on the main chain. They charge a little fee for this liquidity. And they don't mind waiting two weeks to withdraw a bunch of the money."

**NARRATOR:**
**[BROLL: fast-bridges — quote]**
That business exists. Bridges such as Across pay you out of their own pocket, by their own account in a minute or two, then sit through the window themselves and keep a fee.
**[BROLL: r4-score — stat]**
So score the clock for ZK: ten, nine. And give the red corner its due. The workaround Adler described in 2019 is now a standard way out of an optimistic rollup.

---

## Round 5: Who Rings the Bell (11:10–12:50)

**NARRATOR:**
Round five. Who is actually running these things?
Adler's whole reason for leaving the older designs behind was a single word.

**[CLIP 7 | HIO67 @ 3:10 | John Adler | ~15s]**
> "people were saying, okay, we can have a system that can't steal your funds, but it's permissioned. And that's the trade-off we make. And I didn't find that trade-off acceptable. I wanted something that was both permissionless and trustless and scalable."

**NARRATOR:**
**[BROLL: sequencer-2021 — quote]**
Permissionless. Anyone can produce the next block. Now listen to what the Optimism team told the same show in July 2021. Transactions go to a machine called the sequencer, "which is currently run by Optimism." And then: "you only have one sequencer at a time."
**[BROLL: base-page — archival: ETHBEAT, Base project page]**
Five years on, "currently" is still current. ETHBEAT's page for Base, the biggest rollup there is, describes a "single Sequencer actor." Coinbase, which built Base, runs it.
**[BROLL: base-outage — headline]**
On August 5th, 2025, that one sequencer fell behind, the handoff to a backup failed, and Base produced no blocks for thirty-three minutes.
**[BROLL: zk-same — quote]**
The ZK corner cannot gloat. ZKsync Era's operators are permissioned too. And in March 2024, a bug stalled Baylina's own Polygon zkEVM for thirteen hours.
**[BROLL: escape-hatch — quote]**
In fairness to both, there is a fire exit. On the big rollups, if the sequencer ignores you, you can push a transaction through Ethereum itself. It can take from twelve hours to a day.
**[BROLL: stage-two — stat]**
And the top grade? As we record, ETHBEAT rates three rollups at Stage 2, the level where the training wheels are off. Together they hold about 85,000 dollars. `[DATA: ETHBEAT summary API, 2026-11-29: Aztec v6 $83.8K, Cartesi honeypot $1.0K, Facet $0.1K]`
**[BROLL: r5-score — stat]**
Both corners promised a ring anyone could step into. Neither delivered one. The referee takes a point from each: nine, nine.

---

## Round 6: The Gate (12:50–14:25)

**NARRATOR:**
Round six. Where did the money go?
**[BROLL: ethbeat-summary — archival: ETHBEAT (formerly L2BEAT), value secured, as we record]**
This one is not close. As we record, ETHBEAT counts 24.3 billion dollars secured by optimistic rollups. ZK rollups hold 2.6 billion. `[DATA: ETHBEAT summary API, 2026-11-29 16:00 UTC: optimistic rollups $24.32B, ZK rollups $2.60B]`

**[CHART: compare, value secured, optimistic vs ZK]**

Base holds 13.7 billion on its own. Arbitrum One, the design Adler tipped in 2019, holds about 8.4 billion.
**[BROLL: mantle — quote]**
The biggest chain on the ZK side is Mantle, at about 950 million. It runs on software built for optimistic rollups, and switched to validity proofs in September 2025. Remember that. It matters at the final bell.

**[BROLL: hermez-deal — headline]**
Now, the corners' own gyms. In August 2021, Polygon bought Baylina's team, Hermez, in a deal worth about 250 million dollars.
**[BROLL: zkevm-peak — thennow]**
Their chain, Polygon zkEVM, peaked at about 185 million dollars in March 2024. That same day, Arbitrum One held more than 19 billion.
**[BROLL: sunset-post — archival: Polygon forum, "Sunsetting Polygon zkEVM Mainnet Beta in 2026", June 11, 2025]**
On June 11th, 2025, Polygon Labs announced it would shut the chain down. "We own that we fell short in several ways," the post said. A week later, Baylina left with seven developers to build a new prover, called ZisK.
**[BROLL: zkevm-notice — archival: polygon.technology, the zkEVM sunset notice]**
In July 2026, the sequencer was switched off. About seven and a half million dollars is still inside, and owners have until the end of 2027 to claim it. `[DATA: ETHBEAT TVS API, 2026-11-29: Polygon zkEVM $7.47M]`
**[BROLL: fuel-now — quote]**
The red corner's gym is quiet too. Fuel's current network holds about 14 million dollars, and ETHBEAT no longer files it under rollups. Adler's other project from that 2019 interview, a data chain then called LazyLedger, launched in 2023 as Celestia.
**[BROLL: r6-score — stat]**
On the gate, nine dollars to one is a knockdown. Round six to the optimistic corner: ten, eight.

---

## Round 7: The House's Cut (14:25–16:15)

**NARRATOR:**
Round seven is scored differently, because it is not one corner against the other.
**[BROLL: r7-setup — quote]**
It is both of them against the house. What did rollups do to Ethereum's own takings? In 2020, with not one general-purpose rollup live, Karl Floersch put the question on the show himself:

**[CLIP 8 | HIO89 @ 50:36 | Karl Floersch | ~20s]**
> "if we're all using roll-ups which it seems very possible that you know ethereum becomes just you know a hub for many different roll-ups and plasmas and whatnot, how are we going to be confident that the L1 miners are actually making enough money? So this is like, you know, a crazy, you know, question and who knows?"

**NARRATOR:**
**[CHART: bars, Ethereum transaction fees by year]**

Here is who knows. By DefiLlama's count, Ethereum's users paid 9.9 billion dollars in transaction fees in 2021, and about 2.5 billion in 2024. In 2025, 523 million. This year, with a month to go, 158 million. `[DATA: DefiLlama fees API, Ethereum, to 2026-11-28]`
**[BROLL: month-compare — thennow]**
In March 2024, the month blobs arrived, the main chain took in 605 million dollars. Over the last thirty days it took in 13.6 million. Base alone collected 2.9 million from its own users. `[DATA: DefiLlama, 30 days to 2026-11-28]`
**[BROLL: gas-limit — thennow]**
In fairness to the fighters, the house also cut its own prices. In 2025, Ethereum doubled the room in its blocks, from 30 million gas to 60 million.
**[BROLL: gwei — stat]**
As we record, the base fee sits near five hundredths of a gwei, and a plain transfer on the main chain costs a fraction of a cent. `[DATA: Ethereum RPC, 7,168 blocks to 26,522,550: median base fee 0.046 gwei; gas limit 60M; ETH $1,660]`
**[BROLL: overfunded — quote]**
Floersch had a view on that in 2020, too. Security, he said, was "massively overfunded," and one day it "might be underfunded."
No points this round. Both fighters won it, and the house is still counting what that cost.

---

## The Cards (16:15–18:30)

**NARRATOR:**
**[BROLL: ring-film — film: Corbett and Courtney Before the Kinetograph, 1894]**
To the cards. Six scored rounds.

**[CHART: tiles, the final card]**

Fifty-seven for the optimistic rollup. Fifty-seven for the zero-knowledge rollup. A draw.
**[BROLL: three-judges — quote]**
And an honest one. Ask a judge who scores security, and ZK won: its proofs were live from the first bell, and its clock is shorter. Ask a judge who scores the gate, and optimistic won by nine to one. In boxing they call that a split draw.

**[BROLL: base-azul — archival: Base docs, the Azul proof system]**
But watch what the fighters did next. On May 26th, 2026, Base changed how it settles disputes. Every claim about its state is now backed by secure hardware, a zero-knowledge proof, or both. When both agree, the wait drops to one day.
**[BROLL: zk-fraud — quote]**
ETHBEAT still files Base as an optimistic rollup. Under "state validation," it now reads: fraud proofs, ZK. The red corner is wearing the blue corner's gloves. Mantle went the whole way.
**[BROLL: ef-proving — archival: Ethereum Foundation blog, "Shipping an L1 zkEVM #2", December 18, 2025]**
And those "extremely expensive computers"? In December 2025, the Ethereum Foundation reported that proving a full Ethereum block had fallen from sixteen minutes to sixteen seconds, and that ninety-nine percent of blocks could be proved in under ten. Its plan is to bring those proofs to Ethereum itself.
**[BROLL: vitalik-2026 — quote]**
Which leaves the promoter. On February 3rd, 2026, Vitalik Buterin wrote: "the original vision of L2s and their role in Ethereum no longer makes sense, and we need a new path." Rollups, he argued, had decentralized far more slowly than hoped, while the main chain scaled.
**[BROLL: adler-right — quote]**
So, the corner men. John Adler's corner did ship general-purpose contracts first. He was right about the interactive proof, and right about the market in fast exits. The permissionless ring he wanted has not been built.
**[BROLL: baylina-right — quote]**
Jordi Baylina was right that a proof you can check in milliseconds would change what a blockchain is. It is changing Ethereum's own roadmap. It did not save his chain.
**[BROLL: ate — headline]**
Rollups ate Ethereum's traffic, and its fee income fell with it. Seven years after the first bell, Ethereum wants some of that back.

Every date and figure on tonight's card is sourced below this video, next to the archive episodes themselves. None of it is investment advice.
**[BROLL: next-bout — headline]**
Next time, a different kind of fight: privacy coins under pressure.

**[OUTRO STING]**
