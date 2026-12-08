export default {
    slug: 'configuration',
    title: 'Configuration',
    description: 'Everything crossbind.config.js can declare, and how its paths resolve.',
    lede: '`crossbind.config.js` sits at your project root and configures the build. Runtime options go to `initNative(opts)` instead. Most projects need only the lines below.',
    blocks: [
        { type: 'h2', id: 'minimal', text: 'The minimum' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    paths: {
        config: import.meta.url,
    },
};`,
        },
        {
            type: 'callout',
            tone: 'warn',
            title: 'Always set paths.config',
            text: 'Relative paths resolve from this file. Without it, a build started from another folder looks for your sources in the wrong place.',
        },

        { type: 'h2', id: 'identity', text: 'Identity and extensions' },
        {
            type: 'entries',
            items: [
                { name: '`general.name`', text: 'Names the output (`lib<name>.a`) and the browser folder `/opfs/<name>/`.', default: 'your package name' },
                {
                    name: '`extensions`',
                    text: "Libraries, package sources, languages and an app's extensions, each its package's `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library's own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threading/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/).",
                },
                {
                    name: '`overrides`, `without`',
                    text: 'A library rebuilt from source with other flags, and the libraries and extensions left out, read in the project being built alone: see [Rebuilding from source](/guide/libraries/#rebuild).',
                },
            ],
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import cargo from '@crossbind/extension-cargo/crossbind.extension.js';
import conan from '@crossbind/extension-conan/crossbind.extension.js';
import cpp from '@crossbind/extension-cpp/crossbind.extension.js';
import gdal from '@crossbind/extension-gdal/crossbind.extension.js';

export default {
    general: { name: 'my-geo-app' },
    extensions: [
        cpp(),
        gdal(),
        cargo({ uuid: { version: '1', features: ['v4'] } }),
        conan({ zlib: '1.3.2' }),
    ],
    paths: { config: import.meta.url },
};`,
        },

        { type: 'h2', id: 'paths', text: 'Paths' },
        {
            type: 'entries',
            items: [
                { name: '`config`', text: 'Always `import.meta.url`.' },
                { name: '`project`', text: 'The project root.', default: 'the folder of `config`' },
                { name: '`base`', text: 'A root above the project, for a monorepo (see below).' },
                { name: '`native`', text: 'The C++ source roots, **an array**. Their order sets include precedence.', default: "`['src/native']`" },
                { name: '`cache`', text: 'The build cache.', default: '`.crossbind`' },
                { name: '`build`', text: 'The staging folder.', default: '`.crossbind/build`' },
                { name: '`output`', text: 'Where the built files go.', default: 'the same as `build`' },
                { name: '`cmake`', text: 'Set it only when your layout differs.' },
            ],
        },
        {
            type: 'p',
            text: 'Docker sees nothing above the project folder. In a monorepo, point `base` at the repository root:',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    paths: {
        config: import.meta.url,
        base: '../..',
    },
};`,
        },

        { type: 'h2', id: 'cpp', text: 'C and C++ headers' },
        {
            type: 'p',
            text: "Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries' headers lists nothing more. Its settings are its call's:",
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import cpp from '@crossbind/extension-cpp/crossbind.extension.js';

export default {
    extensions: [cpp({ paths: { header: ['include'] } })],
    paths: { config: import.meta.url },
};`,
        },
        {
            type: 'entries',
            items: [
                { name: '`paths.header`, `paths.module`', text: 'The folders of your headers and of your SWIG modules (`.i`), relative to this file.', default: '`paths.native`' },
                { name: '`ext.header`, `ext.module`', text: 'The endings of headers and of SWIG modules.', default: "`['h', 'hpp', 'hxx', 'hh']`, `['i']`" },
                { name: '`bindings.headers`', text: "Your libraries' headers a package binds whole into its Node.js addons, by path or by package name." },
                {
                    name: '`publicHeaders`, `headerPrelude`, `ignoredDeclarations`, `swigPreamble`, `swigInlineIncludes`',
                    text: "What SWIG needs to read a library's headers, which the library gives cpp in its own `crossbind.extension.js` and which reach its headers alone: see [Publishing](/guide/publishing/#family).",
                },
            ],
        },

        { type: 'h2', id: 'target', text: 'Target' },
        {
            type: 'p',
            text: "`target` narrows what gets built. Most projects set only `runtime`: `'st'` (the default) or `'mt'`. `mt` asks more of the host; see [Threads and workers](/guide/threading/).",
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    paths: { config: import.meta.url },
    target: { runtime: 'mt' },
};`,
        },

        { type: 'h2', id: 'target-specs', text: 'targetSpecs' },
        {
            type: 'p',
            text: 'Settings for some targets only. An entry applies when every field it sets (`platform`, `arch`, `runtime`, `buildType`, `runtimeEnv`) matches the target.',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `targetSpecs: [
    {
        platform: 'wasm',
        specs: {
            cmake: { compileOptions: ['-DMYAPP_NO_LOGGING=1'] },
            binary: { emccFlags: ['-sINITIAL_MEMORY=128MB'] },
            env: { GDAL_NUM_THREADS: '0' },
            data: { 'share/myapp': 'myapp/data' },
            ignoreLibName: ['libtiff_legacy'],
        },
    },
]`,
        },
        {
            type: 'p',
            text: 'Its most common use, shipping data files, has its own page: [Data files](/guide/assets/).',
        },

        { type: 'h2', id: 'app', text: 'App' },
        {
            type: 'p',
            text: "`app()` in `extensions` describes an app (`target: { runtimeEnv: 'app' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [Apps](/guide/apps/#config) lists every option. `extensions` lists the app's other extensions as well, each called with its options, as `updater({ url, publicKey })`.",
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app/crossbind.extension.js';

export default {
    paths: { config: import.meta.url },
    target: { runtimeEnv: 'app' },
    extensions: [app({ name: 'My App', icon: 'icon.png' })],
};`,
        },

        { type: 'h2', id: 'export', text: 'Export' },
        {
            type: 'p',
            text: '`export` matters only when you publish a package: it describes what its users receive.',
        },
        {
            type: 'entries',
            items: [
                { name: '`type`', text: "`'cmake'` for C and C++. A Rust crate lists `rust({ crate: '.' })` in its `extensions` instead ([Publishing](/guide/publishing/#rust)).", default: "`'cmake'`" },
                { name: '`libName`', text: 'The `.a` basenames the build makes, one per entry.' },
                { name: '`header`, `libPath`', text: 'The include and library folder names inside `dist`.' },
                { name: '`wholeArchive`', text: 'Links every archive whole instead of dropping unused code. Use it only when members register themselves from static initializers.' },
            ],
        },

        { type: 'h2', id: 'types', text: 'TypeScript output' },
        {
            type: 'entries',
            items: [
                { name: '`dts`', text: "`'promise'` wraps every generated return type in `Promise<...>`, for worker runtimes.", default: "`'sync'`" },
                {
                    name: '`cpp({ types: true })`',
                    text: 'For package authors: writes one `.d.ts` over the public headers and sets up `package.json`, so imports of `<pkg>/<any>.h` get types.',
                },
            ],
        },

        { type: 'h2', id: 'advanced', text: 'The rest' },
        {
            type: 'entries',
            items: [
                { name: '`ext`', text: "Which file extensions count as C and C++ sources; those of headers and SWIG modules are cpp's ([above](#cpp))." },
                { name: '`build`', text: 'Do not set it here: build hooks live in `crossbind.build.js`, which is merged in.' },
                { name: '`functions.isEnabled`', text: 'Overrides the check whether a target is enabled, which by default asks whether its output exists.' },
            ],
        },
        {
            type: 'p',
            text: 'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see the [override hierarchy](/guide/architecture/#overrides).',
        },

        { type: 'h2', id: 'runtime', text: 'Not in this file: runtime options' },
        {
            type: 'p',
            text: '`useWorker: true` in `crossbind.config.js` does nothing. Runtime options go to `initNative`:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `const m = await initNative({
    useWorker: true,
    fs: { opfs: true },
    env: { TMPDIR: '_CROSSBIND_DATA_PATH_/scratch' },
});`,
        },
        {
            type: 'p',
            text: 'Every option is in [Runtime API](/guide/runtime-api/#options). The ones that change behavior most: [Threads and workers](/guide/threading/) and [Files](/guide/filesystem/).',
        },
    ],
};
