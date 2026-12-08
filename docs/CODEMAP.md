# crossbind — Codemap

> Concept → file pointers. When you know **what** you want to change, find **where** to change it here.
> Pair with `ARCHITECTURE.md` for the high-level mental model.

## Top-level layout

```
crossbind/
├── AGENTS.md                         ← agent entrypoint (read first)
├── docs/                             ← agent-context docs (this file lives here)
│   ├── ARCHITECTURE.md               ← high-level mental model
│   ├── CODEMAP.md                    ← concept → file pointer (this file)
│   ├── adr/                          ← architecture decision records (why-we-chose-X)
│   ├── api/                          ← runtime + build API reference (init, crossbind.config.js, fs, threading)
│   └── playbooks/                    ← per-persona / per-framework workflows
├── .github/                          ← CI workflows and repository metadata
├── scripts/                          ← repo-level Node CLIs (check-*, doctor.mjs, …)
├── package.json                      ← root scripts: build, clear, ci:*, e2e, publish, check
├── pnpm-workspace.yaml               ← workspace globs
├── core/                             ← what ships into a consumer's build
│   ├── crossbind/                    ← the CLI + build orchestration (most-touched)
│   ├── embind-jsi/                   ← Embind/JSI helper used by RN bridge
│   ├── embind-napi/                  ← Node-API host for embind-jsi: native Node.js addons (ADR-0011)
│   ├── store-kit/                    ← What crossbind's publishers share for app stores
│   ├── app-host/                     ← App host for embind-jsi: the system webview + Hermes, desktop and mobile apps (ADR-0017)
│   └── embind-rust/                  ← Rust producer crate + per-host adapters (see docs/api/rust.md)
├── tooling/                          ← dev-time helpers, not part of a consumer build
│   ├── create-app/                   ← create-crossbind scaffolder (templates built from examples/)
│   ├── docker/                       ← pinned build image
│   ├── bridge-tools/                 ← the image's SWIG as WebAssembly + em++'s headers: macOS and iOS bridges on a Mac without Docker
│   ├── cloud/                        ← crossbind cloud on api.crossbind.dev: the playground compiler, the accounts `crossbind login` signs in to, a runner per user and image
│   ├── learn/                        ← the tutorial and the playground that crossbind.dev and the crossbind app share
│   ├── mta-sts/                      ← crossbind.dev's MTA-STS mail policy on mta-sts.crossbind.dev, a Worker deployed by hand; its README has the DNS records
│   └── typescript-config/            ← shared tsconfig
├── extensions/                       ← extensions: the app's, which app-host has as dependencies, clipboard, the package source conan and the integrations behind crossbind() (vite, rollup, webpack, rsbuild, esbuild, metro, next), which crossbind has, and react-native with its iOS pod (react-native-ios), which a React Native app adds
│   ├── README.md                     ← Bin & License Contract (K1-K4 rules, bin map + provenance schemas)
│   └── <name>/                       ← a native library built for crossbind's targets: a family, told from the other extensions by its base/ package
│       ├── base/                     ← brand package (@crossbind/extension-<name>): recipe body (build.mjs) + upstream license truth
│       ├── wasm/                     ← per-platform variants
│       ├── android/
│       ├── ios/
│       ├── darwin/                   ← macOS arm64 + x64 archives for native Node.js addons
│       ├── linux/                    ← Linux (glibc 2.28) arm64 + x64 archives for native Node.js addons
│       ├── linuxmusl/                ← Linux (musl 1.2.5) arm64 + x64 archives for native Node.js addons
│       ├── win32/                    ← Windows arm64 + x64 archives for native Node.js addons
│       ├── wasi/                     ← wasi prebuilt (wasm32-wasip3)
│       ├── standalone-napi/          ← Node-API addons with nothing to build, every public header exported from its root
│       ├── standalone-napi-<platform>-<arch>/ ← the addon npm installs on a matching machine
│       └── standalone-wasi/          ← upstream CLI as npm commands (where upstream ships one)
├── examples/                         ← reference integrations, published as create-crossbind templates
├── e2e/                              ← internal test benches + conformance kit
├── agents/                           ← one portable skill, generated references, contributor context
├── app/                              ← the crossbind app (@crossbind/app, private): Learn and the Playground, and an account's previews
├── landing/                          ← crossbind.dev site (guide, /api, /agent, /ports, /examples, /changelog)
└── scripts/site/                     ← site build helpers: release+catalog+demos prepare step, ports catalog, live example demos, link/redirect check
```

## "What options does the runtime / config accept?" → API reference

Every consumer-facing field, every default, every constraint lives in [`docs/api/`](./api/):

- [`init.md`](./api/init.md) — `initNative(opts)` runtime API, Module helpers.
- [`crossbind-config.md`](./api/crossbind-config.md) — `crossbind.config.js` field-by-field (build-time, every consumer).
- [`crossbind-build.md`](./api/crossbind-build.md) — `crossbind.build.js` lifecycle hooks (package authors only).
- [`filesystem.md`](./api/filesystem.md) — OPFS / memfs / node-fs / edge fs decision tree, including the `useWorker` requirement for OPFS.
- [`threading.md`](./api/threading.md) — `runtime: 'st' | 'mt'`, `useWorker`, COOP/COEP, edge-runtime limits.
- [`remote-runner.md`](./api/remote-runner.md) — `RUNNER=REMOTE` builds on remote runners at `REMOTE_URL_<IMAGE>` / `REMOTE_URL`; `crossbind runner start`, `runner init fly|cloudflare|cloudrun|azure`.
- [`cpp-binding-rules.md`](./api/cpp-binding-rules.md) — what auto-binding handles + wrapper / SWIG escape patterns.
- [`rust.md`](./api/rust.md) — Rust bindings: `cargo:` imports, app-local `.rs`, cargo-type packages, `crossbind.cargo.lock`.
- [`conan.md`](./api/conan.md) — C/C++ packages from ConanCenter: `conan({ … })`, `conan:` imports, `conan.lock`.
- [`native.md`](./api/native.md) — desktop platforms beyond Node.js addons: native executables and prebuilt archives in your own C/C++ build.
- [`wasi.md`](./api/wasi.md) — `platform: 'wasi'` command builds, HTTP components (`-e http`) + `-standalone-wasi` npm tool packages.
- [`swig-escape.md`](./api/swig-escape.md) — manual `.i` files for the rare cases auto-gen doesn't fit.
- [`build-state.md`](./api/build-state.md) — `state` and `target` shapes + 32 built-in target inventory.
- [`overrides.md`](./api/overrides.md) — 16 override points (least → most invasive).
- [`troubleshooting.md`](./api/troubleshooting.md) — common errors mapped to fixes.
- [`performance.md`](./api/performance.md) — default flag reference + safe-override guide.
- [`lifecycle-and-types.md`](./api/lifecycle-and-types.md) — JS-side memory + TypeScript notes.

Index + decision tree: [`docs/api/README.md`](./api/README.md).

Additional playbooks:

- [`playbooks/code-review.md`](./playbooks/code-review.md) — review checklist for package + fix/feature PRs.
- [`playbooks/verify-install.md`](./playbooks/verify-install.md) — verify the portable crossbind skill and its bundled inspector.
- [`playbooks/override-dependencies.md`](./playbooks/override-dependencies.md) — rebuild/override libraries from source via `overrides` and `without` in crossbind.config.js (all platforms), marker/stamp mechanics, `crossbind clean-deps`.
- [`playbooks/licensing-lgpl.md`](./playbooks/licensing-lgpl.md) — shipping closed-source apps with LGPL native deps; `crossbind licenses` (SPDX table, `--notices`, `--check`).

## "Why was X decided this way?" → architecture decisions

Load-bearing decisions live in `docs/adr/`. Read the relevant ADR before changing the affected surface:

- [ADR-0001](./adr/0001-agent-first-class-support.md) — AI agents are first-class consumers.
- [ADR-0002](./adr/0002-pnpm-topological-build-order.md) — pnpm workspace deps drive C++ link order.
- [ADR-0003](./adr/0003-function-typed-env-values.md) — `env` values can be functions of `(state, target)`.
- [ADR-0004](./adr/0004-three-layer-agent-distribution.md) — historical three-layer distribution decision, superseded.
- [ADR-0005](./adr/0005-wasi-platform.md) — `platform: 'wasi'` command components (wasm32-wasip3, dual-mode toolchain).
- [ADR-0006](./adr/0006-rust-bindings.md) — Rust via a flat C ABI; where the ABI lives is ADR-0019's.
- [ADR-0007](./adr/0007-cargo-import-scheme.md) — `cargo:` prefix for direct crate imports (no npm-name collisions).
- [ADR-0008](./adr/0008-bin-license-contract.md) — derived Bin & License Contract (K1-K4) for published binaries.
- [ADR-0010](./adr/0010-skills-first-agent-architecture.md) — one portable agent skill, generated references and normal project tools.
- [ADR-0017](./adr/0017-own-app-host.md) — apps on an own host: the system webview, Hermes and embind-jsi.
- [ADR-0019](./adr/0019-libraries-languages-and-sources-as-extensions.md) — libraries, languages and package sources as extensions of one graph; the flat binding ABI in crossbind.
- [ADR-0020](./adr/0020-the-app-host-as-an-extension.md) — the app host as the extension `@crossbind/extension-app`, whose options are the app's settings.
- [ADR-0021](./adr/0021-the-libraries-packages-named-extension.md) — every package of a library named `@crossbind/extension-<library>`, as crossbind's other extensions are.

Index + template: [`docs/adr/README.md`](./adr/README.md).

## "I want to change X" → look here

### Build orchestration (`core/crossbind/`)

| Concept | File |
|---------|------|
| CLI entry, command parsing | `src/cli.js` (entry), `src/program.js` (commands that need no project), `src/bin.js` (the rest) |
| `crossbind doctor`: what this machine and the project lack for a build, the extensions' role checks and `doctor(api)` with them | `src/actions/doctor.js`, `src/utils/doctorMachine.js` |
| Per-target static lib build | `src/actions/createLib.js` |
| Wasm linking + JS loader gen | `src/actions/buildWasm.js` |
| Node-API addon link (`.node`) + CommonJS loader | `src/actions/buildNode.js` |
| The app host (ADR-0020): the extension with a `host` role that `extensions` lists, whose role crossbind loads once its state has; what the role gives (`crossbind app`'s commands, an app's build and page, its licenses, the preview); the one module its code takes crossbind's internals from | `src/utils/appProject.js`, `extensions/app/src/host.js`, `extensions/app/src/crossbind.js` |
| App host link: bridges against Hermes' JSI, host bytecode, page runtime; a macOS `.app` signed ad hoc or with a Developer ID, a Linux directory, a signed Windows directory, or what each iOS SDK or Android ABI brings to the Xcode or Gradle project | `extensions/app/src/actions/buildApp.js` |
| Desktop app installers: those of the platform that run, crossbind's and the extensions', or those `app({ installers })` names, and those that run last, their checks before the build, and each app shipped once every app of the build has its page | `extensions/app/src/actions/appInstaller.js` |
| crossbind's own installers, which use the api alone: `dmg` (hdiutil), `deb` (dpkg-deb in the linux image), `tar-gz`, `nsis` (NSIS in the windows image, from its `installer.nsi`), `zip` and `msix` (an MSIX package written in Node, signed with jsign in the windows image) | `extensions/dmg/`, `extensions/deb/`, `extensions/tar-gz/`, `extensions/nsis/`, `extensions/zip/`, `extensions/msix/` |
| macOS app signing: the Developer ID and App Store Connect API key the environment names, notarization with notarytool and the stapled ticket | `extensions/app/src/actions/appleSigning.js` |
| Windows app signing: the jsign key the environment names, passed into the windows image by name, which signs the app, its setup program and its uninstaller (`extensions/app/windows/jsign.sh`) | `extensions/app/src/actions/windowsSigning.js` |
| Desktop app updates: the Ed25519 key pair of `crossbind app key updater`, and the signed manifest and file the build writes beside an app with `CROSSBIND_UPDATER_PRIVATE_KEY`, which the updater extension's native code checks with Monocypher | `extensions/updater/src/update.js` |
| iOS app: the Xcode project written anew from each SDK's part (archives and their link line, Hermes' slice, the app's files) | `extensions/app/src/actions/xcodeProject.js` |
| An iOS app built for the Simulator and opened there, for `vite` and the e2e runs | `extensions/app/src/actions/iosSimulator.js` |
| An iOS app built for an iPhone or iPad, signed by Xcode for the app's team, installed and opened on it through devicectl, and the Mac's address it reaches the dev server at, on its cable or the local network, for `vite` | `extensions/app/src/actions/iosDevice.js` |
| Android app: the Gradle project written anew from `extensions/app/android` and each ABI's part (the host and the libraries it loads, the app's files) | `extensions/app/src/actions/gradleProject.js` |
| An Android app's debug APK opened on the attached device through the machine's adb, its log relayed, for `vite` and the e2e runs | `extensions/app/src/actions/androidDevice.js` |
| Gradle in the android-app image with no network: the release APK, and the bundle signed with the upload key the environment names; the debug APKs of a development session in one container | `extensions/app/src/actions/androidGradle.js` |
| The bridges a native binary binds: own headers, headers bound whole, imported headers | `src/actions/nativeBridges.js` |
| Node import hooks: the native imports of an app without a bundler (`dist/node/<format>.register.mjs`) | `src/actions/createImportedBridges.js`, `src/actions/writeRuntimeEntry.js`, `src/assets/node-import-hooks.mjs` |
| `crossbind/node/dev`: build this machine's Node binary when its native inputs changed, then load those hooks | `src/node/dev.mjs`, `src/utils/nodeDevBuild.js` |
| `crossbind/app`: as a page imports it, `extensions/app/js/app.js` and `app.d.ts`, which an app's bundler plugin routes to, with each own extension's `page.js`; as a served origin's page imports it, `extensions/app/js/served-page.js`, which an app's build bundles beside the host's bytecode and the host answers at `/__crossbind/app.js`; `crossbind/app/core`, what the host alone gives a page (folders, quitting, windows, events, calls by name); `<crossbind/app.h>` for an app's own code | `src/app/index.js`, `extensions/app/src/utils/resolveAppHost.js`, `src/utils/appApiHeader.js`, `extensions/app/src/actions/buildApp.js` |
| Archives of a final link and what stays whole (wasm and addon) | `src/actions/getLinkInputs.js` |
| WASI command and HTTP component link (single .wasm) | `src/actions/buildWasiCommand.js` |
| Rust crate build (`rust({ crate })`) | `extensions/rust/src/buildCargo.js` |
| Install and attach the packages of package sources, as `conan({ … })` declares them, when a build starts | `src/actions/preparePackageSources.js` |
| -bin tool derivations (commands, multicall, provenance, license) | `src/actions/buildBinTools.js` |
| License/SBOM row collection (`crossbind licenses`) | `src/actions/licenses.js` |
| Rollup config for runtime adapters | `src/actions/buildJs.js` |
| iOS xcframework assembly | `src/actions/createXCFramework.js` |
| CMake parameter generation | `src/actions/getCmakeParameters.js` |
| Docker / Xcode shell-out | `src/actions/run.js` |
| `crossbind runner` start/delete and the deploy folders `runner init` writes (Fly, Cloudflare) | `src/actions/runnerCommands.js` |
| Tool images a build pins beside the platform images (Rust's): their pins, their mounts and the list a runner holds | `src/utils/toolImages.js`, `src/utils/buildTools.js`, `extensions/rust/src/rustTool.js` |
| `crossbind login`, `logout`, `usage`; the cloud address and the sign-in kept in `~/.crossbind/credentials.json`, which `RUNNER=REMOTE` builds on when the machine names no runner address | `src/actions/cloudCommands.js`, `src/utils/cloudAccount.js` |
| Remote runner server (`/v1` protocol), its blob store and the file sync it shares with the client | `src/runner/{server,blobs,files}.js` |
| Bridge file generation (SWIG) | `extensions/cpp/src/createInterface.js` |
| Every bridge on a Mac but Android's: `@crossbind/bridge-tools`' SWIG in this process, Xcode's clang for the macro table | `extensions/cpp/src/bridgeTools.js` |
| Native version mtime check (force trigger) | `src/actions/isSourceNewer.js` |
| Resolve transitive C++ deps | `src/actions/getDependLibs.js` |
| The extension graph: walked from `extensions`, one per name, cycles; a library's platform packages and what they link | `src/utils/extensionGraph.js`, `src/utils/projectGraph.js` |
| What the graph declares to a package source, merged by its `combine`, and what each declarer gives an extension | `src/utils/sourceDeclarations.js` |
| A library's features asked otherwise than its prebuilt, built from source in the project | `src/utils/libraryFeatures.js` |
| `without` and `overrides`, read at the root; the stop of a library's publish build | `src/utils/rootOverrides.js` |
| Aggregate `env`/`data`/`cmake` per target | `src/actions/getData.js` |
| Target matrix + filtering | `src/actions/target.js` |
| App extensions: crossbind's own, which `@crossbind/extension-app` has as its dependencies, less `without`, and `extensions` in crossbind.config.js; each own one's `holds`, `reads` and `fromApp` | `src/utils/appExtensions.js`, `src/utils/extensionSteps.js`, `extensions/app/src/actions/extensionsInApp.js` |
| The commands extensions add under `crossbind app` | `extensions/app/src/actions/extensionCommands.js` |
| `crossbind add`: an extension's package installed and listed in crossbind.config.js | `src/actions/addExtension.js`, `src/utils/configWriter.js` |
| `crossbind app upload`: the publishers an app has, crossbind's own and its extensions', their options on the command line, the platform, the first one's changes to the config, one build and each upload in turn | `extensions/app/src/actions/publish.js`, `src/utils/configChanges.js` |
| `crossbind app release`: the stores it puts out on, named, from `app({ stores })` or the platform's first, `--rollout`'s share and the stores that stage it, and each publisher's `release` with no build | `extensions/app/src/actions/release.js` |
| The api a publisher's or an installer's steps get in place of crossbind's modules: the run, the app as its platform's build makes it, the config read-only and written after a yes, the terminal, this machine's settings and keychain, Android's upload key, Apple's tools, a Windows app's icon and signer, and an installer's tools in the platform's image | `extensions/app/src/actions/extensionApi.js` |
| crossbind's own publishers, which use the api alone: Google Play, App Store Connect with App Review, for iOS and macOS, the Microsoft Store through Partner Center's submission API, GitHub Releases, each store's `guide` for `crossbind app store`, and the listings, images and questions the stores share | `extensions/google-play/`, `extensions/app-store/`, `extensions/microsoft-store/`, `extensions/github/`, `core/store-kit/`, `extensions/app/src/actions/storeGuide.js` |
| xcodebuild with its log, the fix of a failure's cause, and the teams Xcode is signed in to | `extensions/app/src/actions/xcodebuild.js` |

### Configuration + state

| Concept | File |
|---------|------|
| Merge `crossbind.config.*` + defaults | `src/state/loadConfig.js` |
| Runtime config singleton | `src/state/index.js` |
| Default ext lists, paths.\*, dependency graph | `src/state/loadConfig.js` |
| Staged packages of package sources joining the dependencies | `src/state/attachPackageSources.js`, `src/state/refreshPackageSources.js` |

### Runtime (JS) layer

| Concept | File |
|---------|------|
| Shared core (createInitCrossbind, mergeDeep, locateFile, …) | `src/assets/js-runtime/core.js` |
| Browser shim (composes URL path + browser FS + worker) | `src/assets/js-runtime/browser.js` |
| Node shim (composes fs path + node FS) | `src/assets/js-runtime/node.js` |
| Edge shim (Cloudflare Workers, etc.) | `src/assets/js-runtime/edge.js` |
| URL-style locateFile | `src/assets/js-runtime/adapters/path-url.js` |
| FS path locateFile (factory) | `src/assets/js-runtime/adapters/path-fs.js` |
| Browser FS (OPFS, autoMount) | `src/assets/js-runtime/adapters/fs-browser.js` |
| Node FS helpers | `src/assets/js-runtime/adapters/fs-node.js` |
| Comlink + Embind worker bridge | `src/assets/js-runtime/adapters/worker-comlink.js` |

### C++ runtime

| Concept | File |
|---------|------|
| Browser entrypoint | `src/assets/cpp-runtime/browser.cpp` |
| Node entrypoint | `src/assets/cpp-runtime/node.cpp` |
| Shared bridge code | `src/assets/cpp-runtime/commonBridges.cpp` |
| Empty-source placeholder (silences ranlib) | `src/assets/cpp-runtime/crossbindEmptySource.cpp` |

### CMake infrastructure

| Concept | File |
|---------|------|
| Top-level CMakeLists template | `src/assets/cmake/CMakeLists.txt` |
| Distribution CMake template (consumer-side) | `src/assets/cmake/dist.cmake` |
| iOS toolchain reference (legacy) | `src/assets/cmake/ios.toolchain.cmake` |

### Packaging

| Concept | File |
|---------|------|
| iOS package podspec template | `src/assets/packaging/crossbind-port.podspec` |

### Utilities

| Concept | File |
|---------|------|
| Structured logger (TTY-aware, colored) | `src/utils/logger.js` |
| Filesystem helpers (findFiles, getParentPath) | `src/utils/{findFiles,getParentPath,getAbsolutePath}.js` |
| JSON I/O | `src/utils/{loadJson,writeJson}.js` |
| JS module loading | `src/utils/loadJs.js` |
| Content-hash for cache keys | `src/utils/hash.js` |
| Docker image pull (digest-pinned) | `src/utils/pullDockerImage.js` |
| Canonical toolchain digest table (platform images; Rust's tool images in `extensions/rust/src/`) | `src/assets/toolchain-digests.json` |
| Download + extract sources | `src/utils/downloadAndExtractFile.js` |
| System config schema | `src/utils/systemKeys.js` |
| Target inventory single source (TARGETS, targetPathOf) | `src/utils/targets.js` |
| wasi toolchain flags + sdk resolution | `src/utils/wasiToolchain.js` |
| wasi:http/service runtime: handler export, wit-bindgen bindings, `crossbind/http.h` | `src/utils/wasiHttp.js`, `src/assets/wasi-runtime/http/` |
| Bin map rendering (commands, npmignore, dispatcher) | `src/utils/binTools.js` |
| K4 provenance block derivation | `src/utils/provenance.js` |
| Family manifest resolution (license/provenance identity) | `src/utils/familyManifest.js` |
| NOTICE/SBOM formatting + derived license expression | `src/utils/licenseReport.js` |
| crossbind target → cargo triple | `extensions/rust/src/cargoTarget.js` |
| Rust bridge generation (crate surface parsing, dts) | `extensions/rust/src/rustBridgeGen.js` |
| `cargo:` specifiers, import markers, app-source scan for module imports | `extensions/rust/src/cargoImport.js` |
| `crossbind.cargo.lock`: the app's crate versions, followed before cargo resolves and recorded after a build | `extensions/rust/src/cargoLock.js` |
| Flags every wasm archive shares (exceptions, SIMD, threads, memory64) | `src/utils/archiveFlags.js` |
| The android image's NDK and the API level every Android archive is built against | `src/utils/androidToolchain.js` |
| The Xcode and the deployment target every iOS archive is built with | `src/utils/iosToolchain.js` |
| The linux image's clang wrappers, CMake toolchain files and flags every Linux archive is built with | `src/utils/linuxToolchain.js` |
| The clang and the macOS every macOS archive is built for, and the host package prefixes it ignores | `src/utils/darwinToolchain.js` |
| The windows image's llvm-mingw and CMake toolchain files every Windows archive is built with | `src/utils/windowsToolchain.js` |
| What crossbind builds a target's own archives with, as the plain data a package source builds its packages to match | `src/utils/targetToolchain.js` |
| A project's package sources: crossbind's own, which `crossbind` has as dependencies, and those `extensions` lists; the project's `packages` through each source's `check`; the import schemes | `src/utils/packageSources.js` |
| A source's specifiers, as `conan:<package>/<header>`, and staged header resolution | `src/utils/packageSourceImport.js` |
| A source's install per target: stamps, the lock, `<name>.lock`, and the source's `inputs` | `src/utils/packageSourceInstall.js` |
| What a source's steps get of crossbind: `run`, the work directory, the store and the log | `src/utils/packageSourceApi.js` |
| What a source reports → checked, staged prebuilt packages and manifest | `src/utils/packageSourceStage.js` |
| Every run of a source's tool (allowlisted env, a work directory per run, store and docker mounts) | `src/utils/runPackageSource.js` |
| Conan as a package source: `conan({ … })`, the host and build profiles, `conan install`, its graph and `conan.lock` | `extensions/conan/` |
| Languages: those crossbind's own extensions give, the services their code takes, and a tool run for a target | `src/utils/languages.js`, `src/utils/languageRoles.js`, `src/utils/languageApi.js`, `src/utils/runTool.js`; C and C++'s in `extensions/cpp/`, what the project and each library give it in `src/settings.js`; Rust's in `extensions/rust/` |
| `RUNNER=DOCKER_EXEC` container mount check (cargo and conan) | `src/utils/execContainer.js` |
| Where a step runs: `RUNNER`/`CROSSBIND_RUNNER`, each image's runner address and token | `src/utils/selectRunner.js` |
| What a remote step sends and gets back (roots, files that stay behind) | `src/utils/remoteRunner.js` |
| One remote step's client process (upload, streamed exec, write-back) | `src/utils/remoteClient.js` |
| embind-rs, the crate Rust's bridges link, as `@crossbind/extension-rust` carries it in `crate/` | `extensions/rust/src/resolveEmbindRust.js` |
| @crossbind/core-embind-napi resolution (consumer-declared) | `src/utils/resolveEmbindNapi.js` |
| The app host's folder, the one `app()` lists, with the embind runtime and `crossbind/app` it carries | `extensions/app/src/utils/resolveAppHost.js` |
| Hermes for apps: React Native's pinned release for macOS and iOS in `~/.crossbind/cache/hermes`, and the pins of the Android and source releases the android-app and linux images carry | `extensions/app/src/utils/hermes.js` |
| Property lists: XML for an Info.plist, the text form for a project.pbxproj | `extensions/app/src/utils/plist.js` |
| App options: the name an app shows and its desktop window from `crossbind.config.js`, as the header a desktop host compiles; its URL schemes with their owners, the app's and its extensions'; and the options of the host's own extensions, as the instance's where it keeps one, from their calls | `src/utils/appOptions.js` |
| App icon: each platform's icon files from the PNG `app({ icon })` names | `extensions/app/src/utils/appIcon.js` |
| wasi bin command runner (npm shims import this; an app's as `crossbind/wasi-run`) | `src/runtime/wasiRun.mjs` |
| An app's own wasi command on npm: the `bin` map of `crossbind.config.js` laid out as a port's tools, with its stub | `src/actions/publishBinary.js` (`publishWasiBin`) |

## Integrations (`extensions/`)

`crossbind()` (`core/crossbind/src/integration/crossbind.js`) hands a tool the plugin of the integration that claims the
tool's first use, or wraps its config; the core names no tool. Each is an extension's `integration` (contract 11), on the
api `src/integration/api.js` gives through `src/integration/apiHandle.js`.

| Extension | Entry | What it does |
|--------|-------|--------------|
| `extensions/rollup` | `src/plugin.js` | Rollup and Rolldown: transform for `.h`, watch native paths, link and emit the glue on `generateBundle`; Vite's plugin runs it inside |
| `extensions/vite` | `src/plugin.js` | One plugin of Rollup's part, the web build's dev/preview servers with COOP/COEP and HMR, an app's dev session and a preview |
| `extensions/webpack` | `src/plugin.js`, `src/loader.cjs` | Webpack/Rspack: the loader's rule, request rewrites, dev-server middleware + COOP/COEP |
| `extensions/rsbuild` | `src/plugin.js` | Rsbuild: claims its `apply` and `setup`, runs webpack's plugin on each web environment's Rspack, gives Rsbuild's server the glue's middleware (`server.setup`), COOP/COEP and a reload after a native change |
| `extensions/esbuild` | `src/plugin.js` | esbuild and Bun: `setup(build)`'s `onResolve`/`onLoad` for headers, `cargo:` and package headers, `prepare` on start, the link and the glue beside the output on end |
| `extensions/next` | `src/wrap.js`, `src/loader.cjs` | `crossbind(nextConfig)`: Turbopack's rules and aliases, webpack's rule and request rewrites, under `next dev` the glue through a rewrite to crossbind's own server, the release link after `next build` compiles |
| `extensions/metro` | `src/wrap.js`, `src/transformer.cjs` | `crossbind(config)` around Metro's: resolver, transformer (in Metro's workers, through the api's `workerModule`), Expo web's dev middleware and the glue of its export, from Expo's serializer |
| `extensions/react-native` | `crossbind.extension.js`, `src/expo.cjs`, `script/build_{android,ios,js}.js`, `cpp/CMakeLists.txt` | RN integration: Gradle CMake hook, podspec hook, and what `"plugins": ["crossbind"]` changes in an Expo app's native projects |
| `extensions/react-native-ios` | `ios/` | The iOS pod of the JSI module, no extension of its own |

## Library packages (`extensions/<name>/`)

Each `extensions/<name>/<name>-<arch>/` has the same skeleton:

| File | Purpose |
|------|---------|
| `package.json` | npm metadata + `nativeVersion` + workspace deps to other `@crossbind/extension-<name>-<arch>` |
| `crossbind.config.js` | exported targetSpecs (env, data, libName, build params) |
| `crossbind.build.js` | source acquisition (URL, copy, patches), CMake/configure invocation |
| `assets/CMakeLists.txt` *(if needed)* | per-package CMake override |
| `crossbind-extension-<name>.podspec` *(ios only)* | CocoaPods manifest with `EXCLUDED_ARCHS[sdk=iphonesimulator*] = x86_64` |
| `README.md` | one-paragraph intent + license note |
| `LICENSE` | upstream library license |
| `.npmignore` | exclude `.crossbind/`, `dist/.../source/`, etc. from publish |

To add a new `extensions/<X>`: see `docs/playbooks/new-port.md` (uses `extensions/zlib` as the canonical reference).

## Samples (`examples/`)

| Sample | Use as reference for |
|--------|----------------------|
| `examples/web-vue-vite` | Vite + Vue integration |
| `examples/web-react-vite` | Vite + React |
| `examples/web-svelte-vite` | Vite + Svelte |
| `examples/web-react-rspack` | Rspack/Webpack + React |
| `examples/web-vanilla` | Plain HTML + bundler-less |
| `examples/backend-nodejs-wasm` | Node.js consumer |
| `examples/backend-nodejs-native` | Node.js app that builds its own addon (`-p host -e node`, `build:desktop` for every desktop platform) |
| `examples/backend-nodejs-standalone` | Node.js app on the Node-API addons `@crossbind/example-lib-prebuilt-matrix` ships (`/node/napi`), nothing to build |
| `examples/desktop-electron` | Electron app with its own addon in the main process, packaged with electron-builder (`dist/` stays outside the asar archive) |
| `examples/desktop-app` | macOS, Linux, Windows, iOS and Android app on crossbind's own host (`target.runtimeEnv: 'app'`): Vite page in the system webview, the C++ in Hermes; the `Desktop App` template; builds in the macOS and Linux CI jobs |
| `examples/native-executable` | Native executable from `main()` (`-e native`); the `Native Executable` template |
| `examples/app-extension` | App extension package: one C++ function every platform compiles and the page's module; the `Extension` template, which names it after the project |
| `examples/cloud-cloudflare-worker` | Cloudflare Worker / edge |
| `examples/mobile-reactnative-cli` | RN-cli (canonical mobile reference) |
| `examples/mobile-reactnative-expo` | RN with Expo |
| `examples/lib-prebuilt-matrix` | Minimal C++ library packaging (no UI) — canonical for Persona 3; ships its Node-API addons and the `node/napi`, `node/wasm` and `edge/wasm` entries |
| `e2e/*` | Internal test benches: bigger demos against multiple `@crossbind/extension-<name>` (curl, gdal, geos, …) + the conformance kit |

## Repo-level scripts (`scripts/`)

| Script | Purpose |
|--------|---------|
| `check-dist.js` | Verify each package has prebuilt artifacts for expected targets |
| `check-external-dependencies.js` | npm dep version drift (use `--check`/`--update`); all-`*` ranges report as host-provided, never a strict failure |
| `check-native-versions.js` | Native lib version drift via GitHub/registry/HTML scrape (use `--check`/`--update`) |
| `dependencies/plan-dependency-updates.mjs` | Daily native/toolchain drift, digest and exact-commit advisory planner |
| `dependencies/apply-dependency-update.mjs` | One-unit updater for native families and transactional Docker/toolchain pins |
| `dependencies/changed-units.mjs` | Derive the changed native families, their target-group matrices and the toolchain mode (rebuild the images or check the pinned ones) from a PR diff |
| `dependencies/validate-dependency-update.mjs` | Changed-file boundary plus native target/toolchain build gates |
| `dependencies/validate-native-family.mjs` | Build each package the changed native families need once per target group, then pack the families' targets; the bot runs every group for its one family |
| `dependencies/render-dependency-pr.mjs` | Deterministic branch, commit, title and evidence-rich draft PR metadata |
| `check-beta-status.js` | npm beta tag inventory + `--bump` |
| `check-publish-hygiene.js` | K1/K4 gates: no executable leaks, provenance + derived license on -bin packages |
| `pin-docker-image.js` | Re-pin the digest-locked build image after a docker publish |
| `release/actionlint.mjs` | Download SHA-pinned actionlint and validate package-release workflows |
| `release/set-workspace-version.mjs` | Prepare one common train version for explicit changed packages or an intentional `--all` release |
| `release/package-artifact.mjs` | Pack, inspect and hash exact npm tarballs; consumer-smoke the canonical `crossbind` tarball |
| `release/package-crossbind.mjs` | CLI entrypoint for exact tarball creation and smoke validation |
| `release/workspace-release.mjs` | Discover public workspaces, select channel bumps and derive platform/dependency order |
| `release/plan-workspace-release.mjs` | Registry-read-only release-train planner |
| `release/restore-workspace-plan.mjs` | Write the compressed plan job output back to a file for build and publish jobs |
| `release/build-workspace-artifacts.mjs` | Build and pack the Linux or macOS side of an approved train |
| `release/assemble-workspace-artifacts.mjs` | Refuse incomplete artifact sets and merge the one multi-platform package |
| `release/publish-workspace-release.mjs` | OIDC publish/reuse in dependency order, provenance verification and exact package tags |
| `release/prepare-crossbind-release.mjs` | Validate notes/channel inputs and preview or generate `crossbind-release.json` |
| `release/create-github-release.mjs` | Conflict-safe exact tag and GitHub Release asset creation |
| `build-agent-context.mjs` | Generate repository instruction files from `agents/contributor-context.md` |
| `build-agent-skill.mjs` | Generate the installed skill's reference and port-catalog bundle |
| `check-agent-surface.mjs` | Reject stale generated content and obsolete agent integration surfaces |
| `doctor.mjs` | Toolchain readiness (Node, pnpm, git, Docker, NDK, Xcode) |
| `scaffold-port.mjs` | Generate a new in-repository `extensions/<name>` skeleton |
| `help.js` | `pnpm run help` — grouped, annotated script listing |

All `check:*` and `clear:*` are exposed as `pnpm run` aliases — see `package.json`.

## CI workflows (`.github/workflows/`)

| Workflow | What runs |
|----------|-----------|
| `build-linux.yml` | `pnpm install` → `pnpm run ci:linux:build` → `e2e:prod`; installs a pinned wasi-sdk + wasmtime and runs `ci:linux:e2e:wasi` + the K1/K4 publish-hygiene gate |
| `build-macos.yml` | `pnpm run ci:macos:build` (iOS samples + zlib-ios) |
| `build-windows.yml` | `pnpm run ci:windows:build` (wasm + android subset) |
| `test-android-sample.yml` | RN-cli Android E2E |
| `test-ios-sample.yml` | RN-cli iOS E2E, its bridges made with bridge-tools |
| `build-bridge-tools.yml` | Called by the workflows with macOS legs: builds `tooling/bridge-tools` in the web image, or takes it from the cache, and hands it over as an artifact |
| `test-bridge-tools.yml` | Builds `tooling/bridge-tools` and checks on macOS that it makes the web image's bridges and macro tables for `e2e/conformance` |
| `check-crossbind-release.yml` | PR/push train tests, actionlint, publish hygiene and installed `crossbind` tarball smoke |
| `check-port-links.yml` | Links the published C++ ports (gdal, proj, geos) with the pinned image and calls them from Node (`scripts/check-port-links.mjs`); on toolchain-pin and port changes, weekly, and on demand |
| `release-crossbind.yml` | Manual Linux/macOS package train; protected OIDC publish after the all-artifacts barrier; exact `crossbind` GitHub Release |
| `dependency-watch.yml` | Daily read-only discovery, bounded candidate matrix and manual-finding issue lifecycle |
| `dependency-update-candidate.yml` | Per-candidate Linux/macOS validation and short-lived GitHub App draft-PR creation |
| `validate-dependency-pr.yml` | Re-run native-family and toolchain gates on bot and human dependency PR heads |
| `scan-toolchain-images.yml` | Daily immutable GHCR digest vulnerability scan plus idempotent security issue lifecycle |
| `simulator-snapshot.yml` | Daily, on main pushes to `.github/actions/boot-simulator` and on pull requests that change it: keeps the data of the runner image's newest iPhone after a first boot that settled, from which that action boots the iOS jobs' Simulator |
| `test-crossbind-app.yml` | The crossbind app (`app/`): its page's tests and its samples' WebAssembly on Linux, then a test build on macOS, the iOS Simulator, the Android emulator, Linux (its `.deb`) and Windows x64 and arm64 (its MSIX), each running `app/e2e/run.mjs`; the iOS leg runs a build without Projects as well, and a dispatch with `without_projects` runs every leg without them |

## Common recipes

### "Add a new C++ library as a crossbind port"

1. Read `docs/playbooks/new-port.md`.
2. Mirror `extensions/zlib/` (smallest, simplest).
3. Add workspace deps in each sub-arch's `package.json` to its native deps.
4. Run `pnpm --filter=@crossbind/extension-<name>* run build`.

### "Support a new bundler"

1. Read `docs/api/extensions.md` "Integrations" and `extensions/vite/src/plugin.js` (most-evolved reference).
2. Write an extension that gives an `integration` (contract 11): `claims` and `plugin`, or `wraps` and `wrap`.
3. Provide: dev/preview server middleware (COOP/COEP), watch-rebuild hook, transform for `.h` files, through the api (`api.serve`, `api.transform`, …).

### "Add a runtime adapter (Deno, Bun, etc.)"

1. Read `core/crossbind/src/assets/js-runtime/core.js` (the contract).
2. Add `<runtime>.js` shim composing the right adapters from `js-runtime/adapters/`.
3. Add the runtime to `core/crossbind/src/state/index.js` target matrix if a new `runtimeEnv` is needed.
4. Update `core/crossbind/src/actions/buildJs.js` rollup options if the bundle format differs.

### "Bump a native library's version"

1. `pnpm run check:native` to see drift.
2. `pnpm run check:native -- --update` to auto-bump `nativeVersion` in every affected `package.json`.
3. `pnpm --filter=@crossbind/extension-<name>* run build` to verify.

### "Fix a build pipeline bug"

1. Reproduce locally with the smallest sample (often `examples/lib-prebuilt-matrix` or `examples/backend-nodejs-wasm`).
2. Adjust `core/crossbind/src/actions/<file>.js` per the codemap above.
3. Validation: `pnpm run ci:linux:build && pnpm run e2e:dev && pnpm run e2e:prod`.

### "Integrate crossbind into my own project"

→ `docs/playbooks/integration/README.md` (decision tree + per-framework playbooks).
