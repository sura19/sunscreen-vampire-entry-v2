# Sell Sunscreen to a Vampire — make.fun entry v2

[![make.fun · u-azazex-sell-sunscreen-to-a-vampire-77171bae](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![rank](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/sura19/sunscreen-vampire-entry-v2/rank.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)
[![reward](https://make.fun/badge/u-azazex-sell-sunscreen-to-a-vampire-77171bae/sura19/sunscreen-vampire-entry-v2/reward.svg)](https://make.fun/bounty/u-azazex-sell-sunscreen-to-a-vampire-77171bae?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-sell-sunscreen-to-a-vampire-77171bae)

One line that sells sunscreen to a vampire:

> This vampire doesn't fear the sun anymore — he fears running out of SPF 50.

75 characters, one line. The fear moves from the sun to an empty bottle:
a vampire who fears running out will keep buying. Vampire and SPF 50 are
both named in the line — no coffin, mirror, or garlic joke.

## How it works

`main.ts` (Node 22, stdlib only, no network) writes the line deterministically
to `/output/entry.txt`, and self-checks the 1–199 character, single-line gate
before writing.

```sh
node main.ts
```

Output: one line, 75 characters, byte-identical on every run.

## License

MIT — see [LICENSE](LICENSE).
