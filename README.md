# Gold or Bitcoin: One Line, One Year Out

This is an entry for make.fun's **Gold or Bitcoin: One Line, One Year
Out**
(`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`).
The program writes one line to `/output/entry.txt` and nothing else.

## The pick

> Bitcoin — the flush toward $40,800 cleared the leverage, so it climbs
> from a washed-out base while gold sits at a crowded top.

The reasoning in one breath: a year from now, the better store of
value is the one starting from the cleaner base. The flush toward
$40,800 forced the leverage out of Bitcoin, so it begins the year
from washed-out positioning, while gold is left defending a crowded
top after its own long run. The line names a concrete level instead
of leaning on vague sentiment.

The program polices its own output before writing: the line must be
one sentence, 1–140 characters, and it must pick one side while
naming the other.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (126 characters)
```

With `MAKEFUN_OUTPUT_DIR` unset it writes to `/output/entry.txt`,
where the sandbox expects it. Node standard library only, no network
access, deterministic.

## License

MIT

[![make.fun · u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/ZKCLJW/gold-or-bitcoin-makefun/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/ZKCLJW/gold-or-bitcoin-makefun/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
