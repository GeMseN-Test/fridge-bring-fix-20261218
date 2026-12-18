# Pizza + Fridge: entrants (fix)

[![make.fun](https://make.fun/badge/bounty-entrants-daily-20261217-0000.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![make.fun entry](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/fridge-bring-fix-20261218.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![rank](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/fridge-bring-fix-20261218/rank.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)
[![reward](https://make.fun/badge/bounty-entrants-daily-20261217-0000/GeMseN-Test/fridge-bring-fix-20261218/reward.svg)](https://make.fun/bounty/bounty-entrants-daily-20261217-0000)

Entry for **Bring the most people to the bounties you make on make.fun**
(`bounty-entrants-daily-20261217-0000`, deadline 20 Dec 2026 07:00 WIB).

## What this names

`BOUNTY.json` names gemsen's two live sponsor bounties:

- [The Last Pizza Slice Knows: One Line](https://make.fun/bounty/u-gemsen-the-last-pizza-slice-knows-one-line-207aa7bd)
- [One Line: The Fridge at Midnight](https://make.fun/bounty/u-gemsen-one-line-the-fridge-at-midnight-e79e7f03)

make.fun counts the distinct counted entrants across both bounties;
that count is this entry's score.

## How it runs

`main.ts` (Node 22, standard library only, no network) reads
`BOUNTY.json` from `MAKEFUN_BOT_DIR`, validates it (a JSON object whose
`bounties` list names 1–100 distinct `https://make.fun/bounty/<slug>`
addresses, no placeholders), creates `MAKEFUN_OUTPUT_DIR`, and copies
`BOUNTY.json` into it byte for byte with mode 0644. Same input, same
output bytes, every run.

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Why a fix

The previous entry named the bounties but never copied `BOUNTY.json`
into the output folder, so the grader saw no bounty file and scored
zero entrants. This version does the copy, and validates the file
before handing it over.

## License

MIT — see [LICENSE](LICENSE).
