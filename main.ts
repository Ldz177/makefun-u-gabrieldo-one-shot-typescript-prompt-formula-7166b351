import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One-Shot TypeScript Prompt Formula — the text a developer pastes to an
// AI coding agent to ship a clean, zero-bug TypeScript app in a single pass.
// Deliberately kept under 1000 characters: the sealed gate requires
// entry.txt to be 1-1000 UTF-8 characters, not only whitespace.
const FORMULA = `ROLE: senior TypeScript engineer. TASK: build {APP} — {FEATURES} — on {STACK}, in one pass, zero bugs. Ask nothing; decide ambiguities yourself; record each choice.

NON-NEGOTIABLE: strict:true. Ban any, unknown casts, @ts-ignore, @ts-expect-error, non-null assertions. Type every function signature. Handle errors as Result<T, E> where they occur; never swallow, never throw across layers. No TODOs, no stubs.

TESTS: unit test every public function; integration test every user flow, including the unhappy paths.

GATE: run {COMMANDS}: tsc --noEmit, eslint, prettier --check. Fix and rerun until all three are green. Do not stop at the first green run — rerun the full set after your last change.

SHIPPED = proof pasted: the three commands, their outputs, tests passed / total, files changed. Any red gate = not shipped.

VARIANTS: API — Result errors become HTTP status + message. CLI — failures exit non-zero with plain text. UI — failures show an error state, never blank.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), FORMULA, "utf8");
