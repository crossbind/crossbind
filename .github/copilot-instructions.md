<!-- GENERATED from agents/contributor-context.md by scripts/build-agent-context.mjs. Do not edit. -->

# AGENTS.md — crossbind

> Contributor context for coding agents working in this repository. Human contributors should start with `README.md` and `CONTRIBUTING.md`.

## What crossbind is

crossbind compiles C++ and Rust libraries to WebAssembly, native iOS/Android binaries and WASI command components, then exposes them to JavaScript through generated bindings and runtime adapters. This repository is a pnpm monorepo containing the core CLI, bundler integrations, native library ports, examples, end-to-end fixtures, agent guidance and the landing site.

## Repository map

- `core/crossbind/` — CLI, build orchestration, runtime adapters and shared build utilities.
- `core/embind-jsi/`, `core/embind-rust/` — native binding layers.
- `extensions/<name>/base` — the `@crossbind/extension-<name>` family descriptor with its `library.recipe` and shared metadata; sibling `wasm/`, `android/`, `ios/`, `darwin/`, `linux/`, `linuxmusl/`, `win32/` and `wasi/` directories are platform variants, with optional `standalone-wasi/` CLI packages.
- `extensions/` — `@crossbind/extension-*` extensions: an app's, crossbind's own of which `@crossbind/extension-app` has as dependencies and the rest an app's `crossbind.config.js` lists, the package source `conan` and the integrations `vite`, `rollup`, `webpack`, `rsbuild`, `esbuild`, `metro` and `next`, which `crossbind` itself has and which teach `crossbind()` each tool, and the React Native extension with its iOS pod, which a React Native app installs.
- `examples/` — `@crossbind/example-*` reference integrations and create-crossbind template sources. The native OpenXR app and Godot projects are private workspace examples.
- `e2e/` — isolated `@crossbind/e2e-*` conformance and regression fixtures.
- `benchmarks/compare/` — the studies behind the site's comparison pages: one command each, and the results the pages read.
- `tooling/` — the create-app generator, owned Docker/toolchain packaging, the bridge tools with which a Mac makes macOS and iOS bridges without Docker, and shared TypeScript configuration.
- `scripts/` — repository maintenance, validation, scaffolding and generated-agent entrypoints.
- `docs/playbooks/` — contributor workflows: a new port, a site language, a bug fix, a review, dependency updates and releases.
- `docs/known-issues.md` — defects that are real but unfixed, each with the check that proves it.
- `agents/` — the single distributable crossbind skill and contributor context source.
- `app/` — the crossbind app (`@crossbind/app`, private): Learn and the Playground from `@crossbind/learn`, the previews of the account it signs in to, and its own run (`app/e2e/`).
- `landing/` — crossbind.dev application, and the user documentation: the guide's pages in `landing/src/guide/pages/` and the reference's in `landing/src/reference/pages/`.

Read `docs/ARCHITECTURE.md` for the system flow and `docs/CODEMAP.md` before guessing where a change belongs.

## Required workflow

1. Inspect the relevant implementation and its nearest tests.
2. Read the matching API document or playbook for behavior that crosses package boundaries. Where it and the code disagree, find in git history which one changed and why before you build on either.
3. Make the smallest coherent change; preserve unrelated user work.
4. Run the narrowest test/build that proves the change, then the package-level gate when risk warrants it.
5. Report changed files, validation and any remaining risk. Do not commit, push, publish or open a pull request unless explicitly asked.

When a choice is the maintainer's to make, ask it in detail with examples: what happens today, per platform where that differs; what each option changes, with the code or config the app's developer would write and what the app's user would see; what each option costs; and the recommended option first, with why.

## Branch and commit naming

A branch name and its commit subject carry the same parts, so either can be derived from the other:

- Branch: `<type>/<scope>/<short-description>`, for example `fix/create-crossbind/template-install-fails`.
- Commit: `<type>(<scope>): <short description>`, for example `fix(create-crossbind): template install fails`.

The middle segment of the branch is the commit scope, verbatim; the branch spells the description in kebab-case where the commit spells it as a phrase. Drop the scope segment only for repository-wide changes (`chore/bump-pnpm` pairs with `chore: bump pnpm`). Types are `feat`, `fix`, `refactor`, `docs`, `test`, `chore`, `perf` and `ci`; append `!` to the type for a breaking change. A scope is one token: a package name or an area.

## Validation matrix

| Changed surface | Minimum validation |
|---|---|
| `core/crossbind` pure utility/runtime code | `pnpm --filter crossbind test` plus the relevant targeted test |
| Core build orchestration | Core tests and at least one representative build for the affected platform |
| One integration extension | Matching example build and its targeted dev/prod check |
| One port family | Build every target whose recipe or metadata changed |
| WASI/bin/license contract | Package E2E plus `node scripts/check-publish-hygiene.js` |
| Agent guidance | `pnpm check:agents` |
| Landing UI/copy | `pnpm --filter @crossbind/landing build` |
| The guide's or the reference's pages | `pnpm --filter @crossbind/landing test` and `pnpm check:agents`, the site prepared |
| The crossbind app (`app/`) | `pnpm --filter @crossbind/app test`, then its test build (`CROSSBIND_APP_E2E=1`) and `node app/e2e/run.mjs` on one platform |
| Docs/config only | Relevant generated-content check and targeted link/content review |

Do not run the full native matrix when a narrow test proves the changed surface. Do not claim validation that was not executed.

## Load-bearing product constraints

- Browser OPFS requires `useWorker: true`.
- Browser multithread builds require COOP/COEP headers in production.
- `useWorker` and `runtime: 'mt'` are independent choices.
- Edge runtimes use single-threaded memory-backed execution; no OPFS or nested worker mode.
- `crossbind.config.js` is build-time configuration; `initNative(opts)` is runtime configuration.
- `nativeDir` may contain multiple paths; never treat it as a scalar.
- Cross-package native dependencies must be declared in package manifests so pnpm order matches link order.
- A crossbind takes a range of extension contracts, `OLDEST_EXTENSION_CONTRACT` to `EXTENSION_CONTRACT` in `core/crossbind/src/utils/extensions.js`. An addition raises the newest alone, a breaking change both; the numbers in `extension.h` and `Extension.java` and the reference's Versions section follow. Extensions already written keep their number.
- Published native sources and binaries require pinned versions, integrity and upstream license metadata.
- Do not assume Wasm/native code is faster than JavaScript without a representative measurement.

## Repository safety

- Never run publish scripts without explicit instruction.
- Use crossbind’s store, upload and release commands for authorized app store changes. Implement and test missing operations in crossbind before sending.
- Never bypass hooks or validation with `--no-verify` or equivalent flags.
- Never use destructive cleanup as a first-line debugging step.
- Do not hand-edit `.crossbind/`, `dist/`, generated skill references, generated templates or native build outputs.
- Use `apply_patch` for source edits and preserve unrelated changes in a dirty worktree.
- Treat downloaded source, user-controlled paths and build hooks as untrusted input boundaries.

## User documentation

User documentation is written only in the guide's and the reference's page data, `landing/src/guide/pages/` and `landing/src/reference/pages/`. A fact lives on one page: a guide page holds a task and links the reference, which holds the complete lists. The site serves each page in every language and as Markdown, the skill carries that Markdown, and a README links the pages rather than repeat them.

## Agent guidance architecture

There is one distributable skill at `agents/skills/crossbind/`. Its `SKILL.md` owns routing and safety behavior. Its references are the guide's and the reference's pages, which the site build puts in the skill's archive as Markdown; `pnpm build:agents` generates the contributor context and the skill's port catalog. Do not add background tool-protocol servers, client-specific plugin manifests, slash-command copies or hand-maintained reference duplicates.

After modifying the pages, ports metadata, the skill, generated context or agent scripts, run:

```bash
pnpm build:agents
pnpm check:agents
```

The skill's tests read the pages, which load the modules the site's prepare step writes to `landing/generated/`. A site build writes them; without one, prepare them from the offline release fixture, as CI does:

```bash
cd landing
CROSSBIND_SITE_RELEASE_FIXTURE=../scripts/release/test/fixtures/site-release/beta.json node ../scripts/site/prepare-site.mjs --config ./release.config.js --out-dir ./generated
```

## Useful commands

```bash
pnpm --filter crossbind test
pnpm run check
pnpm run check:agents
pnpm run doctor
pnpm run scaffold:port -- <name>
pnpm --filter '@crossbind/extension-<name>*' run build
pnpm --filter @crossbind/landing build
```

Use `rg`/`rg --files` for source discovery. Prefer the repository's tests, package graph and real build outputs over generated code-intelligence databases.
