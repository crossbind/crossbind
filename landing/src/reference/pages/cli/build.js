export default {
    slug: 'cli/build',
    title: 'crossbind build',
    label: 'build',
    description: 'Compiles the project\'s native code for each platform, architecture and runtime.',
    lede: '`crossbind build` compiles the project\'s native code. Bundler plugins and React Native run it for you.',
    blocks: [
        {
            type: 'code',
            file: 'shell',
            code: 'crossbind build -p wasm -a wasm32 -r st -e browser -b release',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`-p, --platform`',
                    text: '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine\'s desktop platform.',
                    default: '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named',
                },
                {
                    name: '`-a, --arch`',
                    text: '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.',
                    default: 'every arch but `wasm64`',
                },
                {
                    name: '`-r, --runtime`',
                    text: '`st` (single-threaded) or `mt` (multithreaded).',
                    default: 'both',
                },
                { name: '`-b, --build-type`', text: '`release` or `debug`.', default: '`release`' },
                {
                    name: '`-e, --runtime-env`',
                    text: 'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.',
                    default: '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives',
                },
                {
                    name: '`--rebuild-deps [list]`',
                    text: 'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.',
                    default: 'the prebuilt dependencies',
                },
                {
                    name: '`--bind-imports`',
                    text: 'Also binds what the app\'s JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.',
                    default: 'a `browser` module binds only the headers in `paths.native`',
                },
            ],
        },
        {
            type: 'p',
            text: 'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).',
        },
        { type: 'p', text: 'What `-e` makes on each platform:' },
        {
            type: 'ul',
            items: [
                'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.',
                'On a desktop platform: `node` makes a Node-API addon, `native` an executable.',
                'On `wasi`: `wasi` makes a command, `http` a wasi:http component.',
                'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.',
                'Android and iOS take no other value: React Native links their archives.',
            ],
        },
        {
            type: 'p',
            text: 'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).',
        },
        { type: 'p', text: '**What it touches:**' },
        {
            type: 'ul',
            items: [
                'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.',
                'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.',
                'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.',
                'It downloads the crates, Conan packages and sources a build needs.',
            ],
        },
    ],
};
