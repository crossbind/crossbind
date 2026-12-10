# Architecture Decision Records

This folder captures **why** key technical decisions in crossbind were made — the reasoning, the tradeoffs, and what alternatives were rejected. AI agents and human contributors should read the relevant ADR before changing the affected area.

ADRs are **immutable**. When a decision is overturned, write a new ADR that supersedes the old one (and update the old one's "Status" header to point at the supersession).

## Index

| # | Title | Status | Affects |
|---|-------|--------|---------|
| [0001](./0001-agent-first-class-support.md) | AI agents are first-class consumers of crossbind | Accepted | Skill, contributor context, playbooks |
| [0002](./0002-pnpm-topological-build-order.md) | Use pnpm workspace dependencies for transitive C++ build order | Accepted | All `ports/*/*/package.json` |
| [0003](./0003-function-typed-env-values.md) | Allow env values in `crossbind.config.js` to be functions of `(state, target)` | Accepted | `core/crossbind/src/state/`, plugin authors |
| [0004](./0004-three-layer-agent-distribution.md) | Distribute agent integration in three layers | Superseded by ADR-0010 | Historical agent distribution architecture |
| [0005](./0005-wasi-platform.md) | Add `platform: 'wasi'` as a first-class build platform (wasm32-wasip3 command components) | Accepted; its dual-mode toolchain rule superseded by ADR-0015 | `buildWasiCommand.js`, `-wasi`/`-standalone-wasi` packages, CI |
| [0006](./0006-rust-bindings.md) | Bind plain Rust through a flat C ABI; the engine never depends on the binding layer | Accepted; where the flat ABI lives superseded by ADR-0019 | `core-embind-rust/`, `rustBridgeGen.js`, bundler plugins |
| [0007](./0007-cargo-import-scheme.md) | Prefix direct crate imports with `cargo:` | Accepted | `getDependFilePath.js`, bundler plugins, `cargoDependencies` |
| [0008](./0008-bin-license-contract.md) | Govern published binaries with a derived Bin & License Contract (K1-K4) | Accepted | `ports/README.md`, `buildBinTools.js`, `check-publish-hygiene.js` |
| [0009](./0009-toolchain-images.md) | Own the toolchain images, and run cargo where the build runs | Accepted | `tooling/docker/`, `pullDockerImage.js`, `runCargo.js`, publish workflows |
| [0010](./0010-skills-first-agent-architecture.md) | Use one portable skill and normal project tools for agent support | Accepted; where canonical prose lives superseded by ADR-0022 | `agents/`, docs, contributor context |
| [0011](./0011-native-node-addons.md) | Build native Node.js addons from the same bindings, on embind-jsi over Node-API | Proposed | `core/embind-napi/`, `core/embind-jsi/`, `buildNode.js`, darwin targets |
| [0012](./0012-musl-node-addons.md) | Build musl Linux addons as their own platform, `linuxmusl`, in the `linux` image | Proposed | `targets.js`, `addonPlatform.js`, `linux.Dockerfile`, `ports/*/linuxmusl` |
| [0013](./0013-conan-import-scheme.md) | Build ConanCenter packages behind a `conan:` header scheme | Proposed | `getDependFilePath.js`, bundler plugins, `conanDependencies`, `base.Dockerfile`, `runConan.js` |
| [0014](./0014-ready-made-node-packages.md) | Publish each port as a standalone Node-API package with an addon package per platform | Proposed; the packages' names superseded by ADR-0021 | `ports/*/standalone-napi*`, `check-node-package.mjs`, `scripts/release/node-packages.mjs`, `release-crossbind.yml` |
| [0015](./0015-runner-in-the-system-config.md) | Choose where steps run with `RUNNER` in the system config | Proposed | `selectRunner.js`, `systemKeys.js`, `run.js`, `runCargo.js`, `runConan.js`, `~/.crossbind.json` |
| [0016](./0016-wasi-http-components.md) | Make WASI HTTP components with `-e http` and one C++ handler | Proposed | `targets.js`, `wasiHttp.js`, `buildWasiCommand.js`, `assets/wasi-runtime/http/`, `e2e/cloud-wasi-http` |
| [0017](./0017-own-app-host.md) | Build desktop and mobile apps on an own host: the system webview, Hermes and embind-jsi | Proposed; the host's package and its `app` key superseded by ADR-0020 | `core/app-host/`, `buildApp.js`, `targets.js`, `hermes.js`, `plugins/{rollup,vite}`, `examples/desktop-app`, `e2e/desktop-app` |
| [0018](./0018-package-source-extensions.md) | Make package sources an extension role, with Conan the first | Proposed; `packages` and the built-in Conan superseded by ADR-0019 | `packageSource*.js`, `runPackageSource.js`, `targetToolchain.js`, `extensions/conan/`, the extension contract, `node-modules.mjs` |
| [0019](./0019-libraries-languages-and-sources-as-extensions.md) | Make libraries, languages and package sources extensions of one graph | Proposed; the libraries' npm names superseded by ADR-0021 | `extensionGraph.js`, `projectGraph.js`, `languages.js`, `embindAbi.js`, `cpp-runtime/abi/`, `extensions/{conan,cargo,rust}/`, `ports/*`, the extension contract (version 10) |
| [0020](./0020-the-app-host-as-an-extension.md) | Make the app host an extension, whose options are the app's settings | Proposed | `extensions/app/`, `host.js`, `crossbind.js` (the host's seam), `appProject.js`, `loadConfig.js`, the extension contract (version 12), every app's `crossbind.config.js` |
| [0021](./0021-the-libraries-packages-named-extension.md) | Name every package of a library `@crossbind/extension-<library>` | Proposed | `ports/*/*` (names, aliases, iOS pods), `scripts/lib/ports.js`, `build-packages-catalog.mjs`, `inspect-project.mjs`, the docs, the guide and the skill |
| [0022](./0022-one-documentation-source.md) | Write user documentation once, in the guide's and the reference's pages | Proposed | `landing/src/guide/pages/`, `landing/src/reference/pages/`, `docs/api/` (deleted), the skill's references |

## Writing a new ADR

1. Copy [`0000-template.md`](./0000-template.md) to `<next-number>-<kebab-title>.md`.
2. Fill in **Context** (the forces at play), **Decision** (what we chose), **Consequences** (what this means going forward — both good and bad), and **Alternatives considered** (what we rejected and why).
3. Add a row to the index above.
4. Status starts as `Proposed`; flip to `Accepted` once merged. Use `Superseded by ADR-NNNN` if a newer ADR overturns it.

## When to write one

You should write an ADR when:

- The decision will be load-bearing for many future changes (build order, plugin contract, runtime adapters).
- You picked option A over B+C and the next person will reasonably wonder why.
- The decision sets a constraint that's hard to undo (file layout, public API shape, dependency choice).

You don't need one for:

- Bug fixes (the commit message + linked issue is enough).
- Cosmetic refactors that preserve behavior.
- Code-level patterns already documented in `AGENTS.md` or per-package conventions.

## Reference

ADR pattern from [Michael Nygard's "Documenting Architecture Decisions"](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions). Format kept minimal — four sections, plain Markdown.
