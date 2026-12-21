# Episode 9: Drivechains & Bitcoin L2s

**Status:** draft 1 (2026-11-29), for approval. Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-29 ~18:00 UTC.
**Shape:** a planning hearing for a proposal that has sat on the agenda for eleven years. The narrator is the clerk of the hearing: formal, fair to every speaker, a little dry. The applicant's case in his own words, three objections from the floor taken one at a time, the vote that never came, a site visit to what was built next door without permission, and a minute of the hearing that checks the applicant's forecast.
**Target runtime:** about 19 minutes (about 2,400 narration words plus about 3:25 of archive clips)
**Archive sources:** HIO158 *Paul Sztorc of LayerTwo Labs: Drivechains, Scaling Bitcoin without Compromise* (2024-03-08); HIO154 *Robin Linus of ZeroSync / BitVM* (2024-01-11); HIO51 *Blockstream: Andrew Poelstra* (2019-07-04); TBP48 *Inertia, My Friend!* (2016-03-28). Paraphrased only: TBP148 *Controversial Persona*, with Samson Mow (2017-08-20).

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## Clerk's Notice: Application 300 (0:00–2:00)

**NARRATOR:**
**[BROLL: docket — graphic: the notice pinned to the board]**
This hearing concerns a planning application. The site is Bitcoin. The applicant is Paul Sztorc, a researcher with a background in statistics and economics, and he first laid his plans on the table on November 24th, 2015.
**[BROLL: truthcoin-post — archival: truthcoin.info, "Drivechain - The Simple Two Way Peg", 24 Nov 2015]**
He called the proposal Drivechain. He is asking for permission to build on the land next door: new blockchains, joined to Bitcoin, that use real bitcoin and leave the main site as it stands.
**[BROLL: eleven-years — graphic: stat]**
The clerk notes that the application has been on the agenda for eleven years. It has never been approved. It has never been formally refused.
**[BROLL: hio158-page — archival: the Hashing It Out episode page, March 8, 2024]**
In an interview with Hashing It Out, the sister show to The Bitcoin Podcast, published in March 2024, the applicant told our hosts what he expected if permission ever came:

**[CLIP 1 | HIO158 @ 18:38 | Paul Sztorc | ~26s]**
> "Whereas with Bit300, the coins move over. It's the coins that move. They're not attached to an identity. The coins move over, and then they can change hands on the L2. Now, I didn't realize when I first came up with this idea, I thought that was kind of a footnote, but now I see that it's probably the thing that will make this the winning L2 out of them all."

**NARRATOR:**
**[BROLL: winning-l2 — graphic: quote]**
"The winning L2 out of them all." That is the forecast before this hearing.
**[BROLL: order-of-business — graphic: the agenda]**
The order of business is as follows. The applicant's case, in his own words. Three objections from the floor, taken one at a time. The vote. Then a site visit, because while this application waited, other people built on the neighbouring plots and asked nobody.

**[BROLL: roll-call — graphic: headline]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. Your clerk will read the record.

**[STING]**

---

## Item One: The Plans (2:00–4:25)

**NARRATOR:**
**[BROLL: sidechains-2014 — graphic: headline]**
Some background, for the record. The idea of a sidechain was set out on October 22nd, 2014, in a paper by nine authors, several of them founders of a company called Blockstream.
**[BROLL: two-way-peg — graphic: quote]**
Lock a bitcoin on the main chain, and an equal coin appears on a second chain with rules of its own. Lock that coin over there, and the original is released. The arrangement is called a two-way peg.
**[BROLL: way-back — graphic: quote]**
The hard part is the way back. Bitcoin cannot see another chain. Somebody has to tell it that a withdrawal is honest, and the whole of tonight's argument is about who that somebody should be.

**[BROLL: two-documents — graphic: headline]**
The applicant's answer is in two documents. BIP 300, titled "Hashrate Escrows," was assigned its number on August 14th, 2017. BIP 301, "Blind Merged Mining," followed in July 2019. Both are still marked "Draft."
He explained the first of them to our hosts like this:

**[CLIP 2 | HIO158 @ 37:39 | Paul Sztorc | ~31s]**
> "in BIP300, all the coins sent to a certain sidechain, they're all in one UTXO. So when you deposit, you thread the UTXOs and you just keep... you have like an account. And then there's this one account that maybe it has like 50,000 BTC in it. And over on the side chain, there's 50,000 coins. Each deposit creates a coin over there. And the coins over there are governed by their own piece of software."

**NARRATOR:**
**[BROLL: one-pot — graphic: quote]**
One pot of coins for each sidechain, held on Bitcoin itself. What happens on the far side is the sidechain's own business: bigger blocks, private payments, a prediction market. Bitcoin's own rules do not change.
**[BROLL: bip301-code — archival: BIP 301, abstract, github.com/bitcoin/bips]**
BIP 301 covers how the sidechain's blocks get made. In ordinary merged mining, a miner runs the second chain's software alongside Bitcoin's. In the blind version the miner runs nothing new. Sidechain users assemble each block themselves and bid, in bitcoin, for a miner to include its fingerprint. The miner takes one bid per sidechain, every ten minutes.
**[BROLL: nine-words — graphic: quote]**
Our hosts asked him to describe the whole design in ten words or fewer. The applicant used nine. "When devs compete, users win. Fees align miners' incentives."

---

## Item Two: The Escrow (4:25–7:15)

**NARRATOR:**
**[BROLL: who-signs — graphic: headline]**
Now the page of the plans that fills the public gallery. Who approves a withdrawal? The applicant did not soften it:

**[CLIP 3 | HIO158 @ 40:14 | Paul Sztorc | ~28s]**
> "in BIP300 the miners can take all of the money. They are the ones who set the withdrawal location. And it's not so easy as they just take it the next day. They have to wait a very long time. They have to fully endorse this long, lengthy process where it's all governed by this one hash that is the same in two locations. So it's very, very, very transparent. It's all very intentional. There's no sense in which something is like, oh, we made a mistake or we got confused. It's very, very, very slow."

**NARRATOR:**
**[BROLL: bip300-code — archival: BIP 300, "D2 (The Withdrawal List)", github.com/bitcoin/bips]**
The slowness is written into the document. Withdrawals leave a sidechain together, as one bundle. Each new Bitcoin block can move that bundle's score up or down by one. It succeeds at 13,150.
**[CHART: steps, how a BIP 300 withdrawal clears]**
It expires after 26,300 blocks, which is about six months. The document's own estimate for an honest withdrawal is three to six months.
**[BROLL: fast-lane — graphic: quote]**
Users in a hurry are not expected to wait. They would swap with somebody who already holds coins on the other side, and leave the slow lane for final settlement.

**[BROLL: security-budget — graphic: headline]**
So why would miners behave? Here the applicant makes his central argument, and it concerns Bitcoin's security budget: the money that pays miners as the supply of new coins runs down.

**[CLIP 4 | HIO158 @ 42:37 then 43:36 | Paul Sztorc | ~28s, two cuts]**
> "And that is where the second part comes in, which is the fees. In BIF300, it's an L2, but all the fees go to the L1 miners. So it's the vertically integrated incentive. It's the same. Whereas in the other L2s, this just isn't the case."
> "my guess is that the l1 fees on the future will stay at around 500 000 but the l2 the total number of l2 transactions I think could grow to a planetary scale very, very quickly."

**NARRATOR:**
**[BROLL: fees-oct-2023 — graphic: thennow]**
The figures he and our hosts read out during that conversation were about 2.3 million dollars a day in fees on Ethereum, as a seven-day average, against a little over half a million on Bitcoin. Those sit close to the public data for October 2023, which is when the conversation appears to have been recorded. `[DATA: DefiLlama daily fees, Oct 2023 averages: Bitcoin $678k, Ethereum $3.08M]`
**[BROLL: golden-goose — graphic: quote]**
His reasoning was that a miner collecting a steady share of a large stream of fees has no motive to empty the pot once. He compared it to killing the goose that lays the golden egg.
The applicant rests.

---

## First Objection: The Miners Hold the Keys (7:15–9:10)

**NARRATOR:**
**[BROLL: floor-open — graphic: headline]**
The floor is open. The first objection concerns the escrow, and it was put on our own network, in an episode published eight weeks before the applicant's. The objector is Robin Linus, the researcher behind a rival design called BitVM.

**[CLIP 5 | HIO154 @ 19:18 | Robin Linus | ~26s]**
> "Bit 300 is much simpler. However, at the end of the day, you trust the miners. You trust that the majority of the miners over a period of like six months or so is honest. And that is an assumption that might not be true. Or this is an assumption that might be profitable to game it. And that's why there are controversies around BIP-300."

**NARRATOR:**
**[BROLL: todd-post — archival: petertodd.org, "Drivechains: A Detailed Analysis", Oct 13, 2023]**
The same objection was filed at greater length on October 13th, 2023, by the Bitcoin developer Peter Todd, in an essay titled "Drivechains: A Detailed Analysis."
**[BROLL: no-challenge — graphic: quote]**
He pointed out that the design gives nobody a way to challenge a vote with proof of theft. "In the drivechain model," he wrote, "miners absolutely can steal funds."

**[BROLL: applicant-reply-1 — graphic: quote]**
The applicant's reply is on the record. A majority of miners, he told our hosts, can already block the penalty transaction that protects a Lightning channel, and can hold any coin on the chain hostage. On his account every second layer trusts them already. His design admits it, and makes any theft slow and public.
**[BROLL: linus-concedes — graphic: quote]**
The clerk notes that Mr. Linus granted part of this. If a cartel of miners controlled the chain for six months, he said, "we basically cannot do anything about it." His own design, by his account, breaks if its users are censored for about a week.

---

## Second Objection: What Miners Are For (9:10–10:55)

**NARRATOR:**
**[BROLL: job-description — graphic: headline]**
The second objection is about incentives. Today a miner's job is narrow: put transactions in order and collect the fees. Under these plans, miners would also vote on where other people's money goes.
**[BROLL: todd-scale — graphic: quote]**
Mr. Todd argued that a miner who means to vote properly has to run a node for every sidechain, dozens or hundreds of them. He called that "an obvious economy of scale that will significantly centralize mining."
**[BROLL: todd-prize — graphic: quote]**
He raised a second worry. A pot that a majority of hash power can empty is a prize worth fighting over. "We do not want there to be more incentives to 51% attack!"
**[BROLL: todd-trivial — graphic: quote]**
And he doubted the reward itself. With no limit on sidechain block space, he wrote, there was "no reason to expect" the bidding to produce "anything more than trivial fees."

**[BROLL: applicant-reply-2 — graphic: quote]**
The applicant's answer, given to our hosts, was that mining is already a business of scale. The newest machines. Cooling. Power contracts large enough to be paid for switching off. He asked why one more cost, a piece of software that can sit on a rented server, should be the one that is singled out.
**[BROLL: nothing-to-test — graphic: quote]**
The clerk records that neither side could test its claim. Nothing had been built to test it on.

---

## Third Objection: Just Use a Federation (10:55–13:15)

**NARRATOR:**
**[BROLL: federation-idea — graphic: headline]**
The third objection is the shortest. If the escrow has to be trusted to somebody, why change Bitcoin at all? Choose a group of known companies. Give each one a key. Require most of them to sign. That is a federation, and it needs nobody's permission.
**[BROLL: mow-2017 — graphic: quote]**
One was already under construction. In August 2017, Samson Mow, then chief strategy officer at Blockstream, told our hosts that a product called Liquid would be on the market early the following year.
**[BROLL: liquid-launch — archival: Blockstream, "The Launch of the Liquid Network", Oct 10, 2018]**
It took a little longer. Blockstream announced that Liquid was live on October 10th, 2018, with 23 member companies. Its first block is dated September 27th.
In 2019, one of the company's researchers, Andrew Poelstra, described the arrangement on Hashing It Out:

**[CLIP 6 | HIO51 @ 45:28 | Andrew Poelstra | ~20s]**
> "Blockstream's Liquid, which is a side chain. It's a federated side chain. It's an independent blockchain, but you can move Bitcoins onto it and off of it. And when the Bitcoins moved on, they're basically in custody of a consortium of participants. There's 11 of 15 participants need to sign to move the coins back."

**NARRATOR:**
**[BROLL: tbp48-page — archival: the TBP48 episode page, "Inertia, My Friend!", March 28, 2016]**
A second neighbour had been surveying its plot even earlier. In March 2016, our hosts read the home page of a project called Rootstock aloud on air. It promised smart contracts, a two-way peg to Bitcoin, and rewards for Bitcoin's miners through merged mining. One host had doubts:

**[CLIP 7 | TBP48 @ 55:41 | TBP host | ~15s]**
> "My big answer off the top is I don't think rootstock is decentralized. I think it works on a side chain kind of thing. And that side chain is secured by like federated miners or what they're called."

**NARRATOR:**
**[BROLL: instead-of — graphic: quote]**
The applicant's plans were drawn against exactly this. The opening sentence of BIP 300 says its withdrawals are governed by proof of work, "instead of a federation or fixed set of pubkeys."
Three objections. The escrow, the incentives, the federation. The clerk closes the floor.

---

## The Vote That Never Came (13:15–16:20)

**NARRATOR:**
**[BROLL: no-chamber — graphic: quote]**
Which brings the hearing to the vote. Bitcoin has no council chamber and no chair. A change of this kind becomes real only when the people who run the software adopt it. The applicant understood the procedure:

**[CLIP 8 | HIO158 @ 57:34 | Paul Sztorc | ~35s]**
> "The question of how close it is adopted by Bitcoin Core, I think that the policy of Bitcoin Core is not to touch anything if it's controversial. So as long as the controversy lasts, there will be a sort of stalemate in Bitcoin Core. But I think that probably the miners, the Bitcoin miners only very recently found out about this idea as of like July or something. And I think that that is the more interesting direction to probably go is to have them activated unilaterally."

**NARRATOR:**
**[CHART: steps, eleven years on the agenda]**
The record shows the following.
In May 2017, the proposal went to the Bitcoin developers' mailing list for discussion. It received its BIP number that August.
**[BROLL: pr-28311 — archival: github.com/bitcoin/bitcoin, pull request #28311, opened August 22, 2023]**
On August 22nd, 2023, the developer Luke Dashjr opened pull request 28311 against Bitcoin Core: a rough-draft rewrite of the BIP 300 logic. It carried no activation code. It was a place to read the plans line by line.
It drew 45 comments. Mr. Todd and the applicant argued in it directly.
**[BROLL: pr-closed — graphic: quote]**
On March 6th, 2024, a maintainer closed it in two sentences. The discussion, the note said, had run its course, "and it ultimately turned non-technical."
The clerk observes that our interview with the applicant was published two days later.

**[BROLL: enforcer-repo — archival: github.com/LayerTwo-Labs/bip300301_enforcer]**
His company, LayerTwo Labs, then took the route he had described to our hosts. In June 2024 it began publishing an "enforcer": separate software that miners could run beside an unmodified Bitcoin node to apply the BIP 300 and 301 rules themselves. No such activation has taken place on Bitcoin.
**[BROLL: it-cannot — graphic: quote]**
By September 2026 the applicant no longer expected one. "Bitcoin cannot activate any soft forks, for the foreseeable future," he told the news site crypto.news.

**[BROLL: ecash-site — archival: ecash.com, November 2026]**
So he left the room. In April 2026 he announced a hard fork: a copy of Bitcoin's ledger, under the name eCash, with drivechains switched on. Holders of bitcoin would find matching balances on the new chain.
**[BROLL: satoshi-coins — graphic: quote]**
One part of the plan drew loud objection. According to CoinDesk, the new chain's equivalent of the coins attributed to Satoshi Nakamoto would not simply sit there; a share was to be assigned to early backers.
**[BROLL: block-973728 — archival: block 973,728 on mempool.space, October 29, 2026]**
The split was first pencilled in for block 964,000, in August. It came at Bitcoin block 973,728. That block was mined on the 29th of October, 2026.
**[BROLL: ecash-hashrate — graphic: thennow]**
LayerTwo Labs says five sidechains were available at launch. Within a week, by one press count, the new chain had just under one exahash per second of mining power. Bitcoin has about a thousand. `[DATA: mempool.space hashrate, 2026-11-29: 1,003 EH/s; eCash 943 PH/s on Nov 4 per news.bitcoin.com]`
**[BROLL: hard-fork-irony — graphic: quote]**
The applicant's first post on the subject, in 2015, promised that with sidechains "all hard forks can become soft forks." Bitcoin itself was not changed. Application 300 is still marked Draft.

---

## Site Visit: The Neighbouring Plots (16:20–19:05)

**NARRATOR:**
**[BROLL: bridge-build — video: Hoover Dam bypass bridge under construction, time lapse]**
The hearing now moves outside. Nothing on this walk needed a vote.
**[BROLL: liquid-now — archival: liquid.network, live, November 2026]**
Plot one, Liquid. Eight years after launch, the federation holds about 3,400 bitcoin. `[DATA: liquid.network API, 2026-11-29: 3,433 L-BTC]`
**[BROLL: rootstock-report — archival: rootstock.io, merged mining report, Q2 2026]**
Plot two, Rootstock, which went live in January 2018. On one count the host from 2016 has been answered: by Rootstock's own report, pools holding about 84 percent of the hash rate that secures Bitcoin now merge-mine it.
**[BROLL: rootstock-peg — graphic: stat]**
On the other count he has not. The bridge is still signed by a federation, and the chain carries about 1,050 bitcoin. `[DATA: Rootstock public node, 2026-11-29: 1,046 RBTC in circulation]`
**[BROLL: sbtc-post — archival: stacks.co, "The sBTC Mainnet Release is Live with Bitcoin Deposits", December 2024]**
Plot three, Stacks. Its bitcoin-backed token, sBTC, opened for deposits in December 2024 behind a set of 15 signers. About 2,500 bitcoin today. `[DATA: DefiLlama, 2026-11-29: Stacks sBTC $149.5M]`
**[BROLL: bitvm-plot — graphic: headline]**
Plot four belongs to the first objector. BitVM, which Mr. Linus published in October 2023, tries to replace "trust most of the signers" with "trust that one honest party is watching." In January 2026 a network called Citrea opened on Bitcoin's main network with a bridge built on it. Its applications hold about 7 million dollars. `[DATA: DefiLlama chain TVL, 2026-11-29: Citrea $7.3M]`

**[BROLL: rush-2024 — graphic: headline]**
Then there was the rush of 2024, when a wave of new projects took the name "Bitcoin layer two." By DefiLlama's count, Merlin peaked at 529 million dollars in May of that year. Bitlayer reached 407 million in December, and Core just over a billion the same month.
**[BROLL: rush-now — graphic: thennow]**
As we record: 7 million, and under half a million each for the other two. `[DATA: DefiLlama chain TVL, 2026-11-29: Merlin $7.2M, Bitlayer $0.40M, CORE $0.35M]`

**[BROLL: llama-wbtc — archival: DefiLlama, WBTC, November 2026]**
The clerk then walked further down the road, off Bitcoin's land altogether. The largest crowd was here.
**[CHART: bars, where bitcoin sits off its own chain]**
Wrapped Bitcoin is a token on other chains, backed by coins in the hands of a custodian. It launched in January 2019 and stands at about 117,000 bitcoin. Coinbase's version, launched in September 2024, holds about 107,000. `[DATA: DefiLlama and CoinGecko, 2026-11-29: WBTC $7.03B, cbBTC $6.42B, BTC $59,985]`
**[BROLL: thirty-to-one — graphic: stat]**
Together, those two are worth more than 13 billion dollars. Liquid, Rootstock and sBTC together come to about 420 million. Roughly thirty to one.
**[BROLL: one-step-further — graphic: quote]**
The third objection said: just use a federation. The market went one step further, and used a custodian.

---

## The Applicant's Forecast (19:05–21:05)

**NARRATOR:**
**[BROLL: forecast-three — graphic: headline]**
The clerk returns to the forecast. It had three parts.
First, that this design would be the winning layer two. It was never switched on where it was meant to run. The record cannot say.
**[BROLL: llama-fees — archival: DefiLlama, fees by chain, November 2026]**
Second, that fees on Bitcoin itself would hold at around half a million dollars a day. Over the last seven days they averaged about 172,000. `[DATA: DefiLlama, 7 days to 2026-11-29: Bitcoin $1.21M]`
**[BROLL: under-one-percent — graphic: stat]**
Over the most recent 144 blocks, fees came to under one percent of what miners earned. `[DATA: mempool.space reward stats, blocks 977,958–978,101: 3.24 BTC fees of 453.24 BTC]`
**[CHART: compare, fees per day on Bitcoin and on its second layers]**
Third, that fees on Bitcoin's second layers would grow to a planetary scale. Across the eleven Bitcoin sidechains and layer twos that DefiLlama tracks, fees over the same week averaged under 4,000 dollars a day, combined. `[DATA: DefiLlama, 7 days to 2026-11-29: $27.0k across Rootstock, Stacks, Bitlayer, Merlin, BOB, Core, BSquared, Hemi, Citrea, Mezo, GOAT]`
**[BROLL: prize-shrank — graphic: thennow]**
One more entry. The Ethereum figure held up as the prize, 2.3 million dollars a day, is now about 211,000. `[DATA: DefiLlama, 7 days to 2026-11-29: Ethereum $1.48M]` Fees fell on the neighbours' land as well.

**[BROLL: tron-credit — graphic: quote]**
In the applicant's favour, the record shows this. He told our hosts that most transactions by then were a dollar token on the Tron network, and that for a huge part of the market this was decentralization enough.
**[BROLL: tron-fees — graphic: stat]**
Tron's fees last week ran at about 667,000 dollars a day, nearly four times Bitcoin's. `[DATA: DefiLlama, 7 days to 2026-11-29: Tron $4.67M]` The demand he described was real. It settled where no hearing was required.

**[BROLL: they-dont-exist — graphic: quote]**
After the interview, one of our hosts was asked whether he would build on a drivechain. His answer was four words long. "Well, they don't exist."
On Bitcoin, that remains accurate.

---

## The Minute of the Hearing (21:05–22:25)

**NARRATOR:**
**[BROLL: minute — graphic: headline]**
The minute of this hearing reads as follows. Application 300: not approved, not refused, not withdrawn. The applicant has built on land of his own.
**[BROLL: minute-objections — graphic: quote]**
Objection one, the escrow: untested on Bitcoin. Objection two, the incentives: untested. Objection three, the federation: adopted next door, at modest size, and overtaken by plain custody.
**[BROLL: open-question — graphic: quote]**
The question underneath all of it stays open. As the supply of new coins runs down, something has to pay Bitcoin's miners. The applicant said second layers would. On the evidence so far, they do not. Nobody else at this hearing proposed anything that does.
**[BROLL: who-holds-keys — graphic: quote]**
None of this is advice about what to hold. If you move bitcoin onto any of these plots, find out who holds the keys on the way back.

**[BROLL: sources — graphic: headline]**
Every date and figure read into the record is listed in the description, along with the archive episodes.
**[BROLL: next-time — graphic: headline]**
The next item in this series: accepting bitcoin in a shop, with nobody in the middle.
This hearing is adjourned.

**[OUTRO STING]**
