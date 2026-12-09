# Episode 4: ICO Mania Post-Mortem

**Status:** draft 2 (2026-11-22), rewritten as an investigation; for approval. Every claim, number and date is in the claim table in `fact-check-and-show-notes.md`. `[DATA]` values pulled from the CoinGecko API on 2026-11-23 ~02:20 UTC (evening of Nov 22, US time); refresh on production day.
**Shape:** an audit. Open the case file on each big raise, follow the money to where it ended up, then check the show's own record.
**Target runtime:** about 18:44 (about 2,300 narration words plus about 3:00 of archive clips)
**Archive sources:** TBP133 *ICO Woes with MyEtherWallet* (2017-06-16); TBP166 *ATMs and ICOs* (2017-11-12)
**Liftable passage:** the section `OUR OWN FILE` is self-contained. Nothing before or after it refers to UpToken, so it can be cut whole.

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## A PRETTY WEBSITE (0:00–1:04)

**[CLIP 1 | TBP133 @ 24:27 | TBP host | ~14s]**
> "I can come up with an idea right now, slap an ICO on it and probably make millions of dollars if I just have a pretty website and I know the right kind of people that will say, yeah, we'll do that."

**NARRATOR:**
**[BROLL: tbp133-page — archival: the TBP133 episode page, June 2017]**
Nobody on the call treated that as a joke. It was a fair summary of how money was being raised in the summer of 2017.
**[BROLL: gold-rush — film: Chaplin's The Gold Rush, 1925, public domain]**
By the tracker CoinSchedule's count, initial coin offerings took in about 5.6 billion dollars that year. By CoinDesk's, they took in another 6.3 billion in just the first three months of 2018.
**[BROLL: case-stamp — headline]**
This episode is an audit. We pulled the case file on each of the big raises, followed the money to wherever it ended up, and checked what this show was saying while it was being spent.

This is *TBP's: Then to Now*, from The Bitcoin Podcast archive.

**[STING]**

---

## CASE FILE ZERO: ONE BITCOIN ADDRESS (1:04–3:46)

**NARRATOR:**
**[BROLL: tbp166-page — archival: the TBP166 episode page, November 2017]**
Every file in this drawer goes back to one man. J.R. Willett came on the show in November 2017. In late 2011 he'd started writing a paper on how to build a new protocol layer on top of Bitcoin. The paper was finished. The money wasn't.

**[CLIP 2 | TBP166 @ 25:14 then 27:50 then 28:27 | J.R. Willett | ~27s, three cuts]**
> "It didn't really seem that novel to me to say, hey, I'm going to put a Bitcoin address up and here's my white paper and anybody who sends money to that address will own a piece of what I'm building."
> "And random people over the course of about 30 days sent me half a million dollars worth of Bitcoin. And that was the first initial coin offering."
> "And they, they had to, they had to completely trust me."

**NARRATOR:**
**[BROLL: mastercoin — headline]**
The project was Mastercoin, sold in the summer of 2013 at a hundred tokens per bitcoin. It's called Omni now. In October 2014, the first Tether tokens were issued on it.
**[BROLL: own-a-piece — quote]**
For the record, note his phrase. "Own a piece of what I'm building." It's the kind of sentence a securities lawyer underlines twice.

**[BROLL: ether-sale — archival: Ethereum blog, "Launching the Ether Sale", July 22, 2014]**
A year later, Ethereum ran the same play at a larger scale. From July 22nd to September 2nd, 2014, it sold ether for bitcoin, opening at 2,000 ether per coin. It collected about 31,500 bitcoin, roughly 18 million dollars.
**[BROLL: n-31c — stat]**
At that opening rate, one ether cost about 30 cents. Keep the people who bought at that price in mind. They become the buyers of 2017.

**[BROLL: eip20 — archival: EIP-20, the ERC-20 token standard]**
What made 2017 possible was a short technical document. In November 2015, Fabian Vogelsteller and Vitalik Buterin proposed ERC-20, a standard interface for tokens on Ethereum.
**[BROLL: erc20-shape — quote]**
An ERC-20 token is a ledger with a handful of functions. Who holds how much. Send some to someone else. Let a third party spend some for you. It carries no dividend, no vote and no claim on a company, unless someone writes that in.
**[BROLL: afternoon — quote]**
Because every wallet and exchange spoke the same standard, minting a new token stopped being a project. It became an afternoon.

**[BROLL: crowdsale-code — code: OpenZeppelin's 2017 Crowdsale contract]**
The sale itself was a second contract, and plenty of 2017 sales started from a free template like this one, from the OpenZeppelin library. Ether comes in. The contract multiplies it by a fixed rate, mints that many tokens to the buyer, and forwards the ether to the team's wallet in the same transaction.
**[BROLL: no-escrow — quote]**
There's no escrow, no milestone and no refund button. The contract's job ends the moment the money moves. Everything after that is a promise.

---

## THE FUNNEL (3:46–7:20)

**NARRATOR:**
**[BROLL: mew-funnel — quote]**
In June 2017, the show interviewed Taylor Monahan, who built MyEtherWallet, the wallet a host called the number one for Ethereum, and the usual way to send ether into these sales. The host called her site the "path of least resistance." A fresh wallet for every ICO, ready in a minute.
**[BROLL: n-153m — stat]**
Days before that interview, on June 12th, Bancor raised about 153 million dollars in under three hours.
**[BROLL: gas-war — quote]**
Bancor had capped gas prices so buyers couldn't pay to jump the queue. On the show, the host described buyers paying huge fees to miners anyway, for a place in a line that didn't exist.
**[BROLL: gnosis — headline]**
Two months earlier, the prediction market Gnosis had sold about 5 percent of its tokens for 12.5 million dollars, in minutes. That put a valuation of more than 300 million on a product nobody could use yet.

Monahan was the one answering the support tickets. Failed transactions, phishing copies of her own site, people who'd lost their keys. And she had a view on the cause:

**[CLIP 3 | TBP133 @ 20:51 then 56:11 | Taylor Monahan | ~29s, two cuts]**
> "I think that when you get to the heart of it, the problem is not necessarily the gas itself or the contracts themselves or even like the ICOs themselves or like a single investor as an individual themselves. Like it's this, you know, this kind of ecosystem of just hype and greed and fear of missing out."
> "my personal opinion on all of this is that something's going to have to go wrong. Something is going to go terribly wrong."

**NARRATOR:**
**[BROLL: robots — quote]**
She also explained where the money came from. People who'd bought ether in 2014 for around 30 cents were sitting on gains big enough that, in her words, they'd "throw 100 eth" at a new sale without thinking twice. And she predicted bots would get in first, leaving regular people to buy later, on the open market, at a higher price.

**[BROLL: tezos-filecoin — headline]**
The summer didn't cool off. In the first two weeks of July, Tezos raised about 232 million dollars. In September, Filecoin closed at more than 257 million.
**[BROLL: n-52m — stat]**
Fifty-two million of Filecoin's total arrived before the public sale opened, from a presale to advisers.
**[BROLL: sec-dao-callback — archival: the SEC's DAO Report, July 25, 2017]**
Washington had already written its view down. On July 25th, 2017, the SEC's DAO Report, which our first episode covered, concluded that the DAO's tokens were securities.
**[BROLL: china-ban — headline]**
Beijing went further. On September 4th, China's central bank and six other agencies declared ICOs illegal fundraising and ordered them to stop.
**[BROLL: dc — film: Washington DC]**
Neither one slowed the market much. By November, Willett was back on the show with a complaint about the industry he'd started. It was about who got to buy first.

**[CLIP 4 | TBP166 @ 43:17 | J.R. Willett | ~44s]**
> "And basically what that involves is they go around to a bunch of really rich people and they say, hey, I will give you, I don't know, 50% off this token. And you can buy millions of dollars worth of it. And then when the token sale happens, then the public will get in and it'll be traded on secondary markets. And then you can dump yours at purchase at this very discounted price on the market and pretty much be guaranteed to make a profit. And so this has been – you're basically screwing over the public when you do your token sale and the people in the secondary markets when they try to get in."

---

## CASE FILE: TELEGRAM (7:20–8:22)

**NARRATOR:**
**[CHART: the biggest raises, in billions of dollars]**

**[BROLL: case-telegram — headline]**
Willett's complaint has a federal ruling attached to it.
**[BROLL: telegram-sec — archival: SEC press release 2020-146, Telegram]**
In early 2018, the messaging company Telegram raised about 1.7 billion dollars, entirely through private purchase agreements, for a token called Gram that would be delivered later. The network never launched. The SEC sued in October 2019.
**[BROLL: underwriters — headline]**
In March 2020, Judge P. Kevin Castel blocked the delivery. He found that Telegram's 175 initial purchasers were positioned to act as underwriters: big buyers taking tokens wholesale, ready to resell them to the public.
**[BROLL: n-12b — stat]**
That is the presale Willett described, in the language of a court. Telegram settled that June, agreeing to return 1.2 billion dollars to investors and pay an 18.5 million dollar penalty, without admitting or denying the SEC's findings.
**[BROLL: ton-today — headline]**
The code didn't die with the case. An independent community picked it up, and it runs today as TON.

---

## CASE FILE: EOS (8:22–9:04)

**NARRATOR:**
**[BROLL: case-eos — headline]**
The biggest file in the drawer belongs to Block.one. Its EOS sale ran for almost a full year, from June 2017 to June 2018, and press accounts put the total at about 4.1 billion dollars.
**[BROLL: blockone-sec — archival: SEC press release 2019-202, Block.one]**
In September 2019, Block.one settled with the SEC over an unregistered offering, for a 24 million dollar penalty, again without admitting or denying. That's well under one percent of the raise.
**[BROLL: vaulta — headline]**
The EOS network launched and kept running. In March 2025, it announced it would rebrand as Vaulta, with a one-for-one token swap.
**[BROLL: tn-eos — thennow]**
Vaulta's market value today is about 110 million dollars, under 3 percent of what the sale brought in. `[DATA: refresh; 2026-11-23: $108M]`

---

## CASE FILES: TEZOS AND FILECOIN (9:04–10:01)

**NARRATOR:**
**[BROLL: case-shipped — headline]**
These two did the thing the money was raised for. They shipped. Slowly.
**[BROLL: tezos-25m — headline]**
Tezos spent more than a year in delays and lawsuits before its mainnet went live in September 2018. In 2020, the Tezos Foundation settled a class action for 25 million dollars while denying wrongdoing, so no court ever ruled on whether the sale was a security.
**[BROLL: presale-saft — quote]**
Filecoin chose the careful route. It sold a SAFT, a simple agreement for future tokens, and only to accredited investors.
**[BROLL: filecoin-mainnet — headline]**
Those investors waited more than three years. The Filecoin mainnet went live on October 15th, 2020.

**[CHART: what the big raises are worth today]**
`[DATA: refresh on production day. As of 2026-11-23 ~02:20 UTC (CoinGecko): Vaulta (ex-EOS) $108M; Tezos $229M; Filecoin $449M; TON $2.78B]`

Today, Tezos is worth about 230 million dollars, almost exactly what it raised. Filecoin is worth about 450 million, more than it raised. Of the big raises, the biggest kept the smallest share. `[DATA: refresh]`

---

## THE LONG TAIL (10:01–11:35)

**NARRATOR:**
**[BROLL: n-78 — stat]**
Then there are the thousands of smaller files. The most quoted number about them comes from the advisory firm Satis Group, which in July 2018 classified 78 percent of ICOs as scams.
**[BROLL: satis — quote]**
Read the fine print, though. That was by count. By dollars, Satis put the share at about 11 percent, roughly 1.7 billion, and most of it sat in just three projects.
**[BROLL: wsj-271 — stat]**
The Wall Street Journal ran its own check in May 2018. Of 1,450 offerings, 271 showed red flags: plagiarized white papers, teams nobody could identify, promised returns.
**[BROLL: two-problems — quote]**
So the bad actors were numerous, and mostly small. The big money mostly went to real teams. Those are two different problems, and they ended in different places.

**[BROLL: mayweather — archival: SEC press release 2018-268]**
Some of the small ones ended in court. Centra Tech had Floyd Mayweather and DJ Khaled promoting its sale. Both later settled SEC charges for not disclosing that Centra paid them.
**[BROLL: n-8yrs — stat]**
Its co-founder Sohrab Sharma pleaded guilty to fraud and, in March 2021, was sentenced to eight years in prison.
**[BROLL: bitconnect-doj — archival: DOJ press release, February 25, 2022]**
BitConnect came up on the show in November 2017, and the advice from a host was short: don't get a BitConnect account. In February 2022, federal prosecutors indicted its founder, alleging BitConnect had been a 2.4 billion dollar Ponzi scheme. At the time, he was reported to be at large.

**[BROLL: terribly-wrong — quote]**
Monahan had said something was going to go terribly wrong. By 2022, the courts had a list.

---

## THE ORANGE GROVE QUESTION (11:35–15:42)

**NARRATOR:**
**[BROLL: munchee — archival: SEC press release 2017-227, Munchee]**
The regulators' case against the big raises rested on one question, and they asked it early. In December 2017, the SEC stopped a restaurant-review app called Munchee in the middle of its sale. Munchee called its token a "utility." The SEC said the label made no difference.
**[BROLL: clayton — quote]**
Two months later, SEC Chairman Jay Clayton told the Senate, "I believe every ICO I've seen is a security."
**[BROLL: airfox-paragon — archival: SEC press release 2018-264, Airfox and Paragon]**
In November 2018 the price went up. Airfox and Paragon each paid 250,000 dollars, the first civil penalties for an ICO that had broken only the registration rules. Both had to register their tokens as securities and compensate buyers who asked for their money back.
**[BROLL: kik-sec — archival: SEC press release 2020-262, Kik]**
Kik, the messaging app, raised close to 100 million dollars for its Kin token and fought the case. In September 2020, a federal judge ruled Kik had sold unregistered securities. It paid a 5 million dollar penalty.

**[BROLL: howey-opinion — archival: SEC v. W.J. Howey Co., 328 U.S. 293 (1946)]**
All of it traces back to Florida, in 1946. The W.J. Howey Company sold strips of citrus grove to buyers, many of them out-of-state visitors, along with a contract to farm the trees and market the fruit. The Supreme Court said what they had bought was an investment contract.
**[BROLL: howey-four — quote]**
The test has four parts: an investment of money, in a common enterprise, with an expectation of profit, from the efforts of others.
**[BROLL: prong-money — quote]**
Put a 2017 token sale through it. Ether counts as money; the DAO Report had said so.
**[BROLL: prong-common — quote]**
Every buyer's ether went into the same team wallet.
**[BROLL: prong-profit — quote]**
The sales advertised exchange listings, and buyers watched the price.
**[BROLL: prong-others — quote]**
And the network didn't exist yet. Only the team could build it.
**[BROLL: own-a-piece-2 — quote]**
Which brings back Willett's 2013 pitch: anybody who sends money to that address "will own a piece of what I'm building." Under Howey, that's most of the answer.

**[BROLL: worst-of-both — quote]**
The awkward part for buyers is what they didn't get. Monahan said it plainly when people pushed her to run a MyEtherWallet token sale: "none of these give like a percentage of the company." So buyers took on the legal risk of a security without any of the rights. No share, no vote on the treasury, no required disclosures.

**[BROLL: hinman — archival: SEC speech, "When Howey Met Gary (Plastic)", June 14, 2018]**
The doctrine had an exit, and the SEC described it. In June 2018, William Hinman, then the SEC's director of corporation finance, said ether, as it was being sold then, wasn't a security, because the network had decentralized past the point where any one team's efforts carried it.
**[BROLL: framework-38 — stat]**
In April 2019, SEC staff published a framework for running tokens through Howey. Commissioner Hester Peirce counted 38 separate considerations in it.

Monahan had already described the case the framework was written for. In June 2017, she walked through why a greedy founder wouldn't need to steal anything:

**[CLIP 5 | TBP133 @ 56:33 then 56:46 then 57:21 | Taylor Monahan | ~45s, three cuts]**
> "What I realized like recently is that it's actually easier to not scam, like not blatantly like run away with everyone's money."
> "So let's say like I'm just greedy and I want to raise $100 million. I raise $100 million. Now I have two choices. I can like just transfer it all, do like a private sale, cash out on that $100 million, go buy an island, go live happily ever after, right?"
> "the better option is to just uh slowly cash out over time uh hire someone to make some medium posts every month or so about the progress that we're making um and then i escape with a hundred million dollars and my reputation and like probably a whole bunch community members who are like really in love with these medium posts"

**NARRATOR:**
**[BROLL: hypothetical — quote]**
She was describing a hypothetical founder, not anyone in particular. But it's exactly the efforts-of-others problem: the buyers' outcome depends on a team doing work that nothing in the code requires.
**[BROLL: no-contract — quote]**
The sale contract kept every balance correct, to the last decimal. It had no way to make anyone build anything.

---

## OUR OWN FILE (15:42–16:53)

**NARRATOR:**
**[BROLL: perfect-sale — quote]**
One file in this drawer has our name on it. The November 2017 episode with J.R. Willett was also a pitch for his new project, UpToken, a token for a Bitcoin ATM company in Seattle called Coinme. The interview opened by calling it "the perfect token sale," and near the end, the host told listeners he wanted to "encourage everybody to kind of get in."
**[BROLL: coinme-sec — archival: SEC order summary, Coinme and Up Global, April 2023]**
In April 2023, the SEC settled with Coinme, its subsidiary Up Global, and CEO Neil Bergquist. The SEC found the 2017 sale was an unregistered securities offering. It also found that Up Global and Bergquist had made misleading statements that inflated demand for the token and the amount it raised.
**[BROLL: coinme-terms — quote]**
They paid about 3.9 million dollars in penalties, without admitting or denying the findings, and agreed to destroy the UpToken they still held.
**[BROLL: honest — quote]**
The interview did press on ATM fees and on who ends up holding the tokens. It never asked to see the sale's numbers, and it told listeners to get in. That belongs in the file, along with everything else.

---

## WHAT'S LEFT IN THE DRAWER (16:53–18:44)

**NARRATOR:**
**[BROLL: reg-crypto — archival: SEC press release 2026-76, "Regulation Crypto Assets", August 2026]**
Nine years on, the paperwork is finally catching up. On August 18th, 2026, the SEC proposed Regulation Crypto Assets, a set of rules for raising money with tokens. Growth-stage projects could raise up to 75 million dollars a year, with disclosure. As we record, it's still a proposal.
**[BROLL: tn-raised — headline]**
In 2013, a token sale needed one address and a white paper. If the proposal is adopted, the next one will need a disclosure document too.

Back in June 2017, Monahan asked what would happen to the tokens that didn't make it:

**[CLIP 6 | TBP133 @ 58:21 | Taylor Monahan | ~13s]**
> "I'm pretty sure that they never really die right like they just sort of like circle the drain and get pumped every once in a while is that sort of what these tokens are going to end up doing"

**NARRATOR:**
**[BROLL: tn-bancor — thennow]**
Mostly, yes. Bancor raised 153 million dollars in under three hours. Its token is worth about 20 million today, and it still trades. `[DATA: refresh; 2026-11-23: $20.5M]`
**[BROLL: slot-machines — film: slot machines, Kanagawa]**
Across these files the code ran exactly as written. The money arrived, the tokens were minted, and the ether went where the contract sent it. What nobody could audit in 2017 was the promise about what would happen after. That's what the regulators spent the next nine years on.
**[BROLL: same-question — quote]**
And the question they kept asking is the one Howey asked about orange groves: whose work are you counting on to make your money?

**[BROLL: show-notes-4 — headline]**
The sources for every figure in this audit, and links to both archive episodes, are in the show notes.
**[BROLL: next-time-5 — headline]**
Next, Episode 5 looks at MakerDAO: a stablecoin with no bank behind it, and what changed when it became Sky.

**[OUTRO STING]**
