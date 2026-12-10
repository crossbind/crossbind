export default {
    slug: 'config/crossbind-build',
    title: 'crossbind.build.js',
    description: 'Every export of a package\'s build hooks file, and when the CLI calls each.',
    lede: 'A package author\'s file: how to fetch and build the upstream library a package wraps. Apps never write it. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.',
    blocks: [
        { type: 'h2', id: 'shape', text: 'Shape' },
        {
            type: 'code',
            file: 'crossbind.build.js',
            code: `export default {
    getURL: (version) => \`https://example.com/upstream-\${version}.tar.gz\`,
    getMirrors: (version) => [\`https://mirror.example.com/upstream-\${version}.tar.gz\`],
    sha256: '1051c33d…',

    buildType: 'cmake',
    configureProgram: './configure',
    makePhases: ['all', 'install'],

    bin: { /* tools map */ },
    bundled: { wasi: [{ name: 'libpng', version: '1.6.43', license: 'libpng-2.0', files: ['frmts/png/libpng/LICENSE'] }] },

    getBuildParams: (target, depPaths, ext, buildPath) => ['-DBUILD_SHARED_LIBS=OFF', '-DBUILD_TESTING=OFF'],
    env: (target) => ['CFLAGS="-fPIC -DSQLITE_ENABLE_FTS5"', 'LDFLAGS="-Wl,--no-undefined"'],
    getExtraLibs: (target) => ['-lpthread', '-lm'],

    replaceList: [
        {
            regex: /CPL_CPUID\\(1, cpuinfo\\);/g,
            replacement: '#ifdef __wasm__\\ncpuinfo[0]=0;\\n#else\\nCPL_CPUID(1, cpuinfo);\\n#endif',
            paths: ['port/cpl_cpu_features.cpp'],
        },
    ],
    patches: [
        {
            file: new URL('./patches/df84af25-gzwrite-failed-write.patch', import.meta.url),
            advisories: ['CVE-2026-76844', 'CVE-2026-85091'],
        },
    ],

    copyToSource: { 'assets/empty.cpp': ['src/empty.cpp'] },
    copyToDist: { 'assets/cacert.pem': ['ssl/certs/cacert.pem'] },

    setState: (state) => {},
    beforeRun: (cmakeDir) => [{ program: 'autoreconf', parameters: ['-fi'] }],
};`,
        },
        { type: 'h3', id: 'source', text: 'Source' },
        {
            type: 'entries',
            items: [
                {
                    name: '`getURL`',
                    type: '(version) => string',
                    text: 'The URL of the upstream tarball, which the CLI downloads and extracts into `state.config.paths.build`. `version` is the `nativeVersion` field of `package.json`.',
                },
                {
                    name: '`getMirrors`',
                    type: '(version) => string[]',
                    text: 'Other https URLs that serve the same tarball. When the download from `getURL` fails, or its bytes miss `sha256`, the CLI tries these in order. License and SBOM rows still name `getURL`.',
                },
                {
                    name: '`sha256`',
                    type: 'string',
                    text: 'The checksum of the tarball `getURL` returns, checked on download. License and SBOM rows and the provenance block of a `-bin` package take it from here, and a package that publishes binaries needs it.',
                },
            ],
        },
        { type: 'h3', id: 'build-system', text: 'Build system' },
        {
            type: 'entries',
            items: [
                {
                    name: '`buildType`',
                    type: '\'cmake\' | \'configure\'',
                    text: '`\'cmake\'` runs CMake\'s configure and build steps. `\'configure\'` runs `./configure && make`, for an autotools project, as [extensions/openssl](https://github.com/crossbind/crossbind/tree/main/extensions/openssl) does.',
                    default: '`\'cmake\'`',
                },
                {
                    name: '`configureProgram`',
                    type: 'string',
                    text: 'With `buildType: \'configure\'`: the configure script to run. OpenSSL\'s is `./Configure`, with a capital C.',
                    default: '`\'./configure\'`',
                },
                {
                    name: '`makePhases`',
                    type: 'string[]',
                    text: 'With `buildType: \'configure\'`: the make step split into phases, where one `make` is not enough, as OpenSSL needs `make all` and then `make install`.',
                },
            ],
        },
        { type: 'h3', id: 'tools-and-vendored-copies', text: 'Tools and vendored copies' },
        {
            type: 'entries',
            items: [
                {
                    name: '`bin`',
                    type: 'object',
                    text: 'In a `-bin` package alone: the map of its tools. From it the build derives the npm command shims, `.npmignore`, `crossbind-bin.json` and the multicall tool, and writes `crossbind.provenance` and the compound license into `package.json`. Its schema is in [extensions/README.md](https://github.com/crossbind/crossbind/blob/main/extensions/README.md#c-bin-map-schema).',
                },
                {
                    name: '`bundled`',
                    type: '{ [platform]: Array<{ name, version, license, files }> }',
                    text: 'Third-party code the upstream compiles into the artifact, by platform, as GDAL\'s built-in codecs. `crossbind licenses` makes notice and SBOM rows of them, with license texts from the source tree, which the build copies to `dist/licenses/<name>/`, so a package installed from npm still has them.',
                },
            ],
        },
        { type: 'h3', id: 'configure-step', text: 'Configure step' },
        {
            type: 'entries',
            items: [
                {
                    name: '`getBuildParams`',
                    type: '(target, depPaths, ext, buildPath) => string[]',
                    text: 'Extra CMake `-D` flags, or arguments of `configure`. `target` is the build target, `{ platform, arch, runtime, … }`; `depPaths` the paths of this target\'s dependencies, `depPaths.<libName>.header` and `.lib`; `ext` `\'so\'` on Android and `\'a\'` elsewhere; and `buildPath` the target\'s build folder. Branch on `target.platform`, as `\'wasm\'`, `\'android\'` or `\'ios\'`, and on `target.runtime`, `\'st\'` or `\'mt\'`.',
                },
                {
                    name: '`env`',
                    type: 'string[] | (target) => string[]',
                    text: 'Environment variables of the build, as `CFLAGS`, `CXXFLAGS` and `LDFLAGS`, each a `NAME=value` string. Not `targetSpecs[].specs.env` of `crossbind.config.js`, which sets the environment the code runs in.',
                },
                {
                    name: '`getExtraLibs`',
                    type: '(target) => string[]',
                    text: 'Libraries added to the link line beyond those `dependencies` link. Rarely needed: most upstream libraries declare their own.',
                },
            ],
        },
        { type: 'h3', id: 'changing-the-source', text: 'Changing the source' },
        {
            type: 'entries',
            items: [
                {
                    name: '`replaceList`',
                    type: 'Array<{ regex, replacement, paths }>',
                    text: 'Changes the extracted source before configure: `regex` is matched against the files `paths` names, globs relative to `state.config.paths.build`, and replaced with `replacement`. GDAL\'s wasm build gates a CPU intrinsic this way, curl\'s swaps in Emscripten\'s Fetch API, and SQLite\'s Android build fixes its Makefile.',
                },
                {
                    name: '`sourceReplaceList`',
                    type: '(target, depPaths) => Array<{ regex, replacement, paths }>',
                    text: '`replaceList` as a function, for a regex or a replacement made from the target and its dependencies\' paths.',
                },
                {
                    name: '`patches`',
                    type: 'Array<{ file, advisories }>',
                    text: 'Unified diffs against the released source, with paths relative to its root, applied once with `git apply` before `replaceList`, so git must be on the `PATH`. A patch that does not apply stops the build, and adding, changing or dropping one extracts the source again and rebuilds every target. `advisories` names what a patch fixes, so the dependency bot stops reporting those advisories against the pinned release. A patch goes once a release includes it. zlib, jpegturbo and expat carry upstream security fixes this way.',
                },
                {
                    name: '`copyToSource`',
                    type: '{ [file]: string[] }',
                    text: 'Files copied into the build folder before configure, each to the paths it lists. GDAL adds an empty `.cpp` this way, which makes the linker include object files it would miss.',
                },
                {
                    name: '`copyToDist`',
                    type: '{ [file]: string[] }',
                    text: 'Files shipped beside the built artifacts, each to the paths it lists under the output folder. OpenSSL ships its CA bundle this way.',
                },
            ],
        },
        { type: 'h3', id: 'lifecycle', text: 'Lifecycle' },
        {
            type: 'entries',
            items: [
                {
                    name: '`setState`',
                    type: '(state) => void',
                    text: 'Changes `state` once, after the configuration loads and before any target builds. Most packages never need it.',
                },
                {
                    name: '`beforeRun`',
                    type: '(cmakeDir) => Array<{ program, parameters }>',
                    text: 'Commands run before CMake\'s configure step, as an autotools project regenerates its configure script after `replaceList` changes it.',
                },
            ],
        },

        { type: 'h2', id: 'how-the-cli-uses-these-hooks', text: 'How the CLI uses these hooks' },
        {
            type: 'p',
            text: 'For each platform package (`-wasm`, `-android`, `-ios` and the rest), the build:',
        },
        {
            type: 'ol',
            items: [
                'Reads the package\'s `nativeVersion` from `package.json`.',
                'Calls `getURL(version)` to populate `state.config.paths.build`, then each of `getMirrors(version)` in turn while a download fails or misses the `sha256`.',
                'Builds it: with `buildType: \'cmake\'`, `cmake -S <build> -B <build/build> [getBuildParams flags] && cmake --build`; with `buildType: \'configure\'`, `[configureProgram || \'./configure\'] [getBuildParams flags] && make && make install`.',
                'Collects artifacts (`.a`, `include/`, …) into `state.config.paths.output`.',
            ],
        },
    ],
};
