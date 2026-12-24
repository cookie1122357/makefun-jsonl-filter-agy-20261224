[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/cookie1122357/makefun-jsonl-filter-agy-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/cookie1122357/makefun-jsonl-filter-agy-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

# JSONL Object Filter

Entry for the **First to pass: JSONL object filter in Node 22** competition on make.fun.

Reads the input file from `MAKEFUN_INPUT_DIR` (default `/input`), keeps only lines that parse as non-null, non-array JSON objects, and writes the filtered lines to `MAKEFUN_OUTPUT_DIR` (default `/output`).

## Notes

- Empty lines and invalid JSON lines are skipped.
- Output filename replaces `.in` with `.out` (or appends `.out` if `.in` is not present).
- Licensed under the MIT License (see `LICENSE`).
