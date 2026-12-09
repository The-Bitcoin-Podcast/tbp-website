# Episode 10: Self-Custody Payments: BTCPay at Scale

**Status:** draft 1 (2026-11-29), for approval. Every claim, number and date is a row in `fact-check-and-show-notes.md`. `[DATA]` pulled 2026-11-29 ~17:55 UTC.
**Shape:** the biography of a piece of free software, told as release notes. The narrator is a maintainer reading a changelog aloud: entries are "Added", "Changed", "Known issue", "Breaking change", each with a version and a date. It starts with the reply that started the project, moves forward version by version, then measures the result with the only instruments that exist for software with no telemetry.
**Target runtime:** about 19 and a half minutes (about 2,430 narration words plus about 3:14 of archive clips)
**Archive sources:** TBP #277 *Nicolas Dorier - BTCPay Server* (2019-10-10); TBP #275 *Rick V of Crypto Cloak* (2019-09-24); TBP104 *Currency to a Wider Public* (2016-12-11, Stephen Pair; quoted in narration only); Hashing It Out *Personals: Stephen Pair* (2023-03-22)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic, defined in `episode.yaml` under `charts`.
- `[BROLL: id]`: visuals under the next narration sentences, defined in `episode.yaml` under `broll`.
- `[DATA]`: a number to pull on production day from the source named.

---

## v0.0 · August 18, 2017: The Reply (0:00–2:37)

**NARRATOR:**
**[BROLL: bitpay-post — archival: BitPay blog, "What Bitcore Users Need to Know To Be Ready for Segwit Activation", Wayback copy of August 19, 2017]**
Release notes, read aloud. The first entry is older than the software. August 17th, 2017. Bitcoin is one week from activating Segregated Witness, and BitPay, which calls itself the world's largest bitcoin payment processor, publishes a blog post for people who run its node software.
**[BROLL: btc1-advice — graphic: what the post told them to install]**
According to Bitcoin Magazine's report two days later, the post told them to install a program called btc1. That was the client for SegWit2x, a contested plan to also double the block size that November. It did not, the magazine noted, warn them what that meant.
**[BROLL: dorier-tweet — archival: the reply, August 18, 2017]**
At 2:58 the next morning, universal time, still the evening of the 17th in New York, a developer named Nicolas Dorier answered BitPay's tweet. Fourteen words. "This is lies, my trust in you is broken, I will make you obsolete."
Dorier maintained NBitcoin, a programming library for building on Bitcoin, and had sent the occasional patch to Bitcoin Core. He was one person. BitPay was a funded company in its seventh year.
**[BROLL: repo-created — graphic: ten hours]**
Ten hours after the reply, a new repository appeared on GitHub, named btcpayserver.
**[BROLL: init-commit — archival: the first commit, September 13, 2017]**
The first commit in its history is dated September 13th. Its message is one word: "Init."

**[BROLL: bitpay-side — graphic: BitPay's answer]**
BitPay's side belongs in the notes too. It added a line saying its instructions followed SegWit2x because, in its words, over 95 percent of miners had adopted it. Its chief executive, Stephen Pair, told Bitcoin Magazine this was "not the way I had intended this conversation to begin." The fork was called off that November. That story is in our block size episode.

**[BROLL: tbp277-page — archival: the TBP #277 episode page, October 10, 2019]**
Two years later, Dorier was a guest on The Bitcoin Podcast. He described that week without naming anyone:

**[CLIP 1 | TBP277 @ 31:41 | Nicolas Dorier | ~26s]**
> "Like, everything is great when everybody gets along. But, you know, when the middleware starts imposing rules, you know that it's going bad. so that's when I created BTC Pay basically so that people can build apps on top of Bitcoin without deep technical skills that require Bitcoin Core and without the other middlemen"

**NARRATOR:**
**[BROLL: brand-line — graphic: series line over a scrolling changelog]**
This is TBP's: Then to Now, from The Bitcoin Podcast archive. In this one we read a changelog, version by version, against what its author told our hosts he wanted the software to become. Then we try to measure it, which turns out to be the hard part.

**[STING]**

---

## v1.0 · 2018: Lightning, Marked Reckless (2:37–4:27)

**NARRATOR:**
**[BROLL: readme-line — graphic: the README's one-sentence design]**
The design fits in one sentence of the README. BTCPay Server "lets merchants accept Bitcoin directly, without fees or intermediaries." The merchant runs the server. The merchant holds the keys. The code is free under the MIT license.

**[BROLL: ledger-commit — graphic: Added, February 12, 2018]**
Added, February 12th, 2018: "Ledger wallet support." A shop could now keep its keys on a hardware device instead of on the server.
**[BROLL: ln-commit — graphic: Added, February 25, 2018]**
Added, February 25th: "Lightning Network support implementation." About 2,600 new lines of code.
**[BROLL: reckless-commit — archival: the commit "Tell to users that using lightning is reckless", February 26, 2018]**
The next commit came the following morning. Its title: "Tell to users that using lightning is reckless." Lightning on the main network was only months old, and the maintainer shipped it with a warning label. How Lightning grew up is our second episode. Here it is one line item.

On our show, Dorier made a claim about that date:

**[CLIP 2 | TBP277 @ 33:52 | Nicolas Dorier | ~26s]**
> "we are always fighting with other like open node and everywhere who could say that we are the first uh payment processor to accept lining i i think it's us uh we we did it like uh i think it was in uh so it was in i think around march 2018 i think"

**NARRATOR:**
**[BROLL: march-check — graphic: checked against the repository]**
The repository says the last week of February 2018, so "around March" holds up. Whether it was first, we could not establish. He only said he thinks so.

**[BROLL: cheapair — graphic: July 2018, the first well-known merchant]**
July 2018. Coinbase retires its old merchant tools, and the travel site CheapAir, which had taken bitcoin since 2013, needs a new processor. Its chief executive, Jeff Klee, wrote: "we came out of it realizing we don't need a processor at all." CheapAir moved to BTCPay.

---

## v1.0.3 · 2019: No Company, No Token (4:27–7:22)

**NARRATOR:**
**[BROLL: v-climb — graphic: the version string in 2019]**
2019 is a year of small numbers. The version string climbs from 1.0.3.38 in January to 1.0.3.138 in November.
**[BROLL: early-2019 — graphic: Added, January and March 2019]**
January: an invoice export for accountants, a crowdfunding app, and a WooCommerce integration, so a WordPress shop can add bitcoin like any other plug-in.
March 1st: Tor support, on by default. A server can be reached without revealing where it sits.
**[BROLL: mid-2019 — graphic: Added, May to September 2019]**
May: signing with a Coldcard, a hardware wallet that never has to touch a cable. July: a crowdfund run on BTCPay with the Tor Project raises more than 18,000 dollars, by the project's own tally. That September, the Tor Project adds a bitcoin donation button powered by it.
**[BROLL: vault — graphic: Added, November 21, 2019]**
November 21st: BTCPay Vault, a small desktop program that lets the server work with other makes of hardware wallet.

**[BROLL: crypto-cloaks — graphic: the view from behind the counter]**
That September, our hosts spoke with Rick V. of Crypto Cloaks, who sold 3D-printed cases for nodes and hardware wallets. He described the switch from a hosted processor:

**[CLIP 3 | TBP275 @ 44:10 | Rick V. | ~25s]**
> "Because when we switched to BTC Pay Server, that was honestly one of the best things that we've ever done. We used to use Globy as a crypto where we would accept all our crypto through them. They would take their fee or we'd pay a monthly fee for them and then we'd get our money from there. But when we switched to BTC Pay Server, it was, we're now our own payment processor 100%."

**NARRATOR:**
**[BROLL: who-pays — graphic: the question]**
Which leaves the question our hosts put to Dorier on October 10th, 2019. Software with no fees: who pays for it?

**[CLIP 4 | TBP277 @ 48:05 then 48:35 | Nicolas Dorier | ~30s, two cuts]**
> "there is no plan to make money so we built a foundation"
> "one of the things that happened was company wanting to help us uh by donating but we didn't have proper structure to accept donations so that's why we did this btcp foundation and uh and um and uh square crypto provide provided us a grant of one uh 100 000 uh to the project"

**NARRATOR:**
**[BROLL: foundation-page — archival: foundation.btcpayserver.org]**
The BTCPay Server Foundation had been announced the month before, and the Square Crypto grant was its first: 100,000 dollars.
**[BROLL: grants-2019 — graphic: the next two grants]**
In November came two more: 10,000 dollars from the Lightning company ACINQ, and 30,000 from Japan's DG Lab.
**[BROLL: no-token — graphic: what was not created]**
No company was formed. No token was sold. Dorier told our hosts he had managed a company before, and preferred to stay in the code.

**[BROLL: hkfp — archival: Bitcoin Magazine, "Hong Kong Free Press Gives BitPay the Boot, Brings BTCPay Onboard", October 11, 2019]**
One more entry from that week. On October 11th, 2019, the day after our episode came out, the news site Hong Kong Free Press announced it had moved its bitcoin donations to BTCPay. Its editor had said publicly that BitPay held donor funds for weeks. BitPay's answer was that settling in pounds to a Hong Kong bank needed extra validation.

---

## Known Issues, October 2019 (7:22–9:21)

**NARRATOR:**
**[BROLL: known-issues — graphic: the section every changelog needs]**
An honest changelog has a section called known issues. In that interview, Dorier wrote his own.
**[BROLL: issue-refunds — graphic: Known issue 1]**
Issue one: refunds. Someone pays a shop in bitcoin, the price moves, and the shop has to hand something back.

**[CLIP 5 | TBP277 @ 41:32 then 41:58 | Nicolas Dorier | ~20s, two cuts]**
> "our refund process is not very good"
> "do you refund exactly the amount of Bitcoin that you received or your you refunds amount of dollar that you received so basically we say we don't want to you know take a choice or for the merchant"

**NARRATOR:**
**[BROLL: issue-host — graphic: Known issue 2]**
Issue two: hosting. The easy install ran on one small cloud company, LunaNode. If everyone used it and something happened, he said, "it will be a big drama." He was looking for a second host.
**[BROLL: issue-coins — graphic: Known issue 3]**
Issue three: other coins. Monero support was on the way because someone had paid a contributor to write it. Yet by his estimate, "99 percent of deployments" took just Bitcoin, because every extra coin means running another full node.
**[BROLL: issue-taproot — graphic: Known issue 4]**
Issue four was not his to fix. He wanted Taproot in Bitcoin itself, and had no idea, he said, whether it would take two months or five years.
**[BROLL: issue-count — graphic: Known issue 5]**
Issue five: nobody knew how many servers were out there. Asked for a number, he first explained that merchants who rent a corner of someone else's server go without Lightning. Then he guessed:

**[CLIP 6 | TBP277 @ 52:26 | Nicolas Dorier | ~24s]**
> "so if you are merchants you don't want your own server you can use them but you don't have lightning payments if you do this they have a bunch of merchants up as well so I I guess if we if we consider every budget I don't know it's like a number of top of my head but maybe five thousand but I have no way to be sure about that basically"

**NARRATOR:**
Five thousand, with no way to be sure. Keep that number.

---

## v1.0.5 to v1.13 · 2020–2024: Closing Tickets (9:21–11:44)

**NARRATOR:**
**[CHART: steps, the 2019 list and when each item closed]**

**[BROLL: payjoin — graphic: Added, April 16, 2020]**
Version 1.0.4.0, April 16th, 2020: Payjoin, a way for a shop and its customer to build a payment together, so it is harder to trace.
**[BROLL: changelog-105 — archival: Changelog.md, version 1.0.5.0]**
Version 1.0.5.0, June 26th, 2020. Two lines, both credited to Dorier. "Add Pull Payments feature." "Add Refund feature."
**[BROLL: issue-refunds-back — graphic: known issue 1, shown again]**
Eight months after he called refunds not very good, the merchant gets a button.
**[BROLL: changelog-105b — archival: Changelog.md, version 1.0.5.0]**
The shop picks how much to send back, and the customer claims it at an address of their own. The software still does not make the choice for them.
**[BROLL: pull-payments — graphic: Changed, the server pays out]**
Pull payments turned the server around. It could now pay out as well as take in: refunds, wages, withdrawals. In April 2022, version 1.5.0 added payout processors to send them on a schedule.
**[BROLL: shopify — graphic: Added, October 1, 2020]**
Version 1.0.5.6, October 1st, 2020: "Shopify support."
**[BROLL: plugins — graphic: Added, November 25, 2020]**
Version 1.0.6.0, November 25th: "A new experimental plugin system." A feature no longer had to be argued into the core to exist.

**[BROLL: namecheap-case — archival: BTCPay case study, Namecheap, November 2024]**
The users got larger. On May 18th, 2020, the domain registrar Namecheap, which had accepted bitcoin through BitPay since 2013, took its first payment on its own BTCPay server.
**[BROLL: n-73m — graphic: Namecheap's count]**
By October 2024, according to a case study on BTCPay's site, that server had handled 1.1 million transactions worth more than 73 million dollars.
**[BROLL: hrf — graphic: March 2020]**
March 2020: the Human Rights Foundation begins taking bitcoin donations through it. That October, Bitcoin Magazine reported, Nigeria's Feminist Coalition turned to it during the End SARS protests, after its other donation channels were blocked.

**[BROLL: tesla — graphic: Security, March 30, 2021]**
Version 1.0.7.1, March 30th, 2021, a security release. Its notes thank Tesla for a responsible disclosure. Tesla had started selling cars for bitcoin that month. BTCPay's team never confirmed that Tesla ran their code, and we can't either.
**[BROLL: taproot — graphic: Known issue 4, closed]**
Version 1.3.0, October 29th, 2021: "Taproot support," sixteen days before Bitcoin activated Taproot on November 14th. Two months or five years, he had said. It took two years and one month.

**[BROLL: funders — graphic: funding entries]**
Funding entries. OKCoin, 100,000 dollars, May 2020. Kraken, 150,000, that June. Tether, 100,000 in 2024, and again in 2025.
**[BROLL: pos-2023 — graphic: Added, 2023]**
And 2023: tap-to-pay over NFC built in, a redesigned point-of-sale keypad for a phone or tablet, and in version 1.11.0, an overhaul of sales reports. The tax calculator he once mused about is still not in the core. The reports are.

---

## v2.0 · October 30, 2024 (11:44–13:12)

**NARRATOR:**
**[BROLL: release-200 — archival: GitHub release v2.0.0, October 30, 2024]**
Version 2.0.0, October 30th, 2024. The team's announcement called it "our biggest update yet."
**[BROLL: v2-added — graphic: Added in 2.0]**
Added: a translated interface, new navigation, a new onboarding flow, and integrations for Wix, Odoo and BigCommerce.
**[BROLL: breaking — graphic: Breaking changes]**
Then the heading every operator dreads. Breaking changes. Plugins and custom integrations had to be updated, and large servers were warned to expect a few minutes of database migration.

**[BROLL: changelog-210 — archival: Changelog.md, version 2.1.0]**
Version 2.1.0, April 10th, 2025. Monero and Zcash are removed from the core and become plugins. The 2019 remark, that nearly everyone runs just Bitcoin, is now the architecture. The same release line brought a rebuilt Shopify app. Version 2.2.0, July 31st, added wallet policies written in Miniscript, and an exchange rate recorded against every transaction, for the accountant.

**[BROLL: guinness — archival: Guinness World Records, "Most cryptocurrency point-of-sale transactions in 8 hours"]**
May 28th, 2025, Las Vegas. At the Bitcoin 2025 conference, the organizer, BTC Inc, sets a Guinness World Record: 4,187 cryptocurrency point-of-sale transactions in eight hours.
According to Bitcoin Magazine, which BTC Inc owns, and BTCPay's own report, the tills ran on BTCPay Server.

**[BROLL: v23 — graphic: Added, December 18, 2025]**
Version 2.3.0, December 18th, 2025: subscriptions, for recurring payments. And one line worth reading twice. People who run a server for others can now charge for access. The project still has no business model. Its operators may have one.
**[BROLL: v24 — graphic: Added, June 25, 2026]**
Version 2.4.0, June 25th, 2026: multisignature wallet setup and passkey login. The latest release as we record is 2.4.7, from October 29th. `[DATA: GitHub releases API, 2026-11-29]`

---

## Telemetry: None (13:12–14:42)

**NARRATOR:**
**[BROLL: github-repo — archival: github.com/btcpayserver/btcpayserver, live, November 2026]**
Now the measurement. BTCPay Server does not report back to anyone. Bitcoin Magazine put it this way in 2025: there is "no centralized database of users." So here is what can be counted.

**[CHART: tiles, what can be counted]**
`[DATA: GitHub API and Docker Hub API, 2026-11-29 17:55 UTC: 7,940 stars; 2,074 forks; 210 contributors; 9,572 commits; 157 releases; 4,151,709 pulls]`

As we record: 7,940 stars on GitHub, and 2,074 forks. 210 contributors, across 9,572 commits. A little more than half of those commits are Dorier's own.
157 releases are listed there, and that list only reaches back to March 2020.
**[BROLL: docker-pulls — graphic: Docker Hub]**
The server's Docker image has been pulled 4.15 million times. That counts downloads, including every update and every test machine. It does not count shops.
The project's report for 2025 lists more than 40 published plugins, and a core team of nine people.

**[BROLL: cant-count — graphic: Not measurable]**
What cannot be counted: servers, merchants, payments, or money.
**[BROLL: two-guesses — graphic: 2019 and 2025]**
In 2019, Dorier guessed 5,000 deployments. In 2025, a contributor who goes by r0ckstardev told Bitcoin Magazine there "could be hundreds of thousands of instances." Both are guesses. Nobody can check either one, and that is by design.

**[BROLL: named-users — graphic: the ones who said so]**
What exists instead is a list of users who chose to say so. Namecheap. CheapAir. The Tor Project. The Human Rights Foundation. Hong Kong Free Press. A conference hall in Las Vegas. Twenty-five vendors at a conference in Prague in June 2025, with 7,079 transactions between them.
A list like that shows the software holds up under load. It is not a market share.

---

## Upstream: The Company in the Reply (14:42–16:46)

**NARRATOR:**
**[BROLL: pair-2016 — graphic: Stephen Pair on TBP104, December 2016]**
And the company it set out to make obsolete? In December 2016, on our show, Stephen Pair introduced BitPay as "currently the world's largest Bitcoin payment processor."
**[BROLL: ofac — archival: U.S. Treasury, Office of Foreign Assets Control, February 18, 2021]**
It is still here, and some of the years between were hard. In February 2021, BitPay agreed to pay 507,375 dollars to settle with the U.S. Treasury's sanctions office over 2,102 apparent violations: payments from people in sanctioned places, which the Treasury said BitPay had the location data to catch.
That is the other side of being the intermediary. The processor is the one the regulator calls.

**[BROLL: pair-2023 — graphic: Hashing It Out, March 2023]**
In March 2023, Pair was a guest on Hashing It Out, and the host asked when BitPay's logo would be on every checkout page:

**[CLIP 7 | HIO-PAIR @ 27:51 | Stephen Pair | ~27s]**
> "but we've been um pretty successful in signing up merchants it's the other side of the equation though is we've got to get people actually transacting with crypto and more activity on that side of it. I think people have figured out how to buy crypto, invest in crypto, and they do it with whatever tools, whatever platforms they use, but they don't really think most people don't think too much about using it for actual commerce."

**NARRATOR:**
**[BROLL: bitpay-15 — archival: BitPay press release, June 11, 2026]**
June 2026: BitPay turns fifteen. Its anniversary release counts over 900,000 payments, up 12 percent on the year, and says stablecoins now make up almost half of the volume it processes. It added Lightning along the way; Pair told Hashing It Out it "works great."
In BitPay's own review of 2025, that share was 40 percent, up from 30 the year before.

**[CHART: compare, two ways to be a payment processor]**

**[BROLL: verdict — graphic: status of the 2017 promise]**
So, the promise in the reply. BitPay is not obsolete. It is a fifteen-year-old company whose growth is in dollar tokens. What did change is narrower. Since 2017, a merchant who wants no intermediary has had a free, maintained way to have none.
And Pair's point applies to both of them. Software can remove the processor. It cannot make customers spend.

---

## Requirements: What It Still Costs (16:46–19:30)

**NARRATOR:**
**[BROLL: docs-deploy — archival: docs.btcpayserver.org, "Choosing a Deployment Method"]**
The last section of any release notes is the requirements. Free software is not free to run.
**[BROLL: req-hardware — graphic: minimum requirements]**
The documentation's minimum: 2 gigabytes of memory, 80 gigabytes of storage with pruning, and Docker.
**[BROLL: req-skill — graphic: the skill requirement]**
In 2019, Dorier told our hosts that a Raspberry Pi install was easy if you could run a command line, "so it's not for everybody." That has not changed.
On a rented machine, the docs put the easy install at about 10 dollars a month, on LunaNode, the same host as in 2019 and now a Foundation supporter. Other providers run from 10 to 70.
**[BROLL: req-uptime — graphic: it has to stay on]**
It has to stay on. If the server stops, its Bitcoin node falls behind, and payments show up late.
**[BROLL: release-242 — archival: GitHub release v2.4.2, August 7, 2026]**
It has to stay patched. The notes for version 2.4.2, on August 7th, 2026, open with this: "a critical vulnerability that is being actively exploited. You need to update as fast as you can."
Version 2.4.7 fixed 85 security findings from an outside review. With a hosted processor, that is somebody else's weekend.
**[BROLL: req-convert — graphic: nobody converts for you]**
And by default, nobody converts for you. Pair told Hashing It Out that BitPay takes the coins to exchanges to "sell them and liquidate them to pay the merchants." A BTCPay merchant receives bitcoin, and carries the price until they sell it themselves.
**[BROLL: app-paused — graphic: Paused]**
Some things slip, and the notes say so. The 2025 report records that work on the project's mobile app was paused that spring.

**[BROLL: why-bother — graphic: the 2019 answer]**
So why do it? In 2019 our hosts asked Dorier whether low fees were still the reason. He said they shouldn't promise that, and gave another:

**[CLIP 8 | TBP277 @ 54:38 | Nicolas Dorier | ~16s]**
> "so I think it's where bitcoin really shines is not in the fees it's in the fact that you can accept money from whoever you want wherever is in the planet without any conditions"

**NARRATOR:**
**[BROLL: freedom — graphic: one word]**
The interview ended on the show's usual last question: sum up Bitcoin, ten words at most. He used one. "Freedom."
**[BROLL: summary — graphic: nine years of notes]**
Nine years of release notes say about the same. No company, no token, no usage numbers, and a server that belongs to whoever runs it. The cost is that it still belongs to them on the night it breaks.
None of this is advice about what to accept or what to hold. If you run a shop, read the requirements first.
**[BROLL: sources — graphic: sources]**
Every version, date and number here has a source, listed below this episode beside the archive recordings we quoted.

**[OUTRO STING]**
