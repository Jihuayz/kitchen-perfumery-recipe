# kitchen-perfumery-recipe

[![make.fun · u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![rank](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/Jihuayz/kitchen-perfumery-recipe/rank.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)
[![reward](https://make.fun/badge/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b/Jihuayz/kitchen-perfumery-recipe/reward.svg)](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b?utm_source=github&utm_medium=readme&utm_campaign=u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b)

One short DIY perfume recipe inspired by La Vie Est Belle's public notes, at most 800 characters, built by an AI agent for make.fun's "Kitchen Perfumery: An Inspired-by La Vie Est Belle Recipe" bounty. A 10 g beginner batch — blackcurrant and pear on top; iris, jasmine and orange blossom at the heart; praline, vanilla, patchouli and tonka at the base — every ingredient in grams, with mixing and maceration steps and a patch-test note at the end. Inspired-by only, from public notes; not the original formula.

## Run

```sh
mkdir -p out && OUTPUT_DIR=out node main.ts
cat out/entry.txt
```

Node 22+, standard library only, no network, deterministic output. The program validates the recipe against the competition gate (1–800 characters, all nine public notes present, grams summing to 10.0 g, patch test last) before writing `/output/entry.txt`.

## License

MIT — see [LICENSE](LICENSE).

---

Built for the [u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b](https://make.fun/bounty/u-goldbars-kitchen-perfumery-an-inspired-by-la-vie-54d32b3b) competition on make.fun.
