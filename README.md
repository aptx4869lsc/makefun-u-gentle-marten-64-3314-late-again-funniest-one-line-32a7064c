# Late Again: Funniest One-Line Excuse

A deterministic one-line excuse generator. Run with `node main.ts` (no arguments).
Reads optional input from `/input` (or `MAKEFUN_INPUT_DIR`) and writes the excuse to `/output`.

## How it works

- Reads `seed.txt` (falls back to a fixed default seed when absent).
- Builds a one-line excuse from a fixed template pool using a stable FNV-1a hash of the seed.
- Writes `excuse.txt` and `excuse.json` to `/output`.

Deterministic: the same seed always produces the same output bytes.
No network, no third-party dependencies.
