# Developer Guide

This guide covers local development of the `flow-typed` CLI and the tools in this repository. For the library-definition contribution workflow, see [CONTRIBUTING.md](./CONTRIBUTING.md).

## Prerequisites

- Node.js: CI runs against the current LTS release and the latest stable release.
- Yarn 1: both `definitions/` and `cli/` declare `yarn@1.22.19` in their `packageManager` field.

## Local setup

Fork and clone the repository, then install each package's dependencies:

```sh
cd definitions
yarn install

cd ../cli
yarn install
```

The CLI is written in JavaScript with Flow types under `cli/src/` and compiled to `cli/dist/` with Babel. `yarn install` in `cli/` runs the `prepare` script, which builds `cli/dist/` and runs the CLI test suite. If you only want the dependencies first, use `yarn install --ignore-scripts` and then run the individual steps:

```sh
cd cli
yarn build
yarn test-quick
```

## Repository structure

| Path | Purpose |
| --- | --- |
| `definitions/` | Library and environment type definitions, grouped by package name and Flow version. |
| `definitions/npm/` | npm package definitions. |
| `definitions/browser/` | Definitions for browser libraries that are not distributed through npm. |
| `definitions/environments/` | Environment definitions (for example, browser globals). |
| `cli/src/cli.js` | CLI entry point; registers the command modules. |
| `cli/src/commands/` | Command implementations, one module per command. |
| `cli/src/lib/` | Shared CLI helpers such as libdef loading, Flow version handling, caching, GitHub access, and test utilities. |
| `cli/src/__tests__/`, `cli/src/commands/__tests__/`, `cli/src/lib/__tests__/` | Jest unit tests and fixtures. |
| `cli/dist/` | Generated Babel output; do not edit or commit it. |
| `docs/` | Documentation site content and configuration. |
| `scripts` at repository root (`build.sh`, `quick_run_def_tests.sh`, `test_harness.sh`, `create_def.sh`) | Convenience scripts for building the CLI and running definition tests. |

## Environment variables

- `GITHUB_TOKEN`: optional GitHub token used by the CLI for GitHub API requests (for example, when resolving Flow releases). Set it when running definition tests frequently to avoid unauthenticated rate limits:

  ```sh
  GITHUB_TOKEN=your_token ./quick_run_def_tests.sh
  ```

## Build, test, and lint

### Definitions

Lint all definition test files:

```sh
cd definitions
yarn test
```

### CLI

From `cli/`:

```sh
yarn build       # compile src/ to dist/
yarn test        # clean, build, then run test-quick
yarn test-quick  # jest, eslint, and flow together
yarn jest        # unit tests only
yarn lint        # eslint
yarn flow        # Flow type check
```

Validate definitions and run definition tests with the local CLI build from the repository root:

```sh
node cli/dist/cli.js validate-defs definitions
node cli/dist/cli.js run-tests left-pad
node cli/dist/cli.js run-tests --onlyChanged
```

`./build.sh` runs the full CI sequence: definitions lint, the CLI build and test suite (Jest, ESLint, and Flow), definition validation, and tests for changed definitions. After changing CLI source files, run `yarn build` in `cli/` to update `cli/dist/`.

## Debugging tips

- Use `node cli/dist/cli.js <command> [options]` from the repository root to exercise your local build. Command modules and their options live in `cli/src/commands/`; the entry point is `cli/src/cli.js`.
- Use `yarn build:watch` in `cli/` while iterating, then run the CLI or tests in another terminal.
- `./quick_run_def_tests.sh` runs only tests affected by changed definitions (`run-tests --onlyChanged`). Changes are detected by comparing against `origin/main`, so run `git fetch origin` first if yours is out of date. If no definitions differ from `origin/main`, the last commit is used instead. Stage new files with `git add` first if they are not picked up.
- `./test_harness.sh [flow-version]` creates an isolated `harness/` project with a local Flow install for trying definitions interactively. `./create_def.sh <library> <version>` scaffolds a new definition directory and test file.
- If `run-tests` fails with a GitHub API rate-limit message, set `GITHUB_TOKEN` as shown above.
