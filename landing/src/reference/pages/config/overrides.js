import TOOLCHAIN from '../../../../../core/crossbind/src/assets/toolchain-digests.json' with { type: 'json' };

export default {
    slug: 'config/overrides',
    title: 'Override points',
    description: 'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.',
    lede: 'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.',
    blocks: [
        {
            type: 'h2',
            id: 'layer-1-target-filter-narrow-the-build-matrix',
            text: 'Layer 1: Target filter (narrow the build matrix)',
        },
        {
            type: 'h3',
            id: '1-crossbind-config-js-target-platform-arch-runtime-buildtype-runtimeenv',
            text: '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
        },
        {
            type: 'p',
            text: 'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: 'target: { platform: \'wasm\', runtime: \'st\' }   // skip android, ios, all mt builds',
        },
        {
            type: 'p',
            text: 'When to reach for this **first**: shipping faster (don\'t build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).',
        },

        {
            type: 'h2',
            id: 'layer-2-per-target-declarative-overrides',
            text: 'Layer 2: Per-target declarative overrides',
        },
        {
            type: 'h3',
            id: '2-targetspecs-specs-cmake-compileoptions',
            text: '2. targetSpecs[].specs.cmake.compileOptions',
        },
        {
            type: 'p',
            text: 'Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe\'s `getBuildParams` (#11); an array under `specs.cmake` is rejected.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `targetSpecs: [{
    platform: 'ios',
    specs: { cmake: { compileOptions: ['-DMYAPP_NO_LOGGING=1'] } },
}]`,
        },
        {
            type: 'h3',
            id: '3-targetspecs-specs-binary-emccflags',
            text: '3. targetSpecs[].specs.binary.emccFlags',
        },
        { type: 'p', text: 'Append `-s` / `-O` flags to emcc command. Wasm only.' },
        {
            type: 'code',
            file: 'JavaScript',
            code: `targetSpecs: [{
    platform: 'wasm',
    specs: { binary: { emccFlags: ['-sINITIAL_MEMORY=64MB', '-sJSPI'] } },
}]`,
        },
        { type: 'h3', id: '4-targetspecs-specs-env', text: '4. targetSpecs[].specs.env' },
        {
            type: 'p',
            text: 'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `targetSpecs: [{
    runtime: 'st',
    specs: {
        env: {
            GDAL_NUM_THREADS: '0',
            DATA_DIR: (state, target) => \`\${state.config.paths.build}/data\`,
            CERT_PATH: '_CROSSBIND_DATA_PATH_/certs/cacert.pem',
        },
    },
}]`,
        },
        { type: 'h3', id: '5-targetspecs-specs-data', text: '5. targetSpecs[].specs.data' },
        { type: 'p', text: 'Bundle data files into the `.data` preload.' },
        {
            type: 'code',
            file: 'JavaScript',
            code: `targetSpecs: [{
    platform: 'wasm',
    specs: { data: { 'share/myapp': 'myapp/data' } },  // copy share/myapp/* → /<datapath>/myapp/data/
}]`,
        },
        { type: 'h3', id: '6-targetspecs-specs-ignorelibname', text: '6. targetSpecs[].specs.ignoreLibName' },
        {
            type: 'p',
            text: 'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `targetSpecs: [{
    platform: 'wasm',
    specs: { ignoreLibName: ['libtiff_legacy'] },
}]`,
        },

        { type: 'h2', id: 'layer-3-crossbind-config-js-global', text: 'Layer 3: crossbind.config.js global' },
        {
            type: 'h3',
            id: '7-functions-isenabled-target-boolean',
            text: '7. functions.isEnabled: (target) => boolean',
        },
        {
            type: 'p',
            text: 'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `functions: {
    isEnabled: (target) => target.runtime === 'st' || process.env.CI_FULL === '1',
}`,
        },
        {
            type: 'h3',
            id: '8-extensions-without-and-overrides',
            text: '8. extensions: [...], without and overrides',
        },
        {
            type: 'p',
            text: '`extensions` lists what the project builds with: libraries, package sources, languages and an app\'s extensions, each called with its options, as `gdal({ features: [\'jpeg2000\'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library\'s platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `\'mt\'` auto-promotes you to `mt`.',
        },
        {
            type: 'p',
            text: '`without: [\'lerc\']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.',
        },
        { type: 'h3', id: '9-paths-cmake', text: '9. paths.cmake' },
        {
            type: 'p',
            text: 'Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind\'s bundled CMakeLists works for almost every project.',
        },

        {
            type: 'h2',
            id: 'layer-4-crossbind-build-js-hooks-package-authors-only',
            text: 'Layer 4: crossbind.build.js hooks (package authors only)',
        },
        {
            type: 'callout',
            tone: 'note',
            text: 'These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don\'t write `crossbind.build.js`.',
        },
        { type: 'h3', id: '10-geturl-version-string', text: '10. getURL: (version) => string' },
        { type: 'p', text: 'Source acquisition: the CLI downloads the tarball at this URL and extracts it.' },
        {
            type: 'h3',
            id: '11-getbuildparams-target-deppaths-ext-buildpath-string',
            text: '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
        },
        {
            type: 'p',
            text: 'Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: \'configure\'`). Receives the current `target`, this target\'s dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`\'so\'` on Android, `\'a\'` elsewhere) and the target\'s build directory.',
        },
        { type: 'h3', id: '12-getextralibs-target-string', text: '12. getExtraLibs: (target) => string[]' },
        {
            type: 'p',
            text: 'Returns extra libs to add to the link line beyond what `dependencies` already wires up.',
        },
        { type: 'h3', id: '13-env-target-string-string', text: '13. env: ((target) => string[]) | string[]' },
        {
            type: 'p',
            text: 'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `env: (target) => [
    'CFLAGS="-fPIC -DSQLITE_ENABLE_FTS5"',
    'LDFLAGS="-Wl,--no-undefined"',
]`,
        },
        {
            type: 'h3',
            id: '14-replacelist-regex-replacement-paths-or-sourcereplacelist-target-deppaths-array',
            text: '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>',
        },
        {
            type: 'p',
            text: 'Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn\'t compile for your target.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `replaceList: [{
    regex: /CPL_CPUID\\(1, cpuinfo\\);/g,
    replacement: '#ifdef __wasm__\\ncpuinfo[0]=0;\\n#else\\nCPL_CPUID(1, cpuinfo);\\n#endif',
    paths: ['port/cpl_cpu_features.cpp'],
}]`,
        },
        {
            type: 'p',
            text: 'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.',
        },
        {
            type: 'p',
            text: '`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target\'s copy of the source.',
        },
        {
            type: 'p',
            text: 'An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL(\'./patches/fix.patch\', import.meta.url), advisories: [\'CVE-…\'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).',
        },
        {
            type: 'h3',
            id: '15-beforerun-cmakedir-array-program-parameters',
            text: '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
        },
        {
            type: 'p',
            text: 'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).',
        },
        {
            type: 'h3',
            id: '16-copytosource-copytodist-src-dest',
            text: '16. copyToSource / copyToDist: { \'src\': [\'dest\', ...] }',
        },
        {
            type: 'p',
            text: '`copyToSource` injects files into the build dir before configure (gdal\'s empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl\'s cacert.pem).',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: 'copyToDist: { \'assets/cacert.pem\': [\'ssl/certs/cacert.pem\'] }',
        },

        { type: 'h2', id: 'layer-5-system-machine-wide', text: 'Layer 5: System (machine-wide)' },
        {
            type: 'h3',
            id: 'crossbind-config-json-host-wide-keys',
            text: '~/.crossbind/config.json: host-wide keys',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`XCODE_DEVELOPMENT_TEAM`',
                    text: 'Required for iOS device builds (not the simulator).',
                    default: '`\'\'`',
                },
                {
                    name: '`ANDROID_KEYSTORE`',
                    text: 'This machine\'s upload key, which signs an Android app\'s release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.',
                    default: '`\'\'`',
                },
                {
                    name: '`ANDROID_KEY_ALIAS`',
                    text: 'The upload key\'s alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.',
                    default: '`\'\'`',
                },
                {
                    name: '`APPLE_API_KEY`',
                    text: 'The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode\'s account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key\'s own text. Env: `CROSSBIND_APPLE_API_KEY`.',
                    default: '`\'\'`',
                },
                {
                    name: '`APPLE_API_KEY_ID`',
                    text: 'The key\'s ID, which the file\'s name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.',
                    default: '`\'\'`',
                },
                {
                    name: '`APPLE_API_ISSUER`',
                    text: 'The key\'s issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.',
                    default: '`\'\'`',
                },
                {
                    name: '`RUNNER`',
                    text: 'Where toolchain steps run. `\'DOCKER_EXEC\'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `\'LOCAL\'` skips Docker and needs every toolchain installed. `\'REMOTE\'` sends each image\'s steps to that image\'s runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android\'s under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker\'s VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.',
                    default: '`\'DOCKER_RUN\'`',
                },
                {
                    name: '`REMOTE_URL_WEB`, `REMOTE_URL_ANDROID`, `REMOTE_URL_LINUX`, `REMOTE_URL_WINDOWS`',
                    text: 'Under `RUNNER=REMOTE`, the address of that image\'s runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
                    default: '`\'\'`',
                },
                {
                    name: '`REMOTE_URL`',
                    text: 'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.',
                    default: '`\'\'`',
                },
                {
                    name: '`DOCKER_REGISTRY_MIRROR`',
                    text: 'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.',
                    default: '`\'\'`',
                },
                {
                    name: '`DOCKER_IMAGE_WEB`',
                    text: 'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.',
                    default: '`\'\'`',
                },
                {
                    name: '`DOCKER_IMAGE_ANDROID`',
                    text: 'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.',
                    default: '`\'\'`',
                },
                {
                    name: '`DOCKER_IMAGE_ANDROID_APP`',
                    text: 'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.',
                    default: '`\'\'`',
                },
                {
                    name: '`CROSSBIND_TOOL_RUST_WEB`, `_ANDROID`, `_LINUX`, `_WINDOWS`',
                    text: 'Environment only. An image of this machine\'s Docker that builds of that image mount as Rust\'s tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.',
                },
            ],
        },
        {
            type: 'p',
            text: 'These apply to every crossbind project on the machine. Use them sparingly: they don\'t travel with the project.',
        },
        {
            type: 'p',
            text: '`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android\'s debug key (`android/`) and, on Windows, extensions\' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle\'s caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.',
        },
        {
            type: 'p',
            text: '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.',
        },
        {
            type: 'ul',
            items: [
                'A wasm build compiles without it: sccache can cache none of emscripten\'s compiles.',
                'crossbind appends the target\'s platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image\'s compilers take their target from their own names.',
                'A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image\'s own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.',
                '`RUNNER=REMOTE` refuses it, as the runner would need your cache\'s keys.',
            ],
        },

        { type: 'h2', id: 'defaults-reference', text: 'Defaults reference' },
        {
            type: 'h3',
            id: 'emscripten-flags-always-on-set-by-buildwasm-js',
            text: 'Emscripten flags (always-on, set by buildWasm.js)',
        },
        { type: 'p', text: '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.' },
        {
            type: 'ul',
            items: [
                '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.',
                '✅ **`-O0`**, debug: no optimization.',
                '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.',
                '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.',
                '✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten\'s 64KB. A size in the config wins (see `STACK_SIZE` below).',
                '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).',
                '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.',
                '🔒 **`-lembind`**, always: the embind binding library. Required.',
                '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.',
                '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.',
                '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.',
                '🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind\'s bundling depends on.',
                '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.',
                '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".',
                '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.',
                '🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind\'s fs adapters depend on.',
                '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.',
                '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS\'s Node backend.',
                '🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind\'s bundling depends on.',
            ],
        },
        {
            type: 'p',
            text: 'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. Crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.',
        },
        { type: 'h3', id: 'per-runtimeenv-flags', text: 'Per-runtimeEnv flags' },
        {
            type: 'table',
            head: ['runtimeEnv', '`-sENVIRONMENT`', '`-sEXPORTED_RUNTIME_METHODS`'],
            rows: [
                ['browser', '`web,webview,worker`', '`["FS", "ENV"]`'],
                ['edge', '`web`', '`["FS", "ENV"]`'],
                ['node', '`node`', '`["FS", "ENV"]`'],
            ],
        },
        {
            type: 'h3',
            id: 'cmake-flags-set-by-getcmakeparameters-js',
            text: 'CMake flags (set by getCmakeParameters.js)',
        },
        {
            type: 'ul',
            items: [
                '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.',
                '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.',
                '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.',
                '🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android\'s dynamic loading requires.',
                '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.',
                '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.',
                '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).',
                '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.',
                '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).',
            ],
        },
        { type: 'h3', id: 'system-defaults', text: 'System defaults' },
        {
            type: 'table',
            head: ['Variable', 'Default', 'Source'],
            rows: [
                ['Android NDK', TOOLCHAIN.toolchains.ndk, 'Docker image pin'],
                ['Android API', '33', 'CMake flag'],
                ['iOS deployment', '15.1', 'CMake flag'],
                ['Bitcode', 'embedded (release) / marker (debug)', 'iOS only'],
                [
                    'Emscripten cache',
                    '`/emsdk/upstream/emscripten/cache` in the web image',
                    'Docker image pin',
                ],
            ],
        },
        { type: 'h3', id: 'toolchain-contract-what-crossbind-injects', text: 'WASI flags (`-p wasi`)' },
        {
            type: 'ul',
            items: [
                'Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk\'s clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc\'s `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.',
                'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).',
                '`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34\'s p3 libc, including negative end-relative offsets.',
                'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.',
            ],
        },
    ],
};
