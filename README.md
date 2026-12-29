<a href="https://github.com/AntelopeJS/antelopejs"><img data-illustration src="./.github/readme/strip.svg" width="100%" alt="TEMPLATE · BLANK TYPESCRIPT: part of AntelopeJS, hexagonal architecture beyond your own code. A glowing button reads Star AntelopeJS."></a>

<div align="center">

# AntelopeJS blank TypeScript template

<a href="./LICENSE"><img data-illustration alt="License" src="https://img.shields.io/badge/License-Apache_2.0-000000?style=for-the-badge&labelColor=000000"></a> <a href="https://discord.gg/g4pFt6eXqu"><img data-illustration alt="Discord" src="https://img.shields.io/badge/Discord-18181B?logo=discord&style=for-the-badge&color=000000"></a> <a href="https://framework.antelopejs.com/docs/get-started/quick-start"><img data-illustration alt="Documentation" src="https://img.shields.io/badge/Docs-18181B?style=for-the-badge&color=000000"></a> <a href="https://github.com/AntelopeJS/antelopejs"><img data-illustration alt="Star AntelopeJS" src="https://img.shields.io/github/stars/AntelopeJS/antelopejs?label=Star%20AntelopeJS&style=for-the-badge&labelColor=000000&color=000000&logo=github"></a>

**Blank TypeScript template for an AntelopeJS module.**

[Documentation](https://framework.antelopejs.com/docs/get-started/quick-start) · [All interfaces and providers](https://github.com/AntelopeJS/antelopejs#ecosystem)

</div>

The smallest AntelopeJS module in TypeScript, with the four lifecycle hooks, a build, and a test setup. It is the default template of `ajs project init`.

## What you get

```
my-app/
├── src/
│   └── index.ts          # construct, start, stop and destroy hooks
├── test/
│   └── example.test.ts   # a Mocha test run by ajs module test
├── antelope.config.ts    # written by ajs project init: the project loads this module
├── antelope.test.ts      # test configuration, referenced by antelopeJs.test
├── package.json
└── tsconfig.json
```

## Create it

Create a project from this template:

```bash
npx @antelopejs/core project init my-app --template blank-typescript
```

The command copies the template, installs its dependencies, and writes an `antelope.config.ts` that loads the module from the project root. Run `npx @antelopejs/core project init my-app` without flags to answer the questions interactively.

## Run it

```bash
cd my-app
npx @antelopejs/core project dev --watch
```

The project builds the module with `tsc` and rebuilds it when a file of `src/` changes. `pnpm dev` runs the same command.

The commands below use pnpm. If you chose npm or Yarn when you created the project, run the scripts with it, such as `npm run dev`: pnpm refuses to run in such a project. `--yes` chooses npm.

| Command      | What it does                                                                             |
| ------------ | ---------------------------------------------------------------------------------------- |
| `pnpm dev`   | Runs the project in watch mode                                                           |
| `pnpm build` | Builds the module into `dist/`                                                           |
| `pnpm test`  | Builds the module, starts it, and runs the `test/*.test.ts` files with `ajs module test` |

If you rename the module in `package.json`, rename it in `antelope.config.ts` and `antelope.test.ts` too.

## Next steps

- [Quick start](https://framework.antelopejs.com/docs/get-started/quick-start): what happens when a project starts.
- [API routing](https://framework.antelopejs.com/docs/guides/api-routing): add HTTP routes.
- [Modules](https://framework.antelopejs.com/docs/concepts/modules): what the lifecycle hooks do.
- [Interfaces](https://framework.antelopejs.com/docs/concepts/interfaces): how modules talk to each other.
- [Testing](https://framework.antelopejs.com/docs/module-development/testing): write module tests.

Using Claude Code or Codex? Install the [AntelopeJS agent skills plugin](https://github.com/AntelopeJS/agent-skills) so your agent knows the framework and its CLI.

## Contributing

See [the AntelopeJS contributing guide](https://github.com/AntelopeJS/.github/blob/main/CONTRIBUTING.md). Run `pnpm install` then `pnpm run checks` before you open a pull request. It runs the typecheck, lint, format, knip, the tests, and the guardrail checks, the same as CI.

## Part of AntelopeJS

This template belongs to [AntelopeJS](https://github.com/AntelopeJS/antelopejs), the TypeScript framework where modules depend on contracts and the application chooses the provider. The open-source back office [AntelopeJS DMS](https://github.com/AntelopeJS/dms) is built on it.

## License

[Apache-2.0](./LICENSE)
