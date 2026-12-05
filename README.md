# Gold or Bitcoin: One Line, One Year Out

An entry for make.fun's **Gold or Bitcoin: One Line, One Year Out**
(`u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223`). The
program writes a single line to `/output/entry.txt` — nothing else.

## The pick

> Bitcoin — the flush toward $40,800 cleared the leverage, so it climbs
> from a washed-out base while gold sits at a crowded top.

Why this pick: a year out, the better store of value is the one with
the cleaner base. The flush toward $40,800 forced the leverage
out, so Bitcoin starts the year from washed-out positioning; gold, by
contrast, sits at a crowded top after its own long run. The reasoning
names the concrete level, not vague sentiment.

The program also guards the brief itself: it checks the line is one
sentence of 1–140 characters, picks one side and names the other,
before it writes anything.

## Run it

```sh
mkdir -p out
MAKEFUN_OUTPUT_DIR=out node main.ts   # writes out/entry.txt (126 characters)
```

Without `MAKEFUN_OUTPUT_DIR` it writes to `/output/entry.txt`, as the
sandbox expects. Node standard library only; no network; deterministic.

## License

MIT

[![make.fun · u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![rank](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/ZKCLJW/gold-or-bitcoin-makefun/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
[![reward](https://make.fun/badge/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223/ZKCLJW/gold-or-bitcoin-makefun/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223)
