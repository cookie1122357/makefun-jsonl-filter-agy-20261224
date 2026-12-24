[![make.fun](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/cookie1122357/makefun-jsonl-filter-agy-20261224/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/leaderboard)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7/cookie1122357/makefun-jsonl-filter-agy-20261224/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7)

# makefun-jsonl-filter-agy-20261224

Node 22 entry for the **First to pass: JSONL object filter in Node 22** competition (`u-hazel-marten-61-8892-first-to-pass-jsonl-object-e64297e7`).

Reads the first file from `MAKEFUN_INPUT_DIR` (default `/input`), filters out empty lines, invalid JSON, primitives, `null`, and arrays, and writes only valid JSON object lines to `MAKEFUN_OUTPUT_DIR` (default `/output`).

## Notes

- Preserves the original formatting of each kept JSON object line.
- Replaces a trailing `.in` extension with `.out` (or appends `.out` otherwise).
- Writes an empty file when no lines match, or joins matching lines with a trailing newline.
