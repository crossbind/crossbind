<!-- GENERATED from docs/api/overrides.md by scripts/build-agent-skill.mjs. Do not edit. -->

# Override mechanisms catalog

> crossbind picks defaults for every build flag, environment variable, path and toolchain. When one does not fit, this page lists the override points in order of preference: **start with the least invasive one that solves your problem**.

## Why "least invasive first"

Each override makes the build differ from the default in a way that is easy to miss. A `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to maintain and to reason about.

Order of preference, from least to most invasive:

1. Don't override — restate the constraint as a target filter.
2. `targetSpecs[].specs.*` for declarative per-target tweaks, runtime env vars included.
3. `crossbind.build.js` hooks (package authors only) for source-acquisition / build-step logic.
4. `~/.crossbind/config.json` for system-wide environment defaults.

## The 16 override points

### Layer 1 — Target filter (narrow the build matrix)

#### 1. `crossbind.config.js` `target.{platform,arch,runtime,buildType,runtimeEnv}`

Restrict which built-in targets build. It changes no default; it skips the targets you do not need.

```js
target: { platform: 'wasm', runtime: 'st' }   // skip android, ios, all mt builds
```

When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).

### Layer 2 — Per-target declarative overrides

#### 2. `targetSpecs[].specs.cmake.compileOptions`

Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.

```js
targetSpecs: [{
    platform: 'ios',
    specs: { cmake: { compileOptions: ['-DMYAPP_NO_LOGGING=1'] } },
}]
```

#### 3. `targetSpecs[].specs.binary.emccFlags`

Append `-s` / `-O` flags to emcc command. Wasm only.

```js
targetSpecs: [{
    platform: 'wasm',
    specs: { binary: { emccFlags: ['-sINITIAL_MEMORY=64MB', '-sJSPI'] } },
}]
```

#### 4. `targetSpecs[].specs.env`

Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](../adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.

```js
targetSpecs: [{
    runtime: 'st',
    specs: {
        env: {
            GDAL_NUM_THREADS: '0',
            DATA_DIR: (state, target) => `${state.config.paths.build}/data`,
            CERT_PATH: '_CROSSBIND_DATA_PATH_/certs/cacert.pem',
        },
    },
}]
```

#### 5. `targetSpecs[].specs.data`

Bundle data files into the `.data` preload.

```js
targetSpecs: [{
    platform: 'wasm',
    specs: { data: { 'share/myapp': 'myapp/data' } },  // copy share/myapp/* → /<datapath>/myapp/data/
}]
```

#### 6. `targetSpecs[].specs.ignoreLibName`

Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.

```js
targetSpecs: [{
    platform: 'wasm',
    specs: { ignoreLibName: ['libtiff_legacy'] },
}]
```

### Layer 3 — `crossbind.config.js` global

#### 7. `functions.isEnabled: (target) => boolean`

Override the default "is this target buildable?" check (default: returns true if the target's output binary already exists). Useful for skipping heavy targets in CI subsets.

```js
functions: {
    isEnabled: (target) => target.runtime === 'st' || process.env.CI_FULL === '1',
}
```

#### 8. `extensions: [...]`, `without` and `overrides`

`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([`extensions.md`](./extensions.md#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.

`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([`override-dependencies.md`](../playbooks/override-dependencies.md)). Both are read in the project being built alone.

#### 9. `paths.cmake`

Point at a custom `CMakeLists.txt` instead of the project default. Rare — crossbind's bundled CMakeLists works for almost every project.

### Layer 4 — `crossbind.build.js` hooks (package authors only)

> These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.

#### 10. `getURL: (version) => string`

Source acquisition: the CLI downloads the tarball at this URL and extracts it.

#### 11. `getBuildParams: (target, depPaths, ext, buildPath) => string[]`

Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.

#### 12. `getExtraLibs: (target) => string[]`

Returns extra libs to add to the link line beyond what `dependencies` already wires up.

#### 13. `env: ((target) => string[]) | string[]`

Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.

```js
env: (target) => [
    'CFLAGS="-fPIC -DSQLITE_ENABLE_FTS5"',
    'LDFLAGS="-Wl,--no-undefined"',
]
```

#### 14. `replaceList: [{regex, replacement, paths}]` or `sourceReplaceList: (target, depPaths) => Array<...>`

Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.

```js
replaceList: [{
    regex: /CPL_CPUID\(1, cpuinfo\);/g,
    replacement: '#ifdef __wasm__\ncpuinfo[0]=0;\n#else\nCPL_CPUID(1, cpuinfo);\n#endif',
    paths: ['port/cpl_cpu_features.cpp'],
}]
```

Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.

`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.

An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([`crossbind-build.md`](./crossbind-build.md)).

#### 15. `beforeRun: (cmakeDir) => Array<{program, parameters}>`

Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).

#### 16. `copyToSource` / `copyToDist: { 'src': ['dest', ...] }`

`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).

```js
copyToDist: { 'assets/cacert.pem': ['ssl/certs/cacert.pem'] }
```

### Layer 5 — System (machine-wide)

#### `~/.crossbind/config.json` — host-wide keys

- **`XCODE_DEVELOPMENT_TEAM`**, default `''`: required for iOS device builds (not the simulator).
- **`ANDROID_KEYSTORE`**, default `''`: this machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([app.md](./app.md#the-upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.
- **`ANDROID_KEY_ALIAS`**, default `''`: the upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.
- **`APPLE_API_KEY`**, default `''`: the `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([app.md](./app.md#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.
- **`APPLE_API_KEY_ID`**, default `''`: the key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.
- **`APPLE_API_ISSUER`**, default `''`: the key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.
- **`RUNNER`**, default `'DOCKER_RUN'`: where toolchain steps run. Env: `CROSSBIND_RUNNER`.
  - `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts.
  - `'LOCAL'` skips Docker and needs every toolchain installed.
  - `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([`remote-runner.md`](./remote-runner.md)).
  - On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone.
  - Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`.
- **`REMOTE_URL_WEB`, `REMOTE_URL_ANDROID`, `REMOTE_URL_LINUX`, `REMOTE_URL_WINDOWS`**, default `''`: under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.
- **`REMOTE_URL`**, default `''`: under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.
- **`DOCKER_REGISTRY_MIRROR`**, default `''`: a registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.
- **`DOCKER_IMAGE_WEB`**, default `''`: the image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.
- **`DOCKER_IMAGE_ANDROID`**, default `''`: the same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.
- **`DOCKER_IMAGE_ANDROID_APP`**, default `''`: the same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.
- **`CROSSBIND_TOOL_RUST_WEB`**, **`_ANDROID`**, **`_LINUX`**, **`_WINDOWS`**, environment only: an image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.

These apply to every crossbind project on the machine. Use sparingly — they don't travel with the project.

`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.

`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.

- A wasm build compiles without it: sccache can cache none of emscripten's compiles.
- crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.
- A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.
- `RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.

## Decision flowchart

```
Want to change something for ALL builds?
└── Probably you don't — reach for targetSpecs with a precise filter instead.

Want to change something for ONE platform / runtime / buildType?
└── targetSpecs[] with the right filter. (Layer 2)

Need an env var passed to the running module?
└── targetSpecs[].specs.env. Use function form if it depends on state. (Layer 2 #4)

Are you wrapping an upstream library that needs source patching?
└── crossbind.build.js replaceList or sourceReplaceList (Layer 4 #14).

Need to set XCODE team or pick a non-Docker runner?
└── ~/.crossbind/config.json (Layer 5).
```

## Anti-patterns

1. **Reaching for `build: async (state)` when `getBuildParams` would do.** Replacing the build runner means you re-implement what crossbind already does. Override flags first.
2. **Using `~/.crossbind/config.json` for project-specific things.** It's machine-wide; CI won't have your overrides. Project-specific config goes in `crossbind.config.js`.
3. **Stacking emccFlags in `targetSpecs` AND in `getBuildParams`.** Confusing. Pick one location.
4. **Editing the extracted upstream source by hand instead of through `replaceList`.** `replaceList` patches are reproducible across version bumps; manual edits aren't.

## See also

- [`build-state.md`](./build-state.md) — `state` and `target` shapes that hooks receive.
- [`crossbind-config.md`](./crossbind-config.md) — full `crossbind.config.js` field reference.
- [`crossbind-build.md`](./crossbind-build.md) — full `crossbind.build.js` hook reference.
- [`troubleshooting.md`](./troubleshooting.md) — common errors that map to one of these overrides.
- [`performance.md`](./performance.md) — which Emscripten/CMake defaults are safe to override.
- ADR-0003 — function-typed env values.
