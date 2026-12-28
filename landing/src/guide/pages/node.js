import { CREATE_COMMAND, REPO_URL } from '../../data.js';
import { fill } from '../../i18n/index.js';
import { RELEASE } from '../../release.js';

const suffix = RELEASE.distTagSuffix;
const example = (name) => `[${name}](${REPO_URL}/tree/main/examples/${name})`;

export default {
    slug: 'node',
    title: 'Node.js',
    description: 'Run C++ in Node.js as WebAssembly or as a native Node-API addon, and import headers directly.',
    lede: 'Node.js runs your C++ two ways: as WebAssembly, one `.wasm` file for every operating system, or as a Node-API addon, native code built for each platform. Both keep the `initNative()` contract, so the same app code runs on either.',
    blocks: [
        { type: 'h2', id: 'which', text: 'Which one' },
        {
            type: 'table',
            head: ['', 'WebAssembly', 'Node-API addon'],
            rows: [
                ['Output', 'one `.wasm` and a loader, for every OS and CPU', 'a `.node` file per platform, and a loader that picks one'],
                ['Built on', 'any machine with Docker', 'Linux and Windows addons in Docker on any host, macOS addons on a Mac'],
                ['Files', '`m.FS` reads and writes the host disk', 'C++ uses the OS directly; there is no `m.FS`'],
                ['Threads', '`-t mt` runs pthreads, with no setup', 'one Node environment per process, so no `worker_threads`'],
            ],
        },
        {
            type: 'p',
            text: 'Take the addon for [Electron](/guide/electron/)\'s main process, for native memory or system access, or to use a prebuilt library with nothing to build. It is not automatically faster: some calls are quicker as an addon and some on wasm ([measured](/guide/performance/#speed)), so measure your workload before switching.',
        },

        { type: 'h2', id: 'wasm', text: 'WebAssembly' },
        { type: 'p', text: 'Install `crossbind`, point `outDir` at `dist` and build with `-o node`:' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    name: 'my-app',
    output: 'node',
    platforms: ['wasm'],
};`,
        },
        {
            type: 'code',
            file: 'shell',
            code: `npm install -D crossbind${suffix}
npx crossbind build -p wasm -a wasm32 -t st -o node -b release`,
        },
        {
            type: 'p',
            text: 'The loader, `dist/my-app-wasm-wasm32-st-release.node.js`, is CommonJS, so `require` and `import` both load it. Calls are synchronous: Node.js runs the module without a worker. In a module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) they return promises.',
        },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `import initNative from '../dist/my-app-wasm-wasm32-st-release.node.js';

const { Native } = await initNative();
console.log(Native.sample());`,
        },
        {
            type: 'p',
            text: 'The same build writes `dist/node/wasm.mjs`, which exports every bound name directly: `import { initNative, Native } from \'../dist/node/wasm.mjs\'`.',
        },
        { type: 'h3', id: 'import', text: 'Import headers directly' },
        {
            type: 'p',
            text: 'A Node.js app can also import its native code the way a bundler app does: its own header, a library header, a `conan:` header, a `.rs` file or a `cargo:` crate.',
        },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `import { initNative, Native } from './native/native.h';

await initNative();
console.log(Native.sample());`,
        },
        {
            type: 'p',
            text: 'While developing, start Node through `crossbind/node/dev`: it builds before the app starts when the native sources, the config or the imports changed. The second line also restarts the app when a file in `src/native` changes:',
        },
        {
            type: 'code',
            file: 'shell',
            code: `node --import crossbind/node/dev src/index.mjs
node --watch --watch-path=src/native --import crossbind/node/dev src/index.mjs`,
        },
        {
            type: 'p',
            text: '`crossbind build -o node` finds these imports in your sources, binds them and writes the hooks that serve them, `dist/node/wasm.register.mjs`. A deployed app starts with those and needs no crossbind:',
        },
        { type: 'code', file: 'shell', code: 'node --import ./dist/node/wasm.register.mjs src/index.mjs' },
        {
            type: 'p',
            text: 'An import the build did not see, such as a specifier computed at run time, fails until you build again. `require()` of a header works too; read its names after `initNative()` resolves.',
        },
        {
            type: 'p',
            text: 'The build reads `import`, `export … from`, `import()` and `require()` with a string literal, in your own `.js`, `.mjs`, `.cjs`, `.ts`, `.mts` and `.cts` files, outside `node_modules`, `dist`, `build`, `target`, `ios`, `android`, `Pods` and dot folders. From there:',
        },
        {
            type: 'ul',
            items: [
                'A name first imported since the last build, a constant or a function of a dependency, stops Node at the import with `does not provide an export named` until you build again.',
                'A `cargo:` or `conan:` import that the config does not declare fails the build.',
                'A relative import needs its file on disk when the app runs, since Node checks that it exists; a package, `conan:` or `cargo:` import does not.',
                '`require()` takes the whole module, so the header binds every constant and function it has.',
                'A build whose sources import nothing native writes no hooks, and removes those an earlier build wrote.',
            ],
        },
        {
            type: 'p',
            text: '`crossbind/node/dev` writes the build\'s output to stderr, and a build that fails stops the app with its error; a start with nothing changed costs a few tens of milliseconds. A running process cannot swap the binary it loaded: a native import added while the app runs takes a restart, which `--watch` does, and a dependency rebuilt in place takes a `crossbind build`. A command that starts Node itself takes the hooks as `NODE_OPTIONS="--import=./dist/node/wasm.register.mjs"`.',
        },
        { type: 'h3', text: 'Files and threads' },
        {
            type: 'p',
            text: '`m.FS` is the host filesystem: C++ opens real paths, relative to `process.cwd()`, and `/memfs/` is in memory. Data files a library reads land in `dist/data`; ship them with the loader. Build with `-t mt` for a multithreaded module, which Node runs with no setup, though its first `initNative()` takes longer while the worker threads start; `dist/node/wasm.mjs` covers the single-threaded build only.',
        },

        { type: 'h2', id: 'addon', text: 'Node-API addon' },
        {
            type: 'p',
            text: 'An addon is native code inside the Node process: a `.node` file per platform and architecture, and a CommonJS loader that picks the right one (on Linux, also by C library).',
        },
        { type: 'h3', text: 'Prebuilt' },
        {
            type: 'p',
            text: 'Each library publishes its addon prebuilt as `@crossbind/extension-<name>-standalone-napi`: no build, no Docker, no crossbind. npm installs only the addon for the machine. These packages need Node.js 22.12 or later.',
        },
        { type: 'code', file: 'shell', code: `npm install @crossbind/extension-zlib-standalone-napi${suffix}` },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `import { initNative, zlibVersion } from '@crossbind/extension-zlib-standalone-napi';

await initNative();
console.log(zlibVersion());`,
        },
        { type: 'h3', text: 'Your own addon' },
        {
            type: 'p',
            text: 'Build one when the app has C++ of its own. Install the Node-API host next to `crossbind`, keep `outDir: \'dist\'` in the config, and build this machine\'s platform with `-p host`:',
        },
        {
            type: 'code',
            file: 'shell',
            code: `npm install -D crossbind${suffix} @crossbind/core-embind-napi${suffix}
npx crossbind build -p host -o node-addon -b release`,
        },
        {
            type: 'p',
            text: 'That writes an addon per architecture (such as `dist/my-app.darwin-arm64.node`), the loader `dist/my-app.native.cjs`, `dist/node/napi.mjs` with every bound name, and library data files in `dist/data`; a debug build (`-b debug`) writes `my-app.native.debug.cjs` and `.debug.node` addons. A library needs its desktop packages, such as `@crossbind/extension-zlib-linux`, which `crossbind add -p` installs; see [Prebuilt libraries](/guide/prebuilt-libraries/).',
        },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `import initNative from '../dist/my-app.native.cjs';

const { Native } = await initNative();
console.log(Native.sample());`,
        },
        {
            type: 'p',
            text: 'The import hooks work the same way: with `@crossbind/core-embind-napi` installed, `crossbind/node/dev` builds the addon instead of the wasm, and a deployed app starts with `--import ./dist/node/napi.register.mjs`.',
        },
        {
            type: 'table',
            head: ['Platform', 'Built on', 'Runs on'],
            rows: [
                ['`macos`', 'a Mac with Xcode\'s command line tools', 'macOS 11 or later'],
                ['`linux`', 'any host, in Docker', 'glibc 2.28 or later'],
                ['`linuxmusl`', 'any host, in Docker', 'musl 1.2.5 or later (Alpine 3.21 and newer)'],
                ['`windows`', 'any host, in Docker', 'Windows 10 or later'],
            ],
        },
        {
            type: 'p',
            text: '`-p host` picks this machine\'s platform (on Linux, `linux` or `linuxmusl` by its C library); `-p macos,linux,linuxmusl,windows` builds all four, each for arm64 and x64. A Mac builds its own addons without Docker.',
        },
        {
            type: 'p',
            text: 'A Linux or Windows addon carries its C++ runtime; a macOS addon uses the system\'s. A Windows addon also carries parts of the mingw-w64 runtime and winpthreads, whose licenses ask for their notices when you distribute it: `crossbind licenses --platform windows --notices` lists them.',
        },
        {
            type: 'p',
            text: 'Rust, a `.rs` file or a `cargo:` crate, builds in Docker for Linux and Windows. A macOS addon builds it with this machine\'s Rust and the cargo target of each architecture, as `rustup target add x86_64-apple-darwin` on an arm64 Mac.',
        },
        { type: 'h3', id: 'bun-deno', text: 'Bun and Deno' },
        {
            type: 'p',
            text: 'After building the addon, preload the generated hooks to import headers and Rust modules. This example uses an Apple silicon Mac. Give Deno FFI access only to the `.node` file for your machine.',
        },
        {
            type: 'code',
            file: 'src/index.mjs',
            code: `import { initNative, Native } from './native/native.h';

await initNative();
console.log(Native.sample());`,
        },
        {
            type: 'code',
            file: 'shell',
            code: `npx crossbind build -p host -o node-addon -b release
bun run --preload=./dist/node/napi.register.mjs src/index.mjs
deno run --node-modules-dir=manual --allow-read=./dist --allow-ffi=./dist/my-app.darwin-arm64.node --preload=./dist/node/napi.register.mjs src/index.mjs`,
        },
        { type: 'h3', id: 'publish-addons', text: 'Publish addons as packages' },
        {
            type: 'p',
            text: 'To publish a library so that npm installs only the addon a machine needs, split it as the `@crossbind/extension-<name>-standalone-napi` packages are:',
        },
        {
            type: 'ul',
            items: [
                'One package per platform you publish for, named `<package>-<platform>-<arch>`, as `my-lib-linux-x64`. It sets `os`, `cpu` and, on Linux, `libc`, points `main` at its addon in `dist`, and builds it itself: `crossbind build -p linux -a x64 -o node-addon -b release`. Its `crossbind.config.js` binds what the package users install binds.',
                'The package users install lists those in `optionalDependencies`. Its build, `crossbind build -p <platforms> -o node-addon -b release`, links no addon: it writes the loader, `dist/node/napi.mjs` with its types, and the data.',
            ],
        },
        {
            type: 'p',
            text: 'List as many platforms as you publish for. On a machine none of them covers, `initNative()` rejects, naming the platforms the package has addons for. `crossbind licenses -o node --package`, with `--platform <platform>` for one platform, writes each package\'s `LICENSE`, `sbom.cdx.json` and `license` field.',
        },

        { type: 'h2', id: 'functions', text: 'Lambda and Vercel functions' },
        { type: 'p', text: 'Build a Node.js 24 function for Linux with glibc. For each architecture, `crossbind build -b release` writes a Lambda ZIP and a Vercel directory. Choose the files for the CPU that runs the function.' },
        {
            type: 'code',
            file: 'shell',
            code: `npm install -D crossbind${suffix} @crossbind/extension-cpp${suffix} @crossbind/extension-rust${suffix} @crossbind/extension-lambda${suffix} @crossbind/extension-vercel${suffix}`,
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import cpp from '@crossbind/extension-cpp';
import rust from '@crossbind/extension-rust';
import lambda from '@crossbind/extension-lambda';
import vercel from '@crossbind/extension-vercel';

export default {
    name: 'my-function',
    platforms: ['linux'],
    arch: ['arm64', 'x64'],
    output: ['lambda', 'vercel'],
    extensions: [cpp(), rust(), lambda(), vercel()],
};`,
        },
        { type: 'p', text: 'Export `handler` from `index.mjs` for Lambda and a default HTTP handler from `serve.mjs` for Vercel. Import local headers and Rust files as usual. Check [which dependencies the build can bundle](/reference/config/crossbind-config/#function-dependencies).' },
        { type: 'code', file: 'src/native/number.rs', code: 'pub fn rust_double(value: i32) -> i32 { value * 2 }' },
        {
            type: 'code',
            file: 'index.mjs',
            code: `import { rustDouble } from './src/native/number.rs';

export async function handler({ value }) {
    return { doubled: rustDouble(value) };
}`,
        },
        {
            type: 'code',
            file: 'serve.mjs',
            code: `import { handler } from './index.mjs';

export default async function serve(request, response) {
    const result = await handler({ value: 21 });
    response.setHeader('Content-Type', 'application/json');
    response.end(JSON.stringify(result));
}`,
        },
        {
            type: 'table',
            head: ['`CPU`', '`Lambda`', '`Vercel`'],
            rows: [
                ['`arm64`', '`dist/lambda-linux-arm64.zip`', '`dist/arm64/.vercel/output`'],
                ['`x64`', '`dist/lambda-linux-x64.zip`', '`dist/x64/.vercel/output`'],
            ],
        },
        { type: 'p', text: 'For a package that loads files at runtime, declare it as a dependency and list each required file relative to its installed directory. The build includes its `package.json` and replaces `{arch}` with `arm64` or `x64`. Supply a Linux glibc Node-API binary for each CPU. `import(name)` in the handler accepts only listed package names.' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `const runtimePackages = {
    'my-lib': ['index.cjs', 'data/info.json', 'build/{arch}/probe.node'],
};

const extensions = [cpp(), rust(), lambda({ runtimePackages }), vercel({ runtimePackages })];`,
        },
        { type: 'p', text: 'Run `crossbind doctor` to check the handler and its imports. Lambda also needs `zip` on `PATH`.' },
        {
            type: 'p',
            text: 'With an existing addon, use `prebuilt` for [Lambda](/reference/config/crossbind-config/#lambda) or [Vercel](/reference/config/crossbind-config/#vercel). Existing imports from `@crossbind/extension-node-addon/functions` still work.',
        },
        { type: 'p', text: 'The build creates the files locally. It does not deploy them.' },

        { type: 'h2', id: 'limits', text: 'Limits' },
        {
            type: 'ul',
            items: [
                '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker; `initNative()` there rejects with an error.',
                '**A Linux addon loads only on the C library it was built for.** Ship both `linux` and `linuxmusl` when the app may run on Alpine; the loader picks between them, while a glibc addon loaded by hand under musl crashes the process.',
                '**The browser build does not run in Node.** A `-o browser` loader is built for the web only; build with `-o node`.',
            ],
        },
        {
            type: 'p',
            text: fill('Complete apps: {wasm}, {native} and {standalone}. Each is also a template: `{create} my-app Backend Node.js WebAssembly`, with `Node-API` or `Standalone` as the last word.', {
                wasm: example('backend-nodejs-wasm'), native: example('backend-nodejs-native'), standalone: example('backend-nodejs-standalone'), create: CREATE_COMMAND,
            }),
        },
    ],
};
