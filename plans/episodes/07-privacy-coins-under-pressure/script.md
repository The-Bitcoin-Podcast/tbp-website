# Episode 7: Privacy Coins Under Pressure

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source. Legal claims in this episode need extra care: say "charged," "convicted on," and "alleged" exactly as the sources do.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft (2):** about 2,097 narration words, roughly 14 to 17 minutes with clips. Add spare clips from the cut sheet to reach 20:00.
**Archive sources:** *Monero Monitor: Mimblewimble with Andrew Poelstra*, rebroadcast on TBP (2017-12-11); HIO #153 *Ameen Soleimani of Privacy Pools* (2023-11-29); HIO #166 *Railgun, Kieran Mesquita* (2024-06-12); TBP S02E08 *Hacks, Zcash, and Air Fryers* (2025-11-12)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic for the YouTube cut.
- `[DATA]`: a number to pull on production day, or an unverified claim.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | MM Poelstra @ 41:24 | Andrew Poelstra | ~15s]**
> "in practice, nobody uses shielded transactions. Only like one or two percent of all Zcash transactions are shielded"

**NARRATOR:**
December 2017. Andrew Poelstra, a Bitcoin cryptographer, explains on our network why Zcash's privacy, the strongest in crypto, barely mattered: almost nobody turned it on.

Eight years later, about a quarter of all Zcash sits in its private pool, the coin briefly passed 10 billion dollars in value, and the developers of a different privacy tool had been to court. `[DATA: refresh shielded share and price on production day]`

This is *Then / Now*, from The Bitcoin Podcast archive. Today: privacy coins under pressure.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers.

**[CHART: three tiles]**

**One to two percent.** The share of Zcash transactions that were shielded in late 2017, according to Poelstra on the show.

**About 4.5 million ZEC.** That's how much Zcash was held in shielded pools by late October 2025, roughly a quarter of the supply. `[DATA: refresh, zkp.baby / Zcash block explorer; sources range from 23% to 30%]`

**March 21st, 2025.** The day the US Treasury removed Tornado Cash from its sanctions list, two and a half years after adding it. `[DATA: confirm]`

The thesis: privacy in crypto has never been a math problem. The math has worked for years. It's a crowd problem and a permission problem. Privacy only works if lots of people use it, and lots of people only use it if they don't think it'll get them in trouble. Both of those changed, and not in the same direction.

---

## THEN: WEARING A MASK IN A FIELD (2:00–6:30)

**NARRATOR:**
Start with why a public blockchain isn't private. Bitcoin addresses don't have names on them, but every payment is public forever. Link one address to you, through an exchange or a single purchase, and anyone can follow the money in both directions.

Privacy coins fix this in different ways. Monero mixes each payment with decoys, using ring signatures, and hides amounts. Zcash uses zero-knowledge proofs: a shielded payment proves it's valid without revealing who sent it, who got it, or how much. Mimblewimble, the protocol Poelstra was there to explain, hides amounts and lets old transaction data be squeezed out of the chain entirely.

The problem in 2017 was that Zcash's privacy was optional and slow. Making a shielded transaction took minutes of computing, so exchanges and phones didn't bother. And Poelstra explained why that defeats the point:

**[CLIP 2 | MM Poelstra @ 41:51 | Andrew Poelstra | ~10s]**
> "Because if you want to be hidden, you need to hide in a crowd. You can't be the only person wearing a mask in the middle of a field."

**NARRATOR:**
That's the most important idea in this episode. Privacy is a team sport. Your anonymity set, the crowd you're hiding in, is everyone else using the same tool. A private payment that only five people use isn't private. It's a flare.

The host then pointed out Mimblewimble's selling point: a new node could catch up almost instantly, so privacy could run on a phone. And a new coin was about to try it:

**[CLIP 3 | MM Poelstra @ 1:07:20 | Andrew Poelstra | ~8s]**
> "And it does seem like they're going to be the first real-life instantiation of Mimblewimble"

**NARRATOR:**
That coin was Grin.

Now jump to Ethereum, where the crowd problem got solved in a way that caused a much bigger problem. Tornado Cash, launched in 2019, let anyone deposit ether into a pool and withdraw it later to a fresh address. The crowd grew big, and that included criminals. In 2022, North Korea's Lazarus Group stole about 620 million dollars from the Ronin bridge used by the game Axie Infinity, and moved part of it through Tornado Cash. `[DATA: confirm Ronin figure and Tornado share]` On August 8th, 2022, the US Treasury sanctioned the Tornado Cash smart contracts themselves.

In November 2023, Ameen Soleimani, one of the early builders around Tornado, came on Hashing It Out with a new idea called Privacy Pools. His summary was the best ten-word answer we've had:

**[CLIP 4 | HIO #153 @ 1:02:09 | Ameen Soleimani | ~5s]**
> "I'm not the bad guys. Here's proof."

**NARRATOR:**
The idea: you still deposit into a shared pool. But when you withdraw, you can attach a zero-knowledge proof that your deposit is *not* one of the known stolen ones, without revealing which deposit is yours. You keep your privacy, and you drop the criminals out of your crowd. He was frank about the cost:

**[CLIP 5 | HIO #153 @ 33:02 | Ameen Soleimani | ~5s]**
> "Will it weaken privacy? Yes, is the short answer to that."

**NARRATOR:**
And he was frank about why he was doing it. At the time, Tornado's developers were facing charges in two countries:

**[CLIP 6 | HIO #153 @ 56:25 | Ameen Soleimani | ~10s]**
> "Where Tornado gets sanctioned and Alexei and Roman Storm are both facing prison and Roman Semenov is on the sanctions list himself."

---

## NOW: WHAT ACTUALLY HAPPENED (6:30–12:30)

**NARRATOR:**
Let's take the threads one at a time.

**Grin wasn't first, and the crowd never came.** Grin's mainnet went live on January 15th, 2019. A rival Mimblewimble coin, Beam, had launched about two weeks earlier, on January 3rd. Neither became widely used. `[DATA: Grin and Beam market caps today, CoinGecko]` Mimblewimble's biggest deployment turned out to be inside Litecoin, as an optional extension called MWEB, activated in May 2022. `[DATA: confirm date; MWEB share of LTC supply]`

**Zcash found its crowd.** For years, the shielded share stayed small. Then the software got faster, wallets started shielding by default, and the network kept upgrading. By late October 2025, about 4.5 million ZEC were in shielded pools, and the price had risen about seven times in a few months. On November 7th, 2025, Zcash passed 10 billion dollars in market value, back in the top 20. `[DATA: confirm both, The Block 2025-10-29 and 2025-11-07; refresh price]`

**[CHART: bars, Zcash shielded share of supply: 2017 ~1–2% of transactions (Poelstra) / late 2025 ~23–30% of supply [DATA]]**

One caution about that chart: Poelstra's 2017 number counted *transactions*, while today's number counts *supply*. They're different measures. The direction is still clear.

Our own hosts noticed the rally as it happened, in November 2025, and they were skeptical:

**[CLIP 7 | TBP S02E08 @ 31:34 then 33:27 | TBP host | ~12s, two cuts]**
> "privacy to me gets interesting but also not interesting because i know it's like fake"
> "they always pump last"

**NARRATOR:**
Score that later. `[DATA: ZEC price on production day vs. Nov 2025]`

**Monero stayed private and got squeezed.** Major exchanges kept dropping it. Binance announced it was delisting Monero in February 2024. `[DATA: list others, e.g. Kraken in the EEA]` In August 2025, a mining pool called Qubic claimed it controlled most of Monero's hash rate and reorganized several blocks, a reminder that a small proof-of-work chain is easier to bully. `[DATA: confirm details and wording]` Monero developers are working on a big privacy upgrade, called FCMP++, that replaces the decoy system with a much larger anonymity set. `[DATA: status]`

**Tornado Cash: the sanctions fell.** In November 2024, a US federal appeals court, the Fifth Circuit, ruled that Treasury couldn't sanction Tornado's immutable smart contracts, because code nobody owns isn't "property" under the sanctions law. The case is Van Loon v. Treasury. On March 21st, 2025, Treasury removed the sanctions.

**But the developers still went to trial.** In the Netherlands, Alexey Pertsev was convicted of money laundering in May 2024 and sentenced to 64 months. `[DATA: appeal status]` In the United States, Roman Storm was tried in New York in the summer of 2025. In August, the jury convicted him on one count, conspiracy to operate an unlicensed money transmitting business, and could not reach a verdict on money laundering and sanctions charges. Prosecutors asked to try him again on those, and the retrial has been pushed to April 2027. `[DATA: confirm exact counts and the retrial date on production day]` Roman Semenov was also charged and has not been arrested. `[DATA: confirm]` Separately, the developers of the Bitcoin privacy wallet Samourai pleaded guilty in 2025. In November 2025, they were sentenced to five and four years in prison.

**Privacy Pools shipped.** On March 31st, 2025, a company called 0xbow launched Privacy Pools on Ethereum mainnet, with Vitalik Buterin among its first users. `[DATA: confirm; current deposits]` Railgun, the other tool from our archive, kept growing too. In 2024 its contributor gave us the shortest description yet:

**[CLIP 8 | HIO #166 @ 52:28 | Kieran Mesquita | ~5s]**
> "a protocol that adds a private address type to ethereum"

**NARRATOR:**
Railgun has its own version of Ameen's idea, called Private Proofs of Innocence, which checks new deposits against lists of known bad addresses. `[DATA: confirm feature name and launch]`

**NARRATOR:**
Step back and look at what those threads have in common. In every case, the cryptography held. Nobody broke Zcash's proofs. Nobody unmasked Monero's ring signatures at scale. `[DATA: confirm; note known tracing research and the 2024 Chainalysis Monero video leak]` Tornado Cash's contracts still run today exactly as written.

What moved was everything around the math. Exchanges decided what to list. Courts decided what counts as property. Prosecutors decided who to charge. And users decided whether privacy was worth the trouble.

It's a bit like a door lock. The lock on a privacy coin is very good. But whether you feel safe depends on the neighborhood: who else lives there, whether the shops will serve you, and whether owning that kind of lock makes you look suspicious. Since 2022, the fight has been about the neighborhood.

---

## MECHANISM: HOW TO PROVE YOU'RE NOT THE BAD GUY (12:30–17:00)

**NARRATOR:**
Let's open up the Privacy Pools idea, because it's the most important design change in crypto privacy since Zcash.

Picture a cloakroom at a big event. Everyone checks a coat and gets a numbered ticket. Later, you can pick up *a* coat of the same kind without anyone knowing which ticket was yours. That's a mixer.

Now suppose the police say: three of those coats were stolen. In the old design, every coat in the room is now suspect, including yours. That's what happened to Tornado Cash. The whole room was sanctioned.

**[CHART: steps, "Privacy Pools in four steps": "Deposit into a shared pool" → "An association set provider lists the deposits it considers clean" → "Withdraw with a ZK proof that yours is in the clean list" → "Nobody learns which deposit was yours"]**

Privacy Pools adds a list. A company called an association set provider checks deposits, usually waiting about a week while analytics firms trace where the money came from, and publishes the set it considers clean. When you withdraw, your proof says "my deposit is somewhere in this clean set." Not which one. Just that it's in there.

Ameen pointed out on the show why that changes the incentives. Without a tool like this, every honest user is forced to share a crowd with thieves:

**[CLIP 9 | HIO #153 @ 1:00:41 | Ameen Soleimani | ~8s]**
> "We're not speculating. The enemy is at the gates. They're here."

**NARRATOR:**
There are real trade-offs, and the hosts raised them at the time.

First, **the crowd shrinks.** Your proof covers the clean set, not the whole pool. If the clean set is small, you're easier to find.

Second, **someone holds the list.** If one provider decides who is "clean," that provider becomes a gatekeeper. Ameen's answer was to have many providers, so users and regulators in different countries can pick the list they trust.

Third, **the burden flips.** Critics worry that proving you're innocent becomes something everyone is expected to do, the opposite of how most legal systems are supposed to work.

That brings us back to Zcash, which took the other road: one big shielded pool, with privacy by default, and optional "viewing keys" if you choose to show your history to an auditor. Same goal, opposite starting point. One starts public and lets you hide. The other starts private and lets you show.

And the regulators haven't settled on either. The European Union's new anti-money-laundering rules are set to stop regulated crypto firms from handling anonymous accounts and privacy coins from July 2027. `[DATA: confirm AMLR article and date]` In the US, the Tornado ruling narrowed what Treasury can sanction, but the Storm conviction shows prosecutors can still go after the people who run the services. `[DATA: have a lawyer read this paragraph]`

**NARRATOR:**
Here's a way to picture why the size of the crowd matters so much, with real numbers.

Say you withdraw from a pool on a Tuesday. If ten people deposited that week, an observer has a one in ten chance of guessing which deposit was yours, before they even start looking at amounts and timing. If ten thousand people deposited, it's one in ten thousand. Privacy isn't a yes or no. It's those odds.

Now apply a clean list. If the list keeps nine thousand of those ten thousand deposits, you've barely lost anything. If a strict list keeps only fifty, you're back to a small room. So the design question for Privacy Pools isn't just "can we exclude criminals." It's "can we exclude them without shrinking the room." `[DATA: share of deposits approved by the main association set, 0xbow]`

The same logic explains Zcash's rally. Every coin that moves into the shielded pool makes everyone else in it harder to pick out. Poelstra's mask in a field is the one in ten case. A quarter of the supply is a stadium.

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Five calls, scored.

**[CHART: scorecard, five rows]**

**One. "Nobody uses shielded transactions."** Poelstra, 2017. True then. Not true now. About a quarter of Zcash's supply is shielded. A fact that aged out, not a bad call.

**Two. "You need to hide in a crowd."** Poelstra, 2017. Right, and it's the rule that explains everything since. Zcash grew its crowd. Grin never got one. Tornado's crowd included Lazarus, and that's what got it sanctioned.

**Three. Grin will be the first real Mimblewimble.** 2017. Wrong by about two weeks. Beam launched first, and neither caught on.

**Four. Proofs of innocence could keep privacy legal.** Ameen, 2023. Too early to call. Privacy Pools launched in 2025, and the sanctions it was designed around were lifted the same month. Whether regulators accept it is still open.

**Five. "Privacy is fake," and privacy coins "always pump last."** Our hosts, November 2025. `[DATA: score on production day from ZEC and XMR prices since Nov 12, 2025]`

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from crypto privacy?

The cryptography was ready years ago. What decides whether privacy works is the crowd, and what decides the crowd is whether ordinary people think using it is safe. In 2017, almost nobody shielded their Zcash because it was slow. By 2022, people avoided Tornado because it was sanctioned. By 2025, a quarter of Zcash was shielded, and the industry's best new idea was a way to stay private while proving you're not a criminal.

Poelstra said it in one line: you can't be the only person wearing a mask in a field. The question for the next few years is whether wearing the mask stays legal.

Every fact in this episode is dated and sourced in the show notes, along with links to the four archive episodes we quoted.

Next time on *Then / Now*: MEV, the invisible tax. Every time you swap a token, someone may be paying to get in line ahead of you. We'll show you who.

**[OUTRO STING]**
