import { V1_DOCS_URL } from '../../data.js';
import { fill, msg } from '../../i18n/index.js';
import { RELEASE } from '../../release.js';

// Every rename on this page was read from the last cpp.js release, git tag cpp.js@1.0.4, and the
// current tree; nothing here is from memory. Keep it that way when a name moves again.

const suffix = RELEASE.distTagSuffix;

export default {
    slug: 'migration',
    title: 'Migrating from cpp.js 1.x',
    description:
        'What changed between cpp.js 1.0.4 and crossbind 2.0: names, packages, config, CLI and runtime API, with the steps to move a project.',
    lede: `crossbind is cpp.js under a new name, with the same header-import model. Work through the steps in order; most projects need the first five. The [cpp.js 1.x documentation](${V1_DOCS_URL}) stays online.`,
    blocks: [
        { type: 'h2', id: 'names', text: 'What was renamed' },
        {
            type: 'table',
            head: ['cpp.js 1.x', 'crossbind 2.x'],
            rows: [
                ['`cpp.js`, the CLI and core', '`crossbind`'],
                ['`create-cpp.js`', '`create-crossbind`'],
                ['`@cpp.js/plugin-*`, the seven plugins', '`crossbind()` from `crossbind`, one plugin for every bundler ([step 4](#bundler))'],
                ['`@cpp.js/core-embind-jsi`', '`@crossbind/core-embind-jsi`'],
                ['`@cpp.js/package-<name>`, every platform in one package', '`@crossbind/extension-<name>`, split per platform: `-wasm`, `-android`, `-ios`, `-wasi`'],
                ['`cppjs.config.js`', '`crossbind.config.js`'],
                ['`cppjs.build.js`, package authors only', '`library.recipe`'],
                ['`.cppjs/` cache directory', '`.crossbind/`'],
                ['`~/.cppjs.json` system config', '`~/.crossbind/config.json`'],
                ['`initCppJs()`', '`initNative()`'],
                ['`_CPPJS_DATA_PATH_` placeholder in `env`', '`_CROSSBIND_DATA_PATH_`'],
                ['`org.js.cpp.<name>` iOS bundle and framework identifiers', '`dev.crossbind.<name>`'],
                ['`bugra9/cpp.js` Docker image', '`ghcr.io/crossbind/web` and `ghcr.io/crossbind/android`, pinned by digest inside the CLI'],
            ],
        },
        {
            type: 'callout',
            tone: 'note',
            title: 'Versions',
            text: suffix
                ? fill('cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current, on the npm `{tag}` tag; the [changelog](/changelog/) covers both lines.', { release: RELEASE.version, tag: RELEASE.distTag })
                : fill('cpp.js 1.0.4, from January 2025, was the last 1.x release. crossbind {release} is current; the [changelog](/changelog/) covers both lines.', { release: RELEASE.version }),
        },

        {
            type: 'callout',
            tone: 'note',
            title: 'Coming from a cpp.js 2.0 beta?',
            text: 'The 2.0 betas published as cpp.js already had the config, CLI and runtime API described here; only the renames in the table apply to you: package names, the config file name, the CLI name and the native identifiers. The last cpp.js documentation stays online at [cpp.js.org](https://cpp.js.org/).',
        },

        { type: 'h2', id: 'requirements', text: '1. Requirements' },
        {
            type: 'p',
            text: suffix
                ? fill('crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged. Until the first stable release, crossbind packages are on the npm `{tag}` tag, so install commands carry `{suffix}`.', { tag: RELEASE.distTag, suffix })
                : msg('crossbind needs **Node.js 24.20 or newer**; cpp.js needed 18. Docker, CMake 3.28+ for mobile, and Xcode with CocoaPods for iOS are unchanged.'),
        },

        { type: 'h2', id: 'packages', text: '2. Replace the packages' },
        {
            type: 'code',
            file: 'shell',
            code: `npm uninstall cpp.js @cpp.js/plugin-vite @cpp.js/package-gdal
npm install -D crossbind${suffix}
npx crossbind add @crossbind/extension-gdal${suffix}`,
        },
        {
            type: 'p',
            text: 'A 1.x package carried the Web, Android and iOS binaries together. A 2.x library is split per platform: `-wasm` for the browser, Node.js and edge, `-android` and `-ios` for apps and React Native, `-wasi` for WASI. `crossbind add` installs the meta package, `@crossbind/extension-gdal`, with the variant of each platform you build.',
        },
        {
            type: 'p',
            text: 'All eleven 1.x libraries (expat, GDAL, GEOS, GeoTIFF, iconv, PROJ, SpatiaLite, SQLite3, libTIFF, WebP and zlib) are published, with new ones beside them; [Libraries](/extensions/#libraries) lists them.',
        },

        { type: 'h2', id: 'config', text: '3. Rename and update the config' },
        {
            type: 'p',
            text: 'Rename `cppjs.config.js` to `crossbind.config.js`. Move project settings to the top level and list the extensions the project uses.',
        },
        {
            type: 'ul',
            items: [
                '**Libraries become extensions.** `dependencies: [proj]` becomes `extensions: [proj()]`, imported from `@crossbind/extension-proj`; `crossbind add @crossbind/extension-proj` installs it with its packages for the platforms you build.',
                "**Per-platform settings move.** Select platforms and outputs in the project. Write data, environment and flags as functions when they vary by target.",
            ],
        },
        {
            type: 'code',
            file: 'cppjs.config.js (1.x)',
            code: `import proj from '@cpp.js/package-proj/cppjs.config.js';

export default {
    dependencies: [proj],
    platform: {
        'Android-arm64-v8a': {
            data: { 'share/proj': 'proj' },
            env: { PROJ_LIB: '_CPPJS_DATA_PATH_/proj' },
        },
    },
    paths: { config: import.meta.url },
};`,
        },
        {
            type: 'code',
            file: 'crossbind.config.js (2.x)',
            code: `import proj from '@crossbind/extension-proj';

export default {
    extensions: [proj()],
    output: 'browser',
    platforms: ['wasm'],
    data: { 'share/proj': '/usr/share/proj' },
    env: { PROJ_LIB: '/usr/share/proj' },
};`,
        },
        {
            type: 'p',
            text: 'For the settings available in the new format, see [Configuration](/reference/config/crossbind-config/).',
        },

        { type: 'h2', id: 'bundler', text: '4. Swap the bundler plugin' },
        {
            type: 'code',
            file: 'vite.config.js',
            code: `import { defineConfig } from 'vite';
// was: import viteCppjsPlugin from '@cpp.js/plugin-vite';
import crossbind from 'crossbind';

export default defineConfig({
    plugins: [crossbind()],
});`,
        },
        {
            type: 'p',
            text: "Rollup, Webpack and Rspack take the same `crossbind()` where the cpp.js plugin was; Webpack and Rspack also drop the plugin's `getRule()` and `getDevServerConfig()` lines, as `crossbind()` adds both. Metro's config goes inside `crossbind(...)`, and a React Native app installs `@crossbind/extension-react-native` and `@crossbind/extension-react-native-ios` in place of `@cpp.js/plugin-react-native`. See [Bundler plugins](/reference/extension-options/tools/) and [React Native](/guide/react-native/#metro).",
        },

        { type: 'h2', id: 'code', text: '5. Update the JavaScript' },
        {
            type: 'code',
            file: 'src/main.js',
            code: `// was: import { initCppJs, MyClass } from './native/MyClass.h';
import { initNative, MyClass } from './native/MyClass.h';

await initNative();
console.log(MyClass.sample());`,
        },
        {
            type: 'p',
            text: 'Header imports keep their paths, with the new package names for libraries, such as `@crossbind/extension-gdal/gdal.h`. `initNative()` takes options, which `initCppJs()` did not: worker mode, persistent storage, environment variables ([Runtime API](/reference/js/init-native/#options)).',
        },
        {
            type: 'p',
            text: 'The helpers on the returned module keep their names: `toArray`, `toVector`, `getFileBytes`, `getFileList` and `autoMountFiles`. Two things moved:',
        },
        {
            type: 'ul',
            items: [
                '`generateVirtualPath()` is now `getRandomPath()`.',
                'Browser files no longer live under `/virtual/`. They mount under `/memfs/<app>/`, or `/opfs/<app>/` with persistent storage ([Files](/guide/files/)). `autoMountFiles` returns the new paths, so code that only uses what it returns keeps working; hard-coded `/virtual/...` paths do not.',
                '`process.env.CROSSBIND_APP_PLATFORM`, from earlier 2.0 betas, is now `process.env.CROSSBIND_PLATFORM` ([Page and device](/reference/app/page/#the-device)): the build replaces only the new name.',
            ],
        },

        { type: 'h2', id: 'cli', text: '6. CLI and output names' },
        {
            type: 'entries',
            items: [
                {
                    name: '`cppjs build -p WebAssembly|Android|iOS|All`',
                    text: 'Run `crossbind build`. Use `-p` for platforms, `-a` for architectures, `-t` for threading (`st` or `mt`), `-o` for outputs and `-b` for the build type. For example, `crossbind build -p wasm -o node -t st` builds the single-threaded Node module.',
                },
                { name: '`cppjs config get|set|delete|list|keys`', text: 'Run `crossbind config` to inspect the settings, `crossbind config set NAME value` to change one or `crossbind config delete NAME` to remove it.' },
                { name: '`cppjs docker run|create|start|stop|delete`', text: 'With `CROSSBIND_RUNNER=docker-exec crossbind build` the container starts automatically. `crossbind docker-exec delete` removes the containers for the workspace and interrupts any builds still using them.' },
                {
                    name: 'Runner names from earlier releases',
                    text: 'Earlier versions could save a default runner when you changed another setting. Crossbind reads `DOCKER_RUN`, `DOCKER_EXEC` and `LOCAL` in `~/.crossbind/config.json` as `docker`, `docker-exec` and `local` without rewriting the file. To save the new name, run `crossbind config set RUNNER docker`, for example. For `REMOTE`, choose `remote` for your own server or `cloud` for crossbind cloud. `CROSSBIND_RUNNER` takes precedence over the file and requires the new names.',
                },
                { name: '`crossbind licenses`, `crossbind clean-deps`', text: 'New in 2.x.' },
                {
                    name: '`dist/mylib.browser.js`, `mylib.node.js`, `mylib.wasm`',
                    text: '`dist/<name>-wasm-wasm32-st-release.browser.js`, `.node.js`, `.edge.js`: the target is part of the file name.',
                },
                {
                    name: '`dist/prebuilt/Emscripten-x86_64/`, `Android-arm64-v8a/`, `iOS-iphoneos/`',
                    text: '`dist/prebuilt/<platform>-<arch>-<runtime>-<buildType>/`, for example `wasm-wasm32-mt-release` or `android-arm64-v8a-mt-release`. Only a library writes it: an app keeps its own archive in `.crossbind/prebuilt/`, and a `dist/prebuilt/` an earlier version left in an app is no longer used, so delete it.',
                },
            ],
        },
        {
            type: 'p',
            text: 'A script or a Cloudflare Worker that imports the built module by file name needs the new path; [Node.js](/guide/node/) and [Edge](/guide/edge/) show the current names.',
        },

        { type: 'h2', id: 'native', text: '7. Rebuild native apps' },
        {
            type: 'p',
            text: 'iOS frameworks are identified as `dev.crossbind.<name>` instead of `org.js.cpp.<name>`. In a React Native project run `pod install` again and rebuild both platforms; the JavaScript side needs nothing beyond step 5.',
        },

        { type: 'h2', id: 'new', text: 'What you gain, optional' },
        {
            type: 'ul',
            items: [
                '[Rust](/guide/rust/): `.rs` imports, `cargo({ … })` and `rust({ crate })` packages.',
                "[Executables](/guide/executables/): `platform: 'wasi'` builds and the `-standalone-wasi` command tools.",
                "[Threads and workers](/guide/threads/): `threading: 'mt'` and worker mode.",
                '[Files](/guide/files/): persistent OPFS storage in the browser.',
                'Generated TypeScript types through `dts`, see [Configuration](/reference/config/crossbind-config/).',
            ],
        },

        { type: 'h2', id: 'checklist', text: 'Checklist' },
        {
            type: 'ol',
            items: [
                'Node.js 24.20 or newer.',
                'Packages swapped; one library variant per platform.',
                '`crossbind.config.js` renamed, dependency imports and target settings updated.',
                'Bundler plugin import renamed.',
                '`initCppJs` is `initNative`; no hard-coded `/virtual/` paths.',
                'Build scripts use the new CLI flags and output names.',
                'Mobile: pods reinstalled, both apps rebuilt.',
            ],
        },
    ],
};
