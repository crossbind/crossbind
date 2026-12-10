export default {
    slug: 'customizing-a-build',
    title: 'Customizing a build',
    description: 'Change what crossbind builds: a setting per target, a dependency built your way, or a library\'s own recipe, starting with the least invasive.',
    lede: 'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.',
    blocks: [
        { type: 'h2', id: 'least-invasive', text: 'Start with the least invasive' },
        {
            type: 'p',
            text: 'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:',
        },
        {
            type: 'ol',
            items: [
                'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
                '`targetSpecs[].specs`, for a declarative change per target, the running module\'s environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
                '`crossbind.build.js` hooks, which a library\'s author writes to fetch its source and run its build ([below](#recipes)).',
                '`~/.crossbind/config.json`, for this machine\'s defaults.',
            ],
        },
        {
            type: 'table',
            head: ['You want to', 'Use'],
            rows: [
                [
                    'Change something for every build',
                    'Probably nothing: a `targetSpecs` entry with a precise filter',
                ],
                [
                    'Change something for one platform, runtime or build type',
                    'A `targetSpecs` entry with that filter',
                ],
                [
                    'Pass an environment variable to the running module',
                    '`targetSpecs[].specs.env`, a function where it depends on the state',
                ],
                [
                    'Build a dependency another way, or leave it out',
                    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))',
                ],
                [
                    'Patch the source of a library you wrap',
                    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`',
                ],
                ['Set the Xcode team, or pick a runner other than Docker', '`~/.crossbind/config.json`'],
            ],
        },
        {
            type: 'p',
            text: 'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).',
        },

        { type: 'h2', id: 'dependencies', text: 'Build a dependency your way' },
        {
            type: 'p',
            text: 'An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library\'s own config changes nothing for the app that links it.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import gdal from '@crossbind/extension-gdal/crossbind.extension.js';
import myOtherJpegConfig from './jpeg.build.js';

// Keys are the libraries' names (\`zlib\`, \`proj\`), or their package names.
export default {
    extensions: [gdal()],

    overrides: {
        // 1) Plain source rebuild, same recipe:
        zlib: { rebuild: true },

        // 2) Recipe override (this is also an implicit rebuild):
        proj: {
            nativeVersion: '9.4.0',
            getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'],
        },

        // 3) Replace with another implementation, keeping the old identity:
        jpegturbo: { replace: myOtherJpegConfig },

        // 4) A feature the library's author left out, which gdal({ features: ['gpsbabel'] }) turns on:
        gdal: { features: { gpsbabel: { getBuildParams: () => ['-DOGR_ENABLE_DRIVER_GPSBABEL=ON'] } } },
    },

    // 5) Leave a library out entirely, wherever the graph links it:
    without: ['webp'],
};`,
        },
        {
            type: 'p',
            text: 'A library\'s own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).',
        },
        {
            type: 'p',
            text: 'Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe\'s own arguments, which it must pass on to `base`), `targetSpecs`, `export`.',
        },
        {
            type: 'p',
            text: 'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.',
        },
        {
            type: 'p',
            text: 'In a library\'s own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.',
        },
        { type: 'h3', text: 'How a rebuild works' },
        {
            type: 'ul',
            items: [
                'The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency\'s package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.',
                'Every config load takes a marker whose key still matches, and the dependency\'s paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake\'s configure step picks the new paths up.',
                'The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake\'s configure again, with no `.cxx` folder to clean by hand.',
                'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).',
            ],
        },
        { type: 'h3', text: 'Removing an override' },
        {
            type: 'ul',
            items: [
                'An override that changes the recipe, anything beyond `rebuild: true`, changes the marker\'s key, so deleting it goes back to the prebuilt artifacts at the next build.',
                'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:',
            ],
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind clean-deps                            # every dependency
crossbind clean-deps @crossbind/extension-zlib  # one`,
        },
        { type: 'h3', text: 'Sharp edges' },
        {
            type: 'ul',
            items: [
                '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.',
                'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.',
                'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.',
                '**iOS takes overrides as the pods install:** the podspec\'s prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.',
            ],
        },

        { type: 'h2', id: 'recipes', text: 'A library\'s recipe' },
        {
            type: 'p',
            text: 'A library\'s `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind\'s own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.',
        },
        {
            type: 'table',
            head: ['You need to', 'Use'],
            rows: [
                ['Download an upstream tarball', '`getURL`'],
                ['Pass CMake or configure flags', '`getBuildParams`'],
                [
                    'Patch source files between the download and the build',
                    '`replaceList`, or `sourceReplaceList` per target in a `configure` build',
                ],
                ['Backport an upstream fix the pinned release lacks', '`patches`'],
            ],
        },
        {
            type: 'p',
            text: 'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:',
        },
        {
            type: 'code',
            file: 'extensions/zlib/wasm/crossbind.build.js',
            code: `// extensions/zlib/wasm/crossbind.build.js
export default {
  getURL: (version) => \`https://github.com/madler/zlib/releases/download/v\${version}/zlib-\${version}.tar.gz\`,
  buildType: 'cmake',
  getBuildParams: () => ['-DZLIB_BUILD_SHARED=OFF', '-DZLIB_BUILD_TESTING=OFF'],
}`,
        },
        {
            type: 'p',
            text: 'An autotools build, as OpenSSL\'s, names its configure program and passes flags per platform:',
        },
        {
            type: 'code',
            file: 'crossbind.build.js',
            code: `export default {
  getURL: (version) => \`https://www.openssl.org/source/openssl-\${version}.tar.gz\`,
  buildType: 'configure',
  configureProgram: './Configure',
  getBuildParams: (target) => {
    const flags = ['no-shared', 'no-tests', 'no-docs']
    if (target.platform === 'wasm') flags.push('linux-generic32')
    if (target.platform === 'ios')  flags.push('iphoneos-cross')
    return flags
  },
}`,
        },
        {
            type: 'p',
            text: '`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target\'s copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target\'s build directory, and its `paths` are relative to that directory.',
        },
        {
            type: 'code',
            file: 'crossbind.build.js',
            code: `export default {
  getURL: (version) => \`https://example.org/upstream/upstream-\${version}.tar.gz\`,
  buildType: 'configure',
  replaceList: [
    { regex: /#define HAVE_LOCALECONV 1/, replacement: '', paths: ['src/internal.h'] },
  ],
  sourceReplaceList: (target) => (target.platform === 'wasm'
    ? [{ regex: /-lpthread/g, replacement: '', paths: ['Makefile.in'] }]
    : []),
  getBuildParams: () => ['--disable-shared'],
}`,
        },
        {
            type: 'p',
            text: 'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).',
        },

        { type: 'h2', id: 'anti-patterns', text: 'Anti-patterns' },
        {
            type: 'ul',
            items: [
                'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.',
                'A project\'s settings in `~/.crossbind/config.json`: it is this machine\'s, and CI does not have it. They go in `crossbind.config.js`.',
                'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.',
                'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.',
            ],
        },
    ],
};
