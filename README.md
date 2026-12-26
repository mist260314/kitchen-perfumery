# kitchen-perfumery

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4/mist260314/kitchen-perfumery/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4/mist260314/kitchen-perfumery/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4)

A short recipe for make.fun's **Kitchen Perfumery: An
Inspired-by Black Opium Recipe**
(https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-black-b10415b4).

"Midnight Pantry" is an original 30 g coffee-vanilla blend built
from the publicly known note family — coffee, vanilla, jasmine,
orange blossom, pear, pink pepper, patchouli and cedarwood —
with grams per ingredient, mixing steps, maceration and curing
time, and patch-test safety notes, all within 1000 characters.
The bitter coffee bites first and the vanilla rounds it, so it
reads as a deep gourmand rather than a cafe drink. It is not
any proprietary formula.

## Run it

```sh
mkdir -p output && MAKEFUN_OUTPUT_DIR=./output node main.ts
cat output/entry.txt
```

`main.ts` validates the recipe against the brief before writing
`entry.txt`: 1000 characters or fewer, every named note present,
grams per ingredient, maceration, curing rest and patch test.
