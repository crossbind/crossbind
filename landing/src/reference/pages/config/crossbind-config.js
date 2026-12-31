export default {
    slug: 'config/crossbind-config',
    title: 'Configuration',
    description: 'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.',
    lede: 'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).',
    blocks: [
        { type: 'h2', id: 'minimal', text: 'A browser project' },
        { type: 'code', file: 'crossbind.config.js', code: 'import cpp from \'@crossbind/extension-cpp\'\n\nexport default {\n    output: \'browser\',\n    platforms: [\'wasm\'],\n    extensions: [cpp()],\n}' },
        { type: 'h2', id: 'identity', text: 'Project and extensions' },
        {
            type: 'entries',
            items: [
                { name: '`name`', text: 'Base name for files. Defaults to the package name without its scope.' },
                { name: '`extensions`', text: 'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.' },
                { name: '`without`', text: 'Names of extensions to leave out, for example `[\'deb\', \'zip\']`. A required package can make that selection invalid.' },
                { name: '`overrides`', text: 'Change [library settings](/reference/config/overrides/) by extension name.' },
            ],
        },
        { type: 'h2', id: 'paths', text: 'Directories' },
        {
            type: 'entries',
            items: [
                { name: '`nativeDir`', text: 'One folder or a list of folders containing native sources. Paths are relative to the project.' },
                { name: '`outDir`', text: 'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.' },
            ],
        },
        { type: 'h2', id: 'cpp', text: 'C++ sources' },
        { type: 'p', text: 'Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: [\'include\'] })`.' },
        { type: 'h2', id: 'target', text: 'Targets' },
        {
            type: 'entries',
            items: [
                { name: '`output`', text: 'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.' },
                { name: '`platforms`', text: 'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.' },
                { name: '`arch`', text: 'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.' },
                { name: '`threading`', text: 'Select `st` or `mt`, or an array, for outputs that support a choice.' },
            ],
        },
        { type: 'h2', id: 'target-specs', text: 'Settings that vary by target' },
        { type: 'p', text: 'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.' },
        {
            type: 'entries',
            items: [
                { name: '`compileFlags`', text: 'List of compiler arguments for project sources.' },
                { name: '`linkFlags`', text: 'List of linker arguments.' },
                { name: '`env`', text: 'Map environment names to string values.' },
                { name: '`data`', text: 'Map data files to their destinations in the build.' },
                { name: '`passEnv`', text: 'Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `[\'*\']`.' },
            ],
        },
        { type: 'code', file: 'crossbind.config.js', code: 'export default {\n    platforms: [\'wasm\', \'macos\'],\n    output: [\'browser\', \'node-addon\'],\n    compileFlags: ({ platform }) => platform === \'wasm\' ? [\'-DSMALL\'] : [],\n    arch: ({ platform }) => platform === \'macos\' ? \'arm64\' : null,\n}' },
        { type: 'h2', id: 'app', text: 'Apps and stores' },
        {
            type: 'entries',
            items: [
                { name: '`page`', text: 'Choose a tool by name when several have config files. For a custom build give a command array such as `[\'node\', \'build.mjs\']`.' },
                { name: '`stores`', text: 'List of store names to use by default for upload, release and store commands.' },
            ],
        },
        { type: 'p', text: 'An explicit `page` applies to all page outputs. Omit it to let each static output use its own `source` alongside your bundler. In `files`, list exact relative paths with stable ASCII filenames and no spaces.' },
        { type: 'h2', id: 'export', text: 'Publishing' },
        { type: 'p', text: 'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).' },
        { type: 'h2', id: 'quickjs', text: 'QuickJS' },
        {
            type: 'p',
            text: 'Use the [QuickJS extension](/extensions/quickjs/) to build a release executable on macOS or for Linux ARM64. Supply a Rust file, a C++ header with declarations in `quickjs_api`, or both. This example uses Rust on an Apple silicon Mac.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import quickjs from '@crossbind/extension-quickjs';

export default {
    name: 'arithmetic',
    platforms: ['host'],
    arch: process.arch,
    output: 'quickjs',
    extensions: [quickjs({ rust: 'numbers.rs' })],
};`,
        },
        {
            type: 'code',
            file: 'numbers.rs',
            code: `pub fn double_it(n: i32) -> i32 { n * 2 }`,
        },
        {
            type: 'code',
            file: 'demo.mjs',
            code: `import { doubleIt } from 'native';
print(doubleIt(21));`,
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx crossbind build -o quickjs
./dist/quickjs.darwin-arm64 demo.mjs`,
        },
        {
            type: 'p',
            text: 'The script prints `42`. Each script runs in its own context. For C++ add `header` to `quickjs()` and list the source folders in `nativeDir`.',
        },
        {
            type: 'p',
            text: 'QuickJS runs queued promise jobs. Top-level `await` must finish without external events.',
        },
        {
            type: 'p',
            text: 'Set `CROSSBIND_QUICKJS_CACHE` to an absolute directory outside `node_modules` to store the QuickJS source archive. The default is `~/.crossbind/cache/quickjs`.',
        },
        { type: 'h2', id: 'lambda', text: 'AWS Lambda' },
        {
            type: 'p',
            text: 'The [Lambda extension](/extensions/lambda/) packages `index.mjs` as `index.handler`. Use `handler` to select a different source file. Omit `prebuilt` to [build from source](/guide/node/#functions).',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import lambda from '@crossbind/extension-lambda';

export default {
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: 'lambda',
    extensions: [lambda({ prebuilt: 'native/{arch}' })],
};`,
        },
        {
            type: 'p',
            text: 'For Lambda and Vercel, `prebuilt` is a directory relative to the project root. For each `{arch}`, include `<name>.linux-<arch>.node`, `<name>.native.cjs` and any `data/` files. Replace `<name>` with the project name.',
        },
        {
            type: 'p',
            text: 'Only handlers built with `prebuilt` can import bindings from the virtual module `crossbind/native`. Node.js cannot load it directly. These examples use an addon that exports `rustDouble`.',
        },
        {
            type: 'code',
            file: 'index.mjs',
            code: `import { rustDouble } from 'crossbind/native';

export async function handler({ value }) {
    return { doubled: rustDouble(value) };
}`,
        },
        { type: 'h2', id: 'vercel', text: 'Vercel' },
        {
            type: 'p',
            text: 'The [Vercel extension](/extensions/vercel/) bundles the default export of `serve.mjs` for the Node.js runtime. Set `handler` to change the source file. Each architecture gets its own Build Output API v3 directory.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import vercel from '@crossbind/extension-vercel';

export default {
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: 'vercel',
    extensions: [vercel({ prebuilt: 'native/{arch}' })],
};`,
        },
        {
            type: 'code',
            file: 'serve.mjs',
            code: `import { rustDouble } from 'crossbind/native';

export default function serve(request, response) {
    response.end(String(rustDouble(21)));
}`,
        },
        { type: 'h2', id: 'function-dependencies', text: 'Lambda and Vercel dependencies' },
        {
            type: 'p',
            text: 'In installed dependencies, the build bundles JavaScript and JSON loaded by `import` or `require` with literal paths. `#imports` must resolve to files inside the same package. Project code cannot import relative `.json` files.',
        },
        {
            type: 'p',
            text: 'Use `runtimePackages` for packages that read files at runtime, compute `require` paths or use `__dirname` or `__filename`. Map each direct dependency to package-relative files. The build includes `package.json` automatically and expands `{arch}` to the target CPU.',
        },
        {
            type: 'p',
            text: 'For a JSON file in `runtimePackages`, use `with { type: \'json\' }` in the ESM import. JSON exports only `default`.',
        },
        { type: 'h2', id: 'raspberry-pi', text: 'Raspberry Pi' },
        {
            type: 'p',
            text: 'The [Raspberry Pi extension](/extensions/raspberry-pi/) builds a fullscreen Linux ARM64 kiosk as a Debian package. `labwc: true` writes a separate `.labwc` snippet and leaves autostart unchanged. For an existing app with a bundler, use `piDeb()` and set `without` to `["deb", "tar-gz"]`.',
        },
        {
            type: 'p',
            text: 'In `piKiosk()`, use a synchronous `prepare(directory)` to edit only the listed copies.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import { piKiosk } from '@crossbind/extension-raspberry-pi';

export default piKiosk({
    root: import.meta.dirname,
    id: 'org.example.museum',
    name: 'Museum',
    source: 'public',
    files: ['index.html', 'start.js'],
    labwc: true,
});`,
        },
        { type: 'h2', id: 'freebsd', text: 'FreeBSD' },
        {
            type: 'p',
            text: 'The [FreeBSD extension](/extensions/freebsd/) uses Clang on FreeBSD amd64. To cross-compile, put `clang`, `clang++` and `ld.lld` on `PATH`. Set `CROSSBIND_FREEBSD_SYSROOT` or the `sysroot` option to the absolute path of an extracted FreeBSD 14.4 amd64 base system.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import freebsd from '@crossbind/extension-freebsd';
import cpp from '@crossbind/extension-cpp';

export default {
    platforms: ['freebsd'],
    arch: 'x64',
    output: ['executable', 'node-addon'],
    extensions: [freebsd(), cpp()],
};`,
        },
        { type: 'h2', id: 'fastly', text: 'Fastly Compute' },
        {
            type: 'p',
            text: 'The [Fastly extension](/extensions/fastly/) packages an HTTP handler locally. Match the project name in `fastly.toml`. A prebuilt Wasm module must export `_start` and import `fastly_http_resp.send_downstream`.',
        },
        {
            type: 'p',
            text: 'The build downloads missing archives and checks their hashes before running `Fastly CLI 18.0.0` and, for C++, `WASI SDK 35`. Rust builds also fetch the `wasm32-wasip1` standard library.',
        },
        {
            type: 'code',
            file: 'fastly.toml',
            code: `manifest_version = 3
name = "profile-api"
language = "other"`,
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import fastly from '@crossbind/extension-fastly';

export default {
    name: 'profile-api',
    platforms: ['fastly'],
    arch: 'wasm32',
    output: 'fastly-wasm',
    extensions: [fastly({ wasm: 'bin/main.wasm' })],
};`,
        },
        {
            type: 'p',
            text: 'Run `npx crossbind build` to create `handler.tar.gz`. To build from source, select `fastly-cpp` for `main.cpp` or `fastly-rust` for `main.rs` with `Cargo.toml` and `Cargo.lock`. Override these paths with `cpp` or `rust` and list additional source files in `inputs`.',
        },
        {
            type: 'p',
            text: '`fastly-rust` requires Rust 1.99.1. To change the cache directory from `~/.crossbind/cache/fastly`, set `CROSSBIND_FASTLY_CACHE` to an absolute path. With `CROSSBIND_FASTLY_OFFLINE=1`, missing archives stop the build and Cargo uses `--frozen`.',
        },
        { type: 'h2', id: 'web-extension', text: 'Browser extensions' },
        {
            type: 'p',
            text: 'The [browser extension package](/extensions/web-extension/) copies the files you list from `source`. Include a Manifest V3 popup and service worker. Firefox uses the worker as a background script. Declare the data your extension actually collects.',
        },
        {
            type: 'p',
            text: 'Put `zip` on `PATH` for Chrome and Firefox. All three browsers use the offline profile. Set `connect-src \'self\'` and `script-src \'self\' \'wasm-unsafe-eval\'` exactly as shown.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import { chrome, firefox } from '@crossbind/extension-web-extension';

const assets = {
    root: import.meta.dirname,
    source: 'src',
    files: ['manifest.json', 'popup.html', 'popup.js', 'worker.js', 'answer.wasm'],
};

export default {
    page: 'chrome',
    platforms: ['wasm'],
    output: ['chrome', 'firefox'],
    extensions: [
        chrome(assets),
        firefox({ ...assets, id: 'answer@example.org', dataCollection: { required: ['none'] } }),
    ],
};`,
        },
        {
            type: 'code',
            file: 'src/manifest.json',
            code: `{
    "manifest_version": 3,
    "name": "Answer",
    "version": "1.0.0",
    "action": { "default_popup": "popup.html" },
    "background": { "service_worker": "worker.js" },
    "content_security_policy": {
        "extension_pages": "script-src 'self' 'wasm-unsafe-eval'; object-src 'none'; connect-src 'self';"
    }
}`,
        },
        {
            type: 'p',
            text: 'Run `npx crossbind build` to create the two ZIPs and a Firefox source archive. On macOS with Xcode, also import `safari`, add `safari` to `output` and add the following call to `extensions`. Supply a 1024 × 1024 PNG at the project root. Both the macOS and iOS apps are unsigned.',
        },
        {
            type: 'p',
            text: 'All three extensions can edit the staged files and manifest in `prepare(directory, context, manifest)`. Return `{ files: [...] }` listing any new files.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `safari({ ...assets, name: 'Answer', id: 'org.example.answer', icon: 'icon.png' })`,
        },
        { type: 'h2', id: 'figma', text: 'Figma' },
        {
            type: 'p',
            text: 'The [Figma extension](/extensions/figma/) copies the listed files to `figma/`. Set `main` to `code.js` and `ui` to `ui.html` in `src/manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in the UI script.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import figma from '@crossbind/extension-figma';

export default {
    platforms: ['wasm'],
    output: 'figma',
    extensions: [figma({
        root: import.meta.dirname,
        source: 'src',
        files: ['manifest.json', 'code.js', 'ui.html'],
        wasm: 'answer.wasm',
    })],
};`,
        },
        { type: 'h2', id: 'obsidian', text: 'Obsidian' },
        {
            type: 'p',
            text: 'The [Obsidian extension](/extensions/obsidian/) names the plugin folder after the `id` in `manifest.json`. Put `new Uint8Array([/* crossbind.wasm */])` once in `main.js`. Omit `styles.css` from `files` if unused.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import obsidian from '@crossbind/extension-obsidian';

export default {
    platforms: ['wasm'],
    output: 'obsidian',
    extensions: [obsidian({
        root: import.meta.dirname,
        source: 'src',
        files: ['manifest.json', 'main.js', 'styles.css'],
        wasm: 'answer.wasm',
    })],
};`,
        },
        {
            type: 'p',
            text: 'Figma and Obsidian accept a `wasm` path relative to `root` or a function that takes the build context and returns a `Uint8Array`, optionally through a promise. Omit `wasm` if the script already contains the bytes.',
        },
        { type: 'h2', id: 'vscode', text: 'VS Code' },
        {
            type: 'p',
            text: 'The [VS Code extension](/extensions/vscode/) uses `vsce` on `PATH` to build two VSIX packages. First bundle the scripts named by `main` and `browser` in `package.json`. Each package includes its script and the shared `files`. List extra assets under `host` or `web`.',
        },
        {
            type: 'p',
            text: 'Build on macOS or Linux with `@vscode/vsce` 4.1.1.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import vscode from '@crossbind/extension-vscode';

export default {
    platforms: ['host', 'wasm'],
    output: 'vscode',
    extensions: [vscode({
        manifest: 'package.json',
        files: ['LICENSE'],
        host: ['addon.node'],
        web: ['answer.wasm'],
    })],
};`,
        },
        { type: 'h2', id: 'uxp', text: 'Adobe UXP' },
        {
            type: 'p',
            text: 'On macOS the [Adobe UXP extension](/extensions/uxp/) reads a Photoshop manifest v6. Set `host.app` to `PS`, `host.minVersion` to `24.2.0` or later, `requiredPermissions.enableAddon` to `true` and `addon.name` to `counter.uxpaddon`.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import uxp from '@crossbind/extension-uxp';

export default {
    platforms: ['macos'],
    arch: process.arch,
    output: 'uxp-node',
    extensions: [
        uxp({
            root: import.meta.dirname,
            manifest: 'plugin/manifest.json',
            files: { 'main.js': 'plugin/main.js' },
            cpp: ['addon.cpp'],
            headers: ['counter.h'],
            rust: 'counter.rs',
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'Map each plugin path in `files` to a source under `root`. Set `main` to `main.js`. Guard Node-API registration with `CROSSBIND_NODE_CHECK`. Run `npx crossbind build` to create `dist/counter.node` for local tests. Set `NODE_INCLUDE_DIR` if Node headers are elsewhere.',
        },
        {
            type: 'code',
            file: 'plugin/manifest.json',
            code: `{
    "manifestVersion": 6,
    "id": "org.example.counter",
    "name": "Counter",
    "version": "1.0.0",
    "host": { "app": "PS", "minVersion": "24.2.0" },
    "main": "main.js",
    "addon": { "name": "counter.uxpaddon" },
    "requiredPermissions": { "enableAddon": true },
    "entrypoints": [
        { "type": "command", "id": "check", "label": { "default": "Check" } }
    ]
}`,
        },
        {
            type: 'p',
            text: 'For Photoshop, select `uxp` and point `UXP_HYBRID_SDK` at the extracted SDK. Alternatively, replace `cpp`, `headers` and `rust` with `prebuilt: "counter.uxpaddon"`. The local plugin in `dist/<id>/` includes `mac/<arch>/counter.uxpaddon`. Packaging as `.ccx` is separate.',
        },
        {
            type: 'p',
            text: '`uxp-node` tests the native code in Node.js. Verify the plugin separately in Photoshop.',
        },
        { type: 'h2', id: 'tv', text: 'Tizen TV / webOS TV' },
        {
            type: 'p',
            text: 'The [TV extension](/extensions/tv/) packages one page for Samsung and LG. Place `config.xml`, `appinfo.json` and a square PNG at the project root. Both manifests should reference `index.html` and `icon.png`.',
        },
        {
            type: 'p',
            text: 'Both outputs accept a custom `manifest` path. Return `{ files: [...] }` from `prepare(directory, context)` for generated assets. On Tizen, `archive` names the widget file.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import { tizen, webos } from '@crossbind/extension-tv';

const assets = {
    root: import.meta.dirname,
    source: 'src',
    files: ['index.html', 'app.js', 'answer.wasm'],
    icon: 'icon.png',
};

export default {
    page: 'tizen',
    platforms: ['wasm'],
    output: ['tizen', 'webos'],
    extensions: [tizen(assets), webos({ ...assets, source: null })],
};`,
        },
        {
            type: 'p',
            text: 'With `source: null`, webOS reuses the page selected by `page`. List assets in `files` and omit `exclude` from `appinfo.json`.',
        },
        {
            type: 'p',
            text: 'The unsigned Tizen widget needs `zip` and `unzip`. The webOS IPK requires `ares-package` and the `tv` profile in `ares-config`. Run `npx crossbind build` to create both archives.',
        },
        { type: 'h2', id: 'android-devices', text: 'Android TV / Wear OS' },
        {
            type: 'p',
            text: 'For Android TV and Wear OS, set `ANDROID_HOME` to an SDK with platform 36, Build Tools 37.0.0 and NDK 30.0.16248370. Install JDK 17 or later and Gradle 9.8.1. Gradle runs offline and needs its dependencies cached. Check the tools with `npx crossbind doctor`.',
        },
        {
            type: 'p',
            text: 'On macOS or Linux, run the command for your target once online. `prepare()` downloads the Gradle dependencies to `GRADLE_USER_HOME` (default `~/.gradle`).',
        },
        {
            type: 'p',
            text: 'Under `main`, supply `AndroidManifest.xml`, `java/`, `res/` and any `assets/`. Use the Java namespace as `id`. List JNI sources in `cpp` and extra headers in `headers`. The default `library` name is `screen`.',
        },
        {
            type: 'p',
            text: 'Select `arm64` once to build both ABIs. Each output produces `<name>-<output>.apk` and `<name>-<output>.aab` in `dist/`, signed with a debug key for testing.',
        },
        { type: 'h2', id: 'android-tv', text: 'Android TV' },
        {
            type: 'p',
            text: 'Beside [`app()`](/guide/apps/#config), `androidTV({ banner })` gives the app a package of its own for TVs. The banner is a PNG of 320 × 180, by which a TV shows the app.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import androidTV from '@crossbind/extension-android-tv';
import app from '@crossbind/extension-app';

export default {
    platforms: ['android'],
    output: ['app', 'android-tv'],
    extensions: [
        app({ id: 'com.example.app' }),
        androidTV({ banner: 'tv-banner.png' }),
    ],
};`,
        },
        {
            type: 'p',
            text: '`crossbind build -p android -o android-tv` builds that package alone: `<name>-android-tv.apk`, and an `.aab` with an upload key. It runs from Android 12 on and holds 32-bit code too, which many a TV runs alone. Google Play takes it apart from the phone’s, on a TV track and with a build number of its own.',
        },
        {
            type: 'p',
            text: 'In 32-bit code, `std::fstream` does not seek past 2 GiB in a file and `std::filesystem::resize_file` does not make a file larger than that, a limit of the NDK’s C++ library. Use `fopen` and `fseeko` for such files.',
        },
        {
            type: 'p',
            text: 'In the page, `takeArrows()` from `@crossbind/extension-android-tv/page` has the arrows of the remote move the focus from control to control. On any other device it does nothing.',
        },
        {
            type: 'p',
            text: 'Without `app()`, the extension builds a TV app of your own Android sources. Prepare it once:',
        },
        {
            type: 'code',
            file: 'shell',
            code: `node --input-type=module -e "import { prepare } from '@crossbind/extension-android-tv'; prepare()"`,
        },
        {
            type: 'p',
            text: 'This one builds for ARMv7 and ARM64 from API 31. Require `android.software.leanback` in the manifest, declare a `LEANBACK_LAUNCHER` activity and a banner, and make `android.hardware.touchscreen` optional.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import androidTV from '@crossbind/extension-android-tv';

export default {
    platforms: ['android'],
    arch: 'arm64',
    output: 'android-tv',
    extensions: [
        androidTV({
            root: import.meta.dirname,
            id: 'org.example.tv',
            main: 'app/src/main',
            cpp: ['bridge.cpp'],
        }),
    ],
};`,
        },
        { type: 'h2', id: 'wear-os', text: 'Wear OS' },
        {
            type: 'code',
            file: 'shell',
            code: `node --input-type=module -e "import { prepare } from '@crossbind/extension-wear-os'; prepare()"`,
        },
        {
            type: 'p',
            text: 'The [Wear OS extension](/extensions/wear-os/) builds for ARM64 and x64 from API 33. Require `android.hardware.type.watch` in the manifest, declare a `LAUNCHER` activity and set `com.google.android.wearable.standalone` to `true`.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import wearOS from '@crossbind/extension-wear-os';

export default {
    platforms: ['android'],
    arch: 'arm64',
    output: 'wear-os',
    extensions: [
        wearOS({
            root: import.meta.dirname,
            id: 'org.example.wear',
            main: 'app/src/main',
            cpp: ['bridge.cpp'],
        }),
    ],
};`,
        },
        { type: 'h2', id: 'swiftui', text: 'SwiftUI' },
        {
            type: 'p',
            text: 'On a Mac, install Xcode, the selected SDKs and XcodeGen. For all three platforms, call `swiftui()` once. List `swift` files, the `cpp` source and the bridging `header` relative to `root`. Use `headers` for extra headers and `resources` for files to copy to the bundle root.',
        },
        {
            type: 'p',
            text: 'The minimum OS defaults to each SDK version. Setting `deployment` overrides it for all platforms. List individual files with unique basenames in `resources`.',
        },
        {
            type: 'code',
            file: 'counter.h',
            code: `#ifndef EXAMPLE_COUNTER_H
#define EXAMPLE_COUNTER_H

#ifdef __cplusplus
extern "C"
#endif
int twice(int value);

#endif`,
        },
        {
            type: 'code',
            file: 'counter.cpp',
            code: `#include "counter.h"

int twice(int value) {
    return value * 2;
}`,
        },
        {
            type: 'code',
            file: 'Counter.swift',
            code: `import SwiftUI

@main
struct CounterApp: App {
    var body: some Scene {
        WindowGroup { Text(String(twice(21))) }
    }
}`,
        },
        {
            type: 'p',
            text: 'Optionally set `rust` to a `no_std` crate directory with a `Cargo.lock` file. Its object must have no unresolved symbols. Install Rust nightly with `rust-src` and select the toolchain with `CROSSBIND_APPLE_RUST_TOOLCHAIN`.',
        },
        {
            type: 'p',
            text: '`npx crossbind build` writes `Counter.app` and `lib<sdk>-arm64.a` under `dist/<platform>/<arch>/`. Device apps are unsigned. Simulator apps use an ad hoc signature.',
        },
        { type: 'h2', id: 'visionos', text: 'visionOS' },
        {
            type: 'p',
            text: 'The [visionOS extension](/extensions/visionos/) uses `xros` for the device and `xrsimulator` for the simulator.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import visionos, { swiftui } from '@crossbind/extension-visionos';

export default {
    platforms: ['visionos'],
    arch: ['device', 'simulator'],
    output: 'swiftui',
    extensions: [
        visionos(),
        swiftui({
            root: import.meta.dirname,
            id: 'org.example.Counter',
            name: 'Counter',
            swift: ['Counter.swift'],
            cpp: 'counter.cpp',
            header: 'counter.h',
        }),
    ],
};`,
        },
        { type: 'h2', id: 'tvos', text: 'tvOS' },
        {
            type: 'p',
            text: 'The [tvOS extension](/extensions/tvos/) uses `appletvos` for Apple TV and `appletvsimulator` for the simulator.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import tvos, { swiftui } from '@crossbind/extension-tvos';

export default {
    platforms: ['tvos'],
    arch: ['device', 'simulator'],
    output: 'swiftui',
    extensions: [
        tvos(),
        swiftui({
            root: import.meta.dirname,
            id: 'org.example.Counter',
            name: 'Counter',
            swift: ['Counter.swift'],
            cpp: 'counter.cpp',
            header: 'counter.h',
        }),
    ],
};`,
        },
        { type: 'h2', id: 'watchos', text: 'watchOS' },
        {
            type: 'p',
            text: 'The [watchOS extension](/extensions/watchos/) uses `watchos` for Apple Watch and `watchsimulator` for the simulator. ARM64 device builds require watchOS 26.0 or later.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import watchos, { swiftui } from '@crossbind/extension-watchos';

export default {
    platforms: ['watchos'],
    arch: ['device', 'simulator'],
    output: 'swiftui',
    extensions: [
        watchos(),
        swiftui({
            root: import.meta.dirname,
            id: 'org.example.Counter',
            name: 'Counter',
            swift: ['Counter.swift'],
            cpp: 'counter.cpp',
            header: 'counter.h',
        }),
    ],
};`,
        },
        { type: 'h2', id: 'harmonyos', text: 'HarmonyOS NEXT' },
        {
            type: 'p',
            text: 'The [HarmonyOS extension](/extensions/harmonyos/) prepares an ARM64 module in `dist/entry/` without an SDK. Each module key names a native library. Import `libcounter.so` and `librustcounter.so` in ArkTS. The bridge receives the module name as `CROSSBIND_HARMONY_NAME`.',
        },
        {
            type: 'p',
            text: 'Merge `dist/entry/` into an existing application module.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import harmonyos from '@crossbind/extension-harmonyos';

export default {
    platforms: ['harmonyos'],
    arch: 'arm64',
    output: 'harmonyos',
    extensions: [
        harmonyos({
            root: import.meta.dirname,
            name: 'entry',
            modules: {
                counter: { bridge: 'bridge.cpp', cpp: ['counter.cpp'], types: 'index.d.ts' },
                rustcounter: { bridge: 'bridge.cpp', rust: 'counter.rs', types: 'index.d.ts' },
            },
            headers: ['counter.h'],
            ets: ['Counter.ets'],
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'To build `dist/arm64-v8a/*.so`, select `harmonyos-native` and set `OHOS_NDK_HOME` to the SDK’s `openharmony/native` directory. Rust needs `aarch64-unknown-linux-ohos`. Set `OHOS_RUST_SYSROOT` for a custom sysroot. Build the HAP separately in DevEco Studio. The app needs a matching `libc++_shared.so` from the SDK.',
        },
        {
            type: 'p',
            text: 'To test with Node-API 7, select `harmonyos-node`, platform `macos` or `linux`, and `arch: process.arch`. Use `CROSSBIND_HARMONY_NODE` to select the Node code in the bridge. CMake 3.18 or later builds `dist/host/*.node` for local tests.',
        },
        { type: 'h2', id: 'godot', text: 'Godot' },
        {
            type: 'p',
            text: 'Install the [Godot extension](/extensions/godot/) and matching export templates. Enable the crossbind plugin in Godot. For Gradle and [OpenXR](/reference/js/xr/#godot), keep `godot()` to export an ARM64 APK, or an app bundle for Google Play.',
        },
        {
            type: 'p',
            text: 'For Android phones, this configuration includes `arm64-v8a` and `x86_64`. Use the stock APK template, disable Gradle and set `package/unique_name` to an explicit ID such as `com.example.game`.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import godot from '@crossbind/extension-godot';

export default {
    output: 'godot',
    platforms: ['android'],
    extensions: [godot({ androidBundle: true })],
};`,
        },
        {
            type: 'p',
            text: 'Install JDK 17 and `python3`. Point `ANDROID_HOME` at an SDK with Build Tools 35 or later.',
        },
        { type: 'code', file: 'shell', code: 'npx crossbind build -o godot -p android -b debug\nnpx crossbind build -o godot -p android -b release' },
        {
            type: 'p',
            text: 'Debug builds and releases without an upload key produce an APK signed for testing. For a release APK and AAB, configure the [upload key](/guide/google-play/#upload-key) and set `BUNDLETOOL_CLASSPATH` to the bundletool JAR and its dependencies.',
        },
        {
            type: 'p',
            text: 'For an AAB, use Godot 4.6.3 with matching templates. The build requires `targetSdkVersion` of at least 36 and `compileSdkVersion` at least as high.',
        },
        {
            type: 'p',
            text: 'For a TV, keep `godot()` and set `arch: [\'arm64\', \'arm\']`, since many a TV runs 32-bit code alone. In the preset, select `arm64-v8a` and `armeabi-v7a`, use the Gradle build, set `gradle_build/min_sdk` to `31` and turn on `package/show_in_android_tv`. For Google Play, add a banner and an optional `android.hardware.touchscreen` to the manifest of the project’s Android build template.',
        },
        {
            type: 'p',
            text: 'Change `platforms` for other targets. macOS builds are universal by default. On Windows and Linux, each preset selects one CPU with `binary_format/architecture` (`x86_64` or `arm64`).',
        },
        {
            type: 'p',
            text: 'Linux and Windows default to x64. For ARM64, pass `-a arm64` and set `binary_format/architecture` to `arm64` in the preset. In a project with a preset for each CPU, `-a` picks the preset.',
        },
        {
            type: 'p',
            text: 'On a Mac with Xcode, set `application/export_project_only=true` and `application/bundle_identifier` in the iOS preset. The device build produces an unsigned `.xcarchive` and the simulator build an unsigned `.app`.',
        },
        {
            type: 'p',
            text: 'The iOS simulator template in Godot 4.6.1 contains only `x86_64`. An `arm64` simulator needs a compatible template and GDExtension.',
        },
        {
            type: 'p',
            text: 'Rust dependencies require an `arm64` simulator template. Use `-a device` to build just the device archive.',
        },
        { type: 'h2', id: 'unity', text: 'Unity' },
        {
            type: 'p',
            text: 'On macOS, the [Unity extension](/extensions/unity/) packages C# scripts and native libraries for Unity 6000.3. Each key in `libraries` names a library. Supply a C++ source, a standalone Rust file or a `.dylib` for the host architecture.',
        },
        {
            type: 'p',
            text: 'The package `displayName` defaults to `assembly`.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import unity from '@crossbind/extension-unity';

export default {
    platforms: ['macos'],
    arch: process.arch,
    output: 'unity',
    extensions: [
        unity({
            root: import.meta.dirname,
            name: 'org.example.counter',
            version: '1.0.0',
            assembly: 'Example.Counter',
            scripts: ['Counter.cs'],
            libraries: { counter: 'counter.cpp' },
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'List extra C++ headers in `headers` and C# tests in `tests`. Run `npx crossbind build` to create `dist/org.example.counter-1.0.0.tgz` with an ad hoc signature on `libcounter.dylib`. Packaging works without Unity Editor.',
        },
        { type: 'h2', id: 'unreal', text: 'Unreal Engine' },
        {
            type: 'p',
            text: 'The [Unreal Engine extension](/extensions/unreal/) uses `zip` to package plugin sources and prebuilt Win64 DLLs in `Counter-Win64.zip`. Declare the DLLs in `RuntimeDependencies` in the build rules. Packaging skips UnrealBuildTool.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import unreal from '@crossbind/extension-unreal';

export default {
    platforms: ['windows'],
    arch: 'x64',
    output: 'unreal',
    extensions: [
        unreal({
            root: import.meta.dirname,
            name: 'Counter',
            files: [
                'Counter/Counter.uplugin',
                'Counter/Source/Counter/Counter.Build.cs',
                'Counter/Source/Counter/Private/Counter.cpp',
                'Counter/Binaries/Win64/Counter.dll',
            ],
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'In `Counter.uplugin`, set `FileVersion` to `3` and `SupportedTargetPlatforms` to `["Win64"]`. Declare one `Runtime` module named `Counter` with `PlatformAllowList` set to `["Win64"]`.',
        },
        { type: 'h2', id: 'defold', text: 'Defold' },
        {
            type: 'p',
            text: 'On a Mac with Apple silicon, the [Defold extension](/extensions/defold/) builds `libcounter.a` for `arm64-osx` without calling Extender. Match the name in `ext.manifest` to `DM_DECLARE_EXTENSION` in the C++ bridge.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import defold from '@crossbind/extension-defold';

export default {
    platforms: ['macos'],
    arch: 'arm64',
    output: 'defold',
    extensions: [
        defold({
            root: import.meta.dirname,
            name: 'counter',
            manifest: 'ext.manifest',
            sources: ['src/extension.cpp'],
            headers: ['include/counter.h'],
            cpp: 'counter.cpp',
            rust: 'counter.rs',
        }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'Supply `cpp`, a standalone `rust` source or both. The `library` option defaults to `name`. Copy either `dist/cpp/counter/` or `dist/rust/counter/` into the game.',
        },
        { type: 'h2', id: 'cocos', text: 'Cocos Creator' },
        {
            type: 'p',
            text: 'On macOS, the [Cocos Creator extension](/extensions/cocos/) maps each destination in `files` to a source under `root`. It packages the TypeScript, CMake and native sources in `Counter-Creator-3.8.7.zip` without compiling them.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import cocos from '@crossbind/extension-cocos';

const files = {
    'assets/Counter.ts': 'Counter.ts',
    'native/engine/mac/PreCounter.cmake': 'PreCounter.cmake',
    'native/engine/mac/counter/Counter.cpp': 'Counter.cpp',
};

export default {
    platforms: ['macos'],
    arch: process.arch,
    output: 'cocos',
    extensions: [cocos({ root: import.meta.dirname, name: 'Counter', files })],
};`,
        },
        {
            type: 'p',
            text: 'Each source must be nonempty and at most 1 MiB, with a total limit of 32 MiB. First export the macOS project so that `native/engine/mac/CMakeLists.txt` exists.',
        },
        {
            type: 'p',
            text: 'Install `zip` and `unzip`. To add a trusted archive to an exported Creator 3.8.7 project, call the named export `install(project, archive, { name: "Counter", files: Object.keys(files) })`. It preserves local edits.',
        },
        { type: 'h2', id: 'steam-deck', text: 'Steam Deck' },
        {
            type: 'p',
            text: 'The [Steam Deck extension](/extensions/steam-deck/) uses `tar` on macOS or Linux to package the entire `export/` directory. Supply a Linux x64 executable linked statically or against glibc. Exclude symlinks and reserve `launch.sh` for the launcher.',
        },
        {
            type: 'code',
            file: 'crossbind.config.mjs',
            code: `import steamDeck, { deckGame } from '@crossbind/extension-steam-deck';

export default {
    platforms: ['linux'],
    arch: 'x64',
    output: 'game',
    extensions: [
        deckGame({ root: import.meta.dirname, source: 'export', executable: 'game.x86_64' }),
        steamDeck({ appId: 1000, depotId: 1001 }),
    ],
};`,
        },
        {
            type: 'p',
            text: 'Replace the sample IDs. The `.steam.tar.gz` archive includes a local SteamPipe preview. The build runs without signing in or uploading files. If your Linux x64 app already declares its executable, use its existing `output` with `steamDeck({ appId, depotId })` and omit `deckGame()`.',
        },
        { type: 'h2', id: 'types', text: 'Type declarations' },
        {
            type: 'entries',
            items: [
                { name: '`dts`', text: 'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.' },
            ],
        },
        { type: 'h2', id: 'advanced', text: 'License metadata' },
        {
            type: 'entries',
            items: [
                { name: '`sourceTag`', text: 'Tag identifying the source revision in the license information.' },
            ],
        },
        { type: 'h2', id: 'runtime', text: 'Runtime settings' },
        { type: 'p', text: 'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.' },
    ],
};
