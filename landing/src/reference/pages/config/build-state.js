import TOOLCHAIN from '../../../../../core/crossbind/src/assets/toolchain-digests.json' with { type: 'json' };
import { fill } from '../../../i18n/index.js';

export default {
    slug: 'config/build-state',
    title: 'Build state and targets',
    description: 'The state and target objects a build hook receives, and every built-in target.',
    lede: 'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.',
    blocks: [
        { type: 'h2', id: 'state-top-level-keys', text: 'The state object' },
        {
            type: 'code',
            file: 'TypeScript',
            code: `state = {
    targets:               Target[],            // 32 built-in build targets (see § Target inventory)
    config:                ResolvedConfig,      // merged crossbind.config.js + crossbind.build.js + system
    cache:                 BuildCache,          // persisted to .crossbind/cache.json
    system:                SystemConfig,        // ~/.crossbind/config.json + defaults from systemKeys
}`,
        },
        {
            type: 'h3',
            id: 'state-config-the-resolved-configuration',
            text: 'state.config (the resolved configuration)',
        },
        { type: 'p', text: 'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:' },
        {
            type: 'code',
            file: 'TypeScript',
            code: `state.config = {
    general: { name: string },                  // package name; OPFS namespace = /opfs/<name>/

    dependencies: ResolvedConfig[],             // immediate crossbind deps (each is its own resolved config)
    allDependencies: ResolvedConfig[],          // flattened transitive deps, deduped by paths.project

    paths: {
        config:              string,            // import.meta.url of crossbind.config.js
        project:             string,            // absolute project root
        base:                string,            // = project unless overridden
        cache:               string,            // .crossbind (build cache root)
        build:               string,            // .crossbind/build (staging dir for sources)
        output:              string,            // dist artifacts dir
        native:              string[],          // C++ source roots (ARRAY); cpp's header and .i roots unless it is given its own
        cmake:               string,            // resolved CMakeLists.txt path
        cmakeDir:            string,            // dirname of cmake
        cli:                 string,            // path to crossbind CLI install
        cliCMakeListsTxt:    string,            // bundled fallback CMakeLists.txt
        systemConfig:        string,            // = ~/.crossbind/config.json
    },

    ext: {
        source: string[],                       // ['c','cpp','cxx','cc']; header and .i endings are cpp's
    },

    export: {
        type:        'cmake' | 'source',        // distribution shape
        header:      string,                    // include dir name in dist
        libPath:     string,                    // .a output dir
        libName:     string[],                  // .a basenames (one per item; e.g. ['ssl','crypto'])
        binHeaders:  string[],                  // headers to ship as raw binary blobs
    },

    target: {                                   // FILTER (restrict which targets are built)
        platform?:    'wasm' | 'android' | 'ios',
        arch?:        string,                    // 'wasm32' | 'wasm64' | 'arm64-v8a' | …
        runtime?:     'st' | 'mt',
        buildType?:   'release' | 'debug',
        runtimeEnv?:  'browser' | 'node' | 'edge',
    },

    targetSpecs: TargetSpec[],                  // per-target overrides (see § targetSpecs)

    build: {                                    // merged from crossbind.build.js (package authors only)
        withBuildConfig:      boolean,           // true if a crossbind.build.js was loaded
        buildType?:           'cmake' | 'configure',
        configureProgram?:    string,             // configure entrypoint; default './configure'
        setState?:            (state)         => void,
        beforeRun?:           (cmakeDir)      => Array<{program, parameters}>,
        getBuildParams?:      (target, depPaths, ext, buildPath) => string[],
        getExtraLibs?:        (target)        => string[],
        sourceReplaceList?:   (target, depPaths) => Array<{regex, replacement, paths}>,
        patches?:             Array<{file: URL | string, advisories?: string[]}>, // upstream fixes, applied with git apply; file is a URL or an absolute path
        env?:                 ((target) => string[]) | string[],
        copyToSource?:        Record<string, string[]>,
        copyToDist?:          Record<string, string[]>,
    },

    extensions: { name, root, app, options? }[], // the app extensions the config lists, checked (crossbind-config.md)
    declaredOptions: { [name]: { via, isRoot, dir, options }[] }, // the project's only: what each declarer gives an extension it lists or brings

    functions: {
        isEnabled: (target) => boolean,         // default: checks \${cmakeDir}/{target.path} or .xcframework exists
    },

    package: object | null,                     // parsed package.json of paths.project

    allDependencyPaths: {                       // per-target dependency lookup
        [target.path]: {
            cmake: { ... },
            [libName]: { root, header, libPath, lib, bin },
        },
    },

    dependencyParameters: ...,                  // CMake -D injection from calculateDependencyParameters()
}`,
        },
        { type: 'h3', id: 'state-cache', text: 'state.cache' },
        { type: 'p', text: 'Persisted to `.crossbind/cache.json` between builds:' },
        {
            type: 'code',
            file: 'TypeScript',
            code: `state.cache = {
    hashes:     Record<string, string>,         // file hash → seen?
    interfaces: Record<string, string>,         // SWIG .i hash cache
    bridges:    Record<string, string>,         // bridge code cache
}`,
        },
        {
            type: 'p',
            text: '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.',
        },
        {
            type: 'p',
            text: 'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`…/prebuilt/<target>/crossbind-nativeglob.fingerprint`',
                    text: 'The Bridge lib\'s bridge-file set (names + contents, and each bridge\'s `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.',
                },
                {
                    name: '`…/prebuilt/<target>/crossbind-emccflags.fingerprint`',
                    text: 'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).',
                },
                {
                    name: '`<jsName>.fingerprint`',
                    text: 'The final link\'s inputs: resolved `emccFlags`, the lib list with each archive\'s size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).',
                },
            ],
        },
        {
            type: 'p',
            text: 'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).',
        },
        { type: 'h3', id: 'state-system', text: 'state.system' },
        {
            type: 'p',
            text: 'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:',
        },
        {
            type: 'code',
            file: 'TypeScript',
            code: `state.system = {
    XCODE_DEVELOPMENT_TEAM:  string,            // default ''  (required for iOS device builds)
    RUNNER:                  'DOCKER_RUN' | 'DOCKER_EXEC' | 'LOCAL' | 'REMOTE',  // default 'DOCKER_RUN'; env CROSSBIND_RUNNER wins
    REMOTE_URL:              string,            // default ''  (RUNNER=REMOTE: runner of every image without its own address)
    REMOTE_URL_WEB:          string,            // default ''  (also _ANDROID, _LINUX, _WINDOWS: that image's runner)
    DOCKER_REGISTRY_MIRROR:  string,            // default ''  (registry prefix; crossbind appends the release digest)
    DOCKER_IMAGE_WEB:        string,            // default ''  (image for wasm and wasi builds)
    DOCKER_IMAGE_ANDROID:    string,            // default ''  (image for android builds)
    DOCKER_IMAGE_ANDROID_APP: string,           // default ''  (image for Android apps)
    extensions:              { [name]: { [KEY]: string } },  // each app extension's own settings, which its api.settings keeps
}`,
        },

        { type: 'h2', id: 'target-single-build-target', text: 'The target object' },
        { type: 'p', text: 'A single entry from `state.targets[]`. Every key:' },
        {
            type: 'code',
            file: 'TypeScript',
            code: `target = {
    platform:     'wasm' | 'android' | 'ios',
    arch:         string,                       // 'wasm32' | 'wasm64' | 'arm64-v8a' | 'x86_64' | 'iphoneos' | 'iphonesimulator'
    runtime:      'st' | 'mt',
    buildType:    'release' | 'debug',
    runtimeEnv?:  'browser' | 'node' | 'edge',  // wasm only

    path:         string,                       // computed: '{platform}-{arch}-{runtime}-{buildType}'
    releasePath:  string,                       // = path with buildType→'release' (always release variant)

    // wasm-only computed names:
    rawJsName?:   string,                       // pre-bundled emcc output: '{name}-{path}.{runtimeEnv}.js'
    jsName?:      string,                       // final bundled JS:        '{name}-{path}.{runtimeEnv}.js'
    wasmName?:    string,                       // wasm binary:             '{name}-{path}.{runtimeEnv}.wasm'
    dataName?:    string,                       // emcc preload:            '{name}-{path}.{runtimeEnv}.data'
    dataTxtName?: string,                       // preload manifest:        '{name}-{path}.{runtimeEnv}.data.txt'
}`,
        },

        { type: 'h2', id: 'target-inventory-32-built-in-targets', text: 'The 32 built-in targets' },
        {
            type: 'p',
            text: 'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):',
        },
        { type: 'h3', id: 'wasm32', text: 'Wasm32' },
        {
            type: 'table',
            head: ['platform', 'arch', 'runtime', 'buildType', 'runtimeEnv'],
            rows: [
                ['wasm', 'wasm32', 'st', 'release', 'browser'],
                ['wasm', 'wasm32', 'st', 'release', 'edge'],
                ['wasm', 'wasm32', 'st', 'release', 'node'],
                ['wasm', 'wasm32', 'st', 'debug', 'browser'],
                ['wasm', 'wasm32', 'st', 'debug', 'edge'],
                ['wasm', 'wasm32', 'st', 'debug', 'node'],
                ['wasm', 'wasm32', 'mt', 'release', 'browser'],
                ['wasm', 'wasm32', 'mt', 'release', 'node'],
                ['wasm', 'wasm32', 'mt', 'debug', 'browser'],
                ['wasm', 'wasm32', 'mt', 'debug', 'node'],
            ],
        },
        {
            type: 'callout',
            tone: 'note',
            text: '**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don\'t expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).',
        },
        { type: 'h3', id: 'wasm64-memory-64-same-axes', text: 'Wasm64 (memory-64; same axes)' },
        {
            type: 'p',
            text: 'Same shape as wasm32 above, but `arch: \'wasm64\'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).',
        },
        { type: 'h3', id: 'wasi', text: 'WASI' },
        {
            type: 'table',
            head: ['platform', 'arch', 'runtime', 'buildType', 'runtimeEnv'],
            rows: [
                ['wasi', 'wasm32', 'st', 'release', 'wasi'],
                ['wasi', 'wasm32', 'st', 'debug', 'wasi'],
                ['wasi', 'wasm32', 'st', 'release', 'http'],
                ['wasi', 'wasm32', 'st', 'debug', 'http'],
            ],
        },
        {
            type: 'callout',
            tone: 'note',
            text: '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).',
        },
        { type: 'h3', id: 'android', text: 'Android' },
        {
            type: 'table',
            head: ['platform', 'arch', 'runtime', 'buildType'],
            rows: [
                ['android', 'arm64-v8a', 'mt', 'release'],
                ['android', 'arm64-v8a', 'mt', 'debug'],
                ['android', 'x86_64', 'mt', 'release'],
                ['android', 'x86_64', 'mt', 'debug'],
            ],
        },
        {
            type: 'callout',
            tone: 'note',
            text: fill('**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.', { ndk: TOOLCHAIN.toolchains.ndk }),
        },
        { type: 'h3', id: 'ios', text: 'iOS' },
        {
            type: 'table',
            head: ['platform', 'arch', 'runtime', 'buildType'],
            rows: [
                ['ios', 'iphoneos', 'mt', 'release'],
                ['ios', 'iphoneos', 'mt', 'debug'],
                ['ios', 'iphonesimulator', 'mt', 'release'],
                ['ios', 'iphonesimulator', 'mt', 'debug'],
            ],
        },
        {
            type: 'callout',
            tone: 'note',
            text: '**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native\'s floor is 15.1); bitcode embedded.',
        },

        { type: 'h2', id: 'target-specs', text: 'targetSpecs' },
        {
            type: 'p',
            text: 'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
        },

        {
            type: 'h2',
            id: 'when-you-write-a-hook-here-s-what-to-do',
            text: 'When you write a hook, here\'s what to do',
        },
        {
            type: 'table',
            head: ['You want to', 'Use this'],
            rows: [
                [
                    'Read which target is being built',
                    '`target.platform`, `.arch`, `.runtime`, `.buildType`, `.runtimeEnv`',
                ],
                [
                    'Find where source code is',
                    '`state.config.paths.build` (extracted upstream sources land here)',
                ],
                ['Find where artifacts go', '`state.config.paths.output`'],
                [
                    'Find a dep\'s installed headers/libs',
                    '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
                ],
                ['Add a CMake configure flag (`-D…`) to a recipe build', '`getBuildParams` return value'],
                [
                    'Add a compiler flag to the sources crossbind compiles itself',
                    '`targetSpecs[].specs.cmake.compileOptions`',
                ],
                ['Add an emcc flag', '`targetSpecs[].specs.binary.emccFlags`'],
                ['Inject env to the running Wasm', '`targetSpecs[].specs.env`'],
                [
                    'Patch upstream source',
                    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook',
                ],
                [
                    'Bundle data files into the .data preload',
                    '`targetSpecs[].specs.data` or platform-variant `data: {}`',
                ],
                ['Run something before cmake', '`crossbind.build.js` `beforeRun(cmakeDir)`'],
            ],
        },
    ],
};
