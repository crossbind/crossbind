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
│   └── embind-rust/                  ← Rust producer crate + per-host adapters (see the guide's Rust page)
├── tooling/                          ← dev-time helpers, not part of a consumer build
│   ├── create-app/                   ← create-crossbind scaffolder (templates built from examples/)
│   ├── docker/                       ← pinned build image
│   ├── bridge-tools/                 ← the image's SWIG as WebAssembly + em++'s headers: macOS and iOS bridges on a Mac without Docker
│   ├── cloud-contracts/              ← public API, MCP, account and privacy contracts
│   ├── playground/                   ← shared compiler, native template and package assembly
│   ├── signing-kit/                  ← browser signing kit, Android shell and shared app formats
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
├── examples/                         ← reference integrations and create-crossbind template sources
├── e2e/                              ← internal test benches + conformance kit
├── benchmarks/compare/               ← the studies behind the site's comparison pages, one command each, and their results
├── agents/                           ← one portable skill, generated references, contributor context
├── app/                              ← the crossbind app (@crossbind/app, private): Learn and the Playground, and an account's previews
├── landing/                          ← crossbind.dev site (guide, reference, agent, extensions, examples, changelog)
└── scripts/site/                     ← site build helpers: release+catalog+demos prepare step, ports catalog, live example demos, link/redirect check
```

## "What options does the runtime / config accept?" → the reference

Every consumer-facing field, every default, every constraint lives on a page of the [reference](https://crossbind.dev/reference/cli/), whose data is in [`landing/src/reference/pages/`](../landing/src/reference/pages/), one folder per group; how to do a task is a page of the [guide](https://crossbind.dev/guide/), in [`landing/src/guide/pages/`](../landing/src/guide/pages/). The site serves each page in every language and as Markdown at its address plus `.md`, and the skill carries that Markdown.

- [CLI](https://crossbind.dev/reference/cli/) (`cli/`) — every command and its options.
- [Config files](https://crossbind.dev/reference/config/crossbind-config/) (`config/`) — `crossbind.config.js`, target selection and extension options. Library recipes live in the library descriptor.
- [Extension options](https://crossbind.dev/reference/extension-options/cpp/) (`extension-options/`) — `cpp()`, `rust()` and `cargo()`, `conan()`, `crossbind()` in each tool.
- [App settings](https://crossbind.dev/reference/app/window/) (`app/`) — every `app({ … })` key, the installers, updates and stores.
- [JavaScript API](https://crossbind.dev/reference/js/init-native/) (`js/`) — `initNative(opts)`, the Module, TypeScript, `crossbind/app`.
- [Bindings](https://crossbind.dev/reference/bindings/cpp/) (`bindings/`) — what C++ and Rust types become, SWIG directives.
- [Extension API](https://crossbind.dev/reference/extension-api/descriptor/) (`extension-api/`) — the contract of an extension.

Additional playbook:

- [`playbooks/code-review.md`](./playbooks/code-review.md) — review checklist for package + fix/feature PRs.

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
| Wasm linking + JS loader gen | `src/build/output.js`, `extensions/wasm/link.js` |
| Node-API addon link (`.node`) + CommonJS loader | `extensions/node-addon/index.js` |
| The app host (ADR-0020): the extension with a `host` role that `extensions` lists, whose role crossbind loads after loading the project; what the role gives (`crossbind app`'s commands, an app's build and page, its licenses, the preview); the one module its code takes crossbind's internals from | `src/utils/appProject.js`, `extensions/app/src/host.js`, `extensions/app/src/crossbind.js` |
| App host link: bridges against Hermes' JSI, host bytecode, page runtime; a macOS `.app` signed ad hoc or with a Developer ID, a Linux directory, a signed Windows directory, or what each iOS SDK or Android ABI brings to the Xcode or Gradle project | `extensions/app/src/actions/buildApp.js` |
| How an output reaches a packager | `src/publish/packagers.js` |
| crossbind's own installers, which use the api alone: `dmg` (hdiutil), `deb` (dpkg-deb in the linux image), `tar-gz`, `nsis` (NSIS in the windows image, from its `installer.nsi`), `zip` and `msix` (an MSIX package written in Node, signed with jsign in the windows image) and `snap` (mksquashfs in the linux image, on the GNOME runtime snap) | `extensions/dmg/`, `extensions/deb/`, `extensions/tar-gz/`, `extensions/nsis/`, `extensions/zip/`, `extensions/msix/`, `extensions/snap/` |
| macOS app signing: the Developer ID and App Store Connect API key the environment names, notarization with notarytool and the stapled ticket | `extensions/app/src/actions/appleSigning.js` |
| Windows app signing: the jsign key the environment names, passed into the windows image by name, which signs the app, its setup program and its uninstaller (`extensions/windows/jsign.sh`) | `extensions/windows/signing.js` |
| Desktop app updates: the Ed25519 key pair of `crossbind key create updater`, and the signed manifest and file the build writes beside an app with `CROSSBIND_UPDATER_PRIVATE_KEY`, which the updater extension's native code checks with Monocypher | `extensions/updater/src/update.js` |
| Page updates of a store's app: the signed list and files `crossbind updater build` writes, their upload to a Cloudflare R2 bucket by `crossbind updater upload`, and the native code that installs one, shows it and takes it back when its page never says it is ready | `extensions/updater/src/pageUpdate.js`, `pageUpload.js`, `extensions/updater/native/pages.cpp`, `page_keeper.cpp`, `page_rules.cpp` |
| iOS app: the Xcode project written anew from each SDK's part (archives and their link line, Hermes' slice, the app's files) | `extensions/app/src/actions/xcodeProject.js` |
| An iOS app built for the Simulator and opened there, for `crossbind app dev` and `crossbind app open` | `extensions/app/src/actions/iosSimulator.js` |
| An iOS app built for an iPhone or iPad, signed by Xcode for the app's team, installed and opened on it through devicectl, and the Mac's address it reaches the dev server at, on its cable or the local network, for `crossbind app dev` and `crossbind app open` | `extensions/app/src/actions/iosDevice.js` |
| Android app: the Gradle project written anew from `extensions/app/android` and each ABI's part (the host and the libraries it loads, the app's files) | `extensions/app/src/actions/gradleProject.js` |
| An Android app's debug APK opened on the attached device through the machine's adb, its log relayed, for `crossbind app dev` and `crossbind app open` | `extensions/app/src/actions/androidDevice.js`; adb itself, shared with Godot's: `extensions/android/device.js` |
| `crossbind godot open`: the last build's APK opened on the attached phone or headset, with its log and a Quest's frame rate | `extensions/godot/src/open.js` |
| `crossbind godot dev`: a debug game on the attached phone or headset that takes the project's edits as it runs, over Godot's own remote file system and debugger | `extensions/godot/src/dev.js`, `extensions/godot/src/dev/` |
| `crossbind godot preview`: a game without C++ as a web build for crossbind cloud, whose page hands it to the engine an app carries | `extensions/godot/src/preview.js`, `extensions/godot/src/preview.html` |
| Godot's engine in an Android app, `@crossbind/extension-godot/app`: the project it starts with, its activity and the report of a game's end | `extensions/godot/app.js`, `extensions/godot/app/` |
| A Godot game's APK or app bundle, and the key that signs its release | `extensions/godot/src/facts.js`, `extensions/godot/src/androidSigner.js` |
| `quest()`: an app's window on Meta Quest, and the permissions Meta's store refuses, through the Android part's `window` and `prohibitedPermissions` | `extensions/quest/index.js`, `extensions/app/src/utils/appExtensions.js`, `extensions/app/src/actions/gradleProject.js` |
| The hybrid app, a window that enters VR in a private activity of its own, and Lab's light grid on it | `extensions/openxr/android/`, `extensions/openxr/native/bridge.cpp`, `app/src/lightGridScene.js`, `app/e2e/hybrid-android.mjs` |
| Static panels in a VR scene, drawn by the headset or in the scene | `extensions/xr/layers.js`, `extensions/xr/layers-web.js`, `extensions/openxr/native/session.cpp` |
| `crossbind openxr simulator`: a Godot project in Meta XR Simulator on a Mac, and `--replay` of a recording as a test | `extensions/openxr/godot/simulator.js`, `extensions/openxr/godot/replay.js`, `extensions/godot/src/imported.js` |
| Gradle in the android-app image with no network: the release APK, and the bundle signed with the upload key the environment names; the debug APKs of a development session in one container | `extensions/app/src/actions/androidGradle.js` |
| `crossbind app open`: the app the last build made, built for the Simulator, for an iPhone or iPad or as a debuggable APK and opened on its own page with no server, its console in the terminal; and the e2e runs' way to it, which hands them the app's id, the device and the built app | `extensions/app/src/product/open.js`, `extensions/app/src/actions/openOnPhone.js` |
| The bridges a native binary binds: own headers, headers bound whole, imported headers | `src/actions/nativeBridges.js` |
| Node import hooks: the native imports of an app without a bundler (`dist/node/<format>.register.mjs`) | `src/actions/createImportedBridges.js`, `src/actions/writeRuntimeEntry.js`, `src/assets/node-import-hooks.mjs` |
| `crossbind/node/dev`: build this machine's Node binary when its native inputs changed, then load those hooks | `src/node/dev.mjs`, `src/utils/nodeDevBuild.js` |
| App page entry `@crossbind/extension-app/page`, shared host functions in `@crossbind/core-app-page`, and the served page | `extensions/app/js/app.js`, `core/app-page/index.js`, `extensions/app/js/served-page.js`, `extensions/app/src/actions/buildApp.js` |
| Archives of a final link and what stays whole (wasm and addon) | `src/actions/getLinkInputs.js` |
| WASI command and HTTP component link (single .wasm) | `extensions/wasi-cli/component.js`, `extensions/wasi-http/http.js` |
| Rust crate build (`rust({ crate })`) | `extensions/rust/src/buildCargo.js` |
| Install and attach the packages of package sources, as `conan({ … })` declares them, when a build starts | `src/actions/preparePackageSources.js` |
| Command package provenance, SBOM, notices and license | `src/actions/commandLicense.js` |
| License/SBOM row collection (`crossbind licenses`) | `src/actions/licenses.js` |
| Rollup config for runtime adapters | `extensions/wasm/link.js` |
| iOS archives and React Native link lists | `src/config/library.js`, `extensions/react-native/src/modules.js` |
| CMake parameter generation | `src/actions/getCmakeParameters.js` |
| Docker / Xcode shell-out | `src/actions/run.js` |
| `crossbind remote` start/delete and the deploy folders `remote init` writes | `src/run/extensionCommands.js`, `src/actions/runnerCommands.js`, `extensions/remote/src/commands.js` |
| Tool images a build pins beside the platform images (Rust's): their pins, their mounts and the list a runner holds | `src/utils/toolImages.js`, `src/utils/buildTools.js`, `extensions/rust/src/rustTool.js` |
| `crossbind login`, `logout`, `usage`; the cloud address and the sign-in kept in `~/.crossbind/credentials.json`, shared with app previews and `RUNNER=cloud` | `core/account/index.js`, `core/account/credentials.js` |
| Remote runner server (`/v1` protocol), its blob store and the file sync it shares with the client | `extensions/remote/server/{server,blobs,files}.js` |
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
| Extension commands | `src/config/commands.js` |
| `crossbind add`: an extension's package installed and listed in crossbind.config.js | `src/actions/addExtension.js`, `src/utils/configWriter.js` |
| `crossbind upload` and `crossbind release` | `src/publish/commands.js`, `src/publish/distribution.js` |
| Product and store selection | `src/publish/plan.js` |
| Project and app facts for native parts | `extensions/app/src/actions/appContext.js` |
| crossbind's own publishers, which use the api alone: Google Play, App Store Connect with App Review, for iOS and macOS, the Microsoft Store through Partner Center's submission API, the Snap Store, the Meta Horizon Store through Meta's own program, GitHub Releases, each store's `guide` for `crossbind store`, and the listings, images and questions the stores share | `extensions/google-play/`, `extensions/app-store/`, `extensions/microsoft-store/`, `extensions/snap-store/`, `extensions/meta-horizon-store/`, `extensions/github/`, `core/store-kit/`, `src/publish/commands.js` |
| xcodebuild with its log, the fix of a failure's cause, and the teams Xcode is signed in to | `extensions/app/src/actions/xcodebuild.js` |

### Project configuration

| Concept | File |
|---------|------|
| Merge `crossbind.config.*` + defaults | `src/config/loadConfig.js` |
| Load a project and connect its language services | `src/config/project.js` |
| Per-target flags, data and environment | `src/config/settings.js` |
| Compute dependency paths for each target | `src/config/dependencyPaths.js` |
| Default ext lists, paths.\*, dependency graph | `src/config/loadConfig.js` |
| Staged packages of package sources joining the dependencies | `src/config/attachPackageSources.js`, `src/config/refreshPackageSources.js` |

### Runtime (JS) layer

| Concept | File |
|---------|------|
| Shared core (createInitCrossbind, mergeDeep, locateFile, …) | `src/runtime/core.js` |
| Browser shim (composes URL path + browser FS + worker) | `src/runtime/browser.js` |
| Node shim (composes fs path + node FS) | `src/runtime/node.js` |
| Edge shim (Cloudflare Workers, etc.) | `src/runtime/edge.js` |
| URL-style locateFile | `src/runtime/adapters/path-url.js` |
| FS path locateFile (factory) | `src/runtime/adapters/path-fs.js` |
| Browser FS (OPFS, autoMount) | `src/runtime/adapters/fs-browser.js` |
| Node FS helpers | `src/runtime/adapters/fs-node.js` |
| Comlink + Embind worker bridge | `src/runtime/adapters/worker-comlink.js` |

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
| iOS app toolchain | `extensions/app/cpp/ios.toolchain.cmake` |

### Packaging

| Concept | File |
|---------|------|
| React Native pod and per-machine link list | `extensions/react-native/react-native-crossbind.podspec`, `extensions/react-native/src/modules.js` |

### Utilities

| Concept | File |
|---------|------|
| Structured logger (TTY-aware, colored) | `src/utils/logger.js` |
| Filesystem helpers | `src/kit/index.js` (`crossbind/kit`), `src/utils/{getParentPath,getAbsolutePath}.js` |
| JSON I/O | `src/utils/{loadJson,writeJson}.js` |
| JS module loading | `src/utils/loadJs.js` |
| Content-hash for cache keys | `src/utils/hash.js` |
| Docker image pull (digest-pinned) | `src/utils/pullDockerImage.js` |
| Canonical toolchain digest table (platform images; Rust's tool images in `extensions/rust/src/`) | `src/assets/toolchain-digests.json` |
| Download + extract sources | `src/kit/download.js` |
| Machine settings and their storage | `src/publish/settings.js`, `src/utils/systemConfig.js` |
| Target inventory single source (TARGETS, targetPathOf) | `src/utils/targets.js` |
| wasi toolchain flags + sdk resolution | `extensions/wasi/index.js` |
| wasi:http/service runtime: handler export, wit-bindgen bindings, `crossbind/http.h` | `../../extensions/wasi-http/http.js`, `../../extensions/wasi-http/http/` |
| Standalone commands and data | `extensions/wasi-cli/component.js`, `extensions/executable/index.js` |
| K4 provenance block derivation | `src/utils/provenance.js` |
| Family manifest resolution (license/provenance identity) | `src/utils/familyManifest.js` |
| NOTICE/SBOM formatting + derived license expression | `src/utils/licenseReport.js` |
| crossbind target → cargo triple | `extensions/rust/src/cargoTarget.js` |
| Rust bridge generation (crate surface parsing, dts) | `extensions/rust/src/rustBridgeGen.js` |
| `cargo:` specifiers, import markers, app-source scan for module imports | `extensions/rust/src/cargoImport.js` |
| `crossbind.cargo.lock`: the app's crate versions, followed before cargo resolves and recorded after a build | `extensions/rust/src/cargoLock.js` |
| Flags every wasm archive shares (exceptions, SIMD, threads, memory64) | `extensions/wasm/index.js` |
| The android image's NDK and the API level every Android archive is built against | `src/utils/androidToolchain.js` |
| The Xcode and the deployment target every iOS archive is built with | `src/utils/iosToolchain.js` |
| The linux image's clang wrappers, CMake toolchain files and flags every Linux archive is built with | `extensions/linux/index.js`, `extensions/linuxmusl/index.js` |
| The clang and the macOS every macOS archive is built for, and the host package prefixes it ignores | `src/utils/darwinToolchain.js` |
| The windows image's llvm-mingw and CMake toolchain files every Windows archive is built with | `extensions/windows/index.js` |
| What crossbind builds a target's own archives with, as the plain data a package source builds its packages to match | `src/utils/targetToolchain.js` |
| A project's package sources: crossbind's own, which `crossbind` has as dependencies, and those `extensions` lists; the project's `packages` through each source's `check`; the import schemes | `src/utils/packageSources.js` |
| A source's specifiers, as `conan:<package>/<header>`, and staged header resolution | `src/utils/packageSourceImport.js` |
| A source's install per target: stamps, the lock, `<name>.lock`, and the source's `inputs` | `src/utils/packageSourceInstall.js` |
| What a source's steps get of crossbind: `run`, the work directory, the store and the log | `src/utils/packageSourceApi.js` |
| What a source reports → checked, staged prebuilt packages and manifest | `src/utils/packageSourceStage.js` |
| Every run of a source's tool (allowlisted env, a work directory per run, store and docker mounts) | `src/utils/runPackageSource.js` |
| Conan as a package source: `conan({ … })`, the host and build profiles, `conan install`, its graph and `conan.lock` | `extensions/conan/` |
| Languages: those crossbind's own extensions give, the services their code takes, and a tool run for a target | `src/utils/languages.js`, `src/utils/languageRoles.js`, `src/utils/languageApi.js`, `src/utils/runTool.js`; C and C++'s in `extensions/cpp/`, what the project and each library give it in `src/settings.js`; Rust's in `extensions/rust/` |
| Platform machines, pinned images and compiler identity | `src/config/platforms.js`, `extensions/<platform>/index.js` |
| Reused containers and workspace ownership | `extensions/docker-exec/index.js` |
| Where a step runs: `RUNNER`/`CROSSBIND_RUNNER`, an address and token per remote machine | `src/run/{runner,step}.js`, `extensions/{docker,docker-exec,remote,cloud}/index.js` |
| What a remote step sends and gets back (roots, files that stay behind) | `src/utils/remoteRunner.js` |
| One remote step's client process (upload, streamed exec, write-back) | `extensions/remote/src/remoteClient.js` |
| embind-rs, the crate Rust's bridges link, as `@crossbind/extension-rust` carries it in `crate/` | `extensions/rust/src/resolveEmbindRust.js` |
| @crossbind/core-embind-napi resolution | `extensions/node-addon/index.js` |
| The app host's folder, the one `app()` lists, with the embind runtime and `crossbind/app` it carries | `extensions/app/src/utils/resolveAppHost.js` |
| Hermes for apps: React Native's pinned release for macOS and iOS in `~/.crossbind/cache/hermes`, and the pins of the Android and source releases the android-app and linux images carry | `extensions/app/src/utils/hermes.js` |
| Property lists: XML for an Info.plist, the text form for a project.pbxproj | `extensions/app/src/utils/plist.js` |
| App options: the name an app shows and its desktop window from `crossbind.config.js`, as the header a desktop host compiles; its URL schemes with their owners, the app's and its extensions'; and the options of the host's own extensions, as the instance's where it keeps one, from their calls | `src/utils/appOptions.js` |
| App icon: each platform's icon files from the PNG `app({ icon })` names | `extensions/app/src/utils/appIcon.js` |
| WASI command starter, data mounts and guest environment | `extensions/wasi-cli/start.mjs` |
| App-owned WASI command on npm | `e2e/cli-wasi/bin/e2e-cli-wasi.mjs` |

## Integrations (`extensions/`)

`crossbind()` (`core/crossbind/src/integration/crossbind.js`) hands a tool the plugin of the integration that claims the
tool's first use, or wraps its config; the core names no tool. Each is an extension's `integration` (contract 11), on the
api `src/integration/api.js` gives through `src/integration/apiHandle.js`. An import is read from the libraries of its
target's platform: the page's, or one the integration's `platforms` names.

| Extension | Entry | What it does |
|--------|-------|--------------|
| `extensions/rollup` | `src/pagePlugin.js` | Rollup and Rolldown: transform for `.h`, watch native paths, link and emit the glue on `generateBundle`; Vite's plugin runs it inside |
| `extensions/vite` | `src/pagePlugin.js`, `src/pageTool.js` | Vite page builds, dev server address, isolation headers and HMR |
| `extensions/webpack` | `src/pagePlugin.js`, `src/loader.cjs` | Webpack/Rspack: the loader's rule, request rewrites, dev-server middleware + COOP/COEP |
| `extensions/rsbuild` | `src/pagePlugin.js` | Rsbuild: claims its `apply` and `setup`, runs webpack's plugin on each web environment's Rspack, gives Rsbuild's server the glue's middleware (`server.setup`), COOP/COEP and a reload after a native change |
| `extensions/esbuild` | `src/pagePlugin.js` | esbuild and Bun: `setup(build)`'s `onResolve`/`onLoad` for headers, `cargo:` and package headers, `prepare` on start, the link and the glue beside the output on end |
| `extensions/next` | `src/wrap.js`, `src/loader.cjs` | `crossbind(nextConfig)`: Turbopack's rules and aliases, webpack's rule and request rewrites, under `next dev` the glue through a rewrite to crossbind's own server, the release link after `next build` compiles |
| `extensions/metro` | `src/wrap.js`, `src/transformer.cjs` | `crossbind(config)` around Metro's: resolver, transformer (in Metro's workers, through the api's `workerModule`), Expo web's dev middleware and the glue of its export, from Expo's serializer |
| `extensions/react-native` | `crossbind.extension.js`, `src/expo.cjs`, `script/build_{android,ios,js}.js`, `cpp/CMakeLists.txt` | RN integration: Gradle CMake hook, podspec hook, and what `"plugins": ["crossbind"]` changes in an Expo app's native projects |
| `extensions/react-native-ios` | `ios/` | The iOS pod of the JSI module, no extension of its own |

## Library packages (`extensions/<name>/`)

Each library family has a shared descriptor and a package per platform.

| File | Purpose |
|------|---------|
| `extensions/<name>/base/index.js` | Library recipe, dependencies, platform package names and target settings |
| `extensions/<name>/base/package.json` | Entry point, native version, source and license metadata |
| `extensions/<name>/<platform>/package.json` | Build script and workspace dependencies on the base and matching native packages |
| `<platform>/dist/prebuilt/<target>/` | Generated headers and archives, including separate iOS device and simulator targets |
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
| `examples/web-threejs-vr` | Ripple, the Three.js WebXR template with JavaScript and React scenes |
| `examples/app-openxr` | Signal lights, the Android and Windows OpenXR app with optional hand tracking and passthrough |
| `examples/godot-openxr` | Pulse, the Godot OpenXR scene with a C++ GDExtension and Android, Linux and Windows exports |
| `examples/godot-time-freeze` | Time Freeze Lab, a Quest 3 game: Jolt Physics from ConanCenter in a GDExtension, on threads of its own |
| `examples/backend-nodejs-wasm` | Node.js consumer |
| `examples/backend-nodejs-native` | Node.js app that builds its own addon (`-p host -e node`, `build:desktop` for every desktop platform) |
| `examples/backend-nodejs-standalone` | Node.js app on the Node-API addons `@crossbind/example-lib-prebuilt-matrix` ships (`/node/napi`), nothing to build |
| `examples/desktop-electron` | Electron app with its own addon in the main process, packaged with electron-builder (`dist/` stays outside the asar archive) |
| `examples/desktop-app` | macOS, Linux, Windows, iOS and Android app on crossbind's own host (`output: 'app'`): Vite page in the system webview, the C++ in Hermes; the `Desktop App` template; builds in the macOS and Linux CI jobs |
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
| `dependencies/changed-units.mjs` | Derive the changed native families, the target groups their files reach and the toolchain mode (rebuild the images or check the pinned ones) from a PR diff |
| `dependencies/validate-dependency-update.mjs` | Changed-file boundary plus native target/toolchain build gates |
| `dependencies/target-groups.mjs` | The target groups, one per architecture or Wasm runtime, each a job of its own: the packages it builds and the options that build its part of them |
| `dependencies/native-plan.mjs`, `dependencies/validate-native-family.mjs` | Build each package the changed native families need once per target group, then pack the families' targets; the bot builds every target whole for its one family |
| `dependencies/library-archives.mjs` | Pack the libraries a target group built with their content keys, and put a pack back, so that a build compiles only the libraries that changed |
| `ci/trusted-artifact.mjs` | Find the newest artifact a run on main left, or an earlier push of the same pull request |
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
| `build-linux.yml` | Web, desktop and Node examples build and run in parallel with the zlib build, publish hygiene and WASI/native probes |
| `build-macos.yml` | `pnpm run ci:macos:build` (iOS samples + zlib-ios) |
| `build-windows.yml` | Wasm, Android and zlib builds in separate Windows Docker Desktop jobs |
| `test-conan-node-addons.yml` | Builds the Conan addon for each platform and architecture in a job of its own, then loads them on Linux and Windows runners |
| `test-android-sample.yml` | RN-cli Android E2E |
| `test-ios-sample.yml` | RN-cli iOS E2E, its bridges made with bridge-tools |
| `build-bridge-tools.yml` | Called by the workflows with macOS legs: builds `tooling/bridge-tools` in the web image, or takes it from the cache, and hands it over as an artifact |
| `test-bridge-tools.yml` | Builds `tooling/bridge-tools` and checks on macOS that it makes the web image's bridges and macro tables for `e2e/conformance` |
| `check-crossbind-release.yml` | PR/push train tests, actionlint, publish hygiene and installed `crossbind` tarball smoke |
| `check-port-links.yml` | Links the published C++ ports (gdal, proj, geos) with the pinned image and calls them from Node (`scripts/check-port-links.mjs`); on toolchain-pin and port changes, weekly, and on demand |
| `release-crossbind.yml` | Manual Linux/macOS package train; protected OIDC publish after the all-artifacts barrier; exact `crossbind` GitHub Release |
| `dependency-watch.yml` | Daily read-only discovery, bounded candidate matrix and manual-finding issue lifecycle |
| `dependency-update-candidate.yml` | Per-candidate Linux/macOS validation and short-lived GitHub App draft-PR creation |
| `validate-dependency-pr.yml`, `validate-native-group.yml` | Validate each toolchain image and each native target group a pull request reaches in a job of its own, from the libraries main built and those the pull request's earlier push did; a job that builds WASI programs runs their checks |
| `build-libraries.yml` | On main pushes that change a library, the toolchain or the platform code and npm packages in a library's stamp, and weekly: builds every library for each target group and keeps them, with the compiler cache, for the pull requests' jobs. A release reads neither |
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

1. Read [Integrations](https://crossbind.dev/reference/extension-api/languages/#integrations) and `extensions/vite/src/pagePlugin.js` (most-evolved reference).
2. Write an extension that gives an `integration` (contract 11): `claims` and `plugin`, or `wraps` and `wrap`.
3. Provide: dev/preview server middleware (COOP/COEP), watch-rebuild hook, transform for `.h` files, through the api (`api.serve`, `api.transform`, …).

### "Add a runtime adapter (Deno, Bun, etc.)"

1. Read `core/crossbind/src/runtime/core.js` (the contract).
2. Add `<runtime>.js` shim composing the right adapters from `runtime/adapters/`.
3. Declare supported targets in the platform or output extension. `core/crossbind/src/config/targets.js` combines them.
4. Update `extensions/wasm/link.js` rollup options if the bundle format differs.

### "Bump a native library's version"

1. `pnpm run check:native` to see drift.
2. `pnpm run check:native -- --update` to auto-bump `nativeVersion` in every affected `package.json`.
3. `pnpm --filter=@crossbind/extension-<name>* run build` to verify.

### "Fix a build pipeline bug"

1. Reproduce locally with the smallest sample (often `examples/lib-prebuilt-matrix` or `examples/backend-nodejs-wasm`).
2. Adjust `core/crossbind/src/actions/<file>.js` per the codemap above.
3. Validation: `pnpm run ci:linux:build && pnpm run e2e:dev && pnpm run e2e:prod`.

### "Integrate crossbind into my own project"

→ [Integrations](https://crossbind.dev/guide/integrations/) (a page for each tool and runtime).
