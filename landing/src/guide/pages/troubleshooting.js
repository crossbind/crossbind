export default {
    slug: 'troubleshooting',
    title: 'Troubleshooting',
    description: 'The errors people actually hit, and the standard fix for each.',
    lede: 'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.',
    blocks: [
        { type: 'h2', id: 'build', text: 'Build errors' },
        { type: 'h3', text: 'ENOENT: no such file or directory … /dist/…' },
        {
            type: 'p',
            text: 'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.',
        },
        { type: 'h3', text: 'undefined symbol: <name>' },
        {
            type: 'ul',
            items: [
                '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.',
                '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.',
            ],
        },
        { type: 'h3', text: 'cannot find -l<libname>' },
        {
            type: 'p',
            text: 'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.',
        },
        { type: 'h3', text: 'CPU intrinsics that will not compile' },
        {
            type: 'p',
            text: 'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:',
        },
        {
            type: 'code',
            file: 'index.js',
            code: `edits: [{
    find: /CPL_CPUID\\(1, cpuinfo\\);/g,
    replace: '#ifdef __wasm__\\ncpuinfo[0]=0;\\n#else\\nCPL_CPUID(1, cpuinfo);\\n#endif',
    files: ['port/cpl_cpu_features.cpp'],
}]`,
        },
        { type: 'h3', text: 'shared-memory is disallowed … not compiled with atomics' },
        {
            type: 'p',
            text: 'A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package\'s wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.',
        },
        { type: 'h3', text: 'RuntimeError: index out of bounds during the build' },
        {
            type: 'p',
            text: 'Emscripten itself ran out of memory while linking. Raise it with `linkFlags: [\'-sINITIAL_MEMORY=512MB\']`.',
        },
        { type: 'h3', text: 'configure: error: cannot find … (an autotools library)' },
        {
            type: 'p',
            text: 'A `configure` build of a package cannot find a dependency\'s header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency\'s short name: with a wrong one CMake and configure fall back to the system\'s headers without a word.',
        },
        { type: 'h3', text: 'Code signing fails on a build utility (iOS)' },
        {
            type: 'p',
            text: 'An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe\'s `getBuildParams`, as libjpeg-turbo\'s does for its SIMD coverage tool.',
        },


        { type: 'h2', id: 'binding', text: 'Binding errors' },
        { type: 'h3', text: 'Cannot call … due to unbound types' },
        {
            type: 'p',
            text: 'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:',
        },
        {
            type: 'ul',
            items: [
                'A template instantiation such as `Buffer<int>`: put a plain class over it.',
                '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.',
                'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.',
            ],
        },
        { type: 'h3', text: '… is not a function' },
        {
            type: 'p',
            text: 'The name is missing from the object or from the module:',
        },
        {
            type: 'ul',
            items: [
                'A method of a second base class: a class binds with its first base only.',
                'A template, or a method inherited from one.',
                'A private member or an operator.',
                'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.',
                'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).',
            ],
        },
        { type: 'h3', text: 'An overload answers with an argument error' },
        {
            type: 'p',
            text: 'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.',
        },
        { type: 'h3', text: 'BindingError: Cannot register public name \'<Name>\' twice' },
        {
            type: 'p',
            text: 'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.',
        },
        { type: 'h3', text: 'SWIG fails to generate a binding' },
        {
            type: 'p',
            text: 'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.',
        },


        { type: 'h2', id: 'runtime', text: 'Runtime errors' },
        {
            type: 'entries',
            items: [
                {
                    name: '`crossOriginIsolated is false`, `SharedArrayBuffer is not defined`',
                    text: 'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).',
                },
                { name: '`OPFS is only available inside a Worker scope`', text: 'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.' },
                {
                    name: '`OPFS is disabled. Enable fs.opfs in config`',
                    text: 'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.',
                },
                {
                    name: '`C++ has to wait here, and this call cannot wait`',
                    text: 'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).',
                },
                {
                    name: 'Files are gone after a reload',
                    text: 'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).',
                },
                {
                    name: '`RuntimeError: out of memory`',
                    text: 'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.',
                },
                { name: '`m.someFunc is undefined`', text: 'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.' },
                { name: '`instance.method is not a function`', text: "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere." },
            ],
        },
        { type: 'h3', text: 'Calls hang forever with useWorker: true' },
        {
            type: 'p',
            text: 'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).',
        },

        { type: 'h2', id: 'cross-cutting', text: 'Cross-cutting symptoms' },
        {
            type: 'ul',
            items: [
                '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.',
                '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.',
                '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.',
            ],
        },

        { type: 'h2', id: 'diagnostics', text: 'When nothing above matches' },
        {
            type: 'ol',
            items: [
                'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.',
                'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.',
                'Reduce to the smallest reproducer: a fresh project with only the failing dependency.',
                'Search the error text in the source - error messages are unique enough to find where they are thrown.',
                'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.',
            ],
        },
    ],
};
