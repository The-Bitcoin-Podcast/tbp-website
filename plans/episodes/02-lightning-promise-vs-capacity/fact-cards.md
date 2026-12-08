# Episode 2: Fact cards from the archive

Claims mined from the two source episodes, in the shape the plan uses for the archive database (`claim, speaker, timestamp, year, tags, prediction`). The "Aged" column is this episode's verdict; see `fact-check-and-show-notes.md` for sources.

| # | Claim | Speaker | Episode @ time | Year | Tags | Prediction? | Aged |
|---|---|---|---|---|---|---|---|
| 1 | Lightning promises near-unlimited off-chain payments at almost no cost | host (reading) | TBP83 @ 05:00 | 2016 | lightning, pitch | yes | partly |
| 2 | Teams building Lightning: Blockstream, Lightning Labs, a French Scala team, Blockchain | Roasbeef | TBP83 @ 11:43 | 2016 | implementations | no | fact |
| 3 | Onion routing: each hop learns only the previous and next hop | Roasbeef | TBP83 @ 12:36 | 2016 | privacy, routing | yes | hit (shipped) |
| 4 | Lightning lets Bitcoin scale almost immediately to a world payment network | host | TBP83 @ 16:08 | 2016 | scaling | yes | miss on timing |
| 5 | Channel money is real Bitcoin | Roasbeef | TBP83 @ 17:00 | 2016 | custody | no | holds (self-custody) |
| 6 | Cheat and you lose your bond; the blockchain is the judge | Roasbeef | TBP83 @ 18:06 | 2016 | security | no | holds |
| 7 | Any wallet or company can implement the spec; a diverse network | Roasbeef | TBP83 @ 20:33 | 2016 | interoperability | yes | hit (BOLT specs) |
| 8 | Lightning can swap across blockchains in seconds | Roasbeef | TBP83 @ 22:43 | 2016 | cross-chain | yes | mostly miss [DATA] |
| 9 | One on-chain transaction to join, then unlimited payments | Roasbeef | TBP83 @ 25:28 | 2016 | channels | no | holds, with liquidity limits |
| 10 | Forwarding fees very low, maybe zero at first | Roasbeef | TBP83 @ 36:42 | 2016 | fees | yes | hit |
| 11 | Running a node is like a low-interest Bitcoin savings account | Roasbeef | TBP83 @ 36:42 | 2016 | yield | yes | weak [DATA: routing yields] |
| 12 | If a peer vanishes you may wait a day to a week for funds | Roasbeef | TBP83 @ 39:30 | 2016 | ux, timelocks | no | holds |
| 13 | "Outsourcers" can watch the chain for you | Roasbeef | TBP83 @ 40:26 | 2016 | watchtowers | yes | hit |
| 14 | The goal is "download the app on your phone" | Roasbeef | TBP83 @ 44:57 | 2016 | ux | yes | hit, mostly custodial |
| 15 | Lightning is for coffee-sized payments; under $10 works great | host | TBP #280 @ 14:05 | 2019 | payments | no | holds |
| 16 | A $4 purchase over BTCPay and Lightning took about three seconds | host | TBP #280 @ 30:51 | 2019 | payments | no | fact |
| 17 | "I've yet to find an invoice I can't pay" | Norman Moore | TBP #280 @ 43:20 | 2019 | reliability | no | holds for small payments |
| 18 | Base layer is a savings account; Lightning is a checking account | Norman Moore | TBP #280 @ 1:00:27 | 2019 | analogy | no | holds |
