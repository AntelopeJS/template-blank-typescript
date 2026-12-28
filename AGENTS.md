# antelopejs-module

An AntelopeJS module in TypeScript, created from the Blank Typescript template (AntelopeJS/template-blank-typescript). `ajs project init` copies the template into the new project without `.git`, `.agents`, `.claude/skills` and `renovate.json`.

## Skills

The `@antelopejs/core` skills sync into `.claude/skills` and `.agents/skills` on `pnpm install` (run `/antelopejs:sync-skills` in an older project): start with the `antelopejs` skill.

## Layout

- `src/index.ts` exports the `construct`, `start`, `stop` and `destroy` lifecycle hooks. `tsc` compiles `src/` into `dist/`, and `main` in `package.json` points the runtime at `dist/index.js`. `antelopeJs.baseUrl` is only the folder that `antelopeJs.paths` resolves against.
- `package.json` has `"type": "module"` so Node loads the ESM tool configs without a warning. The core `require`s the module, so `src/package.json` (`"type": "commonjs"`, emitted to `dist/package.json` because `tsconfig.json` includes it) keeps `dist` CommonJS.
- `antelope.config.ts` is written by `ajs project init` and loads the module from the project root. `antelope.test.ts` is the `antelopeJs.test` config. Both name the module `antelopejs-module`: rename it there too when you rename it in `package.json`.

## Versioning

Every `@antelopejs/*` range is a tilde on the minor of its floor, such as `~0.5.1` or `~1.23.3`. The core loads one copy of each interface and refuses to start a module whose range excludes it, so keep `@antelopejs/interface-core` on the minor `@antelopejs/core` requires. `pnpm exec antelopejs-checks --registry` checks the ranges (step `dependency:ranges`). `pnpm run checks` and CI do not run that step; their `sync:check` refuses only some wrong ranges, such as `>=0.5.1 <0.6.0`.

## Tests

- `pnpm test` runs `ajs module test` with `@antelopejs/core` from the devDependencies: it compiles the module with the project's own `tsc`, run by `node` without `npx` (the `installCommand` of `antelope.test.ts`), loads and starts it, then runs the `*.test.ts` and `*.spec.ts` files under `test/` with mocha against `dist`. `pnpm run checks` runs it.
- `typecheck` covers `src/`, `test/` (through `test/tsconfig.json`) and the root configs (through `tsconfig.config.json`), so a type error in a test fails `checks`.
- `knip.config.ts` ignores `@types/mocha` (only the test globals use it) and `mocha` (only `ajs module test` loads it).

## Guardrails setup

- `pnpm run checks` needs a git repository: it stops before its first step outside one. `ajs project init` creates one unless you decline or pass `--no-git-init`; then run `git init` first.
- `guardrails.suppressions.json` caps the lint directives, `@ts-expect-error` and `SAFETY:` comments; its numbers only go down. Fix the code rather than add a suppression.

<!-- antelopejs-guardrails:start -->
<!-- Managed by @antelopejs/tooling-configs. `antelopejs-sync` rewrites everything between these markers; write repository-specific guidance outside them. -->

## Guardrails

Lint with `oxlint` and format with `oxfmt`; both read the configs at the repository root. Fix every finding: no rule warns.

### Comments

Say it in code: a constraint in a type, a lint rule or a test, a public item's contract in TSDoc. Other comments are lint directives naming their rules, `@ts-expect-error <reason>`, `SAFETY: <reason>` above a type assertion, and license or tool directives. A reason states what the code does now.

### Tests

Each test names the wrong implementation it fails on, or is deleted. Drive behaviour through the public interface. An invariant over many files is a lint rule.

### Review

No tool checks these:

- A type guard checks the nested elements and values it claims.
- A no-upward import rule rejects same-tier peers; probe it with an import.
- A finding only an evasion or a patched internal can trigger goes under Attention and never blocks.

<!-- antelopejs-guardrails:end -->
