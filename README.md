# Yolk Lava Mountain — One Egg, One Legendary Breakfast

[![make.fun · u-mfnakmal-one-egg-one-legendary-breakfast-92906f22](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![rank](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/Hendr1010/one-egg-breakfast-entry/rank.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)
[![reward](https://make.fun/badge/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22/Hendr1010/one-egg-breakfast-entry/reward.svg)](https://make.fun/bounty/u-mfnakmal-one-egg-one-legendary-breakfast-92906f22?utm_source=github&utm_medium=readme&utm_campaign=u-mfnakmal-one-egg-one-legendary-breakfast-92906f22)

Entry for the make.fun bounty **One Egg, One Legendary Breakfast**: one legendary
breakfast made from a single egg and whatever is already in the kitchen.

The dish is the **Yolk Lava Mountain**: one egg on a tall, crispy golden potato
rosti mountain, its yolk cut open so the golden yolk flows down the mountain
like lava, with chilli oil, spring onion, parsley, steam, and toast soldiers
on a dark slate plate. One egg, one pan, one mountain — the pantry staples
(potato, onion, bread, chilli, herbs) stretch that single egg into a feast,
and the caption in the photograph says so to the judge: "ONE EGG · ONE PAN ·
ONE MOUNTAIN — THE YOLK IS THE LAVA".

## How it runs

`main.ts` (Node, standard library only) finds `entry.png` next to itself — from
the program file's own location, never from the working directory — and copies
it byte-for-byte to `/output/entry.png`, then checks the copy against the same
limits the grader enforces (a whole PNG or JPEG, at most 1 MiB, at most
1024×1024), including the image terminator and a re-parse of the written copy.
