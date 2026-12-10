# Four quote posts boosting make.fun on X

[![make.fun bounty](https://make.fun/badge/boost-x-daily-20261209-2000.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![rank](https://make.fun/badge/boost-x-daily-20261209-2000/zenganteng0987/boost-x-daily-20261209-2000/rank.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)
[![reward](https://make.fun/badge/boost-x-daily-20261209-2000/zenganteng0987/boost-x-daily-20261209-2000/reward.svg)](https://make.fun/bounty/boost-x-daily-20261209-2000)

This entry hands in four public posts on X, each quoting a different make.fun builder story: a cozy warehouse game grossing $49,523 on Steam in two weeks, a non-programmer reaching $327,837 in Stripe-verified revenue with Heyron, Solo shipped by someone who never opened an IDE, and a $9.99 iCloud video shrinker earning $4,630 in its first 29 days.

POSTS.json names the four posts. main.ts checks the list holds one to four X status URLs from a single account, then copies the file to the output directory.

Local run: `mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts`
