export default {
    slug: 'licenses',
    title: 'Open-source licenses',
    description: 'List the licenses a build carries, show them on a screen of the app, and keep a closed app that links LGPL libraries within the license.',
    lede: 'Every crossbind build knows what it carries, each component under its SPDX license: the native libraries, the runtime and the npm packages. `crossbind licenses` writes the notices and the SBOM, a page lists them with `licenses()`, and a closed app that links an LGPL library stays within the license by keeping the native code open and replaceable.',
    blocks: [
        { type: 'h2', id: 'notices', text: 'Notices and the SBOM' },
        {
            type: 'p',
            text: '`crossbind licenses` lists what a build bundles, under which license and from which source:',
        },
        {
            type: 'code',
            file: 'shell',
            code: `crossbind licenses                    # what is bundled, under which SPDX license, from which source
crossbind licenses --notices          # THIRD-PARTY-NOTICES.md for your app
crossbind licenses --sbom             # a CycloneDX SBOM, with the sources' hashes
crossbind licenses --check            # in CI: every license field is valid SPDX
crossbind licenses --platform wasm --notices --sbom`,
        },
        {
            type: 'p',
            text: '`--platform` adds the copies a library vendors, as GDAL\'s own libpng and giflib, the toolchain runtime the build links statically (Emscripten\'s libraries and LLVM\'s libc++ for wasm, with the crossbind runtime its glue bundles; wasi-libc for wasi; libc++ and mingw-w64 for Linux and Windows addons) and the build\'s Rust, each crate it links and Rust\'s standard library ([Rust\'s licenses](/reference/extension-options/rust/#licenses)). Without it, `--notices` and `--sbom` warn when a library vendors copies. A Node-API package\'s `LICENSE`, SBOM and license field come from `--package` ([Publish addons as packages](/guide/node/#publish-addons)); every option is in [crossbind licenses](/reference/cli/licenses/).',
        },

        { type: 'h2', id: 'in-the-app', text: 'A licenses screen' },
        {
            type: 'p',
            text: 'A page lists what it and its app carry, for a screen of open-source licenses, with `licenses()` from `crossbind/licenses`:',
        },
        {
            type: 'code',
            file: 'src/licenses.js',
            code: `import { licenses } from 'crossbind/licenses';

for (const { name, version, license, source, text } of await licenses()) {
    // license is an SPDX expression; text holds the component's license files, each under its file's name, or is null
}`,
        },
        { type: 'p', text: 'Each component is listed once:' },
        {
            type: 'ul',
            items: [
                'the libraries the module links, with the copies they vendor, by the names their projects give them;',
                'what the app\'s host carries, as `crossbind licenses -e app --platform <platform>` lists it: crossbind\'s runtime, Hermes, JSI\'s `jsi.cpp`, webview/webview and what the platform adds;',
                'every npm package whose modules or files the page\'s bundle holds, the fonts a stylesheet takes from a package among them, with the license files the package carries (`LICENSE`, `COPYING`, `NOTICE`, `OFL`), but for the project\'s own package and private ones.',
            ],
        },
        {
            type: 'p',
            text: 'In a build of a page that imports `crossbind/licenses`, every tool that builds the page with crossbind writes the list as `crossbind-licenses.json` beside crossbind\'s glue: Vite, Rollup, Rolldown, Rsbuild, Rspack, webpack, esbuild, Bun and Next under webpack. The app carries it beside the glue, and `licenses()` reads it from the base the page loads the glue from, which no route of the page moves: a page under a subfolder, Vite\'s `base`, webpack\'s public path or Next\'s `basePath` or `assetPrefix` finds it. esbuild and Bun write it where the build writes the page, which an `outdir` or an `outfile` names, and stop without one. The same page built for the web lists its wasm module\'s runtime in place of the host\'s: Emscripten\'s libraries, LLVM\'s C++ runtime and crossbind\'s runtime, the first two with the texts and versions the build copied out of the web image. The dev server has no list, so there `licenses()` rejects, saying so.',
        },
        {
            type: 'p',
            text: 'Turbopack, Next\'s default, says nothing of the modules a build holds: `next build` under Turbopack stops at a page that imports `crossbind/licenses`, naming the fix, `next build --webpack` or `crossbind app build --webpack`; `next dev` runs. A React Native app\'s bundle is no page, and Metro stops at the import.',
        },

        { type: 'h2', id: 'lgpl', text: 'A closed app with LGPL libraries' },
        {
            type: 'p',
            text: 'This is for an app whose crossbind dependencies include copyleft native libraries, as GEOS and libiconv in the geo stack today, and spatialite\'s license choice (`crossbind licenses` names them), while its own code is closed.',
        },
        {
            type: 'callout',
            tone: 'warn',
            title: 'Not legal advice',
            text: 'This is engineering guidance. For a product where much is at stake, have a licensing lawyer review it.',
        },
        {
            type: 'p',
            text: 'crossbind\'s default architecture already follows the most defensible LGPL pattern: all native code lives in open packages, your closed code is JavaScript, and the native artifact is a separate file, loaded at run time, that a user can replace. What remains is the notices, a pointer to the public sources, and keeping the artifact replaceable.',
        },
        { type: 'h3', text: 'Why the pattern works' },
        {
            type: 'p',
            text: 'The native artifact you ship, a wasm file, a `.so` or an xcframework, holds only open code: the LGPL libraries, the crossbind runtime and bridges (MIT), and openly published wrapper packages. Your closed part is JavaScript that calls the artifact\'s interface at run time, as a closed app that links an LGPL `.so` dynamically does (LGPL-3.0 §4(d)(1)). A user can take the public package sources, change the LGPL library, as `overrides` in `crossbind.config.js` does ([Build a dependency your way](/guide/customizing-a-build/#dependencies)), rebuild the artifact and swap the file, without touching your JavaScript.',
        },
        {
            type: 'p',
            text: 'The package recipes meet the duty to give the corresponding source and build scripts: `getURL(nativeVersion)` pins the exact upstream tarball, and `getBuildParams` holds the exact flags, both shown by `crossbind licenses`.',
        },
        { type: 'h3', text: 'Rules to keep it valid' },
        {
            type: 'ol',
            items: [
                '**No closed native code in the same artifact.** Keep `paths.native` empty in the closed app, and put any C++ you write, as the calls into the LGPL library, in an openly published crossbind package. Closed native code leaves this pattern: see the relink kit below.',
                '**Keep the artifact a separate file a user can replace.** Do not inline the wasm into the JavaScript bundle. On Android the `.so` already ships as a separate entry of the APK; on iOS, prefer a dynamic framework.',
                '**Pin and point.** Ship the notices `--notices` writes, which name the exact package versions, and keep the npm packages and their recipes public for those versions.',
                '**Keep the interface stable.** A user\'s modified library with the same interface has to work: document the API you call, and do not break it without need.',
            ],
        },
        { type: 'h3', text: 'Per platform' },
        {
            type: 'entries',
            items: [
                {
                    name: 'Web (wasm)',
                    text: 'The wasm file is fetched and instantiated at run time: the cleanest case. Serving the app is conveying it, so link the notices and the sources from the app.',
                },
                {
                    name: 'Android',
                    text: 'The `.so` sits inside the APK, and a user can repack and re-sign the APK with a modified one, a widely accepted pattern.',
                },
                {
                    name: 'iOS',
                    text: 'An xcframework or a dynamic framework. Code signing makes running a modified version contested even under the LGPL, as for every other way of shipping LGPL code on iOS: get legal review.',
                },
            ],
        },
        { type: 'h3', text: 'Sharp edges' },
        {
            type: 'ul',
            items: [
                '**Headers and templates.** LGPL §3 allows only small inline or template material, 10 lines or fewer, from a library\'s headers inside object code under another license. C APIs, as zlib\'s and iconv\'s, are safe; template-heavy C++ LGPL libraries are not. Keep closed native code free of LGPL headers: another reason to put the wrapper in an open package, and to license the wrapper\'s own headers permissively.',
                '**The wrapper\'s license.** Your wrapper package may be MIT, friendlier to its users while the LGPL stays on the library, or LGPL, the simplest single license. Both comply.',
                '**A relink kit, only for closed native code.** The LGPL then asks for your application\'s linkable objects and link commands, so users can relink with a modified library. crossbind already makes a static archive of your sources per target (`.crossbind/build/Source-*/…`); packaging them with the link command is by hand. On Android, the cleaner way is to build the LGPL dependency as its own `.so`, linked dynamically and replaceable in the APK, so your library never embeds it.',
                '**Android and iOS differ.** With no closed native code, Android needs nothing more: the whole `libreact-native-crossbind.so` builds from open code, and the system loads it at run time. iOS is the constrained platform: static xcframeworks link into the closed app\'s executable, so prefer dynamic frameworks there.',
            ],
        },
        { type: 'h3', text: 'Packages that link everything' },
        {
            type: 'p',
            text: 'A standalone Node-API package (`@crossbind/extension-<family>-standalone-napi`) and a `-standalone-wasi` tool link every component statically, so each carries the derived `license` field, the AND of every component\'s (as `… AND LGPL-2.1-only`), a `LICENSE` with every component\'s text, and `sbom.cdx.json`. Where one links an LGPL library, its `LICENSE` also names the source\'s tag and the steps to relink it with a modified library, as a `-standalone-wasi` tool\'s `THIRD-PARTY-LICENSES.md` does too; the tag is `licenses.sourceTag` ([crossbind.config.js](/reference/config/crossbind-config/#advanced)), `{name}@{version}` unless the project sets another. A Node-API addon stays a separate file the app loads at run time, which keeps it replaceable.',
        },
    ],
};
