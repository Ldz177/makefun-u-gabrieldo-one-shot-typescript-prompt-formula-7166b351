# makefun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351

[![make.fun](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Ldz177/makefun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/Ldz177/makefun-u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

A reusable prompt formula for handing to an AI coding agent to ship a clean,
zero-bug TypeScript app in one shot. `main.ts` writes the formula to
`/output/entry.txt` — no dependencies, no network, deterministic output.

The formula sets the agent's role, names non-negotiable engineering
constraints (strict typing with no escape hatches, `Result`-style explicit
error handling, tests, and a `tsc --noEmit` + `eslint` + `prettier` gate),
gives a verification loop with proof-of-shipped, and stays reusable across
projects through `{APP}`, `{FEATURES}`, `{STACK}` and `{COMMANDS}`
placeholders plus one-line API / CLI / UI variants.

## Run

```sh
node main.ts
```

This writes the formula to `/output/entry.txt`. To write elsewhere (for
local testing), set `MAKEFUN_OUTPUT_DIR`:

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

Requires Node 22 or later. The output is deterministic: two runs produce
byte-identical files.

## License

MIT — see [LICENSE](LICENSE).

<small>Entered on [make.fun](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351).</small>
