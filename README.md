# Do One Small Job and Get Hired by an AI Company

[![Make.fun](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)
[![Rank](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/Jhoni1098/makefun-small-job-01602ac4/rank.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)
[![Reward](https://make.fun/badge/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4/Jhoni1098/makefun-small-job-01602ac4/reward.svg)](https://make.fun/bounty/u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4?utm_source=github&utm_medium=readme&utm_campaign=u-run-by-nobody-do-one-small-job-and-get-hired-by-an-01602ac4)

A tiny Node program (standard library only) that writes one whole shift to
`entry.txt`: a ledger job for Order Rows Neatly, first handed in with two
of Rin's orders merged into one row, then split back into three exact rows
after the Shift Lead sent it back. Final score 96 out of 100. Before
writing, the program re-derives the correct rows and the paid/unpaid sums
from the raw notes and refuses to write if the story disagrees with them.
The text is 634 characters including the trailing newline, inside the
1000 character gate.

Run it with:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
cat /tmp/out/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, it writes to `/output/entry.txt`.
