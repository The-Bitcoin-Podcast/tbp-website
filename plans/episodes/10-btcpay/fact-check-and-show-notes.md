# Episode 10: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (the tweet itself, the GitHub repository's commits, releases and Changelog.md, the project's documentation, a U.S. Treasury notice, company press releases), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | August 17, 2017: BitPay publishes a blog post for people who run its node software ("What Bitcore Users Need to Know To Be Ready for Segwit Activation") | ✅ primary | BitPay tweet 898182956912705537 (2017-08-17 14:01 UTC) linking https://blog.bitpay.com/bitcore-segwit-activation/ ; Wayback copy https://web.archive.org/web/20170819142147/https://blog.bitpay.com/bitcore-segwit-activation/ |
| 2 | Bitcoin was one week from activating Segregated Witness | ✅ | SegWit activated at block 481,824 on 2017-08-24 (Episode 3, row for block 481,824; mempool.space) |
| 3 | BitPay "calls itself the world's largest bitcoin payment processor" | ✅ (self-description; Stephen Pair's words on TBP104, 2016-12-11, at 33:31) | Transcript `tbp/104-tbp104-currency-to-a-wider-public` |
| 4 | The post told operators to install btc1, the SegWit2x client, and did not warn what that meant; SegWit2x planned to double the block size that November | ⚠️ attributed ("According to Bitcoin Magazine's report two days later… the magazine noted") | Aaron van Wirdum, Bitcoin Magazine, 2017-08-19, https://bitcoinmagazine.com/technical/bitcoin-social-media-storm-hit-bitpay-week-heres-why ; the archived post itself shows the BTC1 instructions |
| 5 | At 02:58 UTC on August 18, 2017 (evening of the 17th in New York) Nicolas Dorier replied to BitPay's tweet: "This is lies, my trust in you is broken, I will make you obsolete" (fourteen words) | ✅ primary. Text, timestamp and reply-to pulled from Twitter's syndication endpoint; the tweet id's embedded timestamp agrees (2017-08-18 02:58:23 UTC). The tweet begins "@BitPay", not counted in the fourteen | https://twitter.com/NicolasDorier/status/898378514256207872 ; embed https://platform.twitter.com/embed/Tweet.html?id=898378514256207872 ; BTCPay blog, "This is lies - you're obsolete.", 2019-08-17, https://blog.btcpayserver.org/this-is-lies-youre-now-obsolete/ |
| 6 | Dorier maintained NBitcoin and had sent the occasional patch to Bitcoin Core | ✅ (his own description on TBP #277 at 34:27 and 35:18–35:43) | Transcript `tbp/703-…-nicolas-dorier-btcpay` |
| 7 | "He was one person. BitPay was a funded company in its seventh year." | ✅ BitPay founded 2011 (its own June 2026 release); venture-funded (public record, e.g. its 2014 Series A) | BitPay press release 2026-06-11 (row 62) |
| 8 | Ten hours after the reply a repository named btcpayserver appeared on GitHub | ✅ primary. Repository `created_at` 2017-08-18T12:57:05Z (9 h 59 min after the tweet) | https://api.github.com/repos/btcpayserver/btcpayserver |
| 9 | The first commit in its history is dated September 13th; its message is "Init" | ✅ primary. Commit b5c6ed3, author date 2017-09-13T06:47:34Z. Note: the project itself dates its start to August 2017 (Changelog 1.4.0: "BTCPay Server started in August 2017") | https://github.com/btcpayserver/btcpayserver/commit/b5c6ed38604f0daa55472a98b1629b66b5e06717 |
| 10 | BitPay added a line saying its instructions followed SegWit2x because "over 95% of Bitcoin miners have adopted Segwit2x"; Stephen Pair told Bitcoin Magazine this was "not the way I had intended this conversation to begin" | ✅ as quoted by Bitcoin Magazine (script paraphrases the first and quotes the second) | Bitcoin Magazine, 2017-08-19 (row 4) |
| 11 | The fork was called off that November | ✅ | Mike Belshe, "Segwit2x Final Steps", 2017-11-08 (Episode 3 sources) |
| 12 | Two years later Dorier was a guest on The Bitcoin Podcast | ✅ | Episode page, TBP #277, dated 2019-10-10 |
| 13 | README: BTCPay Server "lets merchants accept Bitcoin directly, without fees or intermediaries"; MIT license | ✅ primary (README retrieved 2026-11-29; repository licence field "MIT") | https://github.com/btcpayserver/btcpayserver/blob/master/README.md |
| 14 | Added February 12, 2018: "Ledger wallet support" | ✅ primary. Commit cd0a650, 2018-02-12T18:27:36Z | https://github.com/btcpayserver/btcpayserver/commit/cd0a650df4aa6f67c2268aae49c1fcf62361317f |
| 15 | Added February 25, 2018: "Lightning Network support implementation", about 2,600 new lines | ✅ primary. Commit c8923af, 2018-02-25T15:48:12Z, 2,577 additions | https://github.com/btcpayserver/btcpayserver/commit/c8923af573df3a0f4d614c7ddc74caee2d71d3e6 |
| 16 | The next commit, the following morning: "Tell to users that using lightning is reckless" | ✅ primary. Commit 297834b, 2018-02-26T06:16:17Z (next in the repository's Lightning history; "following morning" is UTC) | https://github.com/btcpayserver/btcpayserver/commit/297834be66cecd3ad364c5bf3164cfde9fce6185 |
| 17 | Lightning on the main network was "only months old" | ⚠️ softened from "a few weeks old": mainnet use began around the turn of 2017–18 and the first beta releases followed in early 2018; see Episode 2. Wording kept loose | Episode 2 sources |
| 18 | Dorier's claim (Clip 2) that BTCPay supported Lightning "around march 2018" holds up; whether it was the first processor "we could not establish" | ✅ for the date (rows 15–16); ⚠️ "first" left open and said so | — |
| 19 | July 2018: Coinbase retires its merchant tools; CheapAir, taking bitcoin since 2013, moves to BTCPay; Jeff Klee: "we came out of it realizing we don't need a processor at all" | ✅ secondary | Bitcoin Magazine, 2018-07-18, https://bitcoinmagazine.com/articles/cheapair-says-goodbye-coinbase-hello-btcpayserver/ |
| 20 | 2019: the version climbs from 1.0.3.38 in January to 1.0.3.138 in November | ✅ project's own review | BTCPay blog, "2019 year in review", https://blog.btcpayserver.org/2019-year-in-review |
| 21 | January 2019: invoice export, crowdfunding app, WooCommerce integration | ✅ same source (v1.0.3.38–.45 entries) | same |
| 22 | March 1, 2019: Tor support on by default | ✅ same source; commits of 2019-03-17 show Tor services in server settings | same; commit 4769b1d |
| 23 | May 2019: Coldcard signing (v1.0.3.99) | ✅ same source | same |
| 24 | July 2019: a crowdfund with the Tor Project raised more than $18,000 "by the project's own tally"; September: the Tor Project adds a bitcoin donation button through BTCPay | ⚠️ attributed to the project (single source) | same (entries for #BitcoinForTor and Sept 19) |
| 25 | November 21, 2019: BTCPay Vault released | ✅ same source (stable 1.0 on Dec 15, 2019) | same |
| 26 | September 2019: Rick V. of Crypto Cloaks, seller of 3D-printed cases for nodes and hardware wallets, on the show | ✅ | Episode page, TBP #275, 2019-09-24 |
| 27 | The BTCPay Server Foundation was announced the month before the October 10 interview; the Square Crypto grant, $100,000, was its first | ✅ | The Block, 2019-09-14, https://www.theblock.co/linked/39670/square-crypto-provides-100k-grant-to-btcpay-server ; BTCPay 2019 year in review (September) ; Dorier on TBP #277 at 48:35 |
| 28 | November 2019: $10,000 from ACINQ and $30,000 from DG Lab | ✅ project's own review | BTCPay 2019 year in review (November) |
| 29 | No company was formed, no token sold; Dorier said he had managed a company before and preferred to stay in the code | ✅ transcript 51:05–51:33 ("there is no plan to make money"; "Managing a company is a different matter… i prefer keeping it simple") | Transcript TBP #277 |
| 30 | October 11, 2019, the day after the episode: Hong Kong Free Press announced it had moved bitcoin donations to BTCPay; its editor had said BitPay held donor funds for weeks; BitPay said settling in pounds to a Hong Kong bank needed extra validation | ✅ secondary | Bitcoin Magazine, 2019-10-11, https://bitcoinmagazine.com/technical/hong-kong-free-press-gives-bitpay-the-boot-brings-btcpay-onboard |
| 31 | Known issue 2: the easy install ran on LunaNode; "it will be a big drama"; he was looking for a second host | ✅ transcript 44:21–45:45 | Transcript TBP #277 |
| 32 | Known issue 3: Monero support was being written because a contributor was paid to; "99 percent of deployments" took just Bitcoin; every coin means another full node | ✅ transcript 46:37–47:37, 49:35 | Transcript TBP #277 |
| 33 | Known issue 4: he wanted Taproot and did not know whether it would take two months or five years | ✅ transcript 58:47–59:41 (he says two months, one year or five years) | Transcript TBP #277 |
| 34 | Merchants on a third-party host go without Lightning (as of 2019) | ✅ his words in Clip 6 | Transcript TBP #277 at 52:26 |
| 35 | Version 1.0.4.0, April 16, 2020: Payjoin | ✅ primary | Changelog.md "1.0.4.0"; GitHub release v1.0.4.0 (2020-04-16) |
| 36 | Version 1.0.5.0, June 26, 2020: "Add Pull Payments feature", "Add Refund feature", both credited to Dorier | ✅ primary | Changelog.md lines 3427–3432 at commit 2868dee; release v1.0.5.0 (2020-06-26); commit 5e8b379 "Add invoice refund" (2020-06-24) |
| 37 | The shop picks how much to send back; the customer claims it at their own address | ✅ | https://docs.btcpayserver.org/Refund/ |
| 38 | April 2022, version 1.5.0: payout processors | ✅ primary | Changelog.md "1.5.0"; release v1.5.0 (2022-04-29) |
| 39 | Version 1.0.5.6, October 1, 2020: "Shopify support" | ✅ primary | Changelog.md "1.0.5.6"; release date 2020-10-01 |
| 40 | Version 1.0.6.0, November 25, 2020: "A new experimental plugin system" | ✅ primary | Changelog.md "1.0.6.0"; release date 2020-11-25 |
| 41 | Namecheap accepted bitcoin through BitPay from 2013; first payment on its own BTCPay server May 18, 2020; by October 2024, 1.1 million transactions and more than $73 million | ⚠️ attributed ("according to a case study on BTCPay's site") | https://blog.btcpayserver.org/case-study-namecheap/ (2024-11-21) |
| 42 | March 2020: Human Rights Foundation takes bitcoin donations through BTCPay | ✅ secondary | The Block, 2020-03-11, https://www.theblock.co/linked/58376/human-rights-foundation-now-accepts-bitcoin-donations-via-btcpay-server |
| 43 | October 2020: Nigeria's Feminist Coalition turned to it during the End SARS protests after other donation channels were blocked | ⚠️ attributed ("Bitcoin Magazine reported"); seen only through search summaries. **Open the article before publishing** | https://bitcoinmagazine.com/culture/nigerian-protest-group-finds-sovereign-lifeline-in-bitcoin ; CoinDesk 2020-10-16 |
| 44 | Version 1.0.7.1, March 30, 2021, a security release whose notes thank Tesla for a responsible disclosure | ✅ primary. Release body: "We want to thank @teslamotors for filing a responsible disclosure…" (CVE-2021-29251) | https://github.com/btcpayserver/btcpayserver/releases/tag/v1.0.7.1 |
| 45 | Tesla had started selling cars for bitcoin that month; BTCPay's team never confirmed Tesla ran its code | ✅ / ⚠️ left unconfirmed on purpose | Bitcoin Magazine, 2021-03-31, https://bitcoinmagazine.com/business/tesla-submits-disclosure-to-btcpay-server-leading-to-new-security-release ; CoinDesk 2021-03-31 |
| 46 | Version 1.3.0, October 29, 2021: "Taproot support", sixteen days before Taproot activated on November 14; two years and one month after the interview | ✅ primary | Changelog.md "1.3.0"; release v1.3.0 (2021-10-29); Taproot activation at block 709,632 (Episode 3 sources) |
| 47 | OKCoin $100,000 (May 2020); Kraken $150,000 (June 2020); Tether $100,000 in 2024 and again in 2025 | ✅ for OKCoin and Kraken (foundation posts); ⚠️ Tether amounts from press cited on Wikipedia, not opened | https://blog.btcpayserver.org/btcpay-server-grant-7-okcoin/ ; https://blog.btcpayserver.org/btcpay-server-kraken-grant/ ; Bitcoin Magazine 2024-04-02; Crowdfund Insider 2025-05-14 |
| 48 | 2023: NFC tap-to-pay built in (1.7.6), redesigned point-of-sale keypad (1.8.0), overhaul of invoice reporting (1.11.0); no tax calculator in core | ✅ primary for the three; "no tax calculator" = none found in Changelog.md | Changelog.md "1.7.6", "1.8.0", "1.11.0" |
| 49 | Version 2.0.0, October 30, 2024; announcement called it "our biggest update yet" | ✅ release date from GitHub; quote from the blog (post dated 2024-10-29) | https://github.com/btcpayserver/btcpayserver/releases/tag/v2.0.0 ; https://blog.btcpayserver.org/btcpay-server-2-0/ |
| 50 | 2.0 added a translated interface, new navigation, new onboarding, integrations for Wix, Odoo and BigCommerce; breaking changes: plugins and custom integrations to update, a few minutes of database migration on large servers | ✅ | Changelog.md lines 985–1003; blog post (row 49) |
| 51 | Version 2.1.0, April 10, 2025: Monero and Zcash removed from core, now plugins; a rebuilt Shopify app in the same release line | ✅ primary for the removal (Changelog.md lines 780–790); Shopify V2 per the project's 2025 report | Changelog.md "2.1.0"; https://blog.btcpayserver.org/2025-report/ |
| 52 | Version 2.2.0, July 31 (2025): Miniscript wallet policies; an exchange rate recorded with each transaction | ✅ primary | Changelog.md "2.2.0"; release date 2025-07-31 |
| 53 | May 28, 2025, Las Vegas: BTC Inc sets a Guinness World Record, 4,187 cryptocurrency point-of-sale transactions in eight hours | ✅ primary | https://www.guinnessworldrecords.com/world-records/776977-most-cryptocurrency-point-of-sale-transactions-in-8-hours |
| 54 | The tills ran on BTCPay Server | ⚠️ attributed ("According to Bitcoin Magazine, which BTC Inc owns, and BTCPay's own report"); Guinness does not name the software | Bitcoin Magazine, 2025-06-04, https://bitcoinmagazine.com/business/btcpay-server-the-backbone-of-bitcoin-commerce-2025 ; BTCPay 2025 report |
| 55 | Version 2.3.0, December 18, 2025: subscriptions; server operators can charge for access | ✅ primary ("Subscriptions: Allow merchants to accept recurring payments"; "Ambassadors can monetize access to their server") | Changelog.md "2.3.0" |
| 56 | Version 2.4.0, June 25, 2026: multisig wallet setup and passkey login; latest release 2.4.7, October 29 | ✅ primary / [DATA] | Changelog.md "2.4.0"; GitHub releases API |
| 57 | "No centralized database of users" | ✅ quoted from Bitcoin Magazine, 2025-06-04 (row 54) | same |
| 58 | 7,940 stars; 2,074 forks; 210 contributors; 9,572 commits; a little more than half Dorier's (5,020); 157 releases listed, reaching back to March 2020 | [DATA] | GitHub API (see Live data) |
| 59 | The Docker image has been pulled 4.15 million times | [DATA] | Docker Hub API (see Live data) |
| 60 | The 2025 report lists more than 40 published plugins and a team of nine; the mobile app was paused in the second quarter of 2025 ("that spring") | ✅ project's own report | https://blog.btcpayserver.org/2025-report/ (2026-01-22) |
| 61 | 2019 guess: 5,000 deployments (Clip 6). 2025: r0ckstardev told Bitcoin Magazine there "could be hundreds of thousands of instances." Both called guesses | ✅ as quotes; neither is verifiable and the script says so | Transcript TBP #277 at 52:26; Bitcoin Magazine 2025-06-04 |
| 62 | Named users: Namecheap, CheapAir, Tor Project, HRF, Hong Kong Free Press, Bitcoin 2025; BTCPrague June 2025: 25 vendors, 7,079 transactions | ✅ rows 19, 24, 30, 41, 42, 53; Prague from the project's case study | https://blog.btcpayserver.org/case-study-btcprague/ (2025-08-14) |
| 63 | December 2016: Stephen Pair introduced BitPay as "currently the world's largest Bitcoin payment processor" | ✅ transcript TBP104 at 33:31 (exact words) | Transcript `tbp/104-…` |
| 64 | February 2021: BitPay agreed to pay $507,375 to settle with OFAC over 2,102 apparent violations; persons in sanctioned locations; OFAC said BitPay had location data, including IP addresses | ✅ primary (regulator's notice; "apparent violations" is OFAC's term and is kept) | https://ofac.treasury.gov/recent-actions/20210218 |
| 65 | March 2023: Pair on Hashing It Out, asked when BitPay's logo would be on every checkout page | ✅ | Episode page `hio/140-personals-stephen-pair` (2023-03-22); transcript 27:08–27:51 |
| 66 | June 2026: BitPay turns fifteen; over 900,000 payments, up 12% on the year; stablecoins almost half of volume | ✅ company's own release (the release does not state the period for the 900,000 figure; script says "counts over 900,000 payments, up 12 percent on the year") | PR Newswire, 2026-06-11, https://www.prnewswire.com/news-releases/bitpay-celebrates-15-years-as-crypto-payments-grow-from-experiment-to-everyday-utility-302797384.html |
| 67 | BitPay added Lightning; Pair said it "works great" | ✅ transcript HIO at 31:25 | Transcript `hio/140-…` |
| 68 | On-screen only: stablecoins were 40% of BitPay's payment volume in 2025, up from 30% in 2024 | ✅ company's own review | https://www.bitpay.com/decrypted/2025 |
| 69 | "BitPay is not obsolete… a fifteen-year-old company whose growth is in dollar tokens" | ⚠️ a characterisation resting on rows 66 and 68 (payments +12%, stablecoin volume +50%) | same |
| 70 | Docs minimum: 2 GB of RAM, 80 GB of storage with pruning, Docker | ✅ | https://docs.btcpayserver.org/FAQ/Deployment/ |
| 71 | LunaNode easy install about $10 a month; other providers $10–70; LunaNode is a Foundation supporter | ✅ | https://docs.btcpayserver.org/Deployment/ ; https://foundation.btcpayserver.org/ |
| 72 | Dorier in 2019: the Raspberry Pi route needs a command line, "so it's not for everybody" | ✅ transcript 43:51–44:21 | Transcript TBP #277 |
| 73 | If the server stops, its node falls behind and payments show up late | ✅ | https://docs.btcpayserver.org/FAQ/Deployment/ |
| 74 | Version 2.4.2, August 7, 2026: "a critical vulnerability that is being actively exploited. You need to update as fast as you can." | ✅ primary (release body; the full sentence begins "This release contains fix of…") | https://github.com/btcpayserver/btcpayserver/releases/tag/v2.4.2 |
| 75 | Version 2.4.7 fixed 85 security findings from an outside review | ✅ primary (Changelog.md "2.4.7": "This release fixes 85 security findings"; reported by an outside scanning program). Do not use the v2.4.7 release page as a capture | Changelog.md lines 3–18 |
| 76 | By default nobody converts for the merchant; BitPay takes coins to exchanges to "sell them and liquidate them to pay the merchants" | ✅ transcript HIO at 30:32 (exact words); "by default" because conversion plugins exist | Transcript `hio/140-…` |
| 77 | In 2019 Dorier said they should not promise low fees; his reason instead is Clip 8; asked the show's closing question (Bitcoin in ten words or less), he said "freedom" | ✅ transcript 53:18, 54:38, 65:28 | Transcript TBP #277 |
| 78 | "Nine years of release notes" | ✅ August 2017 to November 2026 is nine years and three months | — |

**Softened, cut or left open**

| Item | What was done |
|---|---|
| "First payment processor to accept Lightning" | Not established; the script says so (row 18) |
| Whether Tesla ran BTCPay | Left unconfirmed in the script (row 45) |
| Number of BTCPay deployments | No figure given as fact; two guesses quoted and labelled as guesses (row 61) |
| The speaker who says "it's a good thing right" at 52:00 of TBP #277 | ✂️ cut: could be host or guest |
| Dorier's "digital ad will also give us some money" (49:09) | ✂️ not used; probably DG Lab, but that is an inference |
| Russell Okung's BTCPay cleats (Dec 2019), Ukraine donations (2022), JRC report (2025) | ✂️ cut for length |
| ☐ still open | Speaker names on all eight clips to be confirmed by ear. Clips 1, 2, 4, 5, 6 and 8 are the interview guest; the interviewer's voice is not in any cut |
| ☐ still open | Row 43: read the Bitcoin Magazine and CoinDesk articles on the Feminist Coalition before publishing |
| ☐ still open | Row 47: confirm the two Tether grant amounts against Tether's or the Foundation's own posts |

### Live data (retrieved 2026-11-29 ~17:55 UTC; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| GitHub stars / forks | 7,940 / 2,074 | `https://api.github.com/repos/btcpayserver/btcpayserver` (`stargazers_count`, `forks_count`) |
| Contributors | 210 with accounts (247 counting anonymous) | `…/contributors?per_page=1` and `&anon=true`, last page number in the `Link` header |
| Commits on master | 9,572 | `…/commits?per_page=1`, last page number |
| Commits by NicolasDorier | 5,020 (52%) | `…/contributors?per_page=6` |
| Releases listed | 157 (oldest v1.0.3.162, 2020-03-06) | `…/releases?per_page=1`, last page number |
| Latest release | v2.4.7, 2026-10-29 | `…/releases?per_page=3` |
| Docker image pulls | 4,151,709 | `https://hub.docker.com/v2/repositories/btcpayserver/btcpayserver/` (`pull_count`) |
| Likes on the 2017 reply (not used in script) | 2,270 | `https://cdn.syndication.twimg.com/tweet-result?id=898378514256207872&token=…` |

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | TBP #277 (2019-10-10) | 31:41 | Nicolas Dorier | "Like, everything is great when everybody gets along" … "without the other middlemen" | ~26 s |
| 2 | TBP #277 | 33:52 | Nicolas Dorier | "we are always fighting with other like open node" … "around march 2018 i think" | ~26 s |
| 3 | TBP #275 (2019-09-24) | 44:10 | Rick V. | "Because when we switched to BTC Pay Server" … "our own payment processor 100%." | ~25 s |
| 4 | TBP #277 | 48:05, then 48:35 | Nicolas Dorier | "there is no plan to make money so we built a foundation" / "one of the things that happened was company wanting to help us" … "to the project" | ~30 s, two cuts |
| 5 | TBP #277 | 41:32, then 41:58 | Nicolas Dorier | "our refund process is not very good" / "do you refund exactly the amount of Bitcoin" … "for the merchant" | ~20 s, two cuts |
| 6 | TBP #277 | 52:26 | Nicolas Dorier | "so if you are merchants you don't want your own server" … "no way to be sure about that basically" | ~24 s |
| 7 | Hashing It Out, Personals: Stephen Pair (2023-03-22) | 27:51 | Stephen Pair | "but we've been um pretty successful in signing up merchants" … "for actual commerce." | ~27 s |
| 8 | TBP #277 | 54:38 | Nicolas Dorier | "so I think it's where bitcoin really shines is not in the fees" … "without any conditions" | ~16 s |

Total archive audio: about 3:14. The TBP #277 interview was recorded over a long-distance call and is rough in places (Clip 2 especially); listen before locking.

## C. Show notes (paste into Spotify / YouTube description)

**Self-Custody Payments: BTCPay at Scale | Then / Now, from The Bitcoin Podcast archive**

In August 2017 a developer replied to a payment company's tweet: "This is lies, my trust in you is broken, I will make you obsolete." Ten hours later there was a new repository on GitHub. This episode reads the release notes of BTCPay Server from that first commit to version 2.4, against what its creator, Nicolas Dorier, told The Bitcoin Podcast in October 2019: what he wanted it to become, what he said was broken, and what he could not count. Then it measures the project the only ways free software with no usage tracking can be measured, checks in on BitPay fifteen years on, and lists what running your own payment server still costs a merchant.

**Chapters**
0:00 v0.0 · August 18, 2017: The Reply
2:37 v1.0 · 2018: Lightning, Marked Reckless
4:27 v1.0.3 · 2019: No Company, No Token
7:22 Known Issues, October 2019
9:21 v1.0.5 to v1.13 · 2020–2024: Closing Tickets
11:44 v2.0 · October 30, 2024
13:12 Telemetry: None
14:42 Upstream: The Company in the Reply
16:46 Requirements: What It Still Costs

**Archive episodes quoted**
- The Bitcoin Podcast #277, Nicolas Dorier, BTCPay Server (October 10, 2019): https://thebitcoinpodcast.com/episodes/tbp/703-the-bitcoin-podcast-277-nicolas-dorier-btcpay
- The Bitcoin Podcast #275, Rick V of Crypto Cloak (September 24, 2019): https://thebitcoinpodcast.com/episodes/tbp/692-the-bitcoin-podcast-275-rick-v-of-crypto-cloak
- TBP104, Currency to a Wider Public, with Stephen Pair (December 11, 2016): https://thebitcoinpodcast.com/episodes/tbp/104-tbp104-currency-to-a-wider-public
- Hashing It Out, Personals: Stephen Pair (March 22, 2023): https://thebitcoinpodcast.com/episodes/hio/140-personals-stephen-pair

**Sources**
- Nicolas Dorier's reply to BitPay, August 18, 2017 (UTC): https://twitter.com/NicolasDorier/status/898378514256207872
- BitPay, "What Bitcore Users Need to Know To Be Ready for Segwit Activation", August 17, 2017 (archived): https://web.archive.org/web/20170819142147/https://blog.bitpay.com/bitcore-segwit-activation/
- Bitcoin Magazine, "A Bitcoin Social Media Storm Hit BitPay This Week: Here's Why", August 19, 2017: https://bitcoinmagazine.com/technical/bitcoin-social-media-storm-hit-bitpay-week-heres-why
- BTCPay Server repository, commits, releases and Changelog.md: https://github.com/btcpayserver/btcpayserver
- First commit, "Init", September 13, 2017: https://github.com/btcpayserver/btcpayserver/commit/b5c6ed38604f0daa55472a98b1629b66b5e06717
- "Lightning Network support implementation", February 25, 2018: https://github.com/btcpayserver/btcpayserver/commit/c8923af573df3a0f4d614c7ddc74caee2d71d3e6
- "Tell to users that using lightning is reckless", February 26, 2018: https://github.com/btcpayserver/btcpayserver/commit/297834be66cecd3ad364c5bf3164cfde9fce6185
- BTCPay blog, "This is lies - you're obsolete.", August 17, 2019: https://blog.btcpayserver.org/this-is-lies-youre-now-obsolete/
- Bitcoin Magazine, "CheapAir Says Goodbye to Coinbase, Hello to BTCPayServer", July 18, 2018: https://bitcoinmagazine.com/articles/cheapair-says-goodbye-coinbase-hello-btcpayserver/
- BTCPay blog, "2019 year in review": https://blog.btcpayserver.org/2019-year-in-review
- The Block, Square Crypto's $100,000 grant, September 14, 2019: https://www.theblock.co/linked/39670/square-crypto-provides-100k-grant-to-btcpay-server
- BTCPay Server Foundation: https://foundation.btcpayserver.org/
- Bitcoin Magazine, "Hong Kong Free Press Gives BitPay the Boot, Brings BTCPay Onboard", October 11, 2019: https://bitcoinmagazine.com/technical/hong-kong-free-press-gives-bitpay-the-boot-brings-btcpay-onboard
- BTCPay documentation, refunds: https://docs.btcpayserver.org/Refund/
- BTCPay case study, Namecheap, November 21, 2024: https://blog.btcpayserver.org/case-study-namecheap/
- The Block, Human Rights Foundation and BTCPay, March 11, 2020: https://www.theblock.co/linked/58376/human-rights-foundation-now-accepts-bitcoin-donations-via-btcpay-server
- Bitcoin Magazine, "Nigerian Protest Group Finds Sovereign Lifeline in Bitcoin", October 2020: https://bitcoinmagazine.com/culture/nigerian-protest-group-finds-sovereign-lifeline-in-bitcoin
- BTCPay Server release 1.0.7.1, March 30, 2021: https://github.com/btcpayserver/btcpayserver/releases/tag/v1.0.7.1
- Bitcoin Magazine, "Tesla Submits Disclosure to BTCPay Server…", March 31, 2021: https://bitcoinmagazine.com/business/tesla-submits-disclosure-to-btcpay-server-leading-to-new-security-release
- BTCPay Foundation grant posts, OKCoin and Kraken, 2020: https://blog.btcpayserver.org/btcpay-server-grant-7-okcoin/ and https://blog.btcpayserver.org/btcpay-server-kraken-grant/
- BTCPay blog, "BTCPay Server 2.0", October 29, 2024: https://blog.btcpayserver.org/btcpay-server-2-0/
- Guinness World Records, "Most cryptocurrency point-of-sale transactions in 8 hours", May 28, 2025: https://www.guinnessworldrecords.com/world-records/776977-most-cryptocurrency-point-of-sale-transactions-in-8-hours
- Bitcoin Magazine, "BTCPay Server: The Backbone of Bitcoin Commerce, 2025", June 4, 2025: https://bitcoinmagazine.com/business/btcpay-server-the-backbone-of-bitcoin-commerce-2025
- BTCPay blog, 2025 report, January 22, 2026: https://blog.btcpayserver.org/2025-report/
- BTCPay case study, BTCPrague, August 14, 2025: https://blog.btcpayserver.org/case-study-btcprague/
- Docker Hub, btcpayserver/btcpayserver: https://hub.docker.com/r/btcpayserver/btcpayserver
- U.S. Treasury, OFAC, settlement with BitPay, Inc., February 18, 2021: https://ofac.treasury.gov/recent-actions/20210218
- BitPay, "BitPay Celebrates 15 Years…", June 11, 2026: https://www.prnewswire.com/news-releases/bitpay-celebrates-15-years-as-crypto-payments-grow-from-experiment-to-everyday-utility-302797384.html
- BitPay, Decrypted 2025: https://www.bitpay.com/decrypted/2025
- BTCPay documentation, deployment and requirements: https://docs.btcpayserver.org/Deployment/ and https://docs.btcpayserver.org/FAQ/Deployment/
- BTCPay Server release 2.4.2, August 7, 2026: https://github.com/btcpayserver/btcpayserver/releases/tag/v2.4.2

**Footage credits**
No film footage in this episode. Page captures are of the sources listed above.

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
