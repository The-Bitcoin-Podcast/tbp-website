# Episode 15: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (the Libra and Diem white papers and press releases through the Internet Archive, Facebook's newsroom, congressional committee pages, the text of Public Law 119-27, the OCC, PayPal's newsroom, the Libra source code at its June 18, 2019 commit), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | Libra was announced June 18, 2019 by Facebook together with a subsidiary, Calibra, whose wallet would sit in Messenger, WhatsApp and a standalone app | ✅ primary | Facebook Newsroom, "Coming in 2020: Calibra" (2019-06-18) https://about.fb.com/news/2019/06/coming-in-2020-calibra/ |
| 2 | "Facebook, of Menlo Park, California" | ✅ (company headquarters; the newsroom post itself carries no dateline) | Facebook corporate address, 1 Hacker Way, Menlo Park |
| 3 | White paper first line: "Libra's mission is to enable a simple global currency and financial infrastructure that empowers billions of people." | ✅ primary, verbatim | Libra white paper, Wayback copy of 2019-06-18 https://web.archive.org/web/20190618100000/https://libra.org/en-US/white-paper/ |
| 4 | It counted 1.7 billion adults outside the financial system, a billion of them with a mobile phone | ✅ primary (the paper cites the World Bank Global Findex 2017) | Libra white paper, section 01 |
| 5 | Association registered in Geneva, Switzerland, chosen for its "history of global neutrality" | ✅ primary | Libra white paper, section 05 |
| 6 | Backed by a basket of bank deposits and short-term government securities in several currencies; "one Libra will not always be able to convert into the same amount of a given local currency" | ✅ primary, verbatim on screen | Libra white paper, section 04 |
| 7 | 28 founding members named, incl. Visa, Mastercard, PayPal, Stripe, eBay, Uber, Spotify, Vodafone, Coinbase; "approximately 100 members" hoped for by launch; target launch first half of 2020 | ✅ primary (counted from the paper's list: 5 payments, 8 technology incl. Facebook/Calibra, 2 telecoms, 4 blockchain, 5 venture, 4 non-profit) | Libra white paper, section 05 and 06 |
| 8 | The code was published the same day; the coin is a Move resource with one field, `value`; a comment says only the Association account has the mint capability | ✅ primary | diem/diem at commit 004d472 (2019-06-18 20:13 UTC), `language/stdlib/modules/libra_coin.mvir` lines 1–9 https://github.com/diem/diem/blob/004d472284ce7d3a0ce2f577ecd05de56026dbd4/language/stdlib/modules/libra_coin.mvir |
| 9 | Move was a new language Facebook built for Libra | ✅ primary | Libra white paper, section 03 ("Move is a new programming language…") |
| 10 | A seat required an investment of at least $10 million | ✅ primary | Libra Association, "The Libra Association" council principles, Wayback copy of 2019-06-18 ("an investment of at least $10 million in the network through purchasing Libra Investment Tokens") https://web.archive.org/web/20190618/https://libra.org/en-US/association-council-principles/ |
| 11 | Libra would start permissioned and begin the transition to permissionless within five years of launch | ✅ primary ("our ambition is for the Libra network to become permissionless… this transition… will begin within five years of the public launch") | Libra white paper, section 05 |
| 12 | TBP #263 was published six days after the announcement | ✅ | Episode page, content/episodes/tbp/646-the-bitcoin-podcast-263.md (date 2019-06-24) |
| 13 | "An objection Congress would spend the next four months repeating" (June to the October 23 hearing) | ⚠️ characterisation; the July 2 letter and the hearings raise the same sovereignty point | Rows 14, 17, 22 |
| 14 | June 18, 2019: Maxine Waters, chair of House Financial Services, asked Facebook to stop work | ✅ (her statement of June 18; the July 2 release refers to her "initial request… in June") | House Financial Services Committee release of 2019-07-02 (Wayback) https://web.archive.org/web/2019/https://financialservices.house.gov/news/documentsingle.aspx?DocumentID=404009 |
| 15 | July 2, 2019: Waters and four colleagues (Maloney, Clay, Green, Lynch) requested an immediate moratorium; "a new Swiss-based financial system that is too big to fail" | ✅ primary, verbatim | Same release |
| 16 | Andreas M. Antonopoulos was on the show for the fifth time; the episode was published July 8, 2019, before any hearing | ✅ transcript @ 7:38 ("fifth time") and episode page | content/episodes/tbp/652-the-bitcoin-podcast-264-andreas-m-antonopoulos.md |
| 17 | July 16, 2019: Senate Banking Committee questioned David Marcus, head of Calibra; July 17: House Financial Services | ✅ primary | https://www.banking.senate.gov/hearings/examining-facebooks-proposed-digital-currency-and-data-privacy-considerations ; House FSC release of 2019-07-02 (announces the July 17 hearing) |
| 18 | PayPal left first, October 4, 2019 | ✅ | TechCrunch (2019-10-04); Fortune, "Facebook Libra partners quit" (2019-10-11) |
| 19 | October 8, 2019: Senators Schatz and Brown wrote to the CEOs of Visa, Mastercard and Stripe: "a high level of scrutiny from regulators not only on Libra-related payment activities, but on all payment activities" | ✅ primary, verbatim | https://www.schatz.senate.gov/press-releases/schatz-brown-warn-payments-providers-of-risks-with-libra-association |
| 20 | Three days later Visa, Mastercard, Stripe, eBay and Mercado Pago were gone; Booking Holdings followed on the 14th | ✅ (script states sequence only, no cause) | TechCrunch (2019-10-11); Fortune (2019-10-11); Bloomberg (2019-10-14) |
| 21 | "That week in Geneva" the charter was signed; of 28 named, 21 signed | ✅ primary (press reports date the meeting Oct 14; the Association's release is datelined Geneva, Oct 15) | Libra Association charter press release (Wayback) https://web.archive.org/web/2020/https://libra.org/en-US/updates/charter-press-release/ ; The Block (2019-10-14) |
| 22 | October 23, 2019: Mark Zuckerberg was the only witness before House Financial Services; a draft "Keep Big Tech Out of Finance Act" was attached to the hearing | ✅ primary | Hearing page (Wayback) https://web.archive.org/web/2019/https://financialservices.house.gov/calendar/eventsingle.aspx?EventID=404487 |
| 23 | Prepared testimony: "Facebook will not be part of launching the Libra payments system anywhere in the world until US regulators approve." | ✏️ wording corrected to the prepared text (as delivered he added "even outside the U.S.") | CNBC, prepared remarks (2019-10-22) https://www.cnbc.com/2019/10/22/facebook-ceo-mark-zuckerbergs-prepared-remarks-before-congress.html ; NBC News (2019-10-23) |
| 24 | "That approval was never given" | ✅ | Levey statement (row 33) |
| 25 | "That winter" Hashing It Out had on two people from OpenLibra, a plan to run Libra's code without Facebook | ⚠️ the archive page carries a bulk import date (2020-08-22); the recording dates itself to December 2019 (it refers to the UK general election of Dec 12, 2019 as just past, and to "next year") | Transcript hio/069 @ 14:10, 37:55–38:25; Decrypt, OpenLibra announcement (2019-10-08) |
| 26 | A guest "had just described Libra as a full-reserve bank… lends nothing out" | ✅ transcript, paraphrase | HIO transcript @ 30:13–31:11 |
| 27 | April 2020: second white paper, four changes "to address regulatory concerns": single-currency coins (LibraUSD, LibraEUR, LibraGBP…) alongside the basket; "Forgoing the future transition to a permissionless system" | ✅ primary, verbatim | Libra white paper v2.0, Wayback copy of 2020-04-17 https://web.archive.org/web/20200417000000/https://libra.org/en-US/white-paper/ |
| 28 | May 2020: Calibra renamed Novi | ✅ (May 26, 2020) | Facebook Newsroom post in row 1, update note |
| 29 | December 1, 2020: renamed Diem, which "denotes a new day for the project" | ✅ primary, verbatim | Diem Association, "Announcing the name Diem" (Wayback) https://web.archive.org/web/20201201000000/https://www.diem.com/en-us/updates/diem-association/ |
| 30 | May 12, 2021: Diem withdrew its Swiss (FINMA) payment-licence application, moved operations to the U.S.; Silvergate, a California bank, to issue the Diem USD stablecoin | ✅ primary | Diem Association press release (Wayback) https://web.archive.org/web/20210513/https://www.diem.com/en-us/updates/diem-silvergate-partnership/ |
| 31 | October 2021: Novi opened as a small pilot in the U.S. and Guatemala, carrying the Pax Dollar (USDP, Paxos), not Diem | ✅ (launch announced Oct 19, 2021; Coinbase custody) | CNBC, "Facebook taps Coinbase for digital wallet Novi" (2021-10-19); Banking Dive and American Banker (July 2022) |
| 32 | Libra "died" January 31, 2022: sale of IP and technology to Silvergate announced; in Washington | ✅ primary (the Association's releases are datelined Washington, D.C. from Dec 2020) | PR Newswire, "Statement by Diem CEO Stuart Levey on the Sale of the Diem Group's Assets to Silvergate" (2022-01-31) https://www.prnewswire.com/news-releases/statement-by-diem-ceo-stuart-levey-on-the-sale-of-the-diem-groups-assets-to-silvergate-301471997.html |
| 33 | Levey: "a senior regulator informed us that Diem was the best-designed stablecoin project the US Government had seen"; "it nevertheless became clear from our dialogue with federal regulators that the project could not move ahead" | ✅ primary, verbatim | Same statement |
| 34 | Price $182 million: $50 million cash and about 1.2 million Silvergate shares (1,221,217 class A shares) | ✅ | Silvergate Capital press release, Business Wire (2022-01-31); Holland & Knight release; PYMNTS (2022-02-01) |
| 35 | "Two years, seven months old" (June 18, 2019 to January 31, 2022) | ✅ computed (2 y 7 m 13 d) | rows 1, 32 |
| 36 | "It never issued a coin to the public" / "left no coin" | ✅ (testnet only; the Novi pilot used USDP) | rows 31, 33 |
| 37 | David Marcus, November 2024: "100% a political kill", through pressure on the banks involved | ⚠️ attributed, framed as one participant's account; not confirmed by the officials he named | D. Marcus, "How Libra Was Killed", X post (2024-11-30); The Block (2024-12-02) https://www.theblock.co/post/328852/former-facebook-exec-says-diem-libra-stablecoin-fell-victim-to-a-political-kill |
| 38 | "No law was passed to stop Libra. No court ruled against it. No regulator published a refusal." | ⚠️ a negative; consistent with both accounts and with the bills of 2019 remaining drafts. **Recheck before publishing** | rows 22, 33, 37 |
| 39 | January 2023: Silvergate reported a $196 million charge against the technology bought from Diem | ✅ | Silvergate fourth-quarter 2022 results (January 2023), Business Wire; Reuters, "Silvergate Capital reports net loss of $1 billion for the fourth quarter" (2023-01-17) |
| 40 | March 8, 2023: Silvergate announced it would wind down its bank | ✅ (press release not re-fetched; date from contemporaneous reports) | Silvergate Capital press release (2023-03-08); FinTech Futures (March 2023) |
| 41 | Novi closed September 1, 2022 | ✅ | CNBC, "The last remnant of Facebook's crypto project shuts down September 1" (2022-07-01); IEEE Spectrum |
| 42 | "Survived by its parent, Meta; by the 21 members who signed its charter; and by a programming language" | ✅ figure of speech built on rows 21, 55–58 (membership later changed: Vodafone left Jan 2020; Shopify, Tagomi, Temasek and others joined) | The Block (2020-01-21) |
| 43 | "No such document exists" (the will) | ✅ stated plainly as a device | — |
| 44 | The weekend before the announcement, Tether had about $3.5 billion in circulation | ✅ ($3,479,357,227 market cap, 3,469,093,225 USDT, snapshot of 2019-06-16) | https://coinmarketcap.com/historical/20190616/ |
| 45 | USDC "issued by Circle together with Coinbase, itself a Libra founder" had about a third of one billion | ✅ ($343M on 2019-06-18; USDC was then governed by Centre, founded by Circle and Coinbase) | DefiLlama `stablecoins.llama.fi/stablecoincharts/all?stablecoin=2`; Libra white paper member list |
| 46 | As we record: Tether near $173 billion, USDC near $69 billion; all stablecoins about $284 billion | [DATA] | DefiLlama `stablecoins.llama.fi/stablecoins`, 2026-11-30 03:35 UTC |
| 47 | On the day Diem was sold the market held about $174 billion | ✅ ($173.2B USD-pegged + $0.7B EUR + $0.06B other on 2022-01-31) | DefiLlama `stablecoincharts/all` |
| 48 | Guest's 2019 figure: "a trillion dollars… very easily" for Libra; today's whole market "a little over a quarter of it" (28%) | ✅ transcript + computed | HIO @ 32:32; row 46 |
| 49 | PayPal "with hundreds of millions of customers" | ✅ (about 430 million active accounts reported for 2024–25) | PayPal quarterly results |
| 50 | August 7, 2023: PayPal launched PayPal USD, "100% backed", redeemable 1:1, issued by Paxos Trust Company | ✅ primary | https://newsroom.paypal-corp.com/2023-08-07-PayPal-Launches-U-S-Dollar-Stablecoin |
| 51 | About $2.3 billion of PYUSD; ninth-largest stablecoin | [DATA] | DefiLlama, 2026-11-30: PYUSD $2.286B, ninth by circulating value |
| 52 | Tether says it has frozen more than $4.4 billion of its coin in cooperation with authorities | ⚠️ the company's own figure (April 2026), attributed in the script | Decrypt (2026-04-23) https://decrypt.co/365278/tether-freezes-344-million-usdt-stablecoins-flagged-illicit-activity |
| 53 | Stripe left a week after PayPal; bought Bridge for $1.1 billion; closed February 2025 | ✅ | Stripe Newsroom https://stripe.com/newsroom/news/stripe-completes-bridge-acquisition ; Fortune (2024-10-22) |
| 54 | "The members who left… waited, and then did it under their own names" | ⚠️ characterisation resting on rows 50 and 53 only (PayPal, Stripe); Visa's and Mastercard's stablecoin settlement work was not checked for this draft and is not claimed | rows 50, 53 |
| 55 | In 2019 no U.S. federal statute said who may issue a dollar coin; Libra was told to wait for Congress | ✅ | July 2 letter (row 15: "explore legislative solutions"); row 23 |
| 56 | TBP Roundtable #369 was September 2021, "with Diem still alive" | ✅ | content/episodes/tbp/879-…-369-will-the-real.md (2021-09-27) |
| 57 | GENIUS Act: Senate 68–30 (June 17, 2025), House 308–122 (July 17), signed July 18, 2025; "nearly four more years" after the roundtable | ✅ primary + computed | Public Law 119-27 https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm ; Latham & Watkins summary (July 2025) |
| 58 | Reserves "at least 1 to 1" in assets such as cash, bank deposits and short-dated Treasuries | ✅ primary (sec. 4(a)(1)(A); the list also includes repos and money-market funds) | Public Law 119-27 |
| 59 | Issuers may not pay holders interest; Libra's paper: "Users of Libra do not receive a return from the reserve." | ✅ primary, both verbatim | Public Law 119-27 sec. 4(a)(11); Libra white paper section 04 |
| 60 | A public company not predominantly engaged in financial activities may not issue a payment stablecoin without a unanimous vote of the Stablecoin Certification Review Committee | ✅ primary (sec. 4(a)(12); "drawn for a company of Facebook's shape" is our description, not the statute's) | Public Law 119-27 |
| 61 | OCC issued the first final rules October 21, 2026; the Act takes effect January 18, 2027; "seven weeks off" | ✅ primary ("The final rule and the GENIUS Act take effect on January 18, 2027"); "first" per The Block's report | https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html ; The Block (2026-10-21) |
| 62 | MiCA has applied to stablecoin issuers since June 30, 2024 | ✅ | Regulation (EU) 2023/1114, art. 149; EBA, "Asset-referenced and e-money tokens (MiCA)" https://eba.europa.eu/regulation-and-policy/asset-referenced-and-e-money-tokens-mica |
| 63 | "It stopped Libra without rewriting anything. Then it rewrote them, for the heirs." | ⚠️ our reading of rows 38 and 57; "rewrote its banking rules" is the guest's loose phrase, the Act is a new statute | — |
| 64 | Aptos: founded by former Diem staff Mo Shaikh and Avery Ching; mainnet October 17, 2022 | ✅ | Decrypt (2022-10-17); The Defiant |
| 65 | Mysten Labs: five founders from Novi, among them Sam Blackshear, who created Move; Sui mainnet May 3, 2023 | ✅ | The Block (2022-09-08: all five of Mysten's founders worked on Meta's crypto initiatives; 2023-05-03); Fortune Crypto profile of Sui (2026); CoinDesk (2023-05-03); Cointelegraph interview with Blackshear (Jan 2024) |
| 66 | Aptos coin module today: a struct named Coin holding one value | ✅ primary | aptos-labs/aptos-core at 74f4acc, `aptos-move/framework/aptos-framework/sources/coin.move` lines 126–132 |
| 67 | About $1.6 billion of stablecoins on Aptos and Sui together, a little over half of one percent | [DATA] | DefiLlama `stablecoinchains`, 2026-11-30: Aptos $0.981B, Sui $0.635B (0.57% of $283.8B) |
| 68 | A guest expected Libra, if launched, to become "the de facto smart contract platform"; descendants rank 18th and 37th by value locked | ✅ transcript @ 8:01 (conditional, and stated as such) + [DATA] | DefiLlama `api.llama.fi/v2/chains`, 2026-11-30: Sui $386M (18th), Aptos $38M (37th) |
| 69 | April 29, 2026: Meta began paying selected Facebook creators in Colombia and the Philippines in USDC; payouts handled with Stripe; into the creator's own third-party wallet | ✅ | Fortune (2026-04-29) https://fortune.com/2026/04/29/meta-stablecoins-crypto-usdc-polygon-solana/ ; Polygon Labs (2026-04-29) https://polygon.technology/blog/meta-announces-usdc-creator-payouts-on-polygon ; The Block (2026-04-29) |
| 70 | Meta to Fortune: "exploring how stablecoins could become part of our suite of options" | ✅ as quoted by Fortune (spokesperson's sentence begins "we are exploring…") | Fortune (2026-04-29) |
| 71 | "The parent inherited the right to use a digital dollar. It did not inherit the right to issue one." | ⚠️ our reading: Meta has announced no coin of its own, and sec. 4(a)(12) (row 60) would apply to it. **Check for a Meta issuance announcement before publishing** | rows 60, 69 |
| 72 | 99.4% of stablecoins by value are pegged to the U.S. dollar; euro coins under $1 billion | [DATA] | DefiLlama, 2026-11-30: USD $282.0B of $283.8B; EUR $0.81B |
| 73 | "Nobody issues the world coin" | ⚠️ no multi-currency basket coin appears among DefiLlama's 470 tracked stablecoins by peg type; small experiments may exist | DefiLlama peg types, 2026-11-30 |
| 74 | "Tether and Circle each decide alone what is minted and what is frozen" | ✅ (both are single issuers with blacklist functions in their token contracts) | Tether and Circle terms; row 52 |
| 75 | Antonopoulos doubted the unbanked would be allowed Libra: it "will be banned in any country where that's a meaningful threat to central bank and government control" | ✅ transcript, paraphrased in narration | TBP #264 @ 76:29 |
| 76 | Adults without an account: 1.7 billion (2017) to 1.3 billion; the latest report puts the mobile phone at the centre | ✅ | World Bank press release (2025-07-16) https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies ; Global Findex 2025 |
| — | David Marcus announcing his departure from Meta (2021-11-30) | ✂️ cut for length | — |
| — | OpenLibra's later history (the 0L Network) and anything about its organisers after 2019 | ✂️ cut: the link could not be confirmed from a primary source | — |
| — | India's response to Libra in July 2019, which Antonopoulos cites | ✂️ cut from narration; kept here: Economic Affairs Secretary S. C. Garg, Bloomberg (2019-07-08) | — |
| — | Circle's 2025 listing, Tether's U.S. coin, Visa and Mastercard settlement | ✂️ not needed; unverified for this draft | — |

**Still open**
- ☐ Speaker names on all eight clips confirmed by ear. Clips 1 and 2 are marked `TBP host`; clip 4 `HIO host` (probably Colin Cuche); clips 5 and 8 `HIO guest` (clip 5 is probably Lucas Geiger, clip 8 probably Zaki Manian); clip 7 `TBP host` (probably Dee). The narration names only Andreas M. Antonopoulos.
- ☐ Recording date of the Hashing It Out episode (row 25).
- ☐ Rows 38 and 71 before publishing.

### Live data (retrieved 2026-11-30 03:35 UTC; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| All stablecoins, circulating | $283.79B (470 tracked) | `https://stablecoins.llama.fi/stablecoins?includePrices=true` |
| Tether (USDT) | $173.47B | same |
| USDC | $69.38B | same |
| PayPal USD (PYUSD) | $2.286B, ninth by size (after USDT, USDC, USDe, DAI, USDS, RLUSD, USDG, USD1) | same |
| Share pegged to USD | 99.37% ($282.01B); EUR $0.811B | same, by `pegType` |
| Stablecoins on Aptos / Sui | $0.981B / $0.635B | `https://stablecoins.llama.fi/stablecoinchains` |
| Value locked, Sui / Aptos | $385.6M (18th) / $37.7M (37th) | `https://api.llama.fi/v2/chains` |
| USDT on 2019-06-16 | $3.479B | `https://coinmarketcap.com/historical/20190616/` (fixed) |
| USDC on 2019-06-18 | $0.343B | `https://stablecoins.llama.fi/stablecoincharts/all?stablecoin=2` (fixed) |
| All stablecoins on 2022-01-31 | $173.97B | `https://stablecoins.llama.fi/stablecoincharts/all` (fixed) |

Note: DefiLlama's own 2019 series undercounts Tether (it shows $0.88B on 2019-06-18 because early Omni-chain supply is missing), so the 2019 Tether figure comes from the CoinMarketCap snapshot instead.

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | TBP #263 (2019-06-24) | 18:28, 18:59 | TBP host | "They're making a global currency outside of governments" / "Just from an ethical standpoint" | ~17s, two cuts |
| 2 | TBP #263 | 19:27 | TBP host | "There's a whole bunch of people working together in this cartel" | ~25s |
| 3 | TBP #264 (2019-07-08) | 78:48, 79:16 | Andreas M. Antonopoulos | "He's like, okay, so this Libra" / "They're going to call Mark Zuckerberg" | ~23s, two cuts |
| 4 | HIO OpenLibra (rec. Dec 2019) | 35:00 | HIO host | "they do have the ability to draft laws" … "dead as soon as it was announced" | ~30s |
| 5 | HIO OpenLibra | 32:32, 34:03, 34:28 | HIO guest | "Facebook could very easily get a trillion dollars" / "I don't know what governments can do" / "The US would probably have to rewrite" | ~27s, three cuts |
| 6 | TBP #264 | 77:54 | Andreas M. Antonopoulos | "what is it other than paypal with a shinier interface" | ~32s |
| 7 | TBP Roundtable #369 (2021-09-27) | 46:33 | TBP host | "I think they're close to regulating" | ~24s |
| 8 | HIO OpenLibra | 40:17, 40:47 | HIO guest | "corporate entities that will explore similar structures" / "They may have just" | ~21s, two cuts |

Total about 3:19. All eight verified word for word against the transcript JSON (`clipcheck.py`: OK on every clip).

## C. Show notes (paste into Spotify / YouTube description)

**Libra Died, Stablecoins Won | Then / Now, from The Bitcoin Podcast archive**

In June 2019 Facebook announced Libra: a currency for billions of people, 28 founding members, a launch planned for 2020. It never issued a coin. This episode is its obituary, then the reading of its will. Part one sets down the life as a newspaper of record would: born in June 2019, called before Congress, renamed Diem, sold for $182 million in January 2022. Part two goes through what Libra asked for, item by item, and who ended up with it: the dollar coin (Tether and USDC), a payments company's own token (PayPal), the law (the GENIUS Act and MiCA), the technology (Move, Aptos and Sui), the wallet (Meta, paying creators in somebody else's coin). Along the way it tests what our hosts, Andreas M. Antonopoulos and two guests from the OpenLibra project forecast in 2019. It ends with what was left to nobody.

**Chapters**
00:00 Notice of Death
01:37 Born June 18, 2019
03:59 A Difficult Infancy
08:02 A Change of Name
09:11 Died January 31, 2022
10:48 The Will: First Bequest, the Dollar Token
12:05 Second Bequest: The Payments Company
13:49 Third Bequest: The Law
16:01 Fourth Bequest: The Tools
17:08 Fifth Bequest: The Wallet
18:23 The Residue: Left to Nobody

**Archive episodes quoted**
- The Bitcoin Podcast #263 (June 2019) https://thebitcoinpodcast.com/episodes/tbp/646-the-bitcoin-podcast-263
- The Bitcoin Podcast #264: Andreas M. Antonopoulos (July 2019) https://thebitcoinpodcast.com/episodes/tbp/652-the-bitcoin-podcast-264-andreas-m-antonopoulos
- Hashing It Out: OpenLibra, with Lucas Geiger and Zaki Manian https://thebitcoinpodcast.com/episodes/hio/069-openlibra-lucas-geiger-and-zaki-manian
- The Bitcoin Podcast Roundtable #369: Will The Real Stable Coin Please Show Up? (Sept 2021) https://thebitcoinpodcast.com/episodes/tbp/879-the-bitcoin-podcast-roundtable-369-will-the-real

**Sources**
- Facebook Newsroom, "Coming in 2020: Calibra" (2019-06-18): https://about.fb.com/news/2019/06/coming-in-2020-calibra/
- Libra white paper (June 2019, archived): https://web.archive.org/web/20190618100000/https://libra.org/en-US/white-paper/
- Libra Association council principles, $10 million minimum (archived): https://web.archive.org/web/20190618/https://libra.org/en-US/association-council-principles/
- Libra source code as of June 18, 2019, libra_coin.mvir: https://github.com/diem/diem/blob/004d472284ce7d3a0ce2f577ecd05de56026dbd4/language/stdlib/modules/libra_coin.mvir
- House Financial Services Committee, moratorium letter release (2019-07-02, archived): https://web.archive.org/web/2019/https://financialservices.house.gov/news/documentsingle.aspx?DocumentID=404009
- Senate Banking Committee hearing (2019-07-16): https://www.banking.senate.gov/hearings/examining-facebooks-proposed-digital-currency-and-data-privacy-considerations
- Senators Schatz and Brown to Visa, Mastercard and Stripe (2019-10-08): https://www.schatz.senate.gov/press-releases/schatz-brown-warn-payments-providers-of-risks-with-libra-association
- Fortune, founding members quit (2019-10-11): https://fortune.com/2019/10/11/facebook-libra-partners-quit/
- Libra Association charter press release (2019-10-15, archived): https://web.archive.org/web/2020/https://libra.org/en-US/updates/charter-press-release/
- House Financial Services Committee hearing, Mark Zuckerberg (2019-10-23, archived): https://web.archive.org/web/2019/https://financialservices.house.gov/calendar/eventsingle.aspx?EventID=404487
- CNBC, Zuckerberg's prepared remarks (2019-10-22): https://www.cnbc.com/2019/10/22/facebook-ceo-mark-zuckerbergs-prepared-remarks-before-congress.html
- Libra white paper v2.0 (April 2020, archived): https://web.archive.org/web/20200417000000/https://libra.org/en-US/white-paper/
- Diem Association, "Announcing the name Diem" (2020-12-01, archived): https://web.archive.org/web/20201201000000/https://www.diem.com/en-us/updates/diem-association/
- Diem Association, partnership with Silvergate and move to the United States (2021-05-12, archived): https://web.archive.org/web/20210513/https://www.diem.com/en-us/updates/diem-silvergate-partnership/
- CNBC, Facebook taps Coinbase for digital wallet Novi (2021-10-19): https://www.cnbc.com/2021/10/19/facebook-taps-coinbase-for-digital-wallet-novi.html
- Statement by Diem CEO Stuart Levey on the sale to Silvergate (2022-01-31): https://www.prnewswire.com/news-releases/statement-by-diem-ceo-stuart-levey-on-the-sale-of-the-diem-groups-assets-to-silvergate-301471997.html
- Silvergate purchase terms (2022-01-31): https://www.businesswire.com/news/home/20220131005723/en
- CNBC, Novi shuts down September 1 (2022-07-01): https://www.cnbc.com/2022/07/01/the-last-remnant-of-facebooks-crypto-project-shuts-down-september-1.html
- Silvergate preliminary fourth-quarter 2022 results, impairment charge: https://www.businesswire.com/news/home/20230104005963/en
- The Block, David Marcus on how Libra ended (2024-12-02): https://www.theblock.co/post/328852/former-facebook-exec-says-diem-libra-stablecoin-fell-victim-to-a-political-kill
- CoinMarketCap historical snapshot, June 16, 2019: https://coinmarketcap.com/historical/20190616/
- DefiLlama stablecoins (data retrieved 2026-11-30 UTC): https://defillama.com/stablecoins
- PayPal, "PayPal Launches U.S. Dollar Stablecoin" (2023-08-07): https://newsroom.paypal-corp.com/2023-08-07-PayPal-Launches-U-S-Dollar-Stablecoin
- Decrypt, Tether's freeze totals (2026-04-23): https://decrypt.co/365278/tether-freezes-344-million-usdt-stablecoins-flagged-illicit-activity
- Stripe, "Stripe completes Bridge acquisition" (Feb 2025): https://stripe.com/newsroom/news/stripe-completes-bridge-acquisition
- Public Law 119-27, the GENIUS Act (2025-07-18): https://www.govinfo.gov/content/pkg/PLAW-119publ27/html/PLAW-119publ27.htm
- OCC News Release 2026-92, final rule to implement the GENIUS Act (2026-10-21): https://occ.gov/news-issuances/news-releases/2026/nr-occ-2026-92.html
- European Banking Authority, asset-referenced and e-money tokens under MiCA: https://eba.europa.eu/regulation-and-policy/asset-referenced-and-e-money-tokens-mica
- Decrypt, Aptos mainnet launch (2022-10-17): https://decrypt.co/112219/solana-killer-aptos-launches-its-highly-anticipated-mainnet
- CoinDesk, Sui mainnet goes live (2023-05-03): https://www.coindesk.com/business/2023/05/03/sui-mainnet-goes-live-token-trades-at-133
- The Block, Mysten Labs and its founders (2022-09-08): https://www.theblock.co/post/168532/mysten-labs-sui-blockchain-fundraise-ftx-ventures
- Aptos coin module: https://github.com/aptos-labs/aptos-core/blob/74f4acc118b88c4e48fcf84a558ba1339a3008fa/aptos-move/framework/aptos-framework/sources/coin.move
- Fortune, Meta rolls out stablecoin payouts (2026-04-29): https://fortune.com/2026/04/29/meta-stablecoins-crypto-usdc-polygon-solana/
- Polygon Labs, "Meta Announces USDC Creator Payouts on Polygon" (2026-04-29): https://polygon.technology/blog/meta-announces-usdc-creator-payouts-on-polygon
- World Bank, Global Findex 2025 press release (2025-07-16): https://www.worldbank.org/en/news/press-release/2025/07/16/mobile-phone-technology-powers-saving-surge-in-developing-economies

**Footage credits**
- Printing the Paper, Vanuatu Daily Post, Wikimedia Commons, CC BY 3.0
- Aerial views of Lake Geneva, Switzerland, JSery Films, Wikimedia Commons, CC BY 3.0
- Screenshots of public pages and code: thebitcoinpodcast.com, about.fb.com, libra.org and diem.com (via the Internet Archive's Wayback Machine), financialservices.house.gov (via the Wayback Machine), banking.senate.gov, schatz.senate.gov, prnewswire.com, newsroom.paypal-corp.com, govinfo.gov, occ.gov, polygon.technology, github.com/diem and github.com/aptos-labs

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
