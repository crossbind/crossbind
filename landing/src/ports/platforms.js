import { guideHref } from '../guide/nav.js';
import { fill, msg } from '../i18n/index.js';
import { referenceHref } from '../reference/nav.js';
import { RELEASE } from '../release.js';
import { httpComponentName, httpHandlerCode, spinManifestCode } from '../wasiHttp.js';
import { BIN_TARGET, NAPI_TARGET, publishedTarget } from './catalog.js';

// How a library goes into each kind of project: a browser app, Node.js, an edge runtime, Electron,
// React Native or an executable. Every statement is taken from the guide's pages, and
// only packages published on the release channel are named. Must stay importable from Node with no JSX. Which sentences
// a page has is the release's, so each is marked, msg() or a fill() template, for its translation to hold in any.

const suffix = RELEASE.distTagSuffix;

export const PLATFORMS = [
    { target: 'wasm', label: msg('WebAssembly'), builds: msg('`wasm32`, single-threaded and multi-threaded') },
    { target: 'android', label: msg('Android'), builds: msg('`arm64-v8a` devices and the `x86_64` emulator') },
    { target: 'ios', label: msg('iOS'), builds: msg('`arm64` devices and simulators') },
    { target: 'darwin', label: msg('macOS'), builds: msg('`arm64` and `x64`, macOS 11 or later') },
    { target: 'linux', label: msg('Linux'), builds: msg('`x64` and `arm64`, glibc 2.28 or later') },
    { target: 'linuxmusl', label: msg('Linux (musl)'), builds: msg('`x64` and `arm64`, musl 1.2.5 or later') },
    { target: 'win32', label: msg('Windows'), builds: msg('`x64` and `arm64`, Windows 10 or later') },
    { target: 'wasi', label: msg('WASI'), builds: msg('`wasm32-wasip3`, single-threaded') },
];

const DESKTOP = ['darwin', 'linux', 'linuxmusl', 'win32'];

export const platformFor = (target) => PLATFORMS.find((platform) => platform.target === target) ?? null;

const variable = (port) => port.family.replace(/[^A-Za-z0-9]/g, '');

export function configCode(port, { name, output = 'browser' } = {}) {
    const mobile = output === 'react-native';
    const platforms = mobile ? ['ios', 'android'] : [output.startsWith('wasi-') ? 'wasi' : ['executable', 'node-addon'].includes(output) ? 'host' : 'wasm'];
    const imports = mobile ? "import reactNative from '@crossbind/extension-react-native';\n" : '';
    return `${imports}import ${variable(port)} from '${port.npm}';

export default {${name ? `\n    name: '${name}',` : ''}
    output: '${output}',
    platforms: [${platforms.map((platform) => `'${platform}'`).join(', ')}],
    extensions: [${mobile ? 'reactNative(), ' : ''}${variable(port)}()],
};`;
}

// A Worker as examples/cloud-cloudflare-worker wires it: the edge build and its wasm imported as
// modules, initialised once per isolate on the first request, as the Cloudflare playbook advises.
const WORKER_ENTRY = `import initNative from './dist/my-worker-wasm-wasm32-st-release.edge.js';
import wasmContent from './dist/my-worker-wasm-wasm32-st-release.edge.wasm';

let native;

export default {
    async fetch() {
        native ??= initNative({ getWasmFunction: () => wasmContent });
        // Native is a class of your own in src/native/native.h.
        const { Native } = await native;
        return new Response(Native.sample());
    },
};`;

const WRANGLER_CONFIG = `name = "my-worker"
main = "index.js"
compatibility_date = "2024-09-08"`;

const METRO_CONFIG = `const { getDefaultConfig } = require('@react-native/metro-config');
const crossbind = require('crossbind');

module.exports = crossbind(getDefaultConfig(__dirname));`;

// More than two packages go one to a line, so the command stays readable without scrolling.
const install = (packages, devPackages = []) =>
    [packages, devPackages]
        .filter((names) => names.length)
        .map((names) => {
            const command = `npm install${names === devPackages ? ' --save-dev' : ''}`;
            const specs = names.map((name) => `${name}${suffix}`);
            return specs.length > 2 ? `${command} \\\n    ${specs.join(' \\\n    ')}` : `${command} ${specs.join(' ')}`;
        })
        .join('\n');

// The library as crossbind add installs it, with its packages for the platforms of the targets, and lists it.
const add = (port, targets) => `npx crossbind add ${port.npm}${suffix} -p ${[...new Set(targets.map(({ target }) => ({ darwin: 'macos', win32: 'windows' })[target] ?? target))].join(',')}`;
const installAndAdd = (port, targets, devPackages = []) => [install([], devPackages), add(port, targets)].filter(Boolean).join('\n');

const publishedOf = (port, targets) => targets.map((target) => publishedTarget(port, target)).filter(Boolean);

const desktopTable = (variants) => ({
    type: 'table',
    head: [msg('Platform'), msg('Package'), msg('Built for')],
    rows: variants.map((variant) => [platformFor(variant.target).label, `\`${variant.package}\``, platformFor(variant.target).builds]),
});

const importCode = (port, napi) => `import * as ${port.family} from '${napi.package}';

await ${port.family}.initNative();`;

// A header import the library's checked examples make, for the tabs that import headers.
const headerCode = (headerImport) => `import { initNative, ${headerImport.name} } from '${headerImport.header}';

await initNative();`;

function browserBlocks(port, { headerImport }) {
    const wasm = publishedTarget(port, 'wasm');
    if (!wasm) return [];
    return [
        { type: 'p', text: fill('Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.', { builds: platformFor('wasm').builds }, ['builds']) },
        { type: 'code', file: 'shell', code: add(port, [wasm]) },
        { type: 'code', file: 'crossbind.config.js', code: configCode(port, { output: 'browser' }) },
        ...(headerImport ? [{ type: 'code', file: 'main.js', code: headerCode(headerImport) }] : []),
        { type: 'p', text: fill('crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.', { href: referenceHref('extension-options/tools') }) },
    ];
}

function nodeBlocks(port, { headerImport }) {
    const napi = publishedTarget(port, NAPI_TARGET);
    const wasm = publishedTarget(port, 'wasm');
    const desktop = publishedOf(port, DESKTOP);
    if (!napi && !wasm && !desktop.length) return [];
    return [
        ...(napi
            ? [
                  { type: 'h3', text: msg('Prebuilt addon') },
                  { type: 'p', text: msg('The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.') },
                  { type: 'code', file: 'shell', code: install([napi.package]) },
                  { type: 'code', file: 'main.js', code: importCode(port, napi) },
              ]
            : []),
        ...(wasm
            ? [
                  { type: 'h3', text: msg('WebAssembly') },
                  {
                      type: 'p',
                      text: msg('The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.'),
                  },
                  { type: 'code', file: 'shell', code: installAndAdd(port, [wasm], ['crossbind']) },
                  { type: 'code', file: 'crossbind.config.js', code: configCode(port, { output: 'node' }) },
                  ...(headerImport ? [{ type: 'code', file: 'main.js', code: headerCode(headerImport) }] : []),
                  { type: 'code', file: 'shell', code: 'node --import crossbind/node/dev main.js' },
                  { type: 'p', text: fill('[Node.js]({href}#wasm) has the build a deployed app starts with.', { href: guideHref('node') }) },
              ]
            : []),
        ...(desktop.length
            ? [
                  { type: 'h3', text: napi ? msg('With C++ of your own') : msg('Build the addon') },
                  {
                      type: 'p',
                      text: msg('Your own headers and the library build into one addon. `-p` names the platforms you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.'),
                  },
                  { type: 'code', file: 'shell', code: installAndAdd(port, desktop, ['crossbind', '@crossbind/core-embind-napi']) },
                  { type: 'code', file: 'crossbind.config.js', code: configCode(port, { output: 'node-addon' }) },
                  { type: 'code', file: 'shell', code: 'npx crossbind build -p host -o node-addon -b release' },
                  desktopTable(desktop),
                  { type: 'p', text: fill("`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.", { href: guideHref('node') }) },
              ]
            : []),
    ];
}

// A library with data files or environment is left out of the WASI part: no host mounts them for a component.
function edgeBlocks(port) {
    const wasm = publishedTarget(port, 'wasm');
    const wasi = port.hasWasiData ? null : publishedTarget(port, 'wasi');
    if (!wasm && !wasi) return [];
    return [
        ...(wasm
            ? [
                  { type: 'h3', text: msg('Cloudflare Workers') },
                  {
                      type: 'p',
                      text: fill('Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.', { name: port.name }),
                  },
                  { type: 'code', file: 'shell', code: installAndAdd(port, [wasm], ['crossbind']) },
                  { type: 'code', file: 'crossbind.config.js', code: configCode(port, { name: 'my-worker', output: 'edge' }) },
                  { type: 'code', file: 'shell', code: 'npx crossbind build -p wasm -a wasm32 -t st -o edge -b release' },
                  { type: 'code', file: 'index.js', code: WORKER_ENTRY },
                  { type: 'code', file: 'wrangler.toml', code: WRANGLER_CONFIG },
                  { type: 'code', file: 'shell', code: 'npx wrangler dev\nnpx wrangler deploy' },
                  {
                      type: 'p',
                      text: fill("A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.", { href: guideHref('edge') }),
                  },
              ]
            : []),
        ...(wasi
            ? [
                  { type: 'h3', text: msg('WASI 0.3') },
                  {
                      type: 'p',
                      text: fill('Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.', { name: port.name }),
                  },
                  { type: 'code', file: 'shell', code: installAndAdd(port, [wasi], ['crossbind']) },
                  { type: 'code', file: 'crossbind.config.js', code: configCode(port, { name: 'my-service', output: 'wasi-http' }) },
                  { type: 'code', file: 'src/native/handler.cpp', code: httpHandlerCode(`Include ${port.name}'s headers and call it here.`) },
                  { type: 'code', file: 'shell', code: `npx crossbind build -p wasi -o wasi-http -b release\nwasmtime serve dist/${httpComponentName('my-service')}` },
                  { type: 'code', file: 'spin.toml', code: spinManifestCode('my-service') },
                  { type: 'code', file: 'shell', code: 'spin up' },
                  { type: 'p', text: fill('The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.', { href: guideHref('edge') }) },
              ]
            : []),
    ];
}

function electronBlocks(port) {
    const napi = publishedTarget(port, NAPI_TARGET);
    if (!napi) return [];
    return [
        {
            type: 'p',
            text: msg("Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js."),
        },
        { type: 'code', file: 'shell', code: install([napi.package]) },
        { type: 'code', file: 'main.js', code: importCode(port, napi) },
        {
            type: 'p',
            text: fill("A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.", { href: guideHref('electron') }),
        },
    ];
}

// "Built for Android … , and iOS …": one phone platform, or both.
function mobileBuilds(mobile) {
    const [first, second] = mobile.map((variant) => platformFor(variant.target));
    if (!second) return fill('Built for {platform} {builds}.', { platform: first.label, builds: first.builds }, ['platform', 'builds']);
    return fill('Built for {platform} {builds}, and {other} {otherBuilds}.', {
        platform: first.label, builds: first.builds, other: second.label, otherBuilds: second.builds,
    }, ['platform', 'builds', 'other', 'otherBuilds']);
}

function reactNativeBlocks(port) {
    const mobile = publishedOf(port, ['android', 'ios']);
    if (!mobile.length) return [];
    const ios = mobile.some((variant) => variant.target === 'ios');
    return [
        { type: 'p', text: mobileBuilds(mobile) },
        {
            type: 'code',
            file: 'shell',
            code: `${install(['@crossbind/extension-react-native', '@crossbind/extension-react-native-ios', '@crossbind/core-embind-jsi'], ['crossbind'])}\n${add(port, mobile)}${ios ? '\ncd ios && pod install' : ''}`,
        },
        { type: 'code', file: 'crossbind.config.mjs', code: configCode(port, { output: 'react-native' }) },
        { type: 'code', file: 'metro.config.js', code: METRO_CONFIG },
        { type: 'p', text: fill('The whole flow, Expo included, is on the [React Native]({href}) page.', { href: guideHref('react-native') }) },
    ];
}

// The library's own command-line tools prebuilt for WASI, then a program of your own on it:
// `main()` in src/native, linked into a native executable or a WASI command, or the prebuilt
// archives in a build that is not crossbind's.
function executableBlocks(port, { programId }) {
    const bin = publishedTarget(port, BIN_TARGET);
    const desktop = publishedOf(port, DESKTOP);
    const wasi = publishedTarget(port, 'wasi');
    if (!bin && !desktop.length && !wasi) return [];
    const commands = port.binCommands;
    const tools = guideHref('executables');
    return [
        {
            type: 'p',
            text: bin
                ? fill("Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.", { name: port.name })
                : fill('A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.', { name: port.name }),
        },
        ...(bin
            ? [
                  { type: 'h3', text: msg('Prebuilt tools') },
                  {
                      type: 'p',
                      text: commands.length === 1
                          ? fill('One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).', { href: tools })
                          : fill('{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).', { count: commands.length, href: tools }),
                  },
                  { type: 'code', file: 'shell', code: `npm install --global ${bin.package}${suffix}\n${commands[0]} --help` },
                  ...(commands.length > 1
                      ? [{ type: 'details', summary: fill('All {count} commands', { count: commands.length }), blocks: [{ type: 'p', text: commands.map((command) => `\`${command}\``).join(', ') }] }]
                      : []),
              ]
            : []),
        ...(desktop.length
            ? [
                  { type: 'h3', text: msg('Native executables') },
                  { type: 'code', file: 'shell', code: installAndAdd(port, desktop, ['crossbind']) },
                  { type: 'code', file: 'crossbind.config.js', code: configCode(port, { output: 'executable' }) },
                  { type: 'code', file: 'shell', code: 'npx crossbind build -p host -o executable -b release\n./dist/<name>.<platform>-<arch>' },
                  { type: 'p', text: msg("`-p host` builds this machine's platform, `-p linux,linuxmusl,macos,windows` all four; the musl executable is fully static.") },
              ]
            : []),
        ...(wasi
            ? [
                  { type: 'h3', text: msg('WASI') },
                  { type: 'code', file: 'shell', code: installAndAdd(port, [wasi], ['crossbind']) },
                  { type: 'code', file: 'crossbind.config.js', code: configCode(port, { output: 'wasi-cli' }) },
                  { type: 'code', file: 'shell', code: 'npx crossbind build -p wasi -o wasi-cli -b release\nwasmtime run --dir=. dist/<name>-wasi-wasm32-st-release.wasm' },
                  ...(programId ? [{ type: 'p', text: fill('[The command-line tool under Examples](#{id}) is a whole program built this way.', { id: programId }) }] : []),
              ]
            : []),
        ...(desktop.length
            ? [
                  { type: 'h3', text: msg('With your own build system') },
                  {
                      type: 'p',
                      text: fill('Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.', { href: tools }),
                  },
              ]
            : []),
    ];
}

// The install tabs, by the kind of project the library goes into; a tab with nothing published is left out.
export function installTabs(port, { programId = null, headerImport = null } = {}) {
    return [
        [msg('Browser'), browserBlocks(port, { headerImport })],
        [msg('Node.js'), nodeBlocks(port, { headerImport })],
        [msg('Edge'), edgeBlocks(port)],
        [msg('Electron'), electronBlocks(port)],
        [msg('React Native'), reactNativeBlocks(port)],
        [msg('Executable'), executableBlocks(port, { programId })],
    ]
        .filter(([, blocks]) => blocks.length)
        .map(([label, blocks]) => ({ label, blocks }));
}
