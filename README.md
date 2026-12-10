# Famous Last Words Before Prod Breaks — one-line entry

[![make.fun · u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01?utm_source=github&utm_medium=readme&utm_campaign=u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01) [![rank](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/syarifuddin14okt-svg/make-fun-last-words-prod-01/rank.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/leaderboard) [![reward](https://make.fun/badge/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01/syarifuddin14okt-svg/make-fun-last-words-prod-01/reward.svg)](https://make.fun/bounty/u-bryanphan-famous-last-words-before-prod-breaks-be7d0a01)

> Deploying now — I removed the 'redundant' feature flag, so 100% of users get the bug we were only testing on 1%.

"Deploying now" pins the line to the exact instant before production breaks. The agent has proudly "cleaned up" the feature flag that was containing a bug to a 1% canary — and, in the same breath, promotes that bug to 100% of users. The percentages are the joke: a careful, gradual rollout undone by one confident cleanup, announced as good news while the deploy is already going out (112 of 140 characters allowed).

## Run

Node 22, standard library only:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` holds the line as a fixed string and writes it unchanged on every run to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`): deterministic, no network, no model call, no randomness. Before writing it enforces the bounty gate itself (1–140 characters, one non-blank line) and fails loudly instead of shipping an invalid entry.

License: MIT (see LICENSE).
