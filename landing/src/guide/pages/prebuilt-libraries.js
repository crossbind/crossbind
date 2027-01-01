import { LIBRARIES_URL, SHOWCASE_COUNT } from '../../data.js';
import { fill } from '../../i18n/index.js';
import { WASI_TOOL_PORTS } from '../../ports/catalog.js';
import { RELEASE } from '../../release.js';

const DIST_TAG_SUFFIX = RELEASE.distTagSuffix;

export default {
    slug: 'prebuilt-libraries',
    title: 'Prebuilt libraries',
    description: 'Use a prebuilt C or C++ library from npm: add it, import its headers.',
    lede: `${SHOWCASE_COUNT} native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. \`crossbind add\` installs one with its package for each platform you build and lists it in \`crossbind.config.js\`; then import the library's own headers.`,
    blocks: [
        { type: 'h2', id: 'use', text: 'Add, import' },
        {
            type: 'p',
            text: '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.',
        },
        { type: 'code', file: 'shell', code: `npx crossbind add @crossbind/extension-gdal${DIST_TAG_SUFFIX}` },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import gdal from '@crossbind/extension-gdal';

export default {
    name: 'my-geo-app',
    extensions: [gdal()],
    output: 'browser',
    platforms: ['wasm'],
};`,
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { initNative, GDALVersionInfo } from '@crossbind/extension-gdal/gdal.h';

await initNative();
console.log(await GDALVersionInfo('RELEASE_NAME'));`,
        },
        {
            type: 'p',
            text: "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).",
        },

        { type: 'h2', id: 'platform-split', text: 'Meta package and platform variants' },
        {
            type: 'p',
            text: 'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.',
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx crossbind add @crossbind/extension-gdal${DIST_TAG_SUFFIX} -p macos,linux,windows`,
        },
        {
            type: 'entries',
            items: [
                { name: '`@crossbind/extension-gdal`', text: 'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.' },
                { name: '`-wasm`', text: 'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.' },
                { name: '`-android`', text: 'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).' },
                { name: '`-ios`', text: 'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).' },
                {
                    name: '`-darwin`, `-linux`, `-linuxmusl`, `-win32`',
                    text: 'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).',
                },
                { name: '`-wasi`', text: '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.' },
                { name: '`-standalone-napi`', text: 'Prebuilt Node-API addons: Node.js with nothing to build.' },
                { name: '`-standalone-wasi`', text: 'The upstream command-line tools, as npm commands that run on wasmtime.' },
            ],
        },
        {
            type: 'callout',
            tone: 'note',
            title: 'Licenses',
            text: "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).",
        },
        {
            type: 'p',
            text: 'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).',
        },

        { type: 'h2', id: 'catalog', text: 'The catalog' },
        {
            type: 'p',
            text: `[The catalog](${LIBRARIES_URL}) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.`,
        },

        { type: 'h2', id: 'standalone', text: 'Nothing to build' },
        {
            type: 'p',
            text: fill('Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.', { count: WASI_TOOL_PORTS.length }),
        },

        { type: 'h2', id: 'rebuild', text: 'Rebuilding from source' },
        {
            type: 'p',
            text: "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.",
        },
        {
            type: 'p',
            text: "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.",
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import gdal from '@crossbind/extension-gdal';

export default {
    extensions: [gdal({ features: ['jpeg2000'] })],
    overrides: {
        zlib: { rebuild: true },
        proj: {
            getBuildParams: (base, ...args) => [...base(...args), '-DENABLE_TIFF=OFF'],
        },
    },
};`,
        },
        {
            type: 'p',
            text: '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.',
        },
    ],
};
