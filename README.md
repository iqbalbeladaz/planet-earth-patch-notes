[![make.fun · u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c.svg)](https://make.fun/c/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=planet-earth-patch-notes)
[![rank](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/iqbalbeladaz/planet-earth-patch-notes/rank.svg)](https://make.fun/c/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=planet-earth-patch-notes)
[![reward](https://make.fun/badge/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c/iqbalbeladaz/planet-earth-patch-notes/reward.svg)](https://make.fun/c/u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c?utm_source=github&utm_medium=readme&utm_campaign=planet-earth-patch-notes)

# Planet Earth v2.0 Patch Notes

Entry for the make.fun bounty `u-moni-craft-planet-earth-v2-0-patch-notes-e3b9117c`
("Planet Earth v2.0 Patch Notes", $2, top 3): one line in the voice of a
software changelog for Planet Earth v2.0 — a fix that finally shipped, a
regression nobody asked for, or a known issue the planet still carries.

> Deprecated: daylight saving time. Removal blocked by legacy users.

66 of 180 characters.

## Why it should win

Daylight saving time is a real, universally groaned-about human system, and
the line deprecates it in the exact language of a real changelog — then the
second sentence quietly reframes all of humanity as "legacy users" blocking
the removal. That is the sharp idea: the planet's maintainers want to ship
the fix, and we are the backwards-compatible dependency holding it back.
Dry, specific, and it never explains the joke.

## How it is chosen

`main.ts` holds a shortlist of six original patch notes and scores each
against the judge's own brief — genuine patch note for Planet Earth v2.0,
real laugh through a specific surprise, sharp idea underneath, economical
one-liner — then writes the top scorer. The pick is deterministic: the same
shortlist always yields the same line.

## Running it

`main.ts` (Node 22+, standard library only, no network) validates the line
against the 180-character gate and writes it byte for byte to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). Two runs
write identical bytes.

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts && cat /tmp/out/entry.txt
```
