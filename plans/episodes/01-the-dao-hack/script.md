# Episode 1: The DAO Hack, 10 Years On

**Status:** draft 3 (storytelling pass, 2026-11-20), for approval. Same facts as draft 2, fact-checked 2026-11-16: every claim, number and date below is one of the 32 in `fact-check-and-show-notes.md`; nothing new was added. `[DATA]` refreshed 2026-11-20.
**Target runtime:** about 21:00 at the slower pace (about 2,700 narration words plus about 3:30 of archive clips)
**Archive sources:** TBP68 *Deconstructing TheDAO Attack* (2016-06-27); HIO #92 *DefiSafety, Rex Hygate* (2020-09-19); TBP #274 *Mmm DAO DAO* (2019-09-19)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by. Unchanged from draft 2.
- `[CHART]`: on-screen graphic for the YouTube cut. Unchanged from draft 2.
- `[BROLL: id]`: new. Visuals under the next narration sentences, defined in `episode.yaml` under `broll`. *Archival* = a real 2016 artefact (screenshot or public-domain film); *stock* = free stock footage.
- `[DATA]`: a number to pull on production day from the source named.

---

## COLD OPEN (0:00–0:45)

**[CLIP 1 | TBP68 @ 27:54 | Emin Gün Sirer | ~15s]**
> "…it's much more like writing code for a nuclear power reactor than it is like writing code for Node.js."

**NARRATOR:**
**[BROLL: tbp68-page — archival: the TBP68 episode page, "Deconstructing TheDAO Attack", June 2016]**
That's Emin Gün Sirer. A Cornell computer scientist. And when he said that, on The Bitcoin Podcast in June 2016, he wasn't making a point about programming. He was describing a crime scene.

**[BROLL: reddit-drained — page]**
Ten days earlier, the biggest experiment in Ethereum's short life had lost a third of its money. Not to a broken blockchain. To one bug.

**[BROLL: tapes — video]**
So we went back to the tapes. Ten years later, what did he get right? What did the hosts get wrong? And why is the same bug still taking money from people in 2026?

This is *TBP's: Then to Now*, from The Bitcoin Podcast archive. Today: the DAO hack.

**[STING]**

---

## THE BRIEF (0:45–2:15)

**NARRATOR:**
Before the story, three numbers. Keep them in your head. They'll come back.

**[CHART: three tiles]**

**About 12 million ether.** That's what the DAO raised in its crowdsale, which ran from April 30th to May 28th, 2016.
**[BROLL: n-150m — v10 stat]**
The SEC later valued it at roughly 150 million dollars at the time. And it was roughly 15 percent of all the ether that existed.

**[BROLL: n-36m — v10 stat]**
**About 3.6 million ether.** That's what the attacker drained, starting June 17th, 2016. In the SEC's own words, a third of everything raised.

**[BROLL: n-fork — v10 headline]**
**Block 1,920,000.** That's where, on July 20th, 2016, Ethereum hard forked to reverse the damage. And split in two. Both chains still exist today.

**[BROLL: twist — v10 quote]**
Here's the twist this whole episode turns on. The blockchain didn't fail. The chain worked perfectly. What failed was a *contract*, and the *process* around it.
**[BROLL: pattern — v10 quote]**
Hold on to that, because every major DeFi failure since has followed the same pattern. The chain works. The code on top of it breaks.

---

## THEN: JUNE 2016 (2:15–7:15)

**NARRATOR:**
**[BROLL: dao-vault — 3D: ether from thousands of wallets pouring into one contract]**
To understand the panic, you have to understand the dream.

Picture a venture fund with no managers. You send ether to a smart contract, and you get DAO tokens back.
**[BROLL: fed-vault — v10 video]**
The token holders vote on which projects to fund, and the contract pays out on its own.
**[BROLL: no-board — v10 quote]**
No board. No custodian. No off switch. Even Slock.it, the company that wrote most of the code, would have to pitch for money like everyone else.
**[BROLL: code-is-law — v10 quote]**
It was the purest form of an idea people were calling "code is law."

Three years later, on this show, the hosts put it this way:

**[CLIP 2 | TBP #274 @ 8:29 | host | ~12s]**
> "And it had this really, really strong branding at the time, which is code is law, right?"

**NARRATOR:**
**[BROLL: crowd-money — stock: a crowd, fast-moving city at night]**
And the money poured in. More than eleven thousand investors bought in. By the end of the sale, it was being called the largest crowdfunding in history.
**[BROLL: n-200m — v10 stat]**
In the archive, our 2016 guest put the raise at more than 200 million dollars. That's fair as a peak figure.
**[BROLL: n-2150 — v10 stat]**
On June 17th, ether hit about 21 dollars and 50 cents, which made the DAO's holdings worth roughly a quarter of a billion dollars on paper.

**[BROLL: found-hole — v10 headline]**
That same day, June 17th, someone found the hole.

**[BROLL: dao-drain — 3D: the reentrancy loop, ether out over the top, the call back in underneath]**

Here's how it worked. The DAO let unhappy investors leave through a function called "split." It sent your ether out to a new child DAO, and *then* updated your balance. That order is the whole bug. The attacker wrote a contract that, the moment it received ether, called split again. Before the DAO had written down that it had already paid.
**[BROLL: reentry — v10 quote]**
Withdraw. Re-enter. Withdraw again. It's called **reentrancy**, and it's the most famous bug in smart contract history.

**[BROLL: dao-contract — archival: the DAO contract on Etherscan, 0xbb9b…9413]**
The stolen ether landed in the attacker's own child DAO. And then something strange happened: it got stuck.
**[BROLL: critical-update — page]**
Under the DAO's own rules, those funds couldn't be moved for 27 days. That window is the only reason a rescue was possible at all.
**[BROLL: hourglass — video]**
The clock was running. But the DAO was autonomous, so nobody could simply stop it. Sirer, on our show, didn't hold back about that design choice:

**[CLIP 3 | TBP68 @ 22:16 | Emin Gün Sirer | ~15s]**
> "Well, there were absolutely no escape hatches built into this particular construct. In fact, it was probably engineered to not have any escape hatches."

**NARRATOR:**
And he put the blame exactly where most security researchers would put it today.
**[BROLL: blame — v10 quote]**
Not on Ethereum's virtual machine. On the tooling, and the people around it.

**[CLIP 4 | TBP68 @ 25:02 then 27:00 | Emin Gün Sirer | ~25s, two cuts]**
> "The EVM is blameless in all of this. There is no EVM bug that was affected in this hack…"
> "And there is some blame to be levied against solidity in the sense that there was this problem about calls to external contracts. And we just, you know, we knew it."

**NARRATOR:**
**[BROLL: vessenes-post — archival: Peter Vessenes, "Race-To-Empty is the Real Deal", June 9, 2016]**
"We knew it." That's the uncomfortable part. The warnings were public before the attack. On June 9th, developer Peter Vessenes published a post titled "Race-To-Empty is the Real Deal."

**[BROLL: slockit-post — archival: Slock.it blog, "No DAO funds at risk…", June 12, 2016]**
On June 12th, five days before the hack, Slock.it published a post headlined "No DAO funds at risk" following the recursive call bug discovery.
**[BROLL: six-months — v10 quote]**
Sirer said the team moved too fast, hyped it too hard, and needed, in his words, "another six months of scrutiny."

**[BROLL: tual — v10 headline]**
And then the story turned ugly. Slock.it's Stephen Tual publicly accused Sirer of knowing about the bug and not disclosing it. Anonymous trolls took it further, and called *him* the hacker.
**[BROLL: felony — v10 quote]**
Sirer called that, accurately, "a felony accusation."
**[BROLL: who-attacker — v10 quote]**
So who *was* the attacker? It's one of the most-researched questions of the whole saga. Stay with us. We'll get there.

**[BROLL: countdown — stock: a clock or hourglass, time running]**
Meanwhile, the rest of the ether was still sitting in a contract that anyone could drain the same way. So on June 21st, a group of white-hat developers, the press called them the "Robin Hood" group, did exactly that.
**[BROLL: n-72m — v10 stat]**
They used the attacker's own technique, and moved about 7.2 million ether somewhere safe. Roughly 70 percent of the DAO's funds. The hosts described the strange situation as it happened:

**[CLIP 4c | TBP68 @ 7:13 | host | ~15s]**
> "So we have this, what's currently going on, we have these white hack attacks that have essentially done the same thing that the attacker did to the DAO to move all of the remaining funds into a separate DAO"

**NARRATOR:**
Think about that for a second.
**[BROLL: same-exploit — v10 quote]**
The "good guys" and the "bad guy" ran the same exploit, against the same contract. The only difference was intent.
**[BROLL: heist-rescue — v10 quote]**
And that's the problem with "code is law." The code can't tell a heist from a rescue.

**[BROLL: one-question — v10 headline]**
So the whole summer came down to one question.
**[BROLL: fork-or-not — page]**
Do you change the chain itself, to undo a theft the code technically allowed? In 2016, the hosts saw it plainly:

**[CLIP 5 | TBP68 @ 7:38 | host | ~12s]**
> "…they have the exact same code as the original DAO which means this can just keep going on forever under the current… the only way to really fix this cleanly is to hard fork"

---

## NOW: WHAT ACTUALLY HAPPENED (7:15–13:15)

**NARRATOR:**
So. Let's score it.

**[BROLL: softfork-paper — archival: "Ethereum Soft Fork DoS Vector", Hacking, Distributed, June 28, 2016]**
**The fork happened. But not the first one.** Developers first proposed a *soft* fork, to freeze the attacker's funds.
**[BROLL: softfork-dies — v10 headline]**
That plan died on June 28th, when researchers, Sirer among them, published a paper showing it opened a denial-of-service hole in the network.
**[BROLL: miners — v10 video]**
Miners would have had to run the attacker's transactions just to find out they should throw them away, without earning any fees.

**[BROLL: carbonvote — archival: carbonvote.com, July 2016, from the Wayback Machine]**
Then came an informal coin vote, called Carbonvote. Only about 5.5 percent of all ether took part.
**[BROLL: n-87 — v10 stat]**
Of that, about 87 percent voted yes to a hard fork.
**[BROLL: quarter-yes — v10 quote]**
And roughly a quarter of the "yes" ether came from a single address. Remember that number. It comes back when we get to DAO voting.

**[BROLL: cleanly — v10 quote]**
Why could Ethereum even do this cleanly? Sirer explained it on our show, and it's a detail most coverage skips.
**[BROLL: utxo — v10 quote]**
Bitcoin tracks coins as unspent outputs, so undoing one theft would mean rolling back every transaction after it. Ethereum keeps a running balance for every account:

**[CLIP 5b | TBP68 @ 1:02:44 | Emin Gün Sirer | ~12s]**
> "But with Ethereum, they have almost like a separate ledger. It's just balance."

**NARRATOR:**
**[BROLL: edit-balances — v10 quote]**
So instead of rewinding the chain, a fork could simply *edit balances*.
**[BROLL: vault-2 — v10 video]**
Take the ether sitting in the DAO and the attacker's child DAO, move it into one new contract, and leave every other transaction on the network alone. A surgical fix that Bitcoin's design doesn't allow. And the reason this fork was even on the table.

**[BROLL: hardfork-blog — archival: Ethereum Foundation blog, "Hard Fork Completed", July 20, 2016]**
On July 20th, 2016, at block 1,920,000, Ethereum changed its own history. The DAO's ether was moved into a simple withdrawal contract.
**[BROLL: refund-rate — v10 headline]**
Any DAO token holder could trade 100 DAO tokens for 1 ether, the base crowdsale rate.
**[BROLL: wrinkle — v10 quote]**
One wrinkle: the price had risen toward the end of the sale, so the latest buyers got back a little less than they paid.

**[BROLL: chain-fork — 3D: one chain splitting at block 1,920,000 into ETH and ETC]**

**The chain split.** Not everyone went along. A minority refused the fork and kept running the original chain, where the hack was never reversed. That chain is Ethereum Classic, and it still exists. Its security record since then makes the case for why hash power matters.
**[BROLL: etc-51 — v10 headline]**
In January 2019, Ethereum Classic suffered a deep chain reorganization, widely reported as a 51 percent attack, in which over a million dollars' worth of ETC was double-spent.
**[BROLL: etc-7000 — v10 stat]**
Then came three more attacks in August 2020, the largest rewriting more than 7,000 blocks.

Here's the scoreboard, ten years on:

**[CHART: ETH vs ETC, market cap side by side]**
`[DATA: refresh on production day. As of 2026-11-20 (CoinGecko): ETH $198.1B / $1,620; ETC $0.87B / $5.47; ratio ~228x]`

Ethereum, the chain that reversed the hack, is worth roughly 230 times more than the chain that didn't. Whatever you think about the ethics of "code is law," the market voted.

**Did the hosts' price calls hold up?**
**[BROLL: price-call — v10 quote]**
In June 2016, a host said ether wouldn't "dip too far below ten dollars."
**[BROLL: eth-price — motion (`crowd`, existing design)]**
It did. Ether had hit an all-time high above 21 dollars on the very day of the hack. The next day, it was under 10.
**[BROLL: n-under6 — v10 stat]**
By December 6th, 2016, it briefly touched just under 6 dollars. So score that one wrong in the short term, and right in the long term.
**[BROLL: tn-price — v10 thennow]**
As we record, ether trades around 1,600 dollars, about 275 times that 2016 low. `[DATA: refresh price]`

**[BROLL: dao-call — v10 quote]**
Another host made a sharper call, on DAO tokens. He pointed out that if a fork refunded tokens at a fixed rate, anyone who'd bought them cheaply on an exchange after the crash would come out ahead.
**[BROLL: flat-refund — v10 stat]**
The logic held. The refund paid a flat 1 ether per 100 DAO, no matter what you'd paid for them.

**[BROLL: eip999 — archival: EIP-999 on GitHub, and its April 2018 coin vote]**
**The fork never happened again.** That's the part people forget. In November 2017, a bug in the Parity multisig wallet library let one user accidentally take control of a shared library, and destroy it.
**[BROLL: parity-6995 — page]**
About 513,000 ether froze, across hundreds of wallets. A proposal to unfreeze it with another fork, EIP-999, went to a coin vote in April 2018.
**[BROLL: eip999-vote — motion (`rescue`)]**
It lost, roughly 55 percent against to 39 percent for. No recovery has ever been enacted.
**[BROLL: one-time — v10 quote]**
So the DAO fork wasn't the start of a habit. It was a one-time exception, made when the stakes were existential. The DAO held a big enough share of all ether that leaving it with an attacker threatened the network itself.
**[BROLL: dangerous — v10 quote]**
Sirer pointed to exactly that risk at the time, noting that a planned move to proof of stake made it "a little dangerous" to have a hacker holding that much of the supply.

**[BROLL: sec-report — archival: the SEC's DAO Report, Release No. 81207, July 25, 2017]**
**[BROLL: dc — v10 video]**
**Then the regulator showed up.** On July 25th, 2017, the SEC published what's now called the DAO Report.
**[BROLL: securities — v10 headline]**
It concluded that DAO tokens were securities under the Howey test, and that "decentralized" or "autonomous" labels don't change the analysis.
**[BROLL: no-charges — v10 quote]**
The SEC chose not to bring charges. But that report became the basis for how the SEC treated ICOs during the 2017 boom.

**And the attacker?** Remember the question we left hanging.
**[BROLL: a-name — v10 headline]**
For six years, nobody could say publicly who it was.
**[BROLL: shin-forbes — page]**
Then, in February 2022, journalist Laura Shin, working with the blockchain analytics firm Chainalysis, reported that the trail pointed to Toby Hoenisch, a Singapore-based developer and former CEO of the startup TenX.
**[BROLL: inaccurate — v10 quote]**
Hoenisch called that conclusion "factually inaccurate," and no charges have ever been reported.
**[BROLL: allegation — v10 quote]**
So it remains an allegation.
**[BROLL: elsewhere — v10 quote]**
But it does mean that when anonymous trolls in 2016 accused Emin Gün Sirer, the best evidence available today points somewhere else entirely.

---

## MECHANISM: WHY THIS BUG WON'T DIE (13:15–18:00)

**NARRATOR:**
Now here's where it gets interesting for builders.
**[BROLL: two-predictions — v10 headline]**
In 2016, Sirer made two predictions on this show.

**[CLIP 6 | TBP68 @ 36:10 then 36:36 | Emin Gün Sirer | ~20s, two cuts]**
> "I think on the whole and in the long term, I am supremely positive about Ethereum. It's going to be much more robust."
> "And I don't know that Solidity itself needs to change, but we need to build some infrastructure on top that allows people to write secure code."

**NARRATOR:**
Let's score the second one first, because it's the most specific.

**[BROLL: infra-yes — v10 quote]**
**Infrastructure on top: yes. And that's mostly how it went.**
**[BROLL: edges — v10 quote]**
Solidity did change at the edges. But the big shift was everything built around it.
**[BROLL: night-code — archival: the DAO's splitDAO() code, sending before it zeroes the balance]**
The rule that would have saved the DAO now has a name: *checks, effects, interactions*. Check the conditions. Update your balances. Only *then* call out to anyone else. The DAO did it backwards.
**[BROLL: reentrancyguard — archival: OpenZeppelin's ReentrancyGuard on GitHub]**
Libraries like OpenZeppelin ship a ready-made `ReentrancyGuard`, a lock that stops a function being re-entered mid-call. It was first added in 2017, and it's now standard in serious contracts.
**[BROLL: stack — v10 quote]**
Add static analyzers, fuzzers, formal verification, and bug bounty platforms.
**[BROLL: immunefi — v10 stat]**
Immunefi alone reports paying out more than 100 million dollars for critical bugs since 2021.

Sirer went further. He asked for something specific:

**[CLIP 7 | TBP68 @ 41:55 | Emin Gün Sirer | ~12s]**
> "So here is a set of circumstances where if this happens, then I want you to shut down the contract and put it into a fail-safe mode."

**NARRATOR:**
**[BROLL: breaker — v10 quote]**
That's an invariant-triggered circuit breaker. And today, most major DeFi protocols ship some version of it.
**[BROLL: pause — v10 quote]**
Pause guardians. Rate limits on withdrawals.
**[BROLL: erc7265 — page]**
Timelocks on upgrades. In 2023 someone even proposed an official Ethereum standard for circuit breakers, ERC-7265, though it was never adopted.
**[BROLL: hatches — v10 quote]**
The "no escape hatches" philosophy of 2016 lost. Almost no serious protocol launches without an emergency brake today.
**[BROLL: brake — v10 quote]**
And that brings a new risk: whoever holds the brake.

**[BROLL: curve-2023 — stock: a lock clicking open; archival: Vyper's July 2023 security advisory]**
**Now the uncomfortable part: reentrancy never went away.** In July 2023, the Curve Finance ecosystem lost somewhere between 50 and 70 million dollars, depending on how you count recoveries, to a reentrancy bug.
**[BROLL: curve — v10 headline]**
This time, the flaw wasn't in the developers' code.
**[BROLL: padlock — video]**
It was in three old versions of the *Vyper compiler*, where the reentrancy lock itself silently didn't work. Seven years after Sirer said "there is some blame to be levied against" the language tooling, the tooling was the bug.

**[CHART: crypto stolen in hacks per year, Chainalysis: 2021 ~$3.3B · 2022 ~$3.8B · 2023 ~$1.7B · 2024 ~$2.2B · 2025 ~$3.4B]**

Zoom out, and the industry still loses billions a year to hacks. 2022 was the record, at about 3.8 billion dollars, according to Chainalysis.

**[BROLL: fbi-bybit — archival: the FBI's public service announcement on the Bybit theft, February 2025]**
And on February 21st, 2025, a single attack on the exchange Bybit took about 1.5 billion dollars in ether. The FBI attributed it to North Korea. But notice what *that* was. Not a smart-contract bug.
**[BROLL: typing — v10 video]**
Attackers compromised a developer's machine at the wallet provider Safe, and planted code in its interface.
**[BROLL: chainalysis-bybit — page]**
**[BROLL: bybit — v10 stat]**
So Bybit's signers approved a transaction that wasn't what their screens showed them. The weak point keeps moving up the stack.
**[BROLL: humans — v10 quote]**
From code, to keys, to humans.

**[BROLL: process — v10 quote]**
Which brings us to the second lesson, the one that took longer: **audits are a process, not a stamp.**

**[BROLL: hygate — v10 headline]**
By 2020, this show was interviewing Rex Hygate, who started following Ethereum, in his words, "right after the DAO."
**[BROLL: defisafety-2020 — page]**
He built DefiSafety to grade how projects are built, not just whether someone audited them. And he named the industry's structural flaw before most people did:

**[CLIP 8 | HIO #92 @ 24:21 + 26:12 | Rex Hygate | ~25s, two cuts]**
> "Because frankly, we get paid by the developer, right?…"
> "You go back, you look at the rating agencies in 2008. You know, you had a perfectly good system where the ratings were paid for by the people who were getting the ratings."

**NARRATOR:**
He was just as candid about the limits of his own product:

**[CLIP 8c | HIO #92 @ 31:04 | Rex Hygate | ~10s]**
> "I don't read the code. I don't go over what the code does. So that's a huge hole."

**NARRATOR:**
**[BROLL: checks — v10 quote]**
That honesty matters. Because it shows that "security" in crypto is really several separate checks, and each one misses something.
**[BROLL: process-score — v10 quote]**
A process score tells you whether a team documents, tests and publishes its code.
**[BROLL: audit — v10 quote]**
An audit tells you what a specific reviewer found, in a specific version, on a specific date.
**[BROLL: bounty — v10 quote]**
A bug bounty tells you the price of silence.
**[BROLL: none-alone — v10 quote]**
None of them, alone, tells you a contract is safe.
**[BROLL: dejavu-audit — page]**
The DAO had a well-known development team, public code, and an outside security review by the firm Deja Vu Security. And it still failed.

**[BROLL: i35w-ntsb — video]**
The auditor is paid by the audited. It's the same conflict that let rating agencies stamp AAA on mortgage bonds before 2008. And Hygate's warning still applies.
**[BROLL: flagged — v10 quote]**
After many hacks, people open the audit report and find the auditor flagged the problem. Or found it, but never saw the deployed fix. Or never reviewed the deployed code at all.

---

## SIGNAL VS. NOISE (18:00–20:15)

**NARRATOR:**
**[BROLL: rapid-fire — v10 headline]**
Rapid fire. Five claims from the archive. Scored.

**[CHART: scorecard, five rows, "Then" / "Now" / ✅ ❌ 〰️]**

**One. "Ether won't dip far below ten dollars."** June 2016. Wrong in the short run. It touched just under six by December. Right in the long run.

**[BROLL: claim-2 — v10 quote]**
**Two. "Ethereum is going to be much more robust."** Sirer, June 2016. Right. Ten years on, one of the largest smart-contract ecosystems in the world.
**[BROLL: merge-blog — page]**
And the move to proof of stake he mentioned on our show finally shipped on September 15th, 2022, more than six years later.

**[BROLL: claim-3 — v10 quote]**
**Three. "Any DAO released will have 1 percent of owners holding 99 percent of the value."** A host, 2019. Mostly right.
**[BROLL: chainalysis-daos — page]**
In 2022, Chainalysis studied ten major DAOs and found that in several of them, fewer than 1 percent of holders had 90 percent of the voting power. Not 99. But the direction was right.

**[BROLL: claim-4 — v10 quote]**
**Four. "DAOs are an inevitable consequence of smart contracts."** 2019. Right. They're everywhere, governing protocol treasuries worth billions of dollars.
**[BROLL: in-law — v10 headline]**
And they're legally recognized now.
**[BROLL: utah-dao-act — page]**
Vermont created a blockchain-based LLC in 2018, Wyoming's DAO LLC law took effect in July 2021, and Utah's DAO Act took effect in January 2024.

**[BROLL: claim-5 — v10 quote]**
**Five. "Low voter turnout is a big problem."** 2019. Right, and still true.
**[BROLL: turnout — motion (`rescue`, existing design)]**
One academic study put average DAO voter participation at around 6 percent, which means decisions are often made by big holders and delegates.
**[BROLL: carbonvote-whale — motion (`rescue`)]**
Sound familiar? Back in 2016, a quarter of the "yes" ether in Carbonvote came from a single address.

---

## CLOSE (20:15–21:15)

**NARRATOR:**
**[BROLL: tacoma-narrows — archival: the Tacoma Narrows Bridge collapse, 1940 (public domain film)]**
So what's the one thing to take from the DAO, ten years on?

The blockchain did exactly what it was told.
**[BROLL: a-choice — v10 quote]**
The fork showed that "code is law" is a choice a community makes, and it can choose differently.
**[BROLL: same-shape — v10 quote]**
And every major failure since has looked the same. A sound base layer. A fragile layer on top.

Emin Gün Sirer said it best on this show, ten days after the hack:

**[CLIP 9 | TBP68 @ 35:41 | Emin Gün Sirer | ~12s]**
> "so just like the Tacoma Narrows bridge you know spectacular failure absolutely horrible to watch very dramatic but we learned how to build big bridges after that"

**NARRATOR:**
**[BROLL: bridge-building — stock: a modern suspension bridge, aerial]**
And we did learn. Today's protocols ship with reentrancy guards, emergency brakes, staged rollouts and bounties that would have caught the DAO's bug in an afternoon. But the bridges got bigger too.
**[BROLL: tn-tvl — v10 thennow]**
In 2016, the whole DAO held about 150 million dollars. Today one of the largest DeFi protocols, Lido, holds about 16 billion dollars `[DATA: refresh, DefiLlama; 2026-11-20: $15.8B]`.
**[BROLL: state-funded — v10 quote]**
And the attackers are state-funded teams.
**[BROLL: nyc — v10 video]**
Ten years later, we're still learning. One exploit at a time.

**[BROLL: show-notes — v10 headline]**
Every fact in this episode is dated and sourced in the show notes, along with links to the full archive episodes we quoted.

Next time on *TBP's: Then to Now*: Lightning.
**[BROLL: next-time — v10 headline]**
In 2016, the hosts expected it to scale Bitcoin to the world. We'll check the channel data.

**[OUTRO STING]**
