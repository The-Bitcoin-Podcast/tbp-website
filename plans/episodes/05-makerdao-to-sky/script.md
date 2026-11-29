# Episode 5: MakerDAO to Sky, The Stablecoin Machine

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source, and must be checked before recording.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft:** about 2,135 narration words, so it runs short; expand the Now and Mechanism sections or add spare clips.
**Archive sources:** HIO #47 *MakerDAO pt. 1, Nik Kunkel* (2019-05-30); HIO #48 *MakerDAO pt. 2, Nik Kunkel* (2019-06-05)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by. The transcript spells DAI as "die"; the clip matcher is fuzzy, so the quotes below use "DAI".
- `[CHART]`: on-screen graphic for the YouTube cut. In the audio-only cut, the narration already says the number aloud.
- `[DATA]`: a number to pull on production day from the source named, or an unverified claim. Never hard-code a live number.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | HIO #47 @ 51:15 | Nik Kunkel | ~10s]**
> "DAI holders are number one in the system, always, always, always, always."

**NARRATOR:**
May 2019. The head of backend services at MakerDAO is on Hashing It Out, explaining why a dollar made of code is safe. If anything goes wrong, he says, the people holding DAI get paid first.

Ten months later, ether lost about half its value in two days, and that promise got its first real test. Seven years later, the machine he described has a new name, a new token, and a balance sheet full of something nobody on that call expected: United States Treasury bills.

This is *Then / Now*, from The Bitcoin Podcast archive. Today: MakerDAO, and how it became Sky.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers for the next twenty minutes.

**[CHART: three tiles]**

**About 80 million DAI.** That's how much existed when this interview was recorded, by the guest's own count on the show. All of it was backed by one thing: ether.

**Zero DAI.** That's what some bidders paid for millions of dollars of ether during the crash of March 12th, 2020, which the community calls Black Thursday. About 8.3 million dollars of collateral went for nothing. `[DATA: confirm figure, Maker post-mortem]`

**Billions of USDS.** That's the new stablecoin that DAI is being upgraded into, after Maker rebranded as Sky in 2024. `[DATA: refresh USDS and DAI supply on production day, Sky dashboard or DefiLlama. Coverage in 2025 put USDS above $10B]`

The thesis of this episode: Maker set out to build a dollar that didn't need a bank. It worked, mostly. But every time the machine was tested, it moved a little closer to the system it was built to replace. That's not a failure story. It's the story of what it actually costs to keep a dollar at one dollar.

---

## THEN: MAY 2019 (2:00–6:30)

**NARRATOR:**
Here's what Maker was in 2019. You lock up ether in a smart contract. The contract lets you mint DAI against it, a token designed to be worth one dollar. To protect the system, you had to lock up at least 150 dollars of ether for every 100 DAI you minted.

Think of it like a pawn shop with no shopkeeper. You hand over something valuable, you walk out with cash, and you get your item back when you repay. Nik Kunkel put it this way:

**[CLIP 2 | HIO #47 @ 4:33 | Nik Kunkel | ~12s]**
> "it's not us giving it to them. It's basically we've enabled people to take out a loan from themselves."

**NARRATOR:**
If the price of ether falls too far, the pawn shop sells your item. In Maker, that's a liquidation. And if it falls so fast that the ether is worth less than the loan, someone has to cover the hole.

That someone was the holder of a second token, MKR. MKR holders voted on every setting in the system: which collateral to accept, how much you can borrow, and the interest rate, called the stability fee. In good times, fees were used to buy MKR and destroy it. In bad times, the system would print new MKR and sell it to cover the debt. Kunkel described MKR holders as the insurers:

**[CLIP 3 | HIO #47 @ 13:02 | Nik Kunkel | ~10s]**
> "In the end, what MKR holders are doing is they're providing, they're an insurance policy"

**NARRATOR:**
So who keeps DAI at a dollar? Mostly arbitrage. If DAI trades above a dollar, anyone can lock ether, mint DAI, and sell it. If it trades below, borrowers can buy cheap DAI to repay their loans. When that wasn't enough, governance pulled the one lever it had: the interest rate. In the spring of 2019, DAI was trading below the peg, so the rate kept going up.

**[CLIP 4 | HIO #47 @ 19:38 | Nik Kunkel | ~10s]**
> "when we launched, we had an interest rate of half a percent. Currently, we have an interest rate of 19 and a half percent."

**NARRATOR:**
That's a real-world lesson in one sentence. A decentralized dollar still has a central bank. It's just that the central bank is a weekly call of token holders.

The hosts pushed on the obvious worry. What happens in a flash crash? Kunkel said the next version would fix that. Instead of selling collateral at a fixed discount, the new system would run on-chain auctions.

**[CLIP 5 | HIO #47 @ 30:46 then 31:12 | Nik Kunkel | ~15s, two cuts]**
> "So this way, auctions are kind of a pure price discovery model."
> "But if you have auctions, then for every single auction, you theoretically have perfect price discovery."

**NARRATOR:**
Hold onto the word "theoretically."

The other promise was diversification. In 2019, DAI was backed only by ether. Multi-collateral DAI, due later that year, would add other tokens. One of the hosts liked that idea, because it meant DAI wouldn't depend on any single company. And he was scathing about the alternative, a stablecoin backed by dollars sitting in a bank:

**[CLIP 6 | HIO #47 @ 1:00:38 then 1:01:06 | host | ~15s, two cuts]**
> "they were talking about like locking up literal digital cash in their bank."
> "And I'm like, that just doesn't fly. It doesn't work."

**NARRATOR:**
Then he gave the most honest line of the episode:

**[CLIP 7 | HIO #47 @ 1:01:06 | host | ~8s]**
> "But I need to see it play out before I have too much faith"

---

## NOW: WHAT ACTUALLY HAPPENED (6:30–12:30)

**NARRATOR:**
So let's watch it play out.

**Multi-collateral DAI shipped.** It launched on November 18th, 2019, about six months after this interview. It brought the auction system, and a DAI Savings Rate, a way to earn interest just for holding DAI. `[DATA: confirm launch date]`

**Then came Black Thursday.** On March 12th, 2020, as COVID panic hit every market, ether fell from around 190 dollars to around 110 in roughly a day. `[DATA: confirm price range, CoinGecko history]` Liquidations piled up. And the Ethereum network itself was jammed. Gas prices spiked, and Maker's price oracles fell behind.

**[CHART: steps. "ETH crashes" → "network congested" → "few keepers can bid" → "auctions close with one bid of 0 DAI" → "~$8.3M of ETH lost, ~$4M+ bad debt"]**

Here's the part that matters for "perfect price discovery." An auction only discovers a price if people can show up to bid. On Black Thursday, most automated bidders, called keepers, failed or got priced out by gas. A few bidders noticed that nobody else was there, and won ether for bids of zero DAI. About 8.3 million dollars of collateral went for nothing, and the system was left with several million dollars of bad debt. `[DATA: bad debt figure varies by source, about $4M to $5.4M. Pick one and cite it]`

Vault owners lost their whole collateral, not just the usual penalty. Maker governance voted not to compensate them.

**Then the insurance paid out.** This is the part of the 2019 design that worked exactly as described. Maker ran a debt auction, printing new MKR and selling it for DAI to cover the hole. Investment firm Paradigm was reported to have bought most of it. `[DATA: confirm Paradigm share, The Block/crypto.news, March 2020]` MKR holders were diluted, and DAI holders were made whole. "DAI holders are number one." On that, Kunkel was right.

But Black Thursday taught a second lesson, and it changed Maker for good. During the panic, DAI didn't trade *below* a dollar. It traded *above*, because everyone needed DAI to repay their loans and there wasn't enough. So, days later, governance added a new kind of collateral to keep the peg: **USDC**, the dollar stablecoin issued by Circle and backed by cash in banks. `[DATA: confirm vote date, mid-March 2020]`

By the end of 2020 Maker had a tool called the Peg Stability Module, which swaps USDC for DAI one to one. It worked. It also meant that a large share of DAI was now, indirectly, the exact thing our host had dismissed: digital cash locked up in a bank. `[DATA: PSM launch date, Dec 2020]`

**Then the bank wobbled.** On March 10th, 2023, Silicon Valley Bank failed. Circle had about 3.3 billion dollars there. USDC briefly fell to around 88 cents, and DAI, because so much of it was backed by USDC, fell with it, to roughly 90 cents. `[DATA: confirm lows, CoinGecko history]` The decentralized dollar caught a cold from a California bank.

**Then Maker bought Treasuries.** If you're going to hold dollars, the thinking went, you might as well earn interest on them. From 2022 on, Maker voted to put hundreds of millions, and later billions, of dollars into short-term US government debt through legal structures in the traditional financial system. `[DATA: peak RWA allocation, makerburn.com or Steakhouse reports]` At points in 2023, a large chunk of the protocol's revenue came from these real-world assets. `[DATA: share of revenue]`

**[CHART: steps, "What backs the dollar": 2019 ETH only → 2020 adds USDC → 2022 adds Treasuries → 2024 becomes Sky]**

**And then Maker became Sky.** In August 2024, the project rebranded. DAI got an upgraded twin called USDS. MKR became SKY, at a rate of 24,000 SKY per MKR. Users can still convert between DAI and USDS one to one. `[DATA: confirm date and conversion rate, Sky announcement]` There's also a lending arm called Spark, and a plan called "Endgame" that splits the protocol into smaller units. `[DATA: summarize current Endgame status in one line, or cut]`

The world around it changed too. In July 2025 the United States passed the GENIUS Act, the first federal law for payment stablecoins, which requires full reserves in cash and short-term Treasuries for regulated issuers. `[DATA: confirm date, July 18, 2025, and that Sky's USDS sits outside its scope]` The bank-backed stablecoin that "doesn't fly" is now the model written into law. And Tether, the biggest of them, reported about 10 billion dollars of profit in the first nine months of 2025, mostly from the interest on its Treasuries. `[DATA: confirm, Tether Q3 2025 attestation]`

---

## MECHANISM: WHAT IT COSTS TO HOLD A PEG (12:30–17:00)

**NARRATOR:**
So why did a system designed to avoid banks end up holding bank money and government debt? Here's the mechanism, and it's simpler than it looks.

A stablecoin has to answer one question every second of every day: if someone wants to swap their token for a dollar, where does the dollar come from?

There are only three answers.

**[CHART: three tiles, "Three ways to back a dollar": crypto-backed / cash-backed / hybrid]**

**Answer one: from volatile collateral, with a cushion.** That's 2019 Maker. Every DAI was backed by at least a dollar and a half of ether. It's like crossing a frozen lake while carrying a lot of extra rope. You're probably fine. But when the ice cracks, you need people on the shore to pull, and on Black Thursday the people on the shore couldn't reach the rope.

**Answer two: from a real dollar in a real account.** That's USDC and Tether. It's simple, fast and deep. The cost is trust: the issuer can freeze your tokens, and the bank can fail.

**Answer three: some of each.** That's where Maker ended up. Ether and other crypto still back part of the supply. Stablecoins and real-world assets back much of the rest. `[DATA: current split, Sky dashboard]`

The forces pushing toward answer two are strong, and they come from users, not regulators.

First, **growth needs supply.** In 2019 the system had a debt ceiling of 100 million DAI for ether. You can only mint as much DAI as people are willing to lock up as collateral and pay interest on. Kunkel's own example shows it: to defend the peg, the rate went to 19 and a half percent, which is a great way to make people *stop* borrowing. A dollar backed by dollars can grow as fast as people bring dollars.

**[CLIP 8 | HIO #47 @ 23:49 | Nik Kunkel | ~8s]**
> "Currently for Ethereum, the debt ceiling is 100 million DAI."

**NARRATOR:**
Second, **crashes need buyers.** Black Thursday proved that a liquidation system is only as strong as the bidders who show up on the worst day. Maker rebuilt its auctions in 2021 as "Liquidations 2.0," using falling-price auctions so that a single zero bid can't win. `[DATA: confirm Liquidations 2.0 launch, April 2021]` But nothing makes a crash calmer than collateral that doesn't crash.

Third, **holders want yield.** Once Treasury bills paid four or five percent, a stablecoin backed by idle crypto couldn't compete with one backed by government debt. Maker raised its savings rate as high as 8 percent in August 2023 to attract deposits. `[DATA: confirm]` That money had to come from somewhere, and much of it came from Treasuries.

There's one more piece of the 2019 interview that held up well. Part two of the conversation was about engineering, and Kunkel made a claim worth checking:

**[CLIP 9 | HIO #48 @ 14:36 | Nik Kunkel | ~12s]**
> "even if Maker as an organization were to disappear, the system would completely work the same way that it works right now."

**NARRATOR:**
The contracts did keep running through every crisis. The core multi-collateral contracts were formally verified, as he said on the show, and the system never suffered a smart-contract exploit at its core. `[DATA: confirm no core-contract exploit, Rekt / DefiLlama hacks list]` The weak points were never in the code. They were in the network on Black Thursday, in a bank in March 2023, and in governance every week since. The contracts kept working. The dollar they produce depends on things outside them.

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Five calls from 2019, scored.

**[CHART: scorecard, five rows]**

**One. "DAI holders are number one in the system."** Kunkel, 2019. Right. After Black Thursday, MKR holders were diluted to cover the bad debt and DAI stayed redeemable. The people who lost were vault owners and MKR holders, exactly as designed.

**Two. "For every single auction, you theoretically have perfect price discovery."** Wrong, in the one moment it mattered. Auctions only work when bidders can get in, and on March 12th, 2020, they couldn't. Zero-DAI bids won millions of dollars of ether.

**Three. "MKR holders are an insurance policy."** Right. The insurance paid out, through new MKR, within days. Whether the premiums were priced right is another question.

**Four. Multi-collateral DAI won't depend on any single entity.** Mixed. It diversified, then leaned heavily on one company, Circle, and its banks. In March 2023 that dependence showed up as a dip to about 90 cents.

**Five. "Locking up literal digital cash in a bank… doesn't fly."** A host, 2019. Wrong, and it's the biggest miss on the board. Cash-and-Treasury stablecoins became the largest part of crypto, worth hundreds of billions of dollars `[DATA: total stablecoin market cap, DefiLlama]`, and the decentralized dollar he preferred ended up holding plenty of them.

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from Maker, seven years on?

A stablecoin is a promise to hand you a dollar whenever you ask. Maker tried to keep that promise using only code and collateral, and in calm markets it did. But every crisis asked the same question, "who's there on the worst day?", and each time the answer moved a little further toward cash, banks and government debt.

That's not proof the idea failed. It's proof of how hard the problem is. And our host's caution in 2019 turned out to be the right attitude, even where his prediction was wrong. He wanted to see it play out. It did, and it surprised everyone on the call.

Every fact in this episode is dated and sourced in the show notes, along with links to both parts of the original interview.

Next time on *Then / Now*: rollups. In 2019, one of the people who designed them told this show that zero-knowledge proofs weren't needed to scale Ethereum. We'll check who won.

**[OUTRO STING]**
