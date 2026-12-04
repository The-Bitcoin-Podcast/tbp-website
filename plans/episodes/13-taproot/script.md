# Episode 13: Taproot: The Upgrade That Took Four Years

**Status:** draft 1 (2026-11-29), for approval. Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-30 ~03:40 UTC (the evening of November 29 in the U.S.).
**Shape:** a stage magic act in three parts, taking its cue from the archive episode's own title, "Hocus Pocus Bitcoin Upgrade". The pledge (what was promised, 2018–2020), the turn (how it vanished into process, 2019–2021), the prestige (what came back out, measured, 2021–2026). The narrator stands in the wings, where the wires show, and after each effect says plainly "here is how it's done". It ends on what is still up the sleeve.
**Target runtime:** about 19 minutes (about 2,400 narration words plus about 3:00 of archive clips)
**Archive sources:** The Bitcoin Podcast #325 *Hocus Pocus Bitcoin Upgrade* (2020-10-19); Hashing It Out #51 *Blockstream - Andrew Poelstra* (2019-07-04); The Bitcoin Podcast #351 (2021-05-10); #366 (2021-09-06); S02E02 *The Gang Talks Ordinals* (2025-05-27). Quoted in narration only: #354 (2021-05-31) and #380 (2022-01-03).

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## Overture: Hocus Pocus (0:00–2:05)

**NARRATOR:**
**[BROLL: tbp325-page — archival: the TBP #325 episode page, October 19, 2020]**
October 19th, 2020. On episode 325 of The Bitcoin Podcast, one of our hosts has spent twenty minutes explaining an upgrade to Bitcoin. Many signatures fold into one. A whole contract hides behind a single key.
**[BROLL: chat-line — graphic: a message arrives in the show's chat]**
Alicia, who is following along in the show's chat, types a reply, and a host stops to read it out:

**[CLIP 1 | TBP325 @ 38:12 then 38:37 then 39:05 | TBP hosts | ~24s, three cuts]**
> "Alicia just said something very pertinent. This sounds like hocus pocus. You cannot hocus pocus people's money."
> "I would say, Alicia, you absolutely can hocus pocus people's money. It happens every day."
> "this is just the way the math works out and you don't necessarily have to understand it or believe in it it's just how it works and there's no humans that can change that part"

**NARRATOR:**
The episode went out under her words: "Hocus Pocus Bitcoin Upgrade."
**[BROLL: conjuror-film — video: Georges Méliès walks on and sets the stage, "Escamotage d'une dame chez Robert-Houdin", 1896]**
She had a point. This upgrade was sold the way a magic act is sold. So we are going to watch it from the wings, the side of the stage where the wires show.
**[BROLL: three-parts — graphic: pledge, turn, prestige]**
A stage trick comes in three parts. The pledge: you are shown something ordinary and told what it will do. The turn: it disappears. The prestige: it comes back.
The upgrade was called Taproot. Its turn lasted nearly four years, and what came back was not what had gone under the cloth.
**[BROLL: brand-line — graphic: series line on a playbill]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. After each part of the act we will stop and say plainly how it is done, and whether our hosts called it.

**[STING]**

---

## The Pledge: One Ordinary Key (2:05–4:55)

**NARRATOR:**
**[BROLL: maxwell-post — archival: bitcoin-dev mailing list, "Taproot: Privacy preserving switchable scripting", January 23, 2018]**
The pledge was made on January 23rd, 2018, half an hour after midnight, universal time, on the mailing list where Bitcoin's developers work. Gregory Maxwell, a longtime Bitcoin developer, posted a note titled "Taproot: Privacy preserving switchable scripting."
**[BROLL: before-taproot — graphic: what a shared wallet showed in 2018]**
The problem he was working on is simple to state. In 2018, when three people shared a wallet, the chain showed three keys and the rule that joined them. Anyone could see what sort of arrangement it was.
**[BROLL: boring-payments — graphic: Maxwell's aim, quoted]**
Maxwell wanted to make "fancier contract use cases as indistinguishable as possible from the most common and boring payments."
**[BROLL: how-tweak — graphic: here is how it's done, the tweak]**
Here is how it's done. The group adds its public keys together into one key. Then it nudges that key by a number made from the fine print, the rules for what happens if somebody stops cooperating.
**[BROLL: one-key-shown — graphic: what the chain sees]**
The chain is shown one key. If everyone agrees, they sign once, together, and the fine print never appears. If they fall out, one of them opens the fine print and proves it was inside the key all along.
**[BROLL: zero-overhead — graphic: Maxwell, quoted]**
Maxwell again: "in the all-sign case there is zero overhead; and no one can tell that the contract alternative exists."

**[BROLL: hio51-page — archival: the Hashing It Out #51 episode page, July 4, 2019]**
On July 4th, 2019, Andrew Poelstra, then director of research at the company Blockstream, performed the same trick slowly on our network's show Hashing It Out:

**[CLIP 2 | HIO51 @ 37:22 then 40:39 then 48:16 | Andrew Poelstra | ~36s, three cuts]**
> "So what Taproot proposes is to have a new version of the witness program where rather than having the program be a hash of a bunch of Bitcoin script opcodes describing a program, the program will just be a public key."
> "means that you can have these coins controlled by a key and a signature and that will work for like 99.9% of use cases."
> "If there's a contract inside, it's indistinguishable how many signers are involved. It's indistinguishable what kind of threshold or weird policy of signers involved. It's all one key, one signature."

**NARRATOR:**
**[BROLL: nine-nine — graphic: the number to keep]**
One key and one signature, for 99.9 percent of use cases. Keep that number in your pocket. It gets measured in the third part.
**[BROLL: schnorr-patent — archival: U.S. patent 4,995,082, Claus Schnorr, granted February 19, 1991]**
Adding signatures together needs a method named for Claus Schnorr, a German cryptographer, who patented it. The United States patent was granted on February 19th, 1991.
**[BROLL: patent-dates — graphic: 2008 or 2010]**
Poelstra told the show it ran out in 2008, and our host repeated that the following year. The reference we checked says February 2010.
The story is the same with both dates. While Bitcoin was being written, the free code libraries carried a different signature, ECDSA, and that is what Bitcoin got. Taproot was partly a repair.

---

## The Pledge: What the Poster Said (4:55–7:10)

**NARRATOR:**
By October 2020 the pledge had a poster, and our hosts read it to the house. Corey Petty, who had done the Poelstra interview, did most of the reading:

**[CLIP 3 | TBP325 @ 18:24 then 37:17 | Corey Petty | ~24s, two cuts]**
> "So whether it's I'm spending one TXO, 30 UTXOs, some weird script that does a bunch of weird things that would be enabled by Taproot, it looks the exact same as a transaction and it's the exact same size."
> "all of my ability to deduce what's happening at a transactional level is gone. They all look the same. That's a lot of privacy."

**NARRATOR:**
**[CHART: tiles, three promises on the poster, checked against BIP 341]**
There are three promises on that poster, and from the wings you can see which ones are really in the box.
Promise 1: several signers, one signature. In the box. The method is called MuSig, and Maxwell's first note already pointed to it.
**[BROLL: promise-two — graphic: promise 2, in the box]**
Promise 2: a contract with many branches shows only the branch it uses. In the box. Engineers call that a Merkelized abstract syntax tree, or MAST.
**[BROLL: promise-three — graphic: promise 3, not in the box]**
Promise 3: thirty coins spent with one signature, at the size of a single payment. Not in the box.
**[BROLL: bip341-aggregation — archival: BIP 341, the Motivation section]**
That is a separate idea called cross-input aggregation, and the Taproot specification, BIP 341, sets it aside in writing. It says the idea "interacts in complex ways with upgrade mechanisms."
**[BROLL: sixty-four — graphic: one signature per coin]**
Under Taproot, every coin you spend still carries its own signature, 64 bytes each.
The privacy promise also grew in the telling. In May 2021 one of our hosts said the upgrade would "allow for very anonymous transactions."
**[BROLL: privacy-small-print — graphic: what Taproot hides and what it does not]**
It does less than that. Taproot can hide what kind of arrangement holds a coin. It does not hide the amount, or which coin moved, and it only works as cover if plenty of other people are using it too.

---

## The Turn: Into the Cabinet (7:10–9:40)

**NARRATOR:**
**[BROLL: vanishing-lady — video: the same Méliès film, 1896: the cloth goes over the assistant]**
Now the turn. The assistant sits down, the cloth goes over her, and for a long while the audience is looking at a cloth.
May 6th, 2019. Pieter Wuille sends the developers' list a complete proposal, written with Jonas Nick and Anthony Towns.
**[BROLL: bip-numbers — graphic: BIP 340, 341, 342]**
January 19th, 2020. It is given its numbers: BIP 340 for Schnorr signatures, BIP 341 for Taproot, and BIP 342 for the new script rules, called Tapscript.
**[BROLL: review-quote — graphic: Poelstra on review, 2019]**
In between came review, and Poelstra had told our hosts why it could not be hurried: "Because there's money riding on it, we get review from attackers, which is very nice."
**[BROLL: pr-19953 — archival: Bitcoin Core pull request 19953]**
September 14th, 2020. Wuille opens pull request 19953 on Bitcoin Core, 2,985 lines of additions. On October 15th it is merged.
That merge was the news our hosts were reading four days later. One of them had stopped expecting it:

**[CLIP 4 | TBP325 @ 8:54 | TBP host | ~22s]**
> "and we got Taproot. I remember talking about these like two years ago, so I thought they had just been farted out. I didn't even think they were still real. I was under the impression that these things would be forever delegated into Liquid, which is the blockstream sidechain to Bitcoin because nothing ever happens in Bitcoin."

**NARRATOR:**
**[BROLL: thirty-three-months — graphic: from the note to the merge]**
His memory was good. From Maxwell's note to that merge was two years and nine months. And Corey Petty told the audience the cloth was still on:

**[CLIP 5 | TBP325 @ 10:15 then 10:47 then 13:25 | Corey Petty | ~22s, three cuts]**
> "It's just in the code base, meaning that you still can't create transactions that use these technologies and they be valid on the network."
> "It may be over a year until the community decides, okay, this is the activation process."
> "if this gets through within a year you're going to see a tremendous boom of development on top of the bitcoin blockchain"

**NARRATOR:**
**[BROLL: two-forecasts — graphic: two forecasts to hold]**
There are two forecasts in that clip. Switching it on could take more than a year. And once it got through, a tremendous boom of development. We will check both.

---

## The Turn: Who Pulls the Lever (9:40–12:25)

**NARRATOR:**
The code was finished, and the upgrade itself, as our host had said, was "not that contentious." The argument was over who pulls the lever.
Bitcoin's previous big upgrade, SegWit, had waited for 95 percent of miners to signal, and the wait became a war. That is our third episode.
**[BROLL: lot-true-false — graphic: one setting, true or false]**
So through the winter the developers argued about a single setting. If the miners never signal, do the nodes force the change through anyway, or let the attempt lapse? True, or false.
**[BROLL: speedy-trial-post — archival: bitcoin-dev, "Taproot activation proposal 'Speedy Trial'", March 6, 2021]**
On March 6th, 2021, David Harding wrote up a compromise that Russell O'Connor had floated in a chat room, and it had a showman's name: Speedy Trial.
**[BROLL: speedy-rules — graphic: the rules of the trial]**
Miners get about three months. If 90 percent of a two-week period's blocks signal yes, the upgrade locks in. If they do not, the attempt fails quickly and everyone starts over.
**[BROLL: rival-client — graphic: BIP 343]**
Not everyone took the deal. A second proposal, BIP 343, kept the forcing switch set to true and published its own client. Today it is marked "Closed."
Counting began at block 681,408, on May 1st, 2021. A site called taproot.watch coloured every block green or red, and our hosts kept it open on air:

**[CLIP 6 | TBP351 @ 25:18 then 25:45 then 26:11 | TBP hosts | ~19s, three cuts]**
> "Tapper, it's a thing. It's going down. It's signaling. The miners are starting to signal."
> "it's gonna be five to seven years before bitcoin has any bona fide contracts that are holding a lot of value"
> "we're at in fact the numbers here 54.85 percent of the miners have signaled taproot already"

**NARRATOR:**
**[BROLL: third-forecast — graphic: a third forecast, May 10, 2021]**
That is a third forecast, from May 10th, 2021: five to seven years before Bitcoin has real contracts holding real value. Hold that one as well.
**[CHART: steps, the cabinet, 2018 to 2021]**
The first two counting periods fell short. On May 31st a host told the audience it had "almost hit the 90% threshold."
**[BROLL: lock-in — graphic: June 12, 2021]**
In the third period, on June 12th, 2021, the count passed the 1,815 blocks it needed. By the end, 1,983 of 2,016 had signalled yes. That is 98 percent.
**[BROLL: block-709632 — archival: mempool.space, block 709,632]**
Then, by design, five more months of cloth, so that node operators had time to upgrade. The rules came into force at block 709,632, mined by F2Pool at 5:15 in the morning, universal time, on November 14th, 2021.
**[BROLL: forecast-one — graphic: forecast 1, checked]**
So the first forecast held. From the merge to the switch was 13 months. From Maxwell's pledge it was 3 years, 9 months and 22 days.
**[BROLL: no-split — graphic: why it went quietly]**
And the turn was clean: one chain, no rival coin. Corey Petty had offered a reason a year earlier. The people who would have fought it, he said, were by then "on a different network like Bitcoin cash."

---

## The Prestige: An Empty Stage (12:25–14:20)

**NARRATOR:**
The prestige. The cloth comes off, and the stage is nearly empty.
**[BROLL: observer-outputs — archival: mainnet.observer, Taproot outputs per day]**
Our figures here come from mainnet.observer, an open project that counts every output in every block. In December 2021, the first full month, Taproot made up 0.14 percent of new outputs.
**[BROLL: first-year — graphic: one year after the switch]**
A year after the switch, in November 2022, it was 0.68 percent. About 1 output in 150.
Part of that was plumbing. Bitcoin Core's own wallet did not set up Taproot addresses for new users until version 23, in April 2022.
Our hosts had seen it coming. This is September 2021, two months before the switch:

**[CLIP 7 | TBP366 @ 35:09 then 35:09 then 36:45 | TBP hosts | ~18s, three cuts]**
> "I'm still waiting for someone to tell me that they're going to use Taproot or like build something with it."
> "Huge upgrade. I think. Nah. I think. Why, why'd they even vote for it?"
> "humans take the path of least resistance so everybody right now is trying to make an nft"

**NARRATOR:**
**[BROLL: jan-2022 — graphic: a host, January 3, 2022]**
On January 3rd, 2022, a host summed up the act so far: "It took like three years to get Schnorr signatures started. Taproot's just now going."
**[BROLL: forecast-two — graphic: forecast 2, checked]**
So a year in, the second forecast, a boom of development, had not shown up. It was on its way, and it was not the one on the poster.
**[BROLL: nft-line — graphic: the last line of the clip, again]**
Listen again to how that clip ended. "Everybody right now is trying to make an NFT." That is the rabbit, and it is already in the hat.

---

## The Prestige: The Wrong Rabbit (14:20–17:30)

**NARRATOR:**
**[BROLL: inscription-zero — archival: ordinals.com, inscription 0]**
December 14th, 2022, block 767,430. A developer named Casey Rodarmor places a small picture of a skull inside a Bitcoin transaction. It is numbered inscription zero.
**[BROLL: inscribing-mainnet — archival: rodarmor.com, "Inscribing Mainnet", January 20, 2023]**
On January 20th, 2023, he releases the tool to everyone. The post is titled "Inscribing Mainnet."
Here is how it's done, and it uses a part of the upgrade that was never on the poster.
**[BROLL: bip342-limits — archival: BIP 342, "Resource limits"]**
BIP 342, the Tapscript rules, removed the old cap of 10,000 bytes on a script. Its size was now "only implicitly bounded by the block weight limit."
**[BROLL: ord-envelope — archival: the Ordinals handbook, the inscription envelope]**
So an inscription is a Taproot script with a picture folded into a branch that never runs. Its handbook says such scripts "have very few restrictions on their content."
**[BROLL: reveal — graphic: the hidden branch, shown on purpose]**
And to publish the picture, you have to open the fine print. The very branch Taproot was built to keep out of sight is the one put on show.

**[BROLL: may-2023 — graphic: May 2023]**
The stage filled. In May 2023, Taproot was 39.7 percent of all new outputs, and 58 percent of transactions spent one.
**[BROLL: dec-2023 — graphic: the peak]**
The peak month was December 2023, at 46.4 percent. On New Year's Eve the daily figure touched 65.
**[CHART: compare, how Taproot coins were spent, 2022 against September 2023]**
Now take the number out of your pocket. Through 2022, practically every Taproot spend used the single key, as pledged.
In September 2023, 11 percent did. Nearly 9 in 10 opened their script, because the script was the whole point.
**[BROLL: brc20 — graphic: March 2023, tokens]**
In March 2023 a pseudonymous developer called Domo used inscriptions to make tradable tokens, named BRC-20.
**[BROLL: binance-pause — graphic: May 7, 2023]**
On May 7th, 2023, the exchange Binance paused bitcoin withdrawals twice in one day and blamed congestion.
That night, block 788,695 paid its miner 6.7 bitcoin in fees, more than the 6.25 it paid in new coins.
**[BROLL: fees-then-now — graphic: average fees per block]**
The next day the average block carried 4.6 bitcoin in fees. Six months earlier the figure had been under 0.2.
Some developers called all of this spam. To miners it was revenue. Both descriptions are accurate.
**[BROLL: ord-count — graphic: inscriptions, as we record]**
As we record, the Ordinals software counts 128.6 million inscriptions. `[DATA: ordinals.com/status, block 978,147, 2026-11-30: 128,575,153 inscriptions]`
Our hosts returned to it in May 2025, and Corey Petty had made his peace:

**[CLIP 8 | TBPS2E2 @ 7:01 | Corey Petty | ~20s]**
> "And now we have NFTs on Bitcoin. They're called ordinals. And there's a protocol for what that is. And I love that story. Because like, it's this idea of permissionless innovation that you don't get to tell people what they can and can't do on a permissionless technology. They just do it. And if people like it, they use it."

---

## The Prestige: The Doves That Were Promised (17:30–20:05)

**NARRATOR:**
The acts on the poster did turn up. They came late, and they came quietly.
**[BROLL: musig2 — graphic: MuSig2, BIP 327]**
MuSig2, the many-signers, one-signature method, is BIP 327, now marked "Deployed." The change that lets Bitcoin Core's own wallet spend that way was merged on October 14th, 2025, almost four years after the switch.
**[BROLL: default-address — graphic: one line of wallet.h]**
One line in that wallet's source code still reads DEFAULT_ADDRESS_TYPE, BECH32. That is the older kind. Taproot is in there, but you have to ask for it.
**[BROLL: lightning-taproot — graphic: October 2023, Lightning]**
On Lightning, Taproot channels arrived as an opt-in experiment in LND version 0.17, in October 2023. The same month, Taproot Assets, which carries other tokens over Bitcoin, reached the main network.

Then the third forecast: "five to seven years" before Bitcoin had contracts "holding a lot of value."
**[BROLL: babylon-doc — graphic: a staking output, three branches]**
In 2024 a staking system called Babylon began locking bitcoin in Taproot outputs with three script branches: a time lock, an exit and a penalty.
**[BROLL: babylon-tvl — graphic: Babylon, peak and now]**
DefiLlama puts its peak at 7.1 billion dollars, in October 2025, and at about 1.5 billion as we record. `[DATA: api.llama.fi/protocol/babylon-protocol, 2026-11-30: $1.54B, 25,434 BTC; peak $7.14B on 2025-10-06]`
Count from the forecast and you get about three and a half years, not five. Whether staking counts as "bona fide" is your call.

**[BROLL: observer-paths — archival: mainnet.observer, key path against script path]**
And the house tonight? Over the last 30 days, Taproot is 7.1 percent of new outputs and 11.4 percent of coins spent. `[DATA: mainnet.observer CSVs, 2026-11-01 to 2026-11-30]`
**[BROLL: keypath-now — graphic: the single key, as we record]**
Of those spends, 89 percent use the single key. The inscription crowd thinned out this spring, and what is left looks a good deal like the pledge.
**[BROLL: since-activation — graphic: five years, added up]**
Added up over five years: 17 percent of all new outputs were Taproot, and 39 percent of Taproot spends opened a script.

**[BROLL: bip110-rules — graphic: BIP 110, what it would have banned]**
Some of the audience wanted the rabbit put back. BIP 110, a temporary soft fork, would have outlawed the exact Tapscript moves that inscriptions rely on, the unexecuted "if" among them.
**[BROLL: bip110-mag — archival: Bitcoin Magazine, "BIP-110 Stalls", August 10, 2026]**
On August 8th, 2026, at block 961,632, the nodes running it split from the network. Bitcoin Magazine counted 2 blocks on their chain before it stalled.
In the last full period before the split, roughly 2.5 percent of blocks had signalled for it. The proposal is now marked "Closed."

---

## Up the Sleeve (20:05–21:55)

**NARRATOR:**
**[BROLL: nums — graphic: BIP 341, "Nothing Up My Sleeve"]**
One last look backstage. BIP 341 contains the phrase "Nothing Up My Sleeve." It names a key that provably nobody holds, for when you want the single-key door welded shut. Babylon's staking outputs use it.
**[BROLL: no-fork-since — graphic: soft forks since Taproot]**
What Bitcoin does have up its sleeve is a long list. In the 268,000 blocks since Taproot, it has switched on no further soft fork. `[DATA: mempool.space tip 978,147 on 2026-11-30; Bitcoin Core master chainparams.cpp]`
**[BROLL: ctv-cat — graphic: BIP 119 and BIP 347]**
CHECKTEMPLATEVERIFY, BIP 119, was numbered in January 2020 and is still "Draft." OP_CAT in Tapscript, BIP 347, is marked "Complete" and is not active. Both would build on Taproot's script rules.
**[BROLL: bip460-page — archival: BIP 460, "CISA for Taproot Key Path Spends in SegWit v2"]**
And promise 3 from the poster, one signature covering many coins? It was written up as BIP 460 on July 28th, 2026. Draft. That is five years and nine months after our host described it on air.
**[BROLL: bip360-page — archival: BIP 360, "Pay-to-Merkle-Root"]**
Strangest of all is BIP 360. It proposes a new kind of output that is Taproot with the single key taken out, in case a quantum computer ever learns to break that key.
**[BROLL: key-removed — graphic: the pledge, reversed]**
One ordinary key was the entire pledge. The next act may open by removing it.

**[BROLL: scorecard-wings — graphic: three forecasts, from the wings]**
So, the forecasts. More than a year to switch on: correct. A boom of development: it came 14 months after the switch, and it was pictures. Contracts holding value in five to seven years: early, if anything.
**[BROLL: alicia-answer — graphic: an answer for the chat]**
And for Alicia in the chat: it was not hocus pocus. Every move was published, and anybody can check it. The audience simply got a different trick from the one on the poster.
Take no part of this as advice on what to hold, mint or build on.
**[BROLL: next-act — graphic: next episode]**
Next time, the crowd Corey Petty said had already left the theatre. Episode 14: "The Bitcoin Cash Split."
Each date, block height and percentage in this act is sourced in the notes under the episode.

**[OUTRO STING]**
