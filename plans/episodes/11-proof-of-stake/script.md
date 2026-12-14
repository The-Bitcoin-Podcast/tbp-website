# Episode 11: The Long Road to Proof of Stake

**Status:** draft 1 (2026-11-29), for approval. Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-30 ~03:35 UTC (evening of Nov 29, US time).
**Shape:** a railway timetable. The episode reads the departure board for one train, the service to Proof of Stake. Each section is a row on the board: a departure that was announced on our shows, then marked delayed, cancelled, re-routed or arrived. The narrator is a calm station announcer who also keeps the lateness log, and the episode ends with the board as it reads tonight.
**Target runtime:** about 19 minutes (about 2,400 narration words plus about 3:05 of archive clips)
**Archive sources:** Hashing It Out #12 *Full Casper Chain v2 - Casper + Sharding* (2018-06-19); Hashing It Out #22 *Casper+Sharding - Danny Ryan* (2018-09-13); Hashing It Out #93 *Sigma Prime - Mehdi Zerouali* (2020-10-02); Hashing It Out #98 *ETH 2.0 Panel After The Launch* (2020-12-15); The Bitcoin Podcast #350 *Paul Hauner Sigma Prime: ETH-2* (2021-05-03); The Bitcoin Podcast #399 *Sir, You Cannot Do That Here* (2022-08-15); Hashing It Out #157 *Danny Ryan | Permissionless Coordination & Contribution* (2024-03-06). Quoted on screen only: Hashing It Out #121 *Consensus infrastructure Pt. 2* (2022-10-16).

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## Announcement: The Service to Proof of Stake (0:00–2:20)

**NARRATOR:**
**[BROLL: solari — video: a split-flap departure board turning over]**
Good evening. This is a passenger announcement for the long-distance service to Proof of Stake. This train was first scheduled to depart in 2016. It left the platform in 2020, and it reached its destination in 2022. Some of its carriages never left the yard.

**[BROLL: update-1 — archival: Ethereum Foundation blog, "Ethereum Protocol Update 1", August 4, 2015]**
The first timetable was printed on August 4th, 2015, five days after Ethereum went live. The Ethereum Foundation's blog explained how the network would get from mining to staking. A piece of code would make mining steadily harder, until the chain froze over. The post called it an Ice Age.
**[BROLL: sixteen-months — quote: "guarantees a hard-fork point in the next 16 months"]**
The scheme, it said, "elegantly guarantees a hard-fork point in the next 16 months." That put the departure at about December 2016.
**[BROLL: casper-intro — archival: Ethereum Foundation blog, "Introducing Casper the Friendly Ghost", August 1, 2015]**
The train already had a name. Three days earlier, on the same blog, researcher Vlad Zamfir had introduced it: Casper, "the friendly ghost."

**[BROLL: ryan-2017 — headline: 2017, a developer clears his diary]**
At the start of 2017, a developer named Danny Ryan dropped his clients and gave himself a year to make Ethereum his job. In 2024, on Hashing It Out, he told our host how the platform looked to him back then:

**[CLIP 1 | HIO157 @ 18:06 | Danny Ryan | ~26s]**
> "I will start contributing to random repos and just like see what happens. I thought maybe I'd make a business. Proof of stake was like just around the corner. So I thought maybe I'll make a staking tool, which is kind of funny. So I was like, I'll get involved with, I'll like follow this research, this crazy stuff they're doing proof of stake. It's going to launch this year."

**NARRATOR:**
**[BROLL: not-that-year — quote: it did not launch that year]**
It did not launch that year, or the next. Ryan stayed anyway, and became one of the people who drove the train in.

**[BROLL: brand-line — headline: TBP's: Then to Now]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. Tonight the archive is a departure board. Every service on it was announced on our shows, by the engineers building it, and this desk keeps the lateness log.
The board has three columns: scheduled, expected, and status.

**[STING]**

---

## Scheduled 2016 · Serenity · Delayed (2:20–4:10)

**NARRATOR:**
**[BROLL: launch-process — quote: "a brutal waste of computing power", March 3, 2015]**
Start with the name on the front of the train. In March 2015, before launch, the foundation laid out four releases: Frontier, Homestead, Metropolis and Serenity. Serenity was the last stop, and its job was the switch. The same post called proof of work "a brutal waste of computing power."

**[BROLL: pow-pos — quote: burn electricity, or lock up a deposit]**
The difference fits in two sentences. Under proof of work, miners burn electricity for the right to add the next block. Under proof of stake, validators lock up ether as a deposit, and lose part of it if they are caught signing two versions of history.

**[BROLL: ice-age — headline: the Ice Age as a deadline]**
The Ice Age was there to hold everyone to the timetable. If the new system was not ready, somebody would have to stand up, in public, and move the deadline.
**[BROLL: byzantium — headline: October 16, 2017, the first postponement]**
They did. On October 16th, 2017, an upgrade called Byzantium pushed the freeze back for the first time. Then came February 2019. January 2020. August 2021. December 2021.
**[BROLL: gray-glacier — archival: EIP-5133, "Delaying Difficulty Bomb to mid-September 2022"]**
The last was June 30th, 2022, an upgrade named Gray Glacier whose only change was the delay.

**[CHART: steps, the lateness log: six postponements of the Ice Age]**

That makes 6 postponements in under 5 years. The proposal behind the last one carries its destination in the title: "Delaying Difficulty Bomb to mid-September 2022." Keep that date in mind.

**[BROLL: one-year-six — quote: Buterin, "one year ... six years"]**
In May 2021, Vitalik Buterin, who co-founded Ethereum, looked back on the schedule at a conference in Hong Kong. As Cointelegraph reported his words: "We thought it would take one year to do the proof-of-stake, but it actually takes six years."

---

## Scheduled 2018 · Casper FFG · Cancelled (4:10–6:35)

**NARRATOR:**
**[BROLL: ffg-paper — archival: arXiv 1710.09437, "Casper the Friendly Finality Gadget", October 25, 2017]**
The first train actually built for this route was Casper FFG, the Friendly Finality Gadget. Buterin and the researcher Virgil Griffith published the paper on October 25th, 2017.
**[BROLL: hybrid — headline: miners keep the blocks, validators vote]**
It was a hybrid. Miners would keep producing blocks. Every 50 blocks, validators who had locked up ether would vote on a checkpoint, and with two-thirds of the stake behind it, that history could be made final.

On April 20th, 2018, the design got a number: EIP-1011, Hybrid Casper FFG, by Danny Ryan and Chih-Cheng Liang.
**[BROLL: eip-1011-code — archival: the parameters of EIP-1011]**
All of it was to live inside one smart contract on the existing chain. Read the parameters. Epoch length: 50 blocks. Minimum deposit: 1,500 ether.
**[BROLL: n-900 — stat: about 900 validators]**
At that price, the authors estimated, there would be about 900 validators at any one time.

**[BROLL: hio12-page — archival: the Hashing It Out #12 episode page, June 19, 2018]**
Two months later, on June 19th, 2018, Hashing It Out put out an episode with no guest. Hosts Corey Petty and Collin Cusce sat down with a fresh set of research notes and read them aloud, trying to work out whether the timetable had just changed:

**[CLIP 2 | HIO12 @ 2:16 then 3:15 | HIO host | ~29s, two cuts]**
> "so everybody knows casper ffg is the first iteration um casper cbc is the final holy grail pos as we know it kind of uh iteration"
> "they have talked about deprecating what is it eip 1011 yeah um as a result of this. So it could make this whole FFG effort a little moot, or at least a CBC one for sure. But that's fine if it works better, and it seems like it would come together quicker."

**NARRATOR:**
**[BROLL: ffg-cancelled — archival: EIP-1011 on eips.ethereum.org, status Stagnant]**
"A little moot" turned out to be right. Status of Casper FFG as a contract: cancelled. EIP-1011 was never switched on, and its page today is marked Stagnant.

**[BROLL: cbc — headline: Casper CBC, no platform assigned]**
And the other train in that clip, Casper CBC, the holy grail? The letters stood for "correct by construction," and it was Vlad Zamfir's line of research. No Ethereum upgrade has ever carried it. On this board it was never given a platform.

**[BROLL: gasper — quote: Gasper is Casper FFG plus LMD-GHOST]**
One part did survive. The consensus that secures Ethereum today is called Gasper, and the foundation's documentation describes it as Casper FFG combined with a rule for choosing between forks. The finality gadget arrived after all. It came in on a different train.

---

## Platform Change · The Beacon Chain (6:35–9:00)

**NARRATOR:**
**[BROLL: platform-change — headline: June 15, 2018, a platform change]**
The platform change was announced on June 15th, 2018, on a call of Ethereum's core developers.
**[BROLL: pm40 — archival: Ethereum Core Devs Meeting 40 notes, June 15, 2018]**
In the public notes, Buterin describes a new proof of stake chain that hangs off the main one. He calls it the beacon chain.
**[BROLL: deprecating — quote: "we're deprecating EIP-1011 in favor of new design"]**
A few lines down, the notes record: "Danny: we're deprecating EIP-1011 in favor of new design." The proposal was 56 days old.

**[BROLL: hio22 — headline: September 13, 2018, Danny Ryan on Hashing It Out]**
That September, Danny Ryan came on Hashing It Out to explain the decision to the two hosts who had puzzled over it. He gave three reasons.
**[BROLL: reason-signatures — headline: reason one, signatures]**
One: checking validators' signatures inside Ethereum's virtual machine was so slow that it forced the 1,500 ether minimum.
Two: proof of stake and sharding were being built as separate systems, each with its own validators and its own rewards.
**[BROLL: reason-flaw — headline: reason three, a flaw]**
And three, which he said few people outside had heard: a flaw in how his own contract handled votes.

**[CLIP 3 | HIO22 @ 7:16 | Danny Ryan | ~28s]**
> "And so that was going to set back the FFG effort on the order of at least four months, which at that point, you push that back and taking all these other things into account for the reasons that we might want to switch, all of a sudden, it's really starting to look like if we have a better design, let's go with the better design. Let's get this thing out. Let's Do it right."

**NARRATOR:**
**[CHART: compare, the cancelled contract and the chain that replaced it]**

So the timetable was torn up for a better train. A separate chain, with its own rules. A deposit of 32 ether instead of 1,500.
**[BROLL: phases — headline: phase 0, phase 1, phase 2]**
And a rollout in phases. Phase 0 was the beacon chain alone. Phase 1 added shard chains that only carried data. Phase 2 let those shards run programs.

**[BROLL: one-way — quote: "and not necessarily back"]**
Ryan was plain about the fare. Ether would go from the old system to the new one, in his words, "and not necessarily back, at least on the short to medium term." It was a one-way ticket.

---

## Scheduled Jan 3, 2020 · Phase 0 · Arrived Dec 1 (9:00–11:50)

**NARRATOR:**
**[BROLL: jan-3 — headline: target, January 3, 2020]**
The first printed time for phase 0 came on June 13th, 2019. On a developers' call, researcher Justin Drake proposed a target for the beacon chain's first block: January 3rd, 2020, 11 years to the day after Bitcoin's. Reports at the time stressed that nothing was settled. January 3rd came and went without a launch.
In July 2020, Drake wrote that the earliest practical date now looked like January 3rd, 2021. Buterin said publicly that he disagreed, and argued for going sooner.

**[BROLL: zerouali — headline: October 2, 2020, Hashing It Out asks an engineer]**
On October 2nd, 2020, Hashing It Out put the question to someone writing the software. Mehdi Zerouali is a co-founder of Sigma Prime, the firm behind a beacon chain client called Lighthouse:

**[CLIP 4 | HIO93 @ 9:02 | Mehdi Zerouali | ~14s]**
> "We'll be shipping ETH2 in various phases. So phase zero is the first phase that will be introduced hopefully in a few weeks time, a couple of months, the latest. Certainly this year, that's what we're aiming for."

**NARRATOR:**
**[BROLL: deposit-post — archival: Ethereum Foundation blog, "eth2 quick update no. 19", November 4, 2020]**
A month later, the foundation published the conditions of carriage. A deposit contract on the old chain. An earliest start of noon UTC on December 1st.
**[BROLL: n-16384 — stat: 16,384 deposits of 32 ether]**
And a threshold: 16,384 deposits of 32 ether each, in the contract seven days ahead. That is 524,288 ether, sent one way.

**[BROLL: genesis — headline: December 1, 2020, 12:00:23 UTC]**
The threshold was met in the final week. At 12:00 and 23 seconds UTC on December 1st, 2020, the beacon chain produced its first block.

**[BROLL: phase0-status — thennow: 333 days late, 30 days early]**
Status: arrived. Against the January 2020 target, it was 333 days late. Against Zerouali's "certainly this year," it was on time, with 30 days in hand.

**[BROLL: empty-train — quote: no transactions, no way off]**
It was a strange train, though. It carried no transactions, and nobody who boarded could get off. Two weeks after launch, Hashing It Out held a panel. Ben Edgington of ConsenSys explained what happens to a validator who is thrown out, and how long the wait for the junction might be:

**[CLIP 5 | HIO98 @ 29:19 then 50:06 | Ben Edgington | ~21s, two cuts]**
> "and your ETH is the remaining stake 31.6 ETH or whatever is then locked up until we merge ETH1 and ETH2 which could be a year year and a half two years away"
> "but the pressure is on honestly to to do the merge earlier and get eth1 off proof of work and onto proof of stake"

---

## Scheduled Late 2021 · The Merge · Arrived Sept 15, 2022 (11:50–15:00)

**NARRATOR:**
**[BROLL: reorder — headline: the junction moves up the line]**
That pressure re-ordered the board. In the original plan, the old chain was folded in last, after the shards. By late 2020 that junction had been moved up the line, ahead of sharding, and given a name: the Merge.

**[BROLL: tbp350 — headline: May 2021, Paul Hauner on The Bitcoin Podcast]**
In May 2021, The Bitcoin Podcast interviewed Paul Hauner of Sigma Prime, who worked on Lighthouse. That same week, he said, client teams expected to run a test network that moved the old chain's transactions onto the new one. Then he gave our host a time, and a warning about times:

**[CLIP 6 | TBP350 @ 2:00:56 | Paul Hauner | ~20s]**
> "So I think the timeline for that is probably the end of this year, early next year. These timelines always tend to blow out in my experience. So you can know what we're trying to make it happen end of this year, probably next year. But historically things are going a bit longer."

**NARRATOR:**
**[BROLL: renaming — headline: January 24, 2022, the name Eth2 is retired]**
The log from there. December 9th, 2021: the fifth postponement of the Ice Age. January 24th, 2022: the name Eth2 is retired. The two halves are now the execution layer and the consensus layer.
**[BROLL: beiko — quote: "It won't be June"]**
April 2022: Tim Beiko, who ran the core developers' calls, posts an update. "It won't be June, but likely in the few months after."
June 30th: the sixth postponement, and the last.

**[BROLL: merge-post — archival: Ethereum Foundation blog, "Mainnet Merge Announcement", August 24, 2022]**
Then, on August 24th, 2022, a firm announcement. The switch would be triggered not by a clock but by a number: the moment the chain's total difficulty reached 58,750 followed by 18 zeros. That was expected, the post said, between September 10th and 20th.
**[BROLL: ttd-code — archival: go-ethereum v1.10.23, params/config.go]**
Here is that number in the Go Ethereum client: one constant. When the work piled up on the chain passes it, mining is over.

**[BROLL: last-block — headline: block 15,537,393, the last one mined]**
September 15th, 2022, at 06:42 and 42 seconds UTC. Block 15,537,393 is the last ever mined on Ethereum. Just 17 seconds later, block 15,537,394 is proposed by a validator. The chain did not stop.

**[BROLL: merge-status — thennow: hoped for late 2021, arrived September 15, 2022]**
Status: arrived. Against Hauner's hoped-for end of 2021, it was 258 days late. Against his warning that these timelines "always tend to blow out," it was right on time.
Against Ben Edgington's range of one to two years, it landed at 21 months. And against the first timetable of all, the one from August 2015, it was 5 years and 9 months late.

**[BROLL: energy — stat: 0.0026 terawatt-hours a year]**
The mining stopped that morning. The foundation's site now puts the whole network's electricity use at about 0.0026 terawatt-hours a year.

---

## Doors Locked · Withdrawals · Arrived April 12, 2023 (15:00–17:05)

**NARRATOR:**
**[BROLL: doors — quote: Danny Ryan, 2018, "Validators can't even withdraw yet"]**
The train had arrived, and the doors stayed locked. Staked ether still could not be taken out. Danny Ryan had said so on our show back in 2018: "Validators can't even withdraw yet. So you have to really be like an early adopter."

**[BROLL: roundtable — headline: August 2022, The Bitcoin Podcast roundtable]**
In August 2022, a month before the Merge, the question came up at The Bitcoin Podcast's own roundtable. A guest named Joe had been listening to the developers' calls, and he was not reassured:

**[CLIP 7 | TBP399 @ 32:48 then 33:14 | Joe, roundtable guest | ~26s, two cuts]**
> "there's no code after the merge to take your eth out so once you stake your eth it's locked in there effectively forever until somebody writes some code in the geth client to say end stake and give me my stake back"
> "they say it's going to happen within six to twelve months after the merge is complete but i mean ethos proof of stake seven years ago right"

**NARRATOR:**
**[BROLL: buterin-soon — quote: "it's going to be enabled soon"]**
That October, a month after the Merge, Vitalik Buterin joined Hashing It Out. He called withdrawals "the last very simple and dumb thing that's not yet enabled," left out to get the Merge done faster. Then he added: "it's going to be enabled soon."

**[BROLL: shapella-post — archival: Ethereum Foundation blog, "Shapella Mainnet Announcement", March 28, 2023]**
The time went up on the board on March 28th, 2023. An upgrade called Shapella, at epoch 194,048: April 12th, at 22:27 UTC.

**[BROLL: withdraw-status — stat: 209 days after the Merge]**
Status: arrived, 209 days after the Merge, just under seven months. The six to twelve that our guest had heard, and doubted, held up. For the first depositors of November 2020, the one-way ticket had lasted 29 months.

**[BROLL: finality-2023 — headline: service disruption, May 11 and 12, 2023]**
One service disruption for the log. A month later, on May 11th and 12th, 2023, the chain stopped finalizing, twice. Cointelegraph timed the first at around 25 minutes and the second at more than an hour. Blocks kept coming, and it recovered without intervention.

---

## Scheduled 2022–23 · 64 Shards · Cancelled (17:05–19:35)

**NARRATOR:**
**[BROLL: one-more — headline: one more departure, called in May 2021]**
One more departure was called in that 2021 interview. After the Merge, Paul Hauner said, came the upgrade meant to add capacity:

**[CLIP 8 | TBP350 @ 2:01:24 | Paul Hauner | ~19s]**
> "and then after that our next big goal is to implement charting so that's what we say you know the we implement you know additional versions of Ethereum then allow them to all run together this thing is probably like you know late next year looking at maybe the year after"

**NARRATOR:**
**[BROLL: n-64 — stat: 64 shards to start]**
Sharding meant many chains running side by side. In June 2020, Danny Ryan's status report for the foundation had put a figure on it: "we expect there to be 64 shards to start."
**[BROLL: rollup-roadmap — headline: October 2, 2020, "A rollup-centric ethereum roadmap"]**
But the plan was already bending. On October 2nd, 2020, Buterin had posted what he called a rollup-centric roadmap. Let outside networks do the computing, and let Ethereum hold their data.

**[BROLL: no-shards — quote: "Shard chains are no longer part of the roadmap."]**
Today the foundation's roadmap says it in one line: "Shard chains are no longer part of the roadmap."
Status: cancelled. A replacement service operates.

**[BROLL: blobs — headline: March 13, 2024, blobs]**
It is called blobs. On March 13th, 2024, the Dencun upgrade let rollups post their data in cheap, temporary packets. The proposal still carries the old name in its title: "Shard Blob Transactions."
**[BROLL: peerdas — headline: December 3, 2025, PeerDAS]**
On December 3rd, 2025, the Fusaka upgrade added PeerDAS, so that nodes check the data by sampling it, not by downloading all of it.
The limit has since stepped up from 6 blobs a block at launch to 21.

**[BROLL: prysm — stat: participation falls to 75 percent]**
Fusaka also brought the second disruption on the log. Hours after it went live, a bug in one client, Prysm, stalled its nodes, and participation fell to 75 percent. Finality needs two-thirds, and it held.

**[BROLL: n-2048 — thennow: 1,500 minimum then, 2,048 maximum now]**
One last entry. In May 2025, the Pectra upgrade raised the most a single validator can hold from 32 ether to 2,048. The cancelled design of 2018 asked 1,500 as a minimum. The running one allows 2,048 as a maximum, and still lets you board with 32.

---

## The Board Tonight (19:35–22:10)

**NARRATOR:**
**[BROLL: platform — video: a commuter train pulling out of a station]**
So here is the board as it reads tonight, November 29th, 2026.
**[BROLL: slot-now — stat: slot 15,765,472]**
As we record, the beacon chain is at slot 15,765,472. It has run for 2,189 days, and in under two days it turns six. `[DATA: public beacon node, 2026-11-30 03:35 UTC: head slot 15,765,472, finalized epoch 492,669]`

**[CHART: tiles, the service tonight]**
`[DATA: validatorqueue.com, 2026-11-30 03:35 UTC: 44.7M ETH staked (36.55%), 756,511 active validators, APR 2.43%, entry queue 554,973 ETH / 9 d 15 h, exit queue 7,628 ETH / 1 d]`

About 44.7 million ether is staked, a little over 36 percent of all there is, across 756,511 active validators.
**[BROLL: queue-page — archival: validatorqueue.com, live, November 2026]**
The queue to get in holds about 555,000 ether, and takes more than nine days. The queue to get out takes one.

**[BROLL: ryan-yield — quote: "If 40 million ETH is validating, validators make two and a half percent"]**
In 2018, with the numbers, as he put it, very much up in the air, Danny Ryan sketched the pay scale for our hosts. With 10 million ether staked, about 5 percent a year. With 40 million, two and a half.
**[BROLL: yield-now — thennow: 2.5 percent sketched, 2.43 percent paid]**
Tonight, with 44.7 million staked, the rate is 2.43 percent.

**[BROLL: rows — headline: the rows, top to bottom]**
Now the rows, top to bottom. Serenity, scheduled 2016: arrived September 2022. Casper FFG, the contract: cancelled, though its gadget finalizes the chain today. Casper CBC: never given a platform. Phase 0, the Merge and withdrawals: all arrived. The 64 shard chains: cancelled, replacement running.

**[BROLL: ssf — stat: about 15 minutes to finality]**
Two rows show no time at all. The first is single slot finality. A block still takes about 15 minutes to become final, and the roadmap lists the fix without a date.
The second is the next upgrade, Glamsterdam. It ran on the Sepolia test network on October 6th.
**[BROLL: hoodi-post — archival: Ethereum Foundation blog, "Glamsterdam on Hoodi Postponed", October 22, 2026]**
Its second rehearsal, set for October 26th, was postponed four days beforehand, to study how its new gas pricing interacts with contracts already deployed.
**[BROLL: glam-status — archival: ethereum.org, the Glamsterdam roadmap page, "Mainnet date not yet set"]**
The foundation's page reads: "Mainnet date not yet set." Status: delayed.

**[BROLL: pattern — quote: years ahead, weeks ahead]**
The log shows a pattern, and it cuts both ways. Almost every time printed years ahead was missed. Almost every time printed weeks ahead was kept. And the people who gave the dates on our shows mostly warned, as they gave them, that the dates would slip.

**[BROLL: ryan-close — quote: "This stuff takes time, but we're doing it right. It's coming."]**
Danny Ryan signed off in September 2018 like this: "This stuff takes time, but we're doing it right. It's coming." Four years later, it came.

**[BROLL: sources — headline: sources in the show notes]**
Every time on tonight's board has a source, listed with this episode, and the archive episodes are linked there. This board is not investment advice.
**[BROLL: next-time — headline: next departure, Episode 12]**
Please mind the gap. The next Then to Now departure is Episode 12, Mining: From Garages to Gigawatts.

**[OUTRO STING]**
