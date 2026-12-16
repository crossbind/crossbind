# crossbind — Architecture

> One-page mental model for AI agents and contributors. Pair with `CODEMAP.md` to find concrete files.

## High-level flow

```mermaid
flowchart TD
    User["User: pnpm crossbind build"]
    Bin["cli.js → bin.js<br/>(CLI entry)"]
    State["state/loadConfig.js<br/>(merge crossbind.config.* + targets)"]
    BuildLib["actions/createLib.js<br/>(per-target static lib)"]
    BuildWasm["build/output.js<br/>(emcc link → .wasm + .js)"]
    BuildWasi["extensions/wasi-cli/component.js<br/>(wasi-sdk link → single .wasm component)"]
    BuildNode["extensions/node-addon/index.js<br/>(Node-API link → .node addon + .native.cjs loader)"]
    BuildCargo["extension-rust: buildCargo.js<br/>(cargo build → staged .a, export.type 'cargo')"]
    BuildApp["actions/buildApp.js<br/>(app host link → .app, runtimeEnv 'app')"]
    BuildJs["extensions/wasm/link.js<br/>(rollup, runtime adapter selection)"]
    Run["actions/run.js<br/>(Docker or host shell-out per target)"]
    Cmake["cmake / configure"]
    Emcc["emcc (Emscripten)"]
    Xcode["xcodebuild"]
    Dist["dist/<br/>prebuilt/<target>/{lib,include}<br/>+ <name>.<runtimeEnv>.{js,wasm}"]

    User --> Bin
    Bin --> State
    State --> BuildLib
    BuildLib --> Run
    BuildLib --> BuildWasm
    BuildLib --> BuildWasi
    BuildLib --> BuildNode
    BuildLib --> BuildCargo
    BuildLib --> BuildApp
    BuildWasm --> BuildJs
    Run --> Cmake
    Run --> Emcc
    Run --> Xcode
    Cmake --> Dist
    Emcc --> Dist
    Xcode --> Dist
    BuildJs --> Dist
    BuildWasi --> Dist
    BuildNode --> Dist
    BuildCargo --> Dist
    BuildApp --> Dist
```

## Key abstractions

### Targets (the unit of build work)

A **target** is a `{platform, arch, runtime, runtimeEnv, buildType}` tuple — e.g. `wasm-wasm32-mt-release-browser`, `wasi-wasm32-st-release` or `ios-iphoneos-mt-release`. The inventory's single source is `core/crossbind/src/utils/targets.js` (state and the wasi command runner both read it). CLI flags (`-p`, `-a`, `-r`, `-e`, `-b`) filter which targets actually build; defaults try the full matrix that the host can support, except opt-in platforms (`darwin`, `linux` and `win32`, the Node-API addons of ADR-0011), which build only when named with `-p`.

### Runtime adapters (JS layer)

The user-facing JavaScript loader is composed from a shared `core.js` plus thin per-environment shims under `core/crossbind/src/runtime/`:

```
runtime/
├── core.js                 ← createInitCrossbind, mergeDeep, locateFile, preRun, …
├── browser.js              ← thin shim: pick adapters
├── node.js                 ← same shape
├── edge.js                 ← same shape
└── adapters/
    ├── path-url.js         ← URL-style locateFile (browser)
    ├── path-fs.js          ← fs path locateFile (node, edge) — factory
    ├── fs-browser.js       ← OPFS, autoMountFiles, _createVector
    ├── fs-node.js          ← getPreloadedPackage, FS.readFile helpers
    └── worker-comlink.js   ← Comlink + Embind bridge for browser workers
```

Adding a new runtime (e.g. Deno) ≈ writing one `<runtime>.js` shim that composes the right adapters.

### C++ runtime (native bridge)

Each output contributes its own sources, such as `extensions/browser/browser.cpp` and `extensions/node/node.cpp`. The core supplies `commonBridges.cpp` from `core/crossbind/src/assets/cpp-runtime/`. The output links these with the project archive and its dependencies.

### Plugins (bundler integrations)

Each `plugins/*` adapts crossbind's outputs to one bundler, through one api, `integrationApi()` from `crossbind` (`core/crossbind/src/integration/api.js`): the page's targets, a header or `.rs` turned into a module, the glue linked and served or emitted, and an app's build and dev session. Each plugin maps its bundler's hooks onto it. They share a small contract:

- Watch native source dirs (`paths.native`) so bundler HMR triggers `createLib` and `buildOutput` rebuilds.
- Pipe `/crossbind.js`, `/crossbind.wasm`, `/crossbind.data.txt` requests to dev-server middleware.
- Set COOP/COEP headers when multithread is in use.

`crossbind()` (`src/integration/crossbind.js`) hands the tool the plugin of the integration that claims the tool's first use, and names no tool itself: `extensions/rollup` is the inner kernel, which `extensions/vite` runs inside its own plugin; `extensions/webpack` is parallel, and `extensions/rsbuild` runs its plugin on Rsbuild's Rspack; `extensions/esbuild` takes esbuild's and Bun's `setup(build)`; `extensions/next` wraps a Next config, under Turbopack or webpack; `extensions/react-native` + `extensions/metro` handle RN, and `extensions/metro` alone builds the wasm for Expo's web platform.

### Apps

The project lists `@crossbind/extension-app`. For `crossbind build`, the core asks the selected integration to build the page and passes the completed directory to the output. Standalone bundler commands build or serve the web page. The app extension selects `app:part` contributions, builds the native host and assembles the platform project or executable.

`crossbind app dev` uses the session in `core/crossbind/src/page/`. The app opens the dev URL. Native changes rebuild the application while the previous build stays open. The app extension owns device installation and launch. Its page entry is `@crossbind/extension-app/page`.

### Packages (prebuilt C++ libs)

An `extensions/<X>` library family is a base package + per-arch sub-packages:

```
extensions/zlib/
├── base/       ← brand package: recipe (index.js) + upstream license truth
├── wasm/       ← prebuilt, index.js and crossbind.config.js
├── android/
├── ios/
├── darwin/     ← macOS arm64 + x64 archives for native Node.js addons
├── linux/      ← Linux (glibc 2.28) arm64 + x64 archives for native Node.js addons
├── linuxmusl/  ← Linux (musl 1.2.5) arm64 + x64 archives for native Node.js addons
├── win32/      ← Windows arm64 + x64 archives for native Node.js addons
└── wasi/       ← wasi (wasm32-wasip3) prebuilt
```

Sub-packages declare workspace deps to other `@crossbind/extension-<name>-<arch>` they need (e.g. `gdal-wasm` lists `proj-wasm`, `tiff-wasm`, …); pnpm derives topological build order from this. Where the upstream ships CLI tools, a `standalone-wasi/` sibling publishes them as npm commands; everything those packages ship (launchers, NOTICE/SBOM, provenance, license field) is derived under the Bin & License Contract — `extensions/README.md`.

### Samples (canonical integrations)

`examples/` doubles as documentation. When integrating crossbind into a new framework, agents should diff against the closest matching sample first. Two samples are agent-canonical:

- `examples/mobile-reactnative-cli/` — RN-cli reference.
- `examples/lib-prebuilt-matrix/` — minimal C++ library packaging reference (no UI).

## Persistence + caching

- **`<project>/.crossbind/`** — per-project build cache (cmake outputs, bridge files). Safe to delete; rebuilt on next `crossbind build`.
- **`<project>/dist/prebuilt/<target>/`** — package output (consumed by other packages).
- **`<project>/dist/<name>.*.{js,wasm,data.txt}`** — final consumer artifacts.

Both the CLI and bundler use `build/output.js`. A page links only its imported bridges and publishes to a private build folder. `build/files.js` checks inputs and the digests of the previously published files before reusing a link.

## Execution boundaries (Docker, Xcode, Emscripten)

`actions/run.js` runs host tools directly. For image steps, `run/step.js` maps project paths and passes a step to the selected runner. The Docker extensions pull images, mount tools and serialize heavy compiles. WASM, Android, Linux and Windows targets run inside digest-pinned Docker images (`getDockerImage()` with the `web`, `android`, `android-app`, `linux` and `windows` roles); iOS and darwin (macOS Node.js addon) targets need a darwin host with Xcode installed. The `linux` image compiles with clang against glibc 2.28 and musl 1.2.5 sysroots and a static libc++, the `windows` image with llvm-mingw against the Universal C Runtime, so Linux and Windows addons build on any Docker host. A darwin build runs with a PATH of Apple's tools only and ignores the Homebrew and MacPorts prefixes, so no package of the build machine ends up in the archives. WASI builds with the sdk the web image carries at `/opt/wasi-sdk`, or under `RUNNER=local` with a host wasi-sdk (`WASI_SDK_PATH` in `~/.crossbind/config.json` or `CROSSBIND_WASI_SDK_PATH`). Rust builds (`rust({ crate })` packages and an app's `.rs`) mount Rust's tool image beside the platform's image, and run on the host's Rust for iOS, macOS and under `RUNNER=local`. `RUNNER` in `~/.crossbind/config.json`, overridden by `CROSSBIND_RUNNER`, decides where steps run. `run/runner.js` resolves the runner for the compiler, Cargo and Conan. With `RUNNER=remote`, `REMOTE_URL` lists the servers and each has its own token. `RUNNER=cloud` uses the signed-in account. The wasm/android/wasi/linux/linuxmusl/win32 branches are CI-friendly on Linux runners; iOS branches early-return on non-darwin (`createLib.js`).

## Logger + diagnostics

Build output is funneled through `core/crossbind/src/utils/logger.js` (`log-update` + `picocolors`). Step lines update in place when the terminal is a TTY; non-TTY (CI, pipe) falls back to plain newline output. The wasm extension configures Rollup in `extensions/wasm/link.js`.

## Configuration and package builds

The CLI selects outputs, platforms, architectures, threading and build types. Project defaults live in `crossbind.config.js`. Extensions declare their machine settings and the CLI reads those from `~/.crossbind/config.json` or the corresponding environment variable.

A library author supplies an extension with a `library` descriptor. The core resolves the dependency graph, selects a prebuilt archive or prepares the recipe source, and asks the library how to build for the selected machine. See [Library extensions](https://crossbind.dev/reference/extension-api/libraries/), `core/crossbind/src/config/library.js` and `core/crossbind/src/actions/recipe.js`.

## Where to look next

- "I want to add a feature to the build pipeline" → `core/crossbind/AGENTS.md`
- "I want to support a new bundler" → write an integration extension ([Integrations](https://crossbind.dev/reference/extension-api/languages/#integrations)); mirror `extensions/rollup`
- "I want to wrap a new C++ library" → `docs/playbooks/new-port.md`
- "I want to integrate crossbind into my own app" → [Integrations](https://crossbind.dev/guide/integrations/)
- "I want a concrete pointer to a specific concept" → `docs/CODEMAP.md`
