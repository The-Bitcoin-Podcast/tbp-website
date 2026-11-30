# Episode 7: Privacy Coins Under Pressure

**Status:** draft 1 (2026-11-29), for approval. Every claim, number, date and legal status is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-29 ~18:00 UTC. Legal statuses are as of 2026-11-29 and must be rechecked on recording day.
**Shape:** a walk down one corridor with five doors (the exchange counter, the sanctions list, the courtroom, the tracing lab, the workshop). At each door the narrator reads back what an archive guest expected, enters what happened, and marks the door open, shut or ajar. The narrator speaks as a court reporter: exact, dated, "for the record", and never blurs convicted, pleaded guilty, deadlocked, on appeal.
**Target runtime:** about 19 minutes (about 2,400 narration words plus about 3:25 of archive clips)
**Archive sources:** TBP S02E08 *Hacks, ZCash, and Air Fryers* (2025-11-12); *Monero Monitor: Mimblewimble with Andrew Poelstra* (2017-12-11); HIO #42 *Monero Research Lab - Brandon Goodell* (2019-04-26); HIO #153 *Ameen Soleimani of Privacy Pools* (2023-11-29, recorded about September 2023); HIO #166 *Kieran Mesquita | Railgun* (2024-06-12)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## The Corridor (0:00–2:05)

**NARRATOR:**
**[BROLL: nov-2025 — headline: Zcash, $40 to $750]**
November 2025. A coin built to hide who paid whom is suddenly the loudest thing in the market. Zcash changed hands for about 40 dollars on September 1st. On November 7th, it touches 750.
**[BROLL: tbp-s02e08 — archival: the S02E08 episode page, November 12, 2025]**
Five days later, The Bitcoin Podcast is recording, and one of our hosts tries to explain it:

**[CLIP 1 | S02E08 @ 32:56 then 33:27 | TBP host | ~33s, two cuts]**
> "we're talking about privacy because Zcash is like blown up like price wise because, you know, when people do a bunch of trades and they don't want to let people know what they're going to do with the money. They, you know, shielded in a Zcash transaction and then Zcash's demand spikes up real quick because, you know, there's not so much Zcash out there."
> "I think if you're making money moves and you really don't want people to know then privacy is kind of cool but I think people are still gonna find out."

**NARRATOR:**
**[BROLL: still-find-out — quote]**
"People are still going to find out." That is a prediction, and this episode is where it gets checked.

**[BROLL: corridor — video: a row of doors]**
Picture a corridor with five doors. Behind each one, somebody has spent the last decade deciding whether financial privacy on a public blockchain is allowed to exist.
An exchange counter. A sanctions list. A courtroom. A tracing lab. And a workshop, where the builders answered back.
At each door we'll read back what a guest on our network expected, enter what happened, and mark the door: open, shut, or ajar.

**[BROLL: caution — quote]**
One caution before we walk. Some of the people in this story are living defendants, with cases still running. So every legal status you hear is given the way a court reporter would give it: exact, dated, and as of November 29th, 2026.

This is TBP's: Then to Now, from The Bitcoin Podcast archive.

**[STING]**

---

## Door One: The Exchange Counter (2:05–4:35)

**NARRATOR:**
**[BROLL: counter — quote]**
The first door is the one most people actually use. For nearly everyone, getting a privacy coin starts at an exchange, and an exchange answers to a regulator.
**[BROLL: easy-narrative — quote]**
On that 2025 episode, a host offered a blunt theory of why these coins move at all: a small market and an easy story to sell. The exchanges were doing a different sum.

**[BROLL: coincheck-2018 — headline]**
June 2018. Japan's Coincheck drops Monero, Zcash and Dash, after an order from its regulator. January 2021. Bittrex, in the United States, closes all three markets.
**[BROLL: binance-2024 — headline]**
February 20th, 2024. Binance, the largest exchange in the world, delists Monero.
**[BROLL: kraken-eea — archival: Kraken support, "Support for Monero (XMR) in Europe"]**
October 31st, 2024. Kraken halts Monero trading across the European Economic Area. Its notice to customers said: "we have no choice."
**[BROLL: amlr-79 — archival: EUR-Lex, Regulation (EU) 2024/1624]**
The reason is on paper. Article 79 of the European Union's anti-money-laundering regulation bars exchanges from keeping accounts that obscure transactions, including, in its words, through "anonymity-enhancing coins." It applies from July 10th, 2027.
The analytics firm TRM Labs counted 73 exchanges delisting Monero in 2025 alone.

**[BROLL: kucoin-delist — archival: KuCoin announcement, November 26, 2026]**
Three days ago, KuCoin announced that it will end Monero trading on November 30th, 2026. That is tomorrow. The stated reason runs to six words: "In accordance with the platform policies."

**[CHART: steps, the counter closes on Monero]**

**[BROLL: xmr-ath — stat]**
Enter what the delistings did not do. On January 14th, 2026, with most of the big counters already closed to it, Monero set its all-time high, just under 798 dollars. As we record, it trades near 417. `[DATA: CoinGecko, 2026-11-29 18:00 UTC: XMR $417.43; ATH $797.73 on 2026-01-14]`

**[BROLL: zec-other-way — headline]**
For Zcash, the same door swung the other way. Zcash also allows transparent transactions, which an exchange can inspect. Binance had put it on a delisting watch, and lifted the tag in July 2025. OKX dropped it in January 2024, and relisted it on November 24th, 2025.
**[BROLL: zcsh — headline]**
And on August 25th, 2026, a Grayscale fund holding Zcash began trading on NYSE Arca.

**[BROLL: door1-verdict — thennow]**
Door one, for the record. For Monero: closing, one counter at a time. For Zcash: open, and wider than it has ever been.

---

## Door Two: The Sanctions List (4:35–7:10)

**NARRATOR:**
**[BROLL: ofac-2022 — archival: U.S. Treasury press release, August 8, 2022]**
August 8th, 2022. The sanctions office of the U.S. Treasury, known as OFAC, puts something new on its list. A set of smart contracts on Ethereum called Tornado Cash: a mixer, which pools deposits so that withdrawals can't be matched to them.
The Treasury said it had been used to launder more than 7 billion dollars since 2019, including over 455 million stolen by North Korea's Lazarus Group.
**[BROLL: tornado-sol — code: Tornado.sol, deposit and withdraw]**
The core of it was two functions, deposit and withdraw, in contracts nobody held a key to. They could not be switched off. For Americans, using them simply became illegal.

**[BROLL: hio153-title — headline]**
About a year later, Hashing It Out sat down with Ameen Soleimani, a developer long associated with Tornado Cash, who was building a successor called Privacy Pools. His hope was modest:

**[CLIP 2 | HIO153 @ 13:44 then 26:19 | Ameen Soleimani | ~33s, two cuts]**
> "So hopefully, by being able to prove that, you know, provably dissociate myself from potentially illicit funds and also, you know, help isolate the illicit funds, we might be able to not get sanctioned."
> "no one's making anybody use this tool if you really want to not listen to the u.s government you're welcome to use tornado cash as is uh in full violation of sanctions law and face up to 20 years in prison uh it's still there still immutable still working"

**NARRATOR:**
"Still immutable, still working." That phrase became the legal question.

**[BROLL: van-loon — headline]**
Six Tornado Cash users had sued the Treasury. On November 26th, 2024, the Fifth Circuit Court of Appeals ruled for them.
**[BROLL: not-property — quote]**
The court held that Tornado Cash's immutable smart contracts "are not the 'property' of a foreign national or entity." They could not be blocked, and OFAC had "overstepped its congressionally defined authority."
**[BROLL: treasury-delist — archival: U.S. Treasury, "Tornado Cash Delisting", March 21, 2025]**
On March 21st, 2025, the Treasury took Tornado Cash off the list. It said it had used its discretion, after a review of "novel legal and policy issues."

**[BROLL: semenov-sdn — archival: OFAC recent actions, March 21, 2025]**
One entry did not come off. Roman Semenov, a Tornado Cash co-founder, was sanctioned by name in August 2023. OFAC's notice of March 21st changed his listing, and kept him on it. Its search tool still showed him there this month.

**[BROLL: tvl-tornado — thennow]**
On the day of the delisting, deposits sitting in Tornado Cash were worth about 358 million dollars. As we record: about 562 million. `[DATA: DefiLlama, 2026-11-29: Tornado Cash TVL $562.1M; $358M on 2025-03-21]`

**[BROLL: door2-verdict — quote]**
Door two, for the record: shut in 2022, reopened by a court, and then by the Treasury itself. One name is still on the list.

---

## Door Three: The Courtroom (7:10–10:50)

**NARRATOR:**
The third door is the heaviest. Sanctions land on things. Indictments land on people.
In that same conversation, Soleimani read out the docket as it stood in the autumn of 2023:

**[CLIP 3 | HIO153 @ 57:28 then 57:55 | Ameen Soleimani | ~29s, two cuts]**
> "It was like last year when a tornado got sanctioned. Alexei Perseff was thrown in a Netherlands jail. He was held without bail for nine months. It was only released three months ago. And he's awaiting trial, which is in March, so six months-ish. And he's been charged with money laundering and stuff like that."
> "about three weeks ago Roman Storm got arrested in the United States and he was also charged with money laundering and such"

**NARRATOR:**
**[BROLL: correction — quote]**
A small correction to the record. Alexey Pertsev was arrested in Amsterdam on August 10th, 2022, and released to electronic monitoring on April 26th, 2023. About eight and a half months, not nine.
Then came the argument Soleimani expected to matter most:

**[CLIP 4 | HIO153 @ 60:12 | Ameen Soleimani | ~15s]**
> "There's actually not anything that I know of that they could have done that would have prevented alleged terrorist activity or illicit activity through the system. And so I think that's an important thing to try to clarify and win in court."

**NARRATOR:**
Here is how that went, defendant by defendant.

**[BROLL: pertsev — archival: rechtspraak.nl, ECLI:NL:RBOBR:2024:2069, May 14, 2024]**
Alexey Pertsev. On May 14th, 2024, a Dutch court in 's-Hertogenbosch convicted him of money laundering, and sentenced him to five years and four months. He appealed.
On February 7th, 2025, he was released from custody, again under electronic monitoring, to prepare that appeal. As of today we have found no appeal judgment. The conviction is not final.

**[BROLL: storm-indictment — archival: U.S. Attorney, Southern District of New York, August 23, 2023]**
Roman Storm. Arrested on August 23rd, 2023, and tried in Manhattan in the summer of 2025.
**[BROLL: storm-verdict — headline]**
On August 6th, 2025, the jury convicted him on one count: conspiracy to operate an unlicensed money transmitting business, which carries up to five years. On the other two counts, conspiracy to commit money laundering and conspiracy to violate sanctions, the jury could not agree.
**[BROLL: storm-status — quote]**
He was not acquitted of anything. He has not been sentenced. His motion for acquittal was argued on April 9th, 2026, and by the latest reports we could find, it is undecided.
Prosecutors asked to retry the two open counts. That retrial is set for April 26th, 2027.

**[BROLL: samourai-irs — archival: IRS Criminal Investigation, Samourai Wallet sentencing]**
Samourai Wallet, a Bitcoin mixing app. Its founders, Keonne Rodriguez and William Lonergan Hill, were arrested on April 24th, 2024. On July 30th, 2025, each pleaded guilty to one count: conspiracy to operate a money transmitting business that knowingly moved criminal proceeds. A money laundering conspiracy charge was dropped under the plea agreement.
In November 2025, Rodriguez was sentenced to five years, and Hill to four.
**[BROLL: pardon — quote]**
That December, asked about a pardon for Rodriguez, the President said: "I'll look at it." We have found no pardon or commutation since.

**[BROLL: blanche — quote]**
Policy moved while the cases did. On April 7th, 2025, the Deputy Attorney General wrote that the Justice Department "will no longer target" mixing and tumbling services "for the acts of their end users."
That August, a senior Justice Department official said that "merely writing code, without ill-intent, is not a crime." The Storm prosecution continued.

**[CHART: tiles, the docket as of November 29, 2026]**

**[BROLL: door3-verdict — quote]**
Door three, for the record. Soleimani's argument won in a civil appeals court. In the criminal courts, so far, it has not. Two convictions. Two guilty pleas. One appeal. One motion pending. One retrial on the calendar.

---

## Door Four: The Tracing Lab (10:50–13:25)

**NARRATOR:**
Behind the fourth door, nobody passes laws. They run software. The question in the tracing lab is whether these coins hide what they say they hide.
In April 2019, Hashing It Out put that question to someone paid to worry about it: Brandon Goodell, of the Monero Research Lab.

**[CLIP 5 | HIO42 @ 14:44 then 16:09 | Brandon Goodell | ~28s, two cuts]**
> "However, both can be leveraged like crazy. And if you look at recent linkability papers, both for Monero and Zcash, The situation isn't as private as the public-facing PR departments want you to think."
> "the main difference between Zcash and Monero is that Monero focuses on plausible deniability. you can't determine plausibly determine the path of money um and in a court of law in a nation of laws that's probably going to be good enough privacy"

**NARRATOR:**
**[BROLL: moser — headline]**
A study first posted in 2017, led by Malte Möser, found that about 62 percent of early Monero inputs that used decoys could be deduced anyway. Those were Monero's first years, before amounts were hidden and before decoys were mandatory.

**[BROLL: irs-625 — stat]**
In September 2020, the criminal investigation arm of the IRS awarded two contracts, each worth up to 625,000 dollars, to the firms Chainalysis and Integra FEC, for tools to trace Monero. No public result has followed.
**[BROLL: chainalysis-zec — quote]**
That same year, Chainalysis said it could supply the value and at least one address for more than 99 percent of Zcash activity. The reason was not a broken cipher. By its count, under 1 percent of Zcash transactions were fully shielded.

**[BROLL: leak-2024 — headline]**
September 2024. Cointelegraph reported on a leaked Chainalysis video about Monero. As the outlet described it, the method did not break the cryptography either. It relied on running many of its own network nodes, to log IP addresses and timing.
Chainalysis declined to comment, and Cointelegraph said it had not verified the contents.
**[BROLL: japan-2024 — headline]**
The next month, reports citing the newspaper Nikkei described Japan's first arrest to follow an analysis of Monero transactions. The method was not disclosed.

**[BROLL: ring-16 — thennow]**
Monero's developers kept raising the cost. When Goodell spoke, each payment hid among 11 possible senders. Since August 13th, 2022, the number is 16.
**[BROLL: fcmp — headline]**
The planned replacement, known as FCMP++, would hide each payment among every output on the chain. As we record, it is running on a test network. It is not live on Monero itself, and no date is fixed.

**[BROLL: door4-verdict — quote]**
Door four, for the record: ajar. Nobody has published a break of the mathematics. The claims on file concern everything around the mathematics, and most of them cannot be inspected from outside.

---

## Door Five: The Workshop (13:25–15:40)

**NARRATOR:**
The last door opens from the inside. This is where the builders answered the other four.
**[BROLL: mm267-title — headline]**
December 2017. Our network re-airs an episode of the Monero Monitor podcast. The guest is Andrew Poelstra, a mathematician at Blockstream, and he puts a finger on the weak point in Zcash:

**[CLIP 6 | MM267 @ 41:51 then 42:17 | Andrew Poelstra | ~25s, two cuts]**
> "But with these multi-minute transaction production times, in practice, nobody uses shielded transactions. Only like one or two percent of all Zcash transactions are shielded because people are not producing them because it's too expensive to do on a phone."
> "Because if you want to be hidden, you need to hide in a crowd. You can't be the only person wearing a mask in the middle of a field."

**NARRATOR:**
**[BROLL: empty-field — stat]**
The field really was that empty. At the end of 2017, about 4 percent of all Zcash sat in its shielded pools.
**[BROLL: sapling — headline]**
So the workshop went after the cost. October 28th, 2018: the Sapling upgrade. By its developers' own rough estimate, 80 percent less time to build a shielded transaction, and 98 percent less memory.
May 31st, 2022: an upgrade that removed the trusted setup ceremony the original design had depended on.

**[CHART: compare, share of Zcash supply that is shielded]**

**[BROLL: zechub-dash — archival: ZecHub dashboard, as we record]**
As we record, about 4.88 million Zcash are shielded. That is 28.6 percent of the supply. `[DATA: ZecHub shielded_supply.json, 2026-11-28: 4,880,907 ZEC; 4.1% on 2017-12-31]`

**[BROLL: ecc-walkout — headline]**
The crowd arrived, and then came 2026. In January, the entire team at the Electric Coin Company, Zcash's original developer, resigned in a dispute with its board, and started a new company.
**[BROLL: orchard-bug — headline]**
In late May, a researcher found a critical bug that could have allowed counterfeit coins inside the newest shielded pool. It was patched within days, and no evidence of an exploit has been reported.
**[BROLL: zec-1695 — stat]**
In September, the price passed 1,600 dollars, its highest since launch week in 2016. Today it is near 747. `[DATA: CoinGecko, 2026-11-29 18:00 UTC: ZEC $747.12; Kraken intraday high $1,695 on 2026-09-26]`

**[BROLL: monero-013 — archival: getmonero.org, "Monero 0.13.0 released", October 2018]**
On that 2017 episode, Poelstra said he was "cautiously optimistic" about a new proof system he had helped invent, called Bulletproofs. On October 18th, 2018, Monero adopted it. The project reported that the average transaction shrank by at least 80 percent.

---

## The Second Bench: Prove You're Not With Them (15:40–17:55)

**NARRATOR:**
**[BROLL: pp-paper — archival: University of Basel, the Privacy Pools paper]**
Soleimani's bet was different. Keep the privacy, and add a way for honest users to stand apart. In September 2023, he and four co-authors, among them Ethereum's Vitalik Buterin, published the design.
**[BROLL: pp-how — quote]**
A user proves that a withdrawal comes from a set of deposits that excludes the ones tied to hacks and theft, without revealing which deposit is theirs.
**[BROLL: pp-launch — headline]**
Privacy Pools went live on Ethereum on March 31st, 2025, operated by a company called 0xbow. Buterin made one of the first deposits.

Railgun, an older privacy system on Ethereum, runs a check of the same kind. In June 2024, contributor Kieran Mesquita described the product to Hashing It Out, and named one well-known customer:

**[CLIP 7 | HIO166 @ 3:59 then 9:44 | Kieran Mesquita | ~24s, two cuts]**
> "address where everything's public by default and everyone that cares to look can stalk your activity on chain, you get a zero ZK address which doesn't publish all of your info or if your private financial data on chain publicly by default."
> "you've got like vitalik using it uh to to move eth out of his uh very public vitalik.eth e and s address"

**NARRATOR:**
**[BROLL: fbi-harmony — archival: FBI press release, January 23, 2023]**
Railgun had a file of its own. In January 2023, the FBI said North Korean hackers had used it to launder over 60 million dollars of ether, stolen from the Harmony bridge. Railgun has called that a false allegation.
**[BROLL: zklend — headline]**
In February 2025, the screen was seen working. By press accounts, the thief behind a 9.5 million dollar hack of zkLend sent funds into Railgun, failed its check, and could only withdraw them to where they came from.

**[CHART: tiles, value held in three privacy tools]**
`[DATA: DefiLlama /tvl, 2026-11-29 18:00 UTC: Tornado Cash $562.1M, Railgun $98.2M, Privacy Pools $9.1M]`

**[BROLL: three-tools — quote]**
As we record, the tool with no screening holds about 562 million dollars. Railgun holds about 98 million. Privacy Pools, about 9 million.
**[BROLL: hope-callback — quote]**
Read back what Soleimani hoped the screening would buy: "we might be able to not get sanctioned." No screening tool has been sanctioned. Neither, any longer, is the one without.

---

## The Back Room: Mimblewimble (17:55–19:50)

**NARRATOR:**
**[BROLL: mw-txt — code: mimblewimble.txt, "Tom Elvis Jedusor"]**
One more bench, at the back. In 2016, someone signing with the French name of a Harry Potter villain left a text file in a Bitcoin chat room. It described Mimblewimble: a blockchain with hidden amounts, no addresses, and old transactions that can be thrown away.
**[BROLL: mw-txt-2 — archival: the same text file, further down]**
Poelstra became its best-known explainer, and in 2017 he made two forecasts on our network. The first: that Bitcoin would soon get Schnorr signatures, the building block for his own work. The second concerned a new coin, called Grin:

**[CLIP 8 | MM267 @ 65:58 then 67:49 | Andrew Poelstra | ~18s, two cuts]**
> "You can do it in Bitcoin. Well, you will be able to soon. Soon meaning hopefully in the next 12 months. Everything's slow on Bitcoin."
> "And it does seem like they're going to be the first real-life instantiation of Mimblewimble that people can play with and use."

**NARRATOR:**
**[BROLL: taproot-2021 — thennow]**
Twelve months became nearly four years. Schnorr signatures reached Bitcoin with the Taproot upgrade, on November 14th, 2021.
**[BROLL: beam-first — headline]**
Grin launched on January 15th, 2019. It was not first. A rival Mimblewimble coin, Beam, had gone live twelve days earlier.
**[BROLL: grin-now — stat]**
Grin's anonymous founder stepped away that June. Volunteers still maintain it, and one grin costs about a cent and a half. `[DATA: CoinGecko, 2026-11-29: GRIN $0.0136; GitHub release v5.5.2, 2026-10-09]`

**[BROLL: mweb — headline]**
The idea travelled further than the coin. On May 19th, 2022, Litecoin switched on an optional Mimblewimble layer. Within three weeks, major South Korean exchanges, Upbit and Bithumb among them, had delisted Litecoin.
**[BROLL: ltc-postmortem — headline]**
And in March 2026, according to the developers' own postmortem, a bug in that layer let an attacker fake a withdrawal of about 85,000 litecoin. They say the coins were frozen before they could be spent.

---

## The Floor Plan Tonight (19:50–21:20)

**NARRATOR:**
**[BROLL: walk-back — video: a door closing]**
Walk back down the corridor.
**[BROLL: floor-plan — headline]**
The exchange counter: closing on Monero, open to Zcash. The sanctions list: reopened. The courtroom: two convictions, two guilty pleas, and a retrial date. The tracing lab: ajar, and dark inside. The workshop: lit, loud, and twice this year patching its own mistakes.

**[BROLL: who-was-right — quote]**
Poelstra was right that privacy needs a crowd. The crowd took eight years to arrive. Soleimani was right about immutable code, in one court. Not yet in the others.
**[BROLL: callback — quote]**
And our host, in November 2025? "I think people are still gonna find out."
A year on, the record shows who got found. The people who wrote the tools: by name, in open court. Whether the people who use them can be found is the one question still behind a door.

**[BROLL: sources — headline]**
Each date, docket entry and figure you heard is listed with its source in the description, beside the five archive episodes. None of it is legal or investment advice.
**[BROLL: next-time — headline]**
Next on the walk through the archive: MEV, the invisible tax.

**[OUTRO STING]**
