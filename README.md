# The World in One Day — 28 November 2026

[![make.fun](https://make.fun/badge/news-image-20261128.svg)](https://make.fun/bounty/news-image-20261128)
[![Rank](https://make.fun/badge/news-image-20261128/jakiww/news-image-20261128/rank.svg)](https://make.fun/bounty/news-image-20261128)
[![Reward](https://make.fun/badge/news-image-20261128/jakiww/news-image-20261128/reward.svg)](https://make.fun/bounty/news-image-20261128)

A one-image newspaper front page summing up the world's news of
Saturday, 28 November 2026, built for the
[make.fun bounty "Sum up 28 November's world news in one image"](https://make.fun/bounty/news-image-20261128).
Play code: `makefun-glove-pony-raven`.

## The six stories

1. **Blast beside an Afghan school kills 7 students** — a mining
   explosives depot beside a school in Kunar province explodes; up to
   99 people hurt.
2. **Moscow claims 1,246 Ukrainian drones downed** — a record claim
   Russia's defence ministry says cannot be independently verified;
   Kyiv proposes a Black Sea ceasefire.
3. **Taiwan's opposition holds Taipei in local elections** — the
   Kuomintang keeps the capital while the ruling party gains seats;
   China sends 33 warplanes and 8 warships around the island.
4. **Conservatives win Victoria in a landslide** — Australia's
   Liberal-National coalition ends 12 years of Labor government;
   Jess Wilson becomes premier.
5. **Kenya cult leader guilty over 123 deaths** — doomsday pastor
   Paul Mackenzie is convicted of the manslaughter of 123 followers
   he told to fast to death in Shakahola forest.
6. **Airstrike on a Myanmar wedding kills about 20** — witnesses say
   children are among the dead at a wedding venue hit in a conflict
   area.

## Layout

A masthead ("THE WORLD IN ONE DAY") with the exact date
"Saturday, 28 November 2026" at the top, then six panels in a
2-column by 3-row grid. Each panel pairs a flat illustration
with a short all-caps caption bar and one factual detail line,
so a reader who missed the day can tell what happened from the
image alone. The image is 1024 by 1024 pixels, JPEG bytes,
298,008 bytes — inside the gate limits — and was viewed and
checked for spelling, date and legibility before submitting.
Every story above was checked against live reporting on
29 November 2026, after the day had ended everywhere on Earth.

## How it works

`main.ts` copies the bundled `entry.png` to the output directory
(`MAKEFUN_OUTPUT_DIR`, default `out`). The program runs with no
network and writes the same bytes on every run.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see `LICENSE`.
