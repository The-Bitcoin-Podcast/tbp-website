# Episode 13: Fact-check list and show notes

## A. Fact-check results (completed 2026-11-29)

Each claim was checked against primary sources where they could be reached (the mailing-list posts, the BIP texts and their headers in the `bitcoin/bips` repository, Bitcoin Core's pull requests, release notes and source, block data from mempool.space, per-block output counts from mainnet.observer, the Ordinals software's own status endpoint and handbook), and against dated press coverage otherwise. **✅ confirmed · ✏️ corrected in script · ⚠️ softened (weak or single sourcing, so the wording was hedged or attributed) · ✂️ cut · [DATA] live figure, refresh on recording day.**
Every source below needs to go in the published show notes.

| # | Final wording in script | Verdict | Source |
|---|---|---|---|
| 1 | October 19, 2020: episode 325 of The Bitcoin Podcast; a host explains the upgrade for about twenty minutes (signatures fold into one; a contract hides behind a key) | ✅ | Episode page, `tbp/821-the-bitcoin-podcast-325-hocus-pocus-bitcoin` (date 2020-10-19); the explainer runs from about 14:55 to 38:12 in the transcript |
| 2 | Alicia, following along in the show's chat, wrote that it "sounds like hocus pocus"; a host read it out (Clip 1) | ✅ transcript at 38:12 ("Alicia just said something very pertinent"). ✏️ First draft called her "a listener"; elsewhere in the episode the hosts address Alicia as someone helping with the show, so the script now says only that she was in the chat. ☐ confirm by ear who reads it | Transcript `tbp/821-…` |
| 3 | The episode went out titled "Hocus Pocus Bitcoin Upgrade" | ✅ | Episode page title: "The Bitcoin Podcast #325- Hocus Pocus Bitcoin Upgrade" |
| 4 | "The pledge, the turn, the prestige" as the three parts of a stage trick | ✅ common usage from Christopher Priest's novel *The Prestige* (1995) and the 2006 film; not attributed in narration | — |
| 5 | January 23, 2018, half an hour after midnight UTC: Gregory Maxwell posts "Taproot: Privacy preserving switchable scripting" to the bitcoin-dev list | ✅ primary. Header: "Tue Jan 23 00:30:06 UTC 2018" | https://web.archive.org/web/20200501222330/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2018-January/015614.html |
| 6 | In 2018 a shared (multisignature) wallet showed its keys and its rule on the chain when spent | ✅ (pay-to-script-hash and P2WSH reveal the full script, with every public key, at spend time) | BIP 16; BIP 141; BIP 341 "Motivation" |
| 7 | Maxwell: "fancier contract use cases as indistinguishable as possible from the most common and boring payments" | ✅ exact (the original line-wraps mid-phrase) | row 5 |
| 8 | How it's done: keys are added into one key; that key is tweaked by a hash of itself and the script ("P = C + H(C\|\|S)G"); all agree → one signature and the script never appears; otherwise the script is revealed and checked against the key | ✅ primary, simplified. Maxwell's own caveat: plain addition is "Simplified; to protect against rogue key attacks you may want to use the MuSig key aggregation function" | row 5 |
| 9 | Maxwell: "in the all-sign case there is zero overhead; and no one can tell that the contract alternative exists." | ✅ exact | row 5 |
| 10 | July 4, 2019: Andrew Poelstra, then director of research at Blockstream, on Hashing It Out | ✅ | Episode page `hio/051-blockstream-andrew-poelstra` (date 2019-07-04; description: "a mathematician and Director of Research at Blockstream") |
| 11 | Poelstra: one key and one signature "will work for like 99.9% of use cases" (now inside Clip 2) | ✅ transcript at 40:39. It is his estimate of how often all parties simply agree, not a measured figure | Transcript `hio/051-…` |
| 12 | Schnorr signatures are named for Claus Schnorr, a German cryptographer, who patented the method; U.S. patent granted February 19, 1991 | ✅ primary. US 4,995,082, filed 1990-02-23 (priority 1989-02-24), granted 1991-02-19 | https://patents.google.com/patent/US4995082A/en |
| 13 | Poelstra told the show the patent ran out in 2008; our host repeated that the following year; "the reference we checked says February 2010" | ⚠️ softened and attributed. Poelstra at 35:26 ("until the patent expired in 2008") and Corey Petty on TBP #325 at 43:09 ("officially the patent expired in 2008"). Wikipedia's "Schnorr signature" article gives February 2010 (20 years from the U.S. filing date); 17 years from grant would be February 2008, which is the figure usually repeated. We did not obtain a legal determination, so the script gives both and says the story is the same either way | https://en.wikipedia.org/wiki/Schnorr_signature (retrieved 2026-11-30) ; row 12 |
| 14 | While Bitcoin was being written, free libraries carried ECDSA and not Schnorr; "Taproot was partly a repair" | ⚠️ attributed in substance to the guest (Poelstra at 35:54: the gap "contained Bitcoin's inception, which forced Bitcoin to use ECGSA"); "repair" is the narrator's gloss | Transcript `hio/051-…` |
| 15 | Corey Petty did the Poelstra interview | ✅ HIO #51 description: "Corey and Collin bring on Andrew Poelstra"; on TBP #325 at 15:20 he says "I did a hash get out episode previously with Andrew Polstra" | Episode pages |
| 16 | Promise 1 (several signers, one signature) is in Taproot as deployed; the method is MuSig, and Maxwell's note pointed to it | ✅ BIP 340: MuSig2 lets participants "aggregate their public keys into a single public key which they can jointly sign for"; Maxwell's note cites "the MuSig key aggregation function" | https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki ; row 5 |
| 17 | Promise 2 (a contract shows only the branch it uses; "Merkelized abstract syntax tree, or MAST") is in | ✅ BIP 341 Motivation and script-path rules. Spelling in BIPs is "Merkle branches (MAST)"; "Merkelized" follows Maxwell's and the hosts' usage | https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki |
| 18 | Promise 3 (Clip 3: 30 UTXOs spent, "the exact same size") is not in Taproot. It is cross-input aggregation, which BIP 341 sets aside: it "interacts in complex ways with upgrade mechanisms" | ✏️ corrects the archive claim. BIP 341 Motivation: "cross-input aggregation interacts in complex ways with upgrade mechanisms, and solutions to that are still in flux" | row 17 (line 37 of the mediawiki source) |
| 19 | Under Taproot every coin spent still carries its own signature, 64 bytes | ✅ BIP 340 (64-byte signatures); BIP 460 Motivation: "Each Taproot key path spend requires a 64-byte BIP 340 Schnorr signature". A non-default sighash adds one byte | BIP 340; BIP 460 |
| 20 | In May 2021 a host said the upgrade would "allow for very anonymous transactions" | ✅ transcript, TBP #354 (2021-05-31) at 7:05 | `tbp/854-the-bitcoin-podcast-354-henry-trademark-universal` |
| 21 | Taproot can hide what kind of arrangement holds a coin; it does not hide amounts or which coin moved; it works as cover only if many use it | ✅ BIP 341 Motivation (outputs "indistinguishable"; amounts and the transaction graph are untouched). Maxwell's note makes the anonymity-set point directly | rows 5, 17 |
| 22 | May 6, 2019: Pieter Wuille sends the list a full proposal, written with Jonas Nick and Anthony Towns | ✅ BIP 341 header: "Discussion: 2019-05-06 … [bitcoin-dev] Taproot proposal"; authors Wuille, Nick, Towns | row 17 |
| 23 | January 19, 2020: BIPs 340 (Schnorr), 341 (Taproot), 342 (Tapscript) numbered | ✅ headers: "Assigned: 2020-01-19" on all three | `bitcoin/bips` |
| 24 | Poelstra: "Because there's money riding on it, we get review from attackers, which is very nice." | ✅ exact, transcript at 55:00 | `hio/051-…` |
| 25 | September 14, 2020: Wuille opens pull request 19953 on Bitcoin Core, 2,985 lines of additions; merged October 15 | ✅ primary. created_at 2020-09-14T04:53:20Z, merged_at 2020-10-15T08:23:21Z, additions 2985, user sipa | https://github.com/bitcoin/bitcoin/pull/19953 ; https://api.github.com/repos/bitcoin/bitcoin/pulls/19953 |
| 26 | The merge was the news our hosts were reading four days later | ✅ TBP #325 at 9:22: "October 15th … The Bitcoin core code base merged in a pull request" | Transcript |
| 27 | From Maxwell's note to the merge: two years and nine months (33 months on screen) | ✅ 2018-01-23 → 2020-10-15 = 2 years, 8 months, 22 days. "His memory was good": the host said "like two years ago" | arithmetic |
| 28 | Two forecasts in Clip 5: activation "may be over a year"; then "a tremendous boom of development" | ✅ transcript at 10:47 and 13:25. ✏️ The second sentence can be read two ways ("if this gets through within a year, you're going to see…"); the script states the forecast as a boom once it got through, without a deadline | Transcript |
| 29 | The upgrade itself was, in our host's words, "not that contentious" | ✅ transcript at 12:58: "And it's not that contentious now." | Transcript |
| 30 | SegWit had waited for 95 percent of miners; "the wait became a war" | ✅ BIP 9 threshold 1,916 of 2,016 (95%); Episode 3 | BIP 9; Episode 3 sources |
| 31 | The argument over one setting (force activation if miners never signal, or let it lapse): "true, or false" | ✅ BIP 8's `lockinontimeout` parameter; BIP 343 "specifies a BIP8 (LOT=true) deployment" | https://github.com/bitcoin/bips/blob/master/bip-0008.mediawiki ; BIP 343 |
| 32 | March 6, 2021: David Harding writes up "Speedy Trial", a compromise Russell O'Connor had floated in a chat room | ✅ primary. "On the ##taproot-activation IRC channel, Russell O'Connor recently proposed…" | https://web.archive.org/web/2021/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2021-March/018583.html |
| 33 | Speedy Trial rules: about three months; 90 percent of a two-week period's blocks; otherwise it fails quickly | ✅ BIP 341 Deployment: start 24 April 2021, timeout 11 August 2021, threshold 1,815 of 2,016 (90%), min_activation_height 709,632; Bitcoin Core 0.21.1 release notes | row 17 ; https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-0.21.1.md |
| 34 | BIP 343 kept the switch at true and published its own client; today "Closed" | ✅ BIP 343, assigned 2021-04-25, status Closed, reference implementation github.com/BitcoinActivation/bitcoin. ⚠️ "published its own client" rests on the BIP's reference-implementation link; we did not verify a binary release | https://github.com/bitcoin/bips/blob/master/bip-0343.mediawiki |
| 35 | Counting began at block 681,408 on May 1, 2021 | ✅ block 681,408 timestamp 2021-05-01 20:27 UTC (first retarget boundary after the April 24 start time) | https://mempool.space/api/block-height/681408 |
| 36 | A site called taproot.watch coloured each block green or red; our hosts kept it open on air | ✅ hosts on TBP #351 at 26:11 ("I'm looking at the website") and TBP #354 at 4:49 ("a website called Taproot Watch"). ⚠️ the colour description is from memory of the site; the domain now serves a stub, so no page cue | Transcripts |
| 37 | Third forecast, May 10, 2021: "five to seven years before bitcoin has any bona fide contracts that are holding a lot of value" | ✅ transcript, TBP #351 at 25:45 | `tbp/851-the-bitcoin-podcast-351-jonny-huxtable` |
| 38 | The first two counting periods fell short | ✅ lock-in came in the third period (blocks 685,440–687,455); periods 681,408–683,423 and 683,424–685,439 did not reach 1,815 | BIP 341 rules; rows 35, 40 |
| 39 | On May 31 a host said it had "almost hit the 90% threshold" | ✅ transcript, TBP #354 (2021-05-31) at 4:49 | `tbp/854-…` |
| 40 | In the third period, on June 12, 2021, the count passed the 1,815 blocks needed; by the end 1,983 of 2,016 had signalled (98 percent) | ✅ own count from block headers (version bit 2) for blocks 685,440–687,455: 1,983 signalling, 33 not. ✏️ By this count the 1,815th signalling block was 687,284 (F2Pool, 12:04 UTC June 12); press at the time named 687,285. The script gives the date and not the height | `https://mempool.space/api/v1/blocks/<height>` for the whole period; saved as `ep13/period3.json` |
| 41 | A five-month wait by design, so node operators had time to upgrade | ✅ Harding's post ("Delayed activation … not until approximately six months after signal tracking started") and its rationale | row 32 |
| 42 | Active at block 709,632, mined by F2Pool at 5:15 UTC on November 14, 2021 | ✅ BIP 341: "The deployment did activate at height 709632"; block timestamp 2021-11-14 05:15:27 UTC, pool F2Pool | https://mempool.space/block/0000000000000000000687bca986194dc2c1f949318629b44bb54ec0a94d8244 |
| 43 | Forecast 1 held: merge to activation 13 months; Maxwell's pledge to activation 3 years, 9 months, 22 days | ✅ 2020-10-15 → 2021-11-14 is one day short of 13 months; 2018-01-23 → 2021-11-14 = 3 y 9 m 22 d. "Nearly four years" in the overture and title | arithmetic |
| 44 | One chain, no rival coin; Corey Petty: opponents were "on a different network like Bitcoin cash" | ✅ no chain split at activation; transcript at 12:58 | Transcript; row 42 |
| 45 | mainnet.observer counts every output in every block; December 2021: Taproot 0.14% of new outputs; November 2022: 0.68% ("about 1 in 150") | ✅ computed from the project's published CSVs (`outputs_p2tr_sum`, `outputs_sum`), monthly sums | https://mainnet.observer/charts/outputs-p2tr/ ; https://mainnet.observer/csv/outputs_p2tr_sum.csv |
| 46 | Bitcoin Core's wallet did not set up Taproot addresses for new users until version 23, April 2022 | ✅ 23.0 release notes: "Newly created descriptor wallets will contain an automatically generated `tr()` descriptor"; released 2022-04-25. (22.0 could import `tr()` descriptors after activation) | https://github.com/bitcoin/bitcoin/blob/master/doc/release-notes/release-notes-23.0.md |
| 47 | Clip 7 is from September 2021, two months before the switch | ✅ TBP #366 dated 2021-09-06 | Episode page `tbp/873-…` |
| 48 | January 3, 2022, a host: "It took like three years to get Schnorr signatures started. Taproot's just now going." | ✅ exact, TBP #380 at 17:26 | `tbp/903-the-bitcoin-podcast-380-it-is-the-end-of-the-year` |
| 49 | A year in, the forecast boom of development had not shown up | ✅ row 45 (0.68% of outputs in November 2022) | row 45 |
| 50 | December 14, 2022, block 767,430: Casey Rodarmor's inscription 0, a small picture of a skull | ✅ ordinals.com API: inscription number 0, height 767430, image/png, 793 bytes; block timestamp 2022-12-14 20:32 UTC. The skull image is as displayed on the page | https://ordinals.com/inscription/6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0 |
| 51 | January 20, 2023: he releases the tool; post titled "Inscribing Mainnet" | ✅ primary. Post dated 1.20.2023: "ord version 0.4.0 has been released. Inscriptions are finally ready for Bitcoin mainnet." | https://rodarmor.com/blog/inscribing-mainnet/ |
| 52 | BIP 342 removed the 10,000-byte cap on a script: size "only implicitly bounded by the block weight limit" | ✅ exact. BIP 342 "Resource limits": "The maximum script size of 10000 bytes does not apply. Their size is only implicitly bounded by the block weight limit." (Also lifts the 201 non-push opcode limit; the 520-byte limit per pushed element stays) | https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki |
| 53 | An inscription is a Taproot script with the content inside a branch that never runs; handbook: Taproot scripts "have very few restrictions on their content" | ✅ exact. "Inscription content is entirely on-chain, stored in taproot script-path spend scripts. Taproot scripts have very few restrictions on their content…"; envelope is `OP_FALSE OP_IF … OP_ENDIF` | https://github.com/ordinals/ord/blob/master/docs/src/inscriptions.md |
| 54 | To publish the content the script must be revealed (a script-path spend) | ✅ same source: "in the reveal transaction, the output … is spent, revealing the inscription content on-chain" | row 53 |
| 55 | May 2023: Taproot 39.7% of new outputs; 58% of transactions spent a Taproot coin | ✅ mainnet.observer CSVs, monthly sums: 39.66% of outputs; `tx_spending_taproot_sum / transactions_sum` = 58.41% | https://mainnet.observer/charts/transactions-spending-taproot/ |
| 56 | Peak month December 2023: 46.4%; on December 31, 2023 the daily figure touched 65 | ✅ same data: 46.41% for the month; 65.24% on 2023-12-31 | row 45 |
| 57 | Through 2022 practically every Taproot spend used the key path; in September 2023, 11 percent did ("nearly 9 in 10 opened their script") | ✅ `inputs_p2tr_keypath_sum` vs `inputs_p2tr_scriptpath_sum`: 99.4–100% key path in each month of 2022; 11.2% in September 2023 | https://mainnet.observer/charts/inputs-p2tr-paths/ |
| 58 | March 2023: a pseudonymous developer, Domo, used inscriptions to make tokens called BRC-20 | ⚠️ month only (the standard's own page is undated; press dates the first deployment to March 8, 2023). The page calls it "an experiment" | https://domo-2.gitbook.io/brc-20-experiment ; press, e.g. Decrypt and The Block, May 2023 |
| 59 | May 7, 2023: Binance paused bitcoin withdrawals twice in one day and blamed congestion | ✅ secondary | Decrypt, https://decrypt.co/139228/binance-pauses-bitcoin-withdrawals-blames-network-congestion ; The Block, https://www.theblock.co/post/229743/bitcoin-binance-withdrawal-issues |
| 60 | That night block 788,695 paid 6.7 BTC in fees, more than its 6.25 BTC subsidy | ✅ primary. Block 788,695, 2023-05-07 22:06 UTC, total fees 670,074,657 sats. ✂️ "first time since 2017" cut: only an analyst's hedged remark supports it | https://mempool.space/api/block-height/788695 |
| 61 | The next day the average block carried 4.6 BTC in fees; six months earlier under 0.2 | ✅ mempool.space daily averages: 4.638 BTC on 2023-05-08; 0.134 BTC on 2022-11-08 | https://mempool.space/api/v1/mining/blocks/fees/all |
| 62 | "Some developers called all of this spam. To miners it was revenue." | ✅ as characterisation; BIP 110's own text ("commonly abused today to inject spam") and rows 60–61 | BIP 110; rows 60–61 |
| 63 | As we record, the Ordinals software counts 128.6 million inscriptions | [DATA] 128,575,153 at block 978,147 | https://ordinals.com/status (JSON), retrieved 2026-11-30 ~03:35 UTC |
| 64 | Our hosts returned to the subject in May 2025 (Clip 8, Corey Petty) | ✅ S02E02 dated 2025-05-27; description: "Corey offers a detailed explanation of the concept and its origin". ☐ speaker by ear | Episode page `tbp/1007-…` |
| 65 | MuSig2 is BIP 327, status "Deployed"; Bitcoin Core wallet change merged October 14, 2025 | ✅ BIP 327 header; pull request 29675 "wallet: Be able to receive and spend inputs involving MuSig2 aggregate keys", merged_at 2025-10-14T20:26:24Z. The release that first carried it is not stated in the script | https://github.com/bitcoin/bips/blob/master/bip-0327.mediawiki ; https://github.com/bitcoin/bitcoin/pull/29675 |
| 66 | A line in the wallet source still reads DEFAULT_ADDRESS_TYPE … BECH32 (the older kind; Taproot must be asked for) | [DATA] ✅ `inline constexpr OutputType DEFAULT_ADDRESS_TYPE{OutputType::BECH32};` at line 156 of `src/wallet/wallet.h` on master, 2026-11-30. **Re-check on recording day** | https://github.com/bitcoin/bitcoin/blob/master/src/wallet/wallet.h |
| 67 | Taproot channels arrived as an opt-in experiment in LND 0.17, October 2023 | ✅ LND v0.17.0-beta published 2023-10-03; release notes: users "must enable taproot channels with a new flag: `--protocol.simple-taproot-chans`" | https://github.com/lightningnetwork/lnd/blob/master/docs/release-notes/release-notes-0.17.0.md |
| 68 | The same month Taproot Assets reached the main network | ✅ taproot-assets v0.3.0-alpha published 2023-10-18 (the mainnet alpha) | https://github.com/lightninglabs/taproot-assets/releases/tag/v0.3.0 |
| 69 | In 2024 Babylon began locking bitcoin in Taproot outputs with three script branches (time lock, exit, penalty) | ✅ for the design: "The staking output is a Taproot output which can only be spent through the script spending path"; paths named Timelock, Unbonding, Slashing. ⚠️ start year from DefiLlama's history (first data October 2024) and general reporting of an August 2024 launch; the script says only "in 2024" | https://github.com/babylonlabs-io/babylon/blob/main/docs/staking-script.md |
| 70 | DefiLlama: Babylon peak 7.1 billion dollars in October 2025; about 1.5 billion as we record | [DATA] peak $7.14B on 2025-10-06; $1.54B, 25,434 BTC on 2026-11-30 | https://api.llama.fi/protocol/babylon-protocol |
| 71 | "Count from the forecast and you get about three and a half years, not five" | ✅ May 10, 2021 → October 2024 (DefiLlama's first reading, $1.6B) is 3 years 5 months. Whether staking is a "bona fide contract" is left to the viewer in the script | rows 37, 70 |
| 72 | Last 30 days: Taproot 7.1% of new outputs, 11.4% of coins spent; 89% of Taproot spends use the key path | [DATA] mainnet.observer CSVs, 2026-11-01 to 2026-11-30 (last day partial): 7.11%, 11.36%, 88.7% | rows 45, 57 |
| 73 | "The inscription crowd thinned out this spring" | ✅ inscription transactions as a share of all transactions: 18.7% in March 2026, 4.8% in April, 1.3% in May (`tx_inscriptions_sum`). No cause is asserted | https://mainnet.observer/charts/transactions-inscriptions-percentage/ |
| 74 | Over five years: 17% of all new outputs were Taproot; 39% of Taproot spends opened a script | [DATA] since 2021-11-14: 374.7M of 2,161M outputs (17.3%); 124.9M script-path of 322.1M Taproot inputs (38.8%) | rows 45, 57 |
| 75 | BIP 110, a temporary soft fork, would have outlawed the Tapscript moves inscriptions rely on, "the unexecuted 'if' among them" | ✅ BIP 110 rule 7: "Tapscripts executing the OP_IF or OP_NOTIF instruction (regardless of result) are invalid"; also the annex, large control blocks, pushes over 256 bytes. Assigned 2025-12-03 | https://github.com/bitcoin/bips/blob/master/bip-0110.mediawiki |
| 76 | August 8, 2026, block 961,632: nodes running it split from the network; Bitcoin Magazine counted 2 blocks before it stalled | ✅ secondary + list. Bitcoin Magazine (Aug 10, 2026): split "Saturday at block 961,632"; fork blocks 961,632 and 961,633 only. Murch on bitcoindev (Aug 9): the chain "only found two blocks" | https://bitcoinmagazine.com/news/bip110-stalls-bitcoin-miners-do-not-follow ; https://groups.google.com/g/bitcoindev/c/b_aV3JUtUqg |
| 77 | Roughly 2.5 percent of blocks signalled in the last full period; the proposal is marked "Closed" | ✅ 51 of 2,016 (2.53%) per Bitcoin Magazine; "just shy of 2.5%" per the list. Status changed to Closed 2026-08-09, merged 2026-08-10. **Check for updates before publishing** | row 76; `bitcoin/bips` commit history for bip-0110 |
| 78 | BIP 341 contains the phrase "Nothing Up My Sleeve": a key nobody holds, to close the key path; Babylon's staking outputs use it | ✅ BIP 341: "pick as internal key a 'Nothing Up My Sleeve' (NUMS) point, i.e., a point with unknown discrete logarithm"; Babylon: "The key spending path is disabled by using the 'Nothing Up My Sleeve' (NUMS) point as the internal key." | rows 17, 69 |
| 79 | In the 268,000 blocks since Taproot, Bitcoin has switched on no further soft fork | [DATA] tip 978,147 − 709,632 = 268,515 blocks. Bitcoin Core master `chainparams.cpp` defines no version-bits deployment on mainnet except the test dummy; no BIP after 340–342 with layer "Consensus (soft fork)" has status Deployed. **Re-check on recording day** | https://mempool.space/api/blocks/tip/height ; https://github.com/bitcoin/bitcoin/blob/master/src/kernel/chainparams.cpp ; `bitcoin/bips` README |
| 80 | BIP 119 (CHECKTEMPLATEVERIFY) numbered January 2020, still "Draft"; BIP 347 (OP_CAT in Tapscript) "Complete" and not active; both build on Taproot's script rules | ✅ headers: BIP 119 assigned 2020-01-06, Draft; BIP 347 assigned 2023-12-11, Complete. Both are deployed through tapscript upgrade hooks (BIP 119 also in legacy script; "would build on" is loose for 119) ⚠️ | `bitcoin/bips` |
| 81 | Promise 3 was written up as BIP 460 on July 28, 2026 (Draft), five years and nine months after our host described it | ✅ BIP 460 "CISA for Taproot Key Path Spends in SegWit v2", Fabian Jahr, assigned 2026-07-28, Draft. 2020-10-19 → 2026-07-28 = 5 y 9 m. The idea itself is older (discussed since at least 2018) | https://github.com/bitcoin/bips/blob/master/bip-0460.mediawiki |
| 82 | BIP 360 proposes an output that is Taproot with the single key taken out, in case a quantum computer breaks that key | ✅ BIP 360 abstract: "nearly the same functionality as P2TR (Pay-to-Taproot) outputs, but with the key path spend removed … resistant to long exposure attacks by Cryptographically Relevant Quantum Computers". Draft, assigned 2024-12-18 | https://github.com/bitcoin/bips/blob/master/bip-0360.mediawiki |
| 83 | Forecast summary: over a year (correct); boom "came 14 months after the switch, and it was pictures"; contracts "early, if anything" | ✅ rows 43, 51 (activation 2021-11-14 → ord release 2023-01-20 = 14 months), 71 | — |
| 84 | "It was not hocus pocus. Every move was published, and anybody can check it." | ✅ as characterisation (rows 5, 22–25, 32, 42 are all public documents) | — |
| 85 | Next episode: Episode 14, "The Bitcoin Cash Split" | ✅ per series plan | — |
| ✂️ | "First time fees beat the subsidy since 2017" | cut (see row 60) | — |
| ✂️ | Block 774,628 ("Taproot Wizards", 3.96 MB) and the April 2024 halving block | cut: both are told in Episode 3 | — |
| ✂️ | Jameson Lopp's October 2020 expectation (TBP #326) that Casa's multisig would look like single-signature spends | cut: could not establish what Casa ships today | — |
| ✂️ | Tether's USDT over Taproot Assets | cut: told in Episode 2; current status not re-verified | — |
| ☐ | Speaker names on Clips 1, 4, 6 and 7 (labelled "TBP host(s)") and on Clips 3, 5 and 8 (labelled Corey Petty from context) | still open: confirm by ear | — |

### Live data (retrieved 2026-11-30 ~03:40 UTC; **refresh on recording day**)

| Item | Value | Source |
|---|---|---|
| Chain tip | block 978,147 | `https://mempool.space/api/blocks/tip/height` |
| Blocks since activation | 268,515 | tip − 709,632 |
| Inscriptions | 128,575,153 (blessed 128,103,110; cursed 472,043) | `https://ordinals.com/status` with `Accept: application/json` |
| Taproot share of new outputs, last 30 days | 7.11% | `https://mainnet.observer/csv/outputs_p2tr_sum.csv` ÷ `outputs_sum.csv` |
| Taproot share of inputs, last 30 days | 11.36% | `inputs_p2tr_keypath_sum.csv` + `inputs_p2tr_scriptpath_sum.csv` ÷ `inputs_sum.csv` |
| Key-path share of Taproot inputs, last 30 days | 88.7% | same |
| Since activation: Taproot share of outputs / script-path share of Taproot inputs | 17.3% / 38.8% | same, summed from 2021-11-14 |
| Babylon value locked | $1.54B (25,434 BTC); peak $7.14B on 2025-10-06 | `https://api.llama.fi/protocol/babylon-protocol` |
| Bitcoin Core wallet default address type | BECH32 (`src/wallet/wallet.h`, line 156, master) | `https://raw.githubusercontent.com/bitcoin/bitcoin/master/src/wallet/wallet.h` |
| Latest Bitcoin Core release | v32.1 (2026-10-28) | `https://api.github.com/repos/bitcoin/bitcoin/releases` |
| BIP statuses (110 Closed · 119 Draft · 327 Deployed · 343 Closed · 347 Complete · 360 Draft · 460 Draft) | as listed | `https://raw.githubusercontent.com/bitcoin/bips/master/README.mediawiki` |

## B. Clip cut sheet

| Clip | Episode | Start | Speaker (confirm by ear) | Find by | Length |
|---|---|---|---|---|---|
| 1 | TBP #325 (2020-10-19) | 38:12, then 38:37, then 39:05 | TBP hosts (three voices possible) | "Alicia just said something very pertinent" … "hocus pocus people's money." / "I would say, Alicia, you absolutely can" … "every day." / "this is just the way the math works out" … "change that part" | ~24 s, three cuts |
| 2 | Hashing It Out #51 (2019-07-04) | 37:22, then 40:39, then 48:16 | Andrew Poelstra | "So what Taproot proposes" … "just be a public key." / "means that you can have these coins" … "99.9% of use cases." / "If there's a contract inside" … "one key, one signature." | ~36 s, three cuts |
| 3 | TBP #325 | 18:24, then 37:17 | Corey Petty | "So whether it's I'm spending one TXO, 30 UTXOs" … "the exact same size." / "all of my ability to deduce" … "That's a lot of privacy." | ~25 s, two cuts |
| 4 | TBP #325 | 8:54 | TBP host | "and we got Taproot. I remember talking about these like two years ago" … "nothing ever happens in Bitcoin." | ~22 s |
| 5 | TBP #325 | 10:15, then 10:47, then 13:25 | Corey Petty | "It's just in the code base" … "valid on the network." / "It may be over a year" … "the activation process." / "if this gets through within a year" … "the bitcoin blockchain" | ~23 s, three cuts |
| 6 | TBP #351 (2021-05-10) | 25:18, then 25:45, then 26:11 | TBP hosts | "Tapper, it's a thing" … "starting to signal." / "it's gonna be five to seven years" … "a lot of value" / "we're at in fact the numbers here 54.85 percent" … "taproot already" | ~19 s, three cuts |
| 7 | TBP #366 (2021-09-06) | 35:09 (two cuts), then 36:45 | TBP hosts | "I'm still waiting for someone to tell me" … "build something with it." / "Huge upgrade. I think. Nah." … "even vote for it?" / "humans take the path of least resistance" … "make an nft" | ~18 s, three cuts |
| 8 | TBP S02E02 (2025-05-27) | 7:01 | Corey Petty | "And now we have NFTs on Bitcoin. They're called ordinals." … "if people like it, they use it." | ~19 s |

Total archive audio: about 3:05. Notes for the edit: the transcript writes "Tapper" where the host says "Taproot" (Clip 6, first cut); Clip 7's first two cuts sit in the same 26-second segment with a profanity between them, which the cut skips; Clip 1's third cut and Clip 5's third cut start mid-sentence.

## C. Show notes (paste into Spotify / YouTube description)

**Taproot: The Upgrade That Took Four Years | Then / Now, from The Bitcoin Podcast archive**

In October 2020, someone in the show's chat told our hosts that Bitcoin's next upgrade "sounds like hocus pocus." So this episode treats Taproot as a stage act in three parts. The pledge: what Gregory Maxwell proposed in January 2018 and what Andrew Poelstra and our hosts said it would do. The turn: three years, nine months and twenty-two days of proposals, review and an argument over who gets to switch an upgrade on. The prestige: what actually came out, measured block by block, including the use nobody put on the poster. It ends with what is still up the sleeve: the proposals that build on Taproot and are not active.

**Chapters**
0:00 Overture: Hocus Pocus
2:05 The Pledge: One Ordinary Key
4:55 The Pledge: What the Poster Said
7:10 The Turn: Into the Cabinet
9:40 The Turn: Who Pulls the Lever
12:25 The Prestige: An Empty Stage
14:20 The Prestige: The Wrong Rabbit
17:30 The Prestige: The Doves That Were Promised
20:05 Up the Sleeve

**Archive episodes quoted**
- The Bitcoin Podcast #325, Hocus Pocus Bitcoin Upgrade (October 19, 2020): https://thebitcoinpodcast.com/episodes/tbp/821-the-bitcoin-podcast-325-hocus-pocus-bitcoin
- Hashing It Out #51, Blockstream - Andrew Poelstra (July 4, 2019): https://thebitcoinpodcast.com/episodes/hio/051-blockstream-andrew-poelstra
- The Bitcoin Podcast #351 (May 10, 2021): https://thebitcoinpodcast.com/episodes/tbp/851-the-bitcoin-podcast-351-jonny-huxtable
- The Bitcoin Podcast #354 (May 31, 2021): https://thebitcoinpodcast.com/episodes/tbp/854-the-bitcoin-podcast-354-henry-trademark-universal
- The Bitcoin Podcast #366 (September 6, 2021): https://thebitcoinpodcast.com/episodes/tbp/873-the-bitcoin-podcast-366-the-greatest-crimes-in
- The Bitcoin Podcast #380 (January 3, 2022): https://thebitcoinpodcast.com/episodes/tbp/903-the-bitcoin-podcast-380-it-is-the-end-of-the-year
- The Bitcoin Podcast S02E02, The Gang Talks Ordinals (May 27, 2025): https://thebitcoinpodcast.com/episodes/tbp/1007-the-bitcoin-podcast-s02e02-the-gang-talks-ordinals

**Sources**
- Gregory Maxwell, "Taproot: Privacy preserving switchable scripting", bitcoin-dev, January 23, 2018 (archived): https://web.archive.org/web/20200501222330/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2018-January/015614.html
- U.S. patent 4,995,082, Claus P. Schnorr, granted February 19, 1991: https://patents.google.com/patent/US4995082A/en
- Wikipedia, "Schnorr signature" (patent expiry): https://en.wikipedia.org/wiki/Schnorr_signature
- BIP 340, Schnorr Signatures for secp256k1: https://github.com/bitcoin/bips/blob/master/bip-0340.mediawiki
- BIP 341, Taproot: SegWit version 1 spending rules: https://github.com/bitcoin/bips/blob/master/bip-0341.mediawiki
- BIP 342, Validation of Taproot Scripts: https://github.com/bitcoin/bips/blob/master/bip-0342.mediawiki
- Bitcoin Core pull request 19953, "Implement BIP 340-342 validation (Schnorr/taproot/tapscript)": https://github.com/bitcoin/bitcoin/pull/19953
- David A. Harding, "Taproot activation proposal 'Speedy Trial'", bitcoin-dev, March 6, 2021 (archived): https://web.archive.org/web/2021/https://lists.linuxfoundation.org/pipermail/bitcoin-dev/2021-March/018583.html
- BIP 8 and BIP 343 (mandatory activation of Taproot, closed): https://github.com/bitcoin/bips/blob/master/bip-0343.mediawiki
- Bitcoin Core 0.21.1 and 23.0 release notes: https://github.com/bitcoin/bitcoin/tree/master/doc/release-notes
- Block 709,632 (activation), block 788,695 and daily fee averages: https://mempool.space/block/0000000000000000000687bca986194dc2c1f949318629b44bb54ec0a94d8244 and https://mempool.space/api/v1/mining/blocks/fees/all
- mainnet.observer, Taproot outputs, key-path and script-path spends, inscription transactions (open CSV data): https://mainnet.observer/charts/outputs-p2tr/ and https://mainnet.observer/charts/inputs-p2tr-paths/
- Inscription 0: https://ordinals.com/inscription/6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0
- Casey Rodarmor, "Inscribing Mainnet", January 20, 2023: https://rodarmor.com/blog/inscribing-mainnet/
- The Ordinals handbook, inscriptions: https://github.com/ordinals/ord/blob/master/docs/src/inscriptions.md
- BRC-20, "an experiment": https://domo-2.gitbook.io/brc-20-experiment
- Decrypt, "Binance Pauses Bitcoin Withdrawals, Blames Network Congestion", May 7, 2023: https://decrypt.co/139228/binance-pauses-bitcoin-withdrawals-blames-network-congestion
- BIP 327, MuSig2: https://github.com/bitcoin/bips/blob/master/bip-0327.mediawiki ; Bitcoin Core pull request 29675: https://github.com/bitcoin/bitcoin/pull/29675
- Bitcoin Core, src/wallet/wallet.h (default address type): https://github.com/bitcoin/bitcoin/blob/master/src/wallet/wallet.h
- LND 0.17.0 release notes: https://github.com/lightningnetwork/lnd/blob/master/docs/release-notes/release-notes-0.17.0.md ; Taproot Assets v0.3.0: https://github.com/lightninglabs/taproot-assets/releases/tag/v0.3.0
- Babylon, Bitcoin staking script specification: https://github.com/babylonlabs-io/babylon/blob/main/docs/staking-script.md ; DefiLlama: https://defillama.com/protocol/babylon-protocol
- BIP 110, Reduced Data Temporary Softfork (closed): https://github.com/bitcoin/bips/blob/master/bip-0110.mediawiki
- Bitcoin Magazine, "BIP-110 Stalls", August 10, 2026: https://bitcoinmagazine.com/news/bip110-stalls-bitcoin-miners-do-not-follow ; bitcoindev list, "BIP 110: update status to closed": https://groups.google.com/g/bitcoindev/c/b_aV3JUtUqg
- BIP 119, BIP 347, BIP 360 and BIP 460: https://github.com/bitcoin/bips

**Footage credits**
- *Escamotage d'une dame chez Robert-Houdin* (The Vanishing Lady), Georges Méliès, 1896. Public domain, via Wikimedia Commons: https://commons.wikimedia.org/wiki/File:Escamotage_d%27une_dame_chez_Robert-Houdin_(Georges_M%C3%A9li%C3%A8s,_1896).webm

*Archive audio is original recordings from The Bitcoin Podcast Network. Nothing here is investment advice.*
