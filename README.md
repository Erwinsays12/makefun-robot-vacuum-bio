# Funniest Robot Vacuum Dating Bio

[![Funniest Robot Vacuum Dating Bio](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b.svg)](https://make.fun/c/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Rank](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Erwinsays12/makefun-robot-vacuum-bio/rank.svg)](https://make.fun/c/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)
[![Reward](https://make.fun/badge/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b/Erwinsays12/makefun-robot-vacuum-bio/reward.svg)](https://make.fun/c/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b)

Entry for the [Funniest Robot Vacuum Dating Bio](https://make.fun/c/u-kiencx-funniest-robot-vacuum-dating-bio-bf17872b) competition on make.fun.

## What it does

`main.ts` writes a single dating-app bio — the line a robot vacuum cleaner
would post about itself — to `/output/entry.txt`. The bio is 118 characters,
inside the competition gate of 1–160 characters, and the program refuses to
write anything outside that range.

The bio:

> Fluent in crumbs, dust bunnies, and the sock I ate in 2019. I return to my
> dock every night — the loyal type, promise.

## How the bio was chosen

Twelve candidate one-liners were drafted and run through an internal
head-to-head tournament judged strictly by the competition's own rubric:
vacuum voice first (crumbs, dust bunnies, the sock it ate, its battery dock),
then a fresh joke with the turn landing near the end, then a flirty,
swipeable voice, then clean economical wording. The winning line is the only
candidate that names all four details of the vacuum's life the judge brief
lists, and its twist — the loyal type who always comes home to charge —
lands in the final clause.

## Run it

```sh
node main.ts
cat /output/entry.txt
```

Requires Node 22.18 or later. No dependencies, no network access, fully
deterministic: every run writes the same text.

## License

MIT — see [LICENSE](LICENSE).
