export default {
    slug: 'config/crossbind-config',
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
                {
                    name: '`general.name`',
                    text: 'Names the output, `lib<name>.a` and `<name>.xcframework`, and the browser folders `/opfs/<name>/` and `/memfs/<name>/`.',
                    default: 'your package name, else `crossbindsample`',
                },
                {
                    name: '`extensions`',
                    text: 'Libraries, package sources, languages and an app\'s extensions, each its package\'s `crossbind.extension.js` called with its options, which `crossbind add` installs and lists. A library\'s own libraries come along, and a multithreaded one makes your build `mt` ([Threads and workers](/guide/threads/#mt)). `cpp({ … })` binds your own C and C++ headers ([below](#cpp)), `cargo({ … })` holds the crates `cargo:` imports and `conan({ … })` the packages `conan:` imports: see [Rust](/guide/rust/) and [Conan](/guide/conan/). An extension may also be written in the config itself, as an object of the shape a package\'s `crossbind.extension.js` gives ([Descriptor and roles](/reference/extension-api/descriptor/)).',
                },
                {
                    name: '`without`',
                    text: 'The libraries and extensions the project leaves out, by name: a library its graph would link, an extension the graph brings, or one of crossbind\'s own an app has, as `menu`, with what the page calls of it, its commands, stores and installers. An app option one of them reads stops the build. Read in the project being built alone.',
                    default: 'none',
                },
                {
                    name: '`overrides`',
                    text: 'The libraries the project builds from source otherwise than their recipes say, by name, with the recipe\'s keys, as `zlib: { rebuild: true }` or `proj: { getBuildParams: (base, ...args) => [...base(...args), \'-DENABLE_TIFF=OFF\'] }`: see [Rebuilding from source](/guide/prebuilt-libraries/#rebuild) and [Customizing a build](/guide/customizing-a-build/). A library\'s feature its author left out goes here too, as `gdal: { features: { gpsbabel: { getBuildParams } } }`, which the project turns on in gdal\'s call. Read in the project being built alone: in a library\'s own build, one that changes a dependency is reported, and stops the build npm runs before publishing.',
                    default: 'none',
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
        {
            type: 'p',
            text: '`crossbind add <package>` installs an extension and lists it in `extensions`; for a library it also installs the platform packages of the project\'s targets. The extensions an extension brings come with it, in one graph from this list, whose rules are in [The graph](/reference/extension-api/libraries/#the-graph).',
        },
        {
            type: 'p',
            text: 'A library\'s features are its optional parts: a list turns them on, as `gdal({ features: [\'jpeg2000\'] })`, and `{ curl: false }` turns one off. A prebuilt that lacks what the graph asks for builds from source once, with what every declarer asked for.',
        },
        {
            type: 'p',
            text: 'A package source takes its packages as its call\'s parameters: `conan` a version, a Conan range such as `\'[>=1.3 <2]\'` or `{ version, options }`, and `cargo` a version or `{ version, features, defaultFeatures }`, bringing `rust` with it. A library or an extension declares its own packages the same way, each source merges what it is handed, and the project decides where two disagree. An undeclared `conan:` or `cargo:` import stops the build. Their options: [conan()](/reference/extension-options/conan/) and [rust() and cargo()](/reference/extension-options/rust/).',
        },

        { type: 'h2', id: 'paths', text: 'Paths' },
        {
            type: 'entries',
            items: [
                { name: '`config`', text: 'Always `import.meta.url`.' },
                {
                    name: '`project`',
                    text: 'The project root.',
                    default: 'the folder of `config`, else the current folder',
                },
                { name: '`base`', text: 'A root above the project, for a monorepo (see below).' },
                {
                    name: '`native`',
                    text: 'The C++ source roots, **an array**. Their order sets include precedence. `cpp()` finds headers and SWIG modules here unless its `paths` say otherwise.',
                    default: '`[\'src/native\']`',
                },
                { name: '`cache`', text: 'The build cache.', default: '`.crossbind`' },
                { name: '`build`', text: 'The staging folder.', default: '`.crossbind/build`' },
                { name: '`output`', text: 'Where the built files go.', default: 'the same as `build`' },
                {
                    name: '`cmake`',
                    text: 'The path of `CMakeLists.txt`. Set it only when your layout differs.',
                },
            ],
        },
        { type: 'p', text: 'They resolve in this order:' },
        {
            type: 'ol',
            items: [
                'With `paths.config`, `paths.project` defaults to its folder.',
                'A `paths.project` given resolves to an absolute path.',
                'With neither, the project is the current folder.',
            ],
        },
        {
            type: 'p',
            text: 'Every other path, `base`, `cache`, `build`, `output`, `native` and `cmake`, then resolves against `paths.project`.',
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
            text: 'Your own headers bind through `cpp`, from `@crossbind/extension-cpp`, which `crossbind add @crossbind/extension-cpp` installs and lists. A library that ships headers brings it, so a project that imports only its libraries\' headers lists nothing more. Its settings are its call\'s:',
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
            type: 'p',
            text: '[cpp()](/reference/extension-options/cpp/) lists every option, with its default.',
        },

        { type: 'h2', id: 'target', text: 'Target' },
        {
            type: 'p',
            text: '`target` narrows what gets built. Most projects set only `runtime`: `\'st\'` (the default) or `\'mt\'`. `mt` asks more of the host; see [Threads and workers](/guide/threads/).',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    paths: { config: import.meta.url },
    target: { runtime: 'mt' },
};`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`target.runtime`',
                    text: '`\'st\'`, single-threaded, or `\'mt\'`, multithreaded wasm, which needs `SharedArrayBuffer`, and so COOP/COEP headers, in a browser\'s production ([Threads and workers](/guide/threads/)). A library of `extensions` that is `\'mt\'` makes it `\'mt\'`.',
                    default: '`\'st\'`',
                },
                {
                    name: '`target.runtimeEnv`',
                    text: 'The binary a build makes: `\'browser\'`, `\'edge\'`, `\'node\'`, `\'native\'`, `\'wasi\'`, `\'http\'` or `\'app\'`. Usually unset: the bundler plugins pick their own, and on the command line `-e` picks one or more and wins over this. With neither, `crossbind build` makes only the static archives in `<paths.output>/prebuilt/<target>/`. `\'node\'` is a wasm module under `-p wasm` and a Node-API addon under `-p darwin`, `linux`, `linuxmusl` or `win32`, and `\'native\'` an executable on those four. Under `-p wasi`, `\'wasi\'` is a command and `\'http\'` a wasi:http service component ([Executables and WASI](/guide/executables/)). `\'app\'` is an app\'s host under `-p darwin` or `linux`, an Xcode project under `-p ios` and a Gradle project under `-p android`; set here, it also makes the Vite plugin\'s build the app\'s ([Apps](/guide/apps/)).',
                },
            ],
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
        { type: 'p', text: 'An entry applies where each of these it sets matches:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`platform`',
                    text: '`\'wasm\'`, `\'wasi\'`, `\'android\'`, `\'ios\'`, `\'darwin\'`, `\'linux\'`, `\'linuxmusl\'` or `\'win32\'`',
                },
                {
                    name: '`arch`',
                    text: '`\'wasm32\'`, `\'wasm64\'`, `\'arm64-v8a\'`, `\'x86_64\'`, `\'iphoneos\'`, `\'iphonesimulator\'`, `\'arm64\'` or `\'x64\'`',
                },
                { name: '`runtime`', text: '`\'st\'` or `\'mt\'`' },
                { name: '`buildType`', text: '`\'release\'` or `\'debug\'`' },
                { name: '`runtimeEnv`', text: '`\'browser\'`, `\'node\'` or `\'edge\'`' },
            ],
        },
        { type: 'p', text: 'And its `specs`:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`cmake.compileOptions`',
                    text: 'Compiler flags for the sources crossbind compiles itself ([Override points](/reference/config/overrides/)).',
                },
                {
                    name: '`binary.emccFlags`',
                    text: '`-s` and `-O` flags for emcc, on wasm alone. They follow the default `-O3`, so `-Oz` or `-Os` wins.',
                },
                {
                    name: '`binary.wasiFlags`',
                    text: 'Flags added to the link of a wasi command, on platform `\'wasi\'` alone ([Executables and WASI](/guide/executables/)).',
                },
                {
                    name: '`binary.addonFlags`',
                    text: 'The system libraries the native link of an addon, an executable or an app needs, on every platform but `\'wasm\'` and `\'wasi\'`. Dependencies\' flags add up.',
                },
                {
                    name: '`env`',
                    text: 'Environment variables of the running module. A value may be a function of `(state, target)`, and the app\'s value wins over a dependency\'s.',
                },
                {
                    name: '`data`',
                    text: 'Data files bundled into the `.data` preload, as `{ \'src-dir\': \'dest-dir\' }`.',
                },
                { name: '`ignoreLibName`', text: '`.a` names left off the link line.' },
            ],
        },
        {
            type: 'p',
            text: 'On platform `\'wasi\'`, `env` and `data` are also the runtime contract of a `-bin` command\'s runner: data folders become `--dir` preopens, and `env` the guest\'s environment, where `_CROSSBIND_DATA_PATH_` stands for the mounted `/data`.',
        },
        {
            type: 'p',
            text: 'Its most common use, shipping data files, has its own page: [Data files](/guide/data-files/).',
        },

        { type: 'h2', id: 'app', text: 'App' },
        {
            type: 'p',
            text: '`app()` in `extensions` describes an app (`target: { runtimeEnv: \'app\' }`) by its options: its name, id, icon and window, the links that open it and the reasons it gives for devices. [App settings](/reference/app/window/) lists every option. `extensions` lists the app\'s other extensions as well, each called with its options, as `updater({ url, publicKey })`.',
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
        {
            type: 'p',
            text: 'An option given to `app()` that neither crossbind nor an extension the config lists reads stops the build.',
        },

        { type: 'h2', id: 'export', text: 'Export' },
        {
            type: 'p',
            text: '`export` matters only when you publish a package: it describes what its users receive.',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`type`',
                    text: '`\'cmake\'` for C and C++. A Rust crate lists `rust({ crate: \'.\' })` in its `extensions` instead ([Publishing](/guide/publishing-a-library/#rust)).',
                    default: '`\'cmake\'`',
                },
                { name: '`libName`', text: 'The `.a` basenames the build makes, one per entry.' },
                { name: '`header`, `libPath`', text: 'The include and library folder names inside `dist`.' },
                {
                    name: '`wholeArchive`',
                    text: 'By default only the generated bridge archive links whole, and every other archive is cut down to what the bridge reaches. `true` links every archive whole: on an app, the older layout; in a package\'s own config, for members that register themselves from static initializers and must never be dropped.',
                    default: '`false`',
                },
            ],
        },
        { type: 'p', text: 'A library of its own C++:' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `export default {
    general: { name: 'mylib' },
    paths: { config: import.meta.url, native: ['src/native'], output: 'dist' },
    export: { type: 'cmake', libName: ['mylib'] },
};`,
        },

        { type: 'h2', id: 'types', text: 'TypeScript output' },
        {
            type: 'entries',
            items: [
                {
                    name: '`dts`',
                    text: '`\'sync\'` types the bindings as they are. `\'promise\'` wraps every generated return type in `Promise<...>`, for an app that runs with `initNative({ useWorker: true })`, or another async bridge, where every call resolves later. Constructors stay typed as sync either way: write `await new X(...)`, which does nothing on a sync runtime and is needed under a worker ([TypeScript](/reference/js/typescript/)).',
                    default: '`\'sync\'`',
                },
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
                {
                    name: '`ext.source`',
                    text: 'The endings of C and C++ sources; those of headers and SWIG modules are cpp\'s ([above](#cpp)).',
                    default: '`[\'c\', \'cpp\', \'cxx\', \'cc\']`',
                },
                {
                    name: '`build`',
                    text: 'Do not set it here: build hooks live in [crossbind.build.js](/reference/config/crossbind-build/), which is merged in.',
                },
                {
                    name: '`functions.isEnabled`',
                    text: 'Overrides the check whether a target is enabled, which by default asks whether its output exists.',
                },
                {
                    name: '`licenses.sourceTag`',
                    text: 'The git tag a published package\'s source is at, which the relinking steps of an LGPL library link to, as `{repository}/tree/{tag}`. `{name}` and `{version}` are the package\'s own; a project that tags each release once writes `\'v{version}\'`. The tag must exist where the repository is public.',
                    default: '`\'{name}@{version}\'`',
                },
                {
                    name: '`bin`',
                    text: 'The project\'s own WASI command as an npm command: `bin: { tools: { wordfreq: { kind: \'binary\', publish: true } } }` makes the `main()` of `src/native`, which `crossbind build -p wasi -e wasi` builds, the npm command `wordfreq-wasi`. It needs `paths: { output: \'dist\' }` and, in `package.json`, `"bin": { "wordfreq-wasi": "bin/wordfreq-wasi.mjs" }` ([Executables and WASI](/guide/executables/)).',
                },
            ],
        },
        {
            type: 'p',
            text: 'Machine settings (runner, Xcode team, local wasi-sdk) live in `~/.crossbind/config.json`, never in the project config. When more than one layer can change a setting, use the highest one: see [Override points](/reference/config/overrides/).',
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
            text: 'Every option is in [Runtime API](/reference/js/init-native/#options). The ones that change behavior most: [Threads and workers](/guide/threads/) and [Files](/guide/files/).',
        },
    ],
};
