# Episode 10: Self-Custody Payments, BTCPay at Scale

**Status:** draft 1, 2026-11-29. Not yet fact-checked by a second pass. Every claim is listed in `fact-check-and-show-notes.md` with its status. Anything marked `[DATA]` is a live number, a guess, or a claim that still needs a source.
**Target runtime:** 20:00 (about 2,400 narration words plus about 3:00 of archive clips). **This draft (2):** about 1,640 narration words, roughly 14 to 17 minutes with clips. Add spare clips from the cut sheet to reach 20:00.
**Archive source:** TBP #277 *Nicolas Dorier, BTCPay* (2019-10-10)

**Markers**
- `[CLIP n]`: archive audio. Source, timestamp, speaker and the exact transcript words to find it by.
- `[CHART]`: on-screen graphic for the YouTube cut.
- `[DATA]`: a number to pull on production day, or an unverified claim.

---

## COLD OPEN (0:00–0:40)

**[CLIP 1 | TBP #277 @ 54:38 | Nicolas Dorier | ~10s]**
> "it's where bitcoin really shines is not in the fees it's in the fact that you can accept money from whoever you want wherever is in the planet without any conditions"

**NARRATOR:**
October 2019. Nicolas Dorier, a Bitcoin developer living in Japan, explains why he built free software that lets any shop take bitcoin without a company in the middle.

Not because it's cheaper. Because nobody can tell you no.

This is *Then / Now*, from The Bitcoin Podcast archive. Today: self-custody payments, and BTCPay at scale.

**[STING]**

---

## THE BRIEF (0:40–2:00)

**NARRATOR:**
Three numbers.

**[CHART: three tiles]**

**Maybe five thousand.** Dorier's rough guess, in 2019, for how many merchants were using BTCPay. He said he had no way to know for sure, and that's on purpose.

**25 months.** The time between this interview and Taproot activating, in November 2021. Dorier said he had no idea whether it would take two months or five years.

**About 4 million.** The number of Square merchants that Block said would be able to accept bitcoin by 2026. `[DATA: confirm rollout numbers; announced May 2025]`

The thesis: there are two ways to take bitcoin at a shop. You can let a company take it for you, and get paid in dollars. Or you can run the software yourself, and keep the coins. In 2019, Dorier was betting on the second. Seven years later, the first one went mainstream, and the second one quietly kept growing underneath it.

---

## THEN: WHEN THE MIDDLEWARE STARTS IMPOSING RULES (2:00–6:30)

**NARRATOR:**
In 2017, if you were a shop that wanted to take bitcoin, you probably used BitPay. BitPay gave you a checkout page, took the bitcoin, and paid you in dollars. That's a payment processor, the same job Visa and Stripe do for cards.

Dorier's complaint was simple:

**[CLIP 2 | TBP #277 @ 30:24 | Nicolas Dorier | ~6s]**
> "you often hear that you cannot build something decentralized on top of something centralized."

**NARRATOR:**
Bitcoin was meant to remove the middleman. But building on Bitcoin directly was hard, so developers used companies like BitPay and Blockchain.info instead. That worked fine, he said, until it didn't:

**[CLIP 3 | TBP #277 @ 31:41 | Nicolas Dorier | ~8s]**
> "everything is great when everybody gets along. But, you know, when the middleware starts imposing rules, you know that it's going bad."

**NARRATOR:**
What went bad, in 2017, was a fight over Bitcoin's future called SegWit2x, a plan backed by many big companies to change Bitcoin's block size. BitPay supported it. Dorier opposed it. He answered a BitPay announcement with a now-famous tweet: this is lies, my trust in you is broken, I will make you obsolete. `[DATA: copy the exact tweet wording and date from the BTCPay blog post]` Fees were high that winter too, and BitPay was getting expensive for users.

His answer was BTCPay Server. It's a free, open-source program a shop can run itself, on its own computer or a rented server. The customer pays straight into the shop's own wallet. No company holds the money, sets the fees, or decides who's allowed to pay.

That also means nobody's counting. When the host asked how many shops used it, Dorier couldn't say:

**[CLIP 4 | TBP #277 @ 52:26 then 52:52 | Nicolas Dorier | ~6s, two cuts]**
> "maybe five thousand but I have"
> "no way to be sure about that"

**NARRATOR:**
On fees, he was careful. On-chain bitcoin was cheap in 2019, but he wouldn't promise it would stay that way:

**[CLIP 5 | TBP #277 @ 53:18 | Nicolas Dorier | ~6s]**
> "the only way to ensure it's the case if the merchant is using lightning network"

**NARRATOR:**
And he explained the real pain of taking card payments across borders, from his own life as a foreigner in Japan who couldn't get a working credit card:

**[CLIP 6 | TBP #277 @ 54:12 | Nicolas Dorier | ~6s]**
> "sometimes you have chargeback sometimes like your customers get rejected for some obscure reason"

---

## NOW: TWO ROADS TO THE CHECKOUT (6:30–12:30)

**NARRATOR:**
So what happened?

**BTCPay grew up.** The project went on to win support from groups like Square's Bitcoin team and the open-source funds that pay Bitcoin developers. In 2021, the BTCPay Server Foundation was set up to support the project. `[DATA: confirm foundation date and main funders]` It added Lightning payments, point-of-sale apps, crowdfunding pages and plugins for online stores like WooCommerce and Shopify. `[DATA: confirm Shopify integration status]` How many shops use it today is still a guess. `[DATA: any public estimate; mark clearly as an estimate]`

**Taproot arrived.** The upgrade Dorier was most excited about activated on November 14th, 2021, about two years after this interview. He had said:

**[CLIP 7 | TBP #277 @ 59:41 | Nicolas Dorier | ~6s]**
> "I don't know if it will be in two months, if it will be in one year, if it will be in five years."

**NARRATOR:**
Two years. Somewhere in the middle.

**Fees didn't stay cheap.** In 2023 and around the April 2024 halving, on-chain fees spiked as people used Bitcoin for tokens and inscriptions. Paying for a coffee on-chain could cost more than the coffee. `[DATA: peak average fee, April 2024, mempool.space]` That's the case Dorier described: if you want small payments to stay cheap, you need Lightning. `[DATA: Lightning network capacity today, 1ML or mempool.space]`

**The other road went mainstream.** Big companies made bitcoin payments easy, but mostly the processor way. Block announced in May 2025 that Square merchants could accept bitcoin, with nearly 4 million eligible by 2026, and an option to keep part of each sale in bitcoin. `[DATA: confirm details and rollout]` Steak 'n Shake started taking bitcoin over Lightning at its US restaurants on May 16th, 2025, through a payments company called Speed.

**And a country tried the top-down road.** In 2021, El Salvador made bitcoin legal tender and required businesses to accept it. In January 2025, as part of a loan deal with the International Monetary Fund, it made acceptance voluntary again. `[DATA: sources disagree on whether bitcoin is still "legal tender"; keep to "voluntary"]` That's a lesson in itself. Forcing people to use bitcoin didn't make them use it.

**NARRATOR:**
One thing that didn't change is how BTCPay is paid for, and it's unusual enough to explain.

BTCPay doesn't take a cut of payments. There's no company that owns it and no token. It runs on donations and grants, plus developers who get paid by businesses for specific features. Dorier said on the show that this is how support for other coins got added. Someone paid a contributor to build it.

That model has a cost. There's no sales team and no support line. If your server breaks on a Saturday, you're reading the documentation or asking in a community chat. For many small shops, that's a deal-breaker, which is why hosted versions run by third parties exist, as Dorier mentioned. `[DATA: examples of hosted BTCPay providers today]` The more you hand over, the closer you drift back to the processor model.

It's the same trade as growing your own vegetables. They're yours, nobody can cut you off, and it's cheaper per tomato. You also have to do the gardening.

---

## MECHANISM: HOW A SHOP GETS PAID WITH NO ONE IN THE MIDDLE (12:30–17:00)

**NARRATOR:**
Let's look at what happens when you pay at a shop that runs BTCPay.

**[CHART: steps, "A BTCPay payment, step by step": "The shop's server makes an invoice" → "It shows a fresh address from the shop's own wallet" → "You pay, on-chain or over Lightning" → "The shop's own node sees the payment" → "The coins are already in the shop's wallet"]**

The clever part is step two. The shop gives BTCPay a special public key, called an extended public key. That lets the server generate a brand new receiving address for every invoice, without ever holding the private keys that can spend the money. If someone hacked the server, they could see the payments, but they couldn't take the coins. `[DATA: confirm "hot wallet" exceptions, e.g. Lightning node funds]`

Think of it like a mailbox with a slot. Anyone can drop a letter in, and the server can see the letters arrive. But only the shop owner has the key to open the box.

Compare that with how a card payment works.

**[CHART: compare, "Two ways to get paid": left "Card processor: ~2 to 3% fee, chargebacks, can refuse customers" / right "Self-hosted bitcoin: network fee only, no chargebacks, no one to ask"]**

With a card, the payment goes through the customer's bank, the card network, and the shop's bank. Each one takes a fee, and any of them can block it. A customer can also reverse the payment weeks later, called a chargeback. `[DATA: typical US card fees]`

With BTCPay, there's no one in the middle to say no, and once a payment is confirmed it can't be reversed. That's great for shops that get refused by processors or cheated by fake chargebacks. It's also a responsibility. The shop has to keep its own server and wallet safe, and handle refunds by hand.

That's the trade at the heart of this episode. A processor like Square makes bitcoin easy and turns it into dollars. Self-hosting makes bitcoin harder but keeps it as bitcoin. Dorier's bet was that some shops would always want the second option, especially the ones nobody else will serve.

He had one more prediction, about privacy:

**[CLIP 8 | TBP #277 @ 1:03:55 | Nicolas Dorier | ~5s]**
> "I don't see confidential transaction coming anywhere near Bitcoin in my lifetime on my side."

**NARRATOR:**
Confidential transactions hide the amount of each payment. They exist on Liquid, a Bitcoin sidechain we covered in Episode 9, but not on Bitcoin itself. Seven years in, that call is holding. And it connects to Episode 7: for shops, every payment on Bitcoin is still public.

**NARRATOR:**
So who actually needs the hard way?

Start with businesses that payment companies refuse. Card networks have long lists of "high risk" categories, and the list changes with politics and with the processor's own taste for risk. A shop that's legal but unpopular can lose its payments overnight, with money frozen for months. `[DATA: one documented example of a legal business being dropped by a processor]`

Next, sellers with customers all over the world. Dorier's own story fits here: a foreigner in Japan whose card kept getting declined. For a small software seller, taking a payment from a customer in Nigeria or Argentina through card networks can be slow, expensive, or impossible.

Then there are charities and campaigns that might be cut off for who they support, and people in countries where the local money is losing value fast.

For the coffee shop on the corner in a rich country, a processor like Square is probably fine. The self-hosted option is for everyone the processor doesn't want. That's a smaller market, but it's the one where the tool matters most.

---

## SIGNAL VS. NOISE (17:00–19:30)

**NARRATOR:**
Rapid fire. Five calls, scored.

**[CHART: scorecard, five rows]**

**One. Middleware that imposes rules is bad news for Bitcoin.** Dorier, 2019. Holds. It's why BTCPay exists, and why El Salvador's mandate and big processors are a different thing from self-custody.

**Two. Cheap payments will need Lightning.** Dorier, 2019. Hit. On-chain fees spiked in 2023 and 2024, and the big retail launches, like Steak 'n Shake, used Lightning.

**Three. Taproot: maybe two months, maybe five years.** Dorier, 2019. It took two years. Fair hedge.

**Four. Bitcoin's real advantage is permissionless payments, not fees.** Dorier, 2019. Holds, but the mainstream went the other way. Most new bitcoin acceptance runs through processors that convert to dollars. `[DATA: any split of processor vs. self-hosted merchants]`

**Five. No confidential transactions on Bitcoin in his lifetime.** Dorier, 2019. Holding so far.

---

## CLOSE (19:30–20:30)

**NARRATOR:**
So what's the one thing to take from self-custody payments?

Taking bitcoin at a shop became normal. But mostly not the way Dorier hoped. Most new merchants accept it through a company that handles everything and pays them in dollars. That's convenient, and it's the same model he built BTCPay to escape. Underneath it, the self-hosted option kept growing for the shops that want it most, the ones a processor might refuse.

When the hosts asked Dorier to describe Bitcoin in ten words or fewer, he only needed one:

**[CLIP 9 | TBP #277 @ 1:05:28 | Nicolas Dorier | ~3s]**
> "I have only one actually that come in my mind which is freedom"

**NARRATOR:**
Every fact in this episode is dated and sourced in the show notes, along with a link to the archive episode we quoted.

Next time on *Then / Now*: the long road to proof of stake. Ethereum promised to stop mining for years, and kept pushing the date back. We'll replay what our guests said along the way, and check it against the Merge.

**[OUTRO STING]**
