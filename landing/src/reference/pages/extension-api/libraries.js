export default {
    slug: 'extension-api/libraries',
    title: 'Libraries and package sources',
    description: 'How a library extension is linked, the graph of extensions, and package sources.',
    lede: 'How a library extension gives a project what it links, how extensions name the ones they need, and how a package source gives the packages of another package manager.',
    blocks: [
        { type: 'h2', id: 'libraries', text: 'Libraries' },
        {
            type: 'p',
            text: 'A library is an extension whose `library` names its platform packages: what a build links for each platform, its headers, archives and the licenses of what it carries, built as crossbind\'s own libraries build them. `@crossbind/extension-gdal` is one:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
import conan from '@crossbind/extension-conan/crossbind.extension.js';

export default function gdal(options) {
    return {
        name: 'gdal',
        contract: 11,
        root: import.meta.dirname,
        library: {
            platforms: {
                wasm: '@crossbind/extension-gdal-wasm',
                android: '@crossbind/extension-gdal-android',
                ios: '@crossbind/extension-gdal-ios',
            },
        },
        features: {
            default: ['curl'],
            jpeg2000: {
                extensions: () => [conan({ openjpeg: '2.5.3' })],
                getBuildParams: (target, depPaths) => [
                    '-DGDAL_USE_OPENJPEG=ON',
                    \`-DOPENJPEG_LIBRARY=\${depPaths.openjp2.lib}\`,
                ],
            },
            curl: { getOffBuildParams: () => ['-DGDAL_USE_CURL=OFF'] },
        },
        ...(options === undefined ? {} : { options }),
    };
}`,
        },
        {
            type: 'ul',
            items: [
                '`library.platforms`: The platform package of each platform it builds, by its npm name, or `library.package`, one package serving every platform. Its `package.json` names it in `"crossbind": { "extension": … }`, as any extension\'s does.',
                'What a platform package links is what its `package.json` lists among its `dependencies` that has a crossbind config: pnpm installs and builds them in that order ([ADR-0002](https://github.com/crossbind/crossbind/blob/main/docs/adr/0002-pnpm-topological-build-order.md)), and the graph brings each one\'s library. A linked package outside the range the one that links it was built against is said in a line, naming what to rebuild.',
                '`crossbind add @crossbind/extension-gdal` installs the library and its platform packages for the project\'s platforms: an app\'s web build and those it builds, else every platform but the desktop ones and WASI, which `-p` adds, as `crossbind add @crossbind/extension-gdal -p wasm,darwin`. A library builds the platforms its packages are installed for: a build `-p` asks for another stops, naming the package to install.',
                '`features`: Its optional parts. `default` lists those its prebuilts are built with; each other key names one, with `extensions`, a function that gives what it brings, as a source with the packages it needs, `getBuildParams(target, depPaths)`, the params that build the library with it, and `getOffBuildParams`, those that build it without one of `default`. A project turns them on and off in the library\'s call, as `gdal({ features: [\'jpeg2000\'] })` or `gdal({ features: { jpeg2000: true, curl: false } })`: a library whose features the graph asks otherwise than its prebuilt is built builds from source in the project, once, with what every declarer asked for, and says so. One that any declarer asks on stays on, said in a line. A feature the library\'s author left out the project defines in `overrides.<name>.features` with the same keys and turns on in the call, said at each build, and over the library\'s own where the library defines one of that name.',
                'A library\'s call takes `features` alone. Its own `crossbind.config.js`, with the `extensions` its own build lists, serves that build: a project that links it reads its descriptor.',
            ],
        },

        { type: 'h2', id: 'the-graph', text: 'The graph' },
        {
            type: 'p',
            text: 'The extensions a build has are a graph from the project\'s list: each brings those its descriptor\'s `extensions` give, and a library those its platform packages link, breadth first. Its rules:',
        },
        {
            type: 'ul',
            items: [
                'One extension of a name: the project\'s own listing wins, and a name it lists twice stops the build. Others of one package are one, the highest version, which a line says where they differ; two packages that give one name stop the build unless the project lists the one to use. The package manager\'s `overrides` forces an older one.',
                'Extensions that bring each other stop the build, naming the way round: a static link has no order for them.',
                '`without` leaves out those it names, wherever the graph reaches them, and `overrides` changes how a library builds: both are read in the project being built alone. In a library\'s own build, one that changes a dependency is said, and stops the build npm runs before publishing (`prepublishOnly` or `prepack`), which would publish what was never tested.',
                'What the graph declares to a package source is merged, as [Package sources](/reference/extension-api/libraries/#package-sources) says, and the features it asks of a library, as [Libraries](/reference/extension-api/libraries/#libraries) says.',
            ],
        },
        {
            type: 'p',
            text: 'An extension that brings another has its package as a dependency, as `cargo` has `rust`, so that it installs with it.',
        },

        { type: 'h2', id: 'package-sources', text: 'Package sources' },
        {
            type: 'p',
            text: 'An extension\'s `packageSource` gives a project the packages of another package manager: the project declares them and imports their headers, and crossbind installs them with the source\'s tool for each target of a build, checks what the tool reports and links them like a prebuilt library. crossbind\'s own are `conan`, for ConanCenter\'s packages ([ConanCenter](/guide/conan/)), and `cargo`, for crates.io\'s ([Rust](/guide/rust/)), which a project adds as any extension, `crossbind add @crossbind/extension-conan`, and calls with its packages. A source needs no app, so every kind of project takes one. It names `contract: 11`, as [Versions](/reference/extension-api/descriptor/#versions) says.',
        },
        {
            type: 'p',
            text: 'The extension\'s `name` is the source\'s: one word of lowercase letters and digits, and none that means something already, which a build names: an import scheme of a bundler or a runtime, as `node`, `npm` or `bun`, a folder of crossbind\'s, or a device\'s name on Windows. All that is the source\'s goes by it, as `conan`\'s does:',
        },
        {
            type: 'table',
            head: ['What', 'Where'],
            rows: [
                [
                    'The packages a project declares',
                    '`conan({ … })` in `crossbind.config.js`, and in the descriptors of the libraries and extensions that need them',
                ],
                ['An import of a package\'s header', '`conan:<package>/<header>`'],
                ['The versions it resolved', '`conan.lock`, beside `crossbind.config.js`'],
                ['What a build staged, its logs and the editor\'s types', '`.crossbind/conan/`'],
                [
                    'Its store, which every project of the machine shares',
                    '`~/.crossbind/cache/conan/`, and `~/.crossbind/cache/conan-local/` where its tool runs on the machine itself',
                ],
            ],
        },
        {
            type: 'p',
            text: 'A header imported by a scheme no extension of the project takes, as `conan:zlib/zlib.h` where conan is not listed, stops the build, naming `@crossbind/extension-<scheme>`, crossbind\'s own where it has one; an import of a JS module by a scheme, as `virtual:`, is the bundler\'s.',
        },
        {
            type: 'p',
            text: 'The packages are the source\'s call\'s: its function takes them and gives them back as the extension\'s `packages`. A library or an extension declares its own the same way, as `gdal`\'s feature `jpeg2000` brings `conan({ openjpeg: \'2.5.3\' })`, and the source gets what the whole graph declares to it, one entry a package. Where two declarers ask for one package otherwise, the source\'s `combine(pkg, declarations)` settles it from each declaration, `{ spec, via, isRoot }`, where `via` names the declarer and `isRoot` is true for the project\'s own, and what it throws stops the build: `conan` takes the project\'s own where it declares the package, else the highest version where the options agree, and `cargo` the project\'s version, else the highest one caret meets, with every feature any declarer turns on. A source without `combine` takes the project\'s, and stops the build where the project declares none, naming each declarer. Each settled package is said in a line. The `packages` key of `crossbind.config.js` and `crossbind.overrides.js` are no longer read, and stop the config as it loads, naming where they go now.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js, which a project lists as acme({ zlib: '1.3.2' })
export default function acme(packages) {
    return {
        name: 'acme',
        contract: 11,
        root: import.meta.dirname,
        ...(packages === undefined ? {} : { packages }),
        packageSource: {
            check(declared = {}) {
                const bad = Object.entries(declared).find(([, version]) => typeof version !== 'string');
                if (bad) throw new Error(\`crossbind: acme({ \${bad[0]} }) needs a version such as '1.3.2'.\`);
                return { ...declared };
            },
            install(api, { dependencies, toolchain }) {
                const wanted = Object.entries(dependencies).map(([name, version]) => \`\${name}@\${version}\`);
                api.run(['acme', 'install', ...wanted, '--root', api.store.path(), '--out', api.work.path('installed.json')], {
                    // The tool's own settings and plugins for this run alone, not the developer's.
                    env: { ...toolchain.env, ACME_HOME: api.work.path('home') },
                });
                const installed = JSON.parse(api.work.read('installed.json'));
                return { packages: installed.packages, lock: null };
            },
        },
    };
}`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`check(declared)`',
                    text: 'Takes what the graph declares to the source, settled, undefined where nothing declares any, and returns the packages to install: a map of package names to what each asks for, in plain JSON. A package\'s name is of lowercase letters, digits and `_ + . -`, the first of them a letter, a digit or `_`, which crossbind checks; what each asks for is the source\'s to check, as a version its tool would take for an option. What it throws stops the config as it loads.',
                },
                {
                    name: '`install(api, { dependencies, toolchain, lock })`',
                    text: 'Installs one target\'s packages with the source\'s tool and returns `{ packages, lock }`, or a promise of it. `dependencies` is what `check` returned, `toolchain` what crossbind builds the target with, and `lock` the text of `<name>.lock`, or null without one. The `lock` it returns is the text crossbind writes there, of 8 MiB at most, or null, which leaves the file: it comes back from where recipes ran, so the source returns what it has read as a lock alone.',
                },
                {
                    name: '`inputs(api, { dependencies, toolchain })`',
                    text: 'Whatever else its packages are made from, as a JSON value, such as the profile it writes, the version of a tool of the machine, and a number it raises when its own way of installing changes: a target is installed again once it changes. It runs as every build starts, for each target, so it runs no build and keeps what it asked a tool. Optional.',
                },
                {
                    name: '`storeUnits`',
                    text: 'The folders of its store that never change once written, each a path with `*` for a folder\'s name, as `\'p/*/p\'`: all a remote runner sends back of the store, so `RUNNER=REMOTE` refuses a source that names none. Optional elsewhere.',
                },
            ],
        },
        {
            type: 'p',
            text: 'A target is installed again only when what it was made from changes: the declared packages, the toolchain, the image its tool runs in or the compiler of the machine, the lock, and the source\'s `inputs`. Each install writes what its tool printed to stderr to `.crossbind/<name>/logs/<target>.log`, and a failed one also prints the end of it.',
        },
        {
            type: 'p',
            text: 'The `toolchain` is what crossbind builds the target\'s own archives with, which a package matches, as it links into the same module:',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`platform`, `arch`, `runtime`',
                    text: 'The target: `wasm`, `android`, `ios`, `linux`, `linuxmusl`, `darwin` or `win32`, its architecture as crossbind names it, and `st` or `mt`. A source names the platforms it builds in its `platforms`, as `conan` names every one but `wasi`: a build that `-p` asks for another stops before anything installs.',
                },
                {
                    name: '`cppStandard`',
                    text: 'The C++ standard the project\'s own sources compile as, `\'20\'`.',
                },
                {
                    name: '`flags`',
                    text: 'What every archive of the target compiles and links with, as `-fwasm-exceptions`, `-pthread` and `-fPIC`.',
                },
                {
                    name: '`compilers`',
                    text: '`{ c, cpp }`, and `rc` on Windows, as the image or the machine has them. None on iOS, where Xcode\'s are found with `xcrun` for the SDK that `arch` names.',
                },
                {
                    name: '`env`',
                    text: 'The environment the target\'s library archives build in, as `CC`, `AR` and `PKG_CONFIG_LIBDIR`.',
                },
                {
                    name: '`cmakeToolchainFile`, `triple`',
                    text: 'Linux and Windows: the image\'s CMake toolchain file and the target\'s triple.',
                },
                { name: '`libc`', text: 'Linux: `glibc` or `musl`.' },
                {
                    name: '`ndk`, `apiLevel`',
                    text: 'Android: the NDK\'s folder in the image, and the API level.',
                },
                { name: '`deploymentTarget`', text: 'iOS and macOS: the oldest system the target runs on.' },
                {
                    name: '`ignoredPrefixes`',
                    text: 'macOS: the prefixes of the machine\'s own packages, which a build keeps out of reach.',
                },
            ],
        },
        { type: 'p', text: 'Each package `install` returns:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`name`, `version`',
                    text: 'Its name, as a package name is, and a plain version of letters, digits and `_ . + -`.',
                },
                {
                    name: '`ref`',
                    text: '`<name>/<version>`, which a `@user/channel` and a `#` with a revision of hexadecimal digits may follow: what a moved revision changes, so that headers bind again.',
                },
                {
                    name: '`license`, `homepage`, `source`',
                    text: 'For the license report: an SPDX expression, or a list of them where each applies, a web address, and `{ url, sha256 }` of the source it was built from, or null.',
                },
                {
                    name: '`libs`',
                    text: 'The static libraries it gives, each `lib<name>.a` in one of its `libdirs`.',
                },
                {
                    name: '`requires`',
                    text: 'The names of the packages among those returned that it links against: crossbind links each before what it requires.',
                },
                {
                    name: '`systemLibs`, `frameworks`, `defines`',
                    text: 'What its recipe asks of what uses it: libraries of the system and Apple frameworks a Node.js addon or a native executable links, and the macros the project\'s code compiles with.',
                },
                {
                    name: '`packageFolder`, `includedirs`, `libdirs`',
                    text: 'Where the tool put it, as the tool names the paths: its own folder in the store, and the folders of its headers and archives, absolute or relative to it.',
                },
            ],
        },
        {
            type: 'p',
            text: 'What a tool reports comes from recipes, which are code, so crossbind checks it before anything is copied: names and library names are plain names, a define that is no plain name with a plain value is left out, with a notice, and every path, links followed, stays inside the folder the package reports as its own, a folder of the store below its top level. It then copies each package to `.crossbind/<name>/packages/<package>/dist/prebuilt/<target>/`, the layout a prebuilt library ships, with the `licenses/` its folder holds, and for iOS makes each library an xcframework. `crossbind licenses` lists each package, and the SBOM names it `pkg:<name>/<package>@<version>`.',
        },
        {
            type: 'p',
            text: 'A source\'s steps import nothing of crossbind\'s: each gets an `api` of its own, frozen.',
        },
        {
            type: 'entries',
            items: [
                { name: '`name`', text: 'The source\'s name.' },
                {
                    name: '`isLocal`',
                    text: 'Whether its tool runs on the machine itself, from the `PATH`, as under `RUNNER=LOCAL` and for iOS and macOS always, and not in an image.',
                },
                {
                    name: '`work`',
                    text: '`{ dir, path(...segments), read(...segments) }`: the run\'s work directory, new for each install and deleted with it. `dir` is where the extension\'s own code writes the tool\'s inputs, and `path()` names a file of it as the tool sees it, which in a container is another path. `read()` gives a file the tool left there as text, or null where there is none.',
                },
                {
                    name: '`store`',
                    text: '`{ dir, path(...segments) }`: the source\'s store, which outlives every run, named the same two ways.',
                },
                {
                    name: '`run(command, { env })`',
                    text: 'Runs the tool to its end where the target\'s packages build, in the work directory: `command` is the program and its arguments, and `env` the variables it adds. It returns `{ stdout, stderr }`, and a failure throws with the end of what the tool printed. On the machine the tool\'s environment is rebuilt from a short list, as `PATH`, `HOME`, the proxy and certificate variables and Emscripten\'s, and `env` is laid over it. A container\'s and a remote runner\'s command line shows `env`, so it carries no secret.',
                },
                {
                    name: '`logFile`',
                    text: 'The file an install\'s log is written to, for a message to name. Null in `inputs`.',
                },
                { name: '`log(text)`', text: 'A line of crossbind\'s output.' },
            ],
        },
        {
            type: 'p',
            text: 'In `inputs`, where `isLocal` is true, the work directory is a folder of the source\'s that stays and `run` runs a tool of the machine in it. Elsewhere the image says what runs: there is nothing to ask, `run` refuses, and the folder is only named.',
        },
        {
            type: 'p',
            text: 'Recipes run inside `run`, and write to the work directory and the store as the tool does. So a source reads what the tool left with `work.read()`, which follows no link a recipe planted to a file of the developer\'s, and keeps the text of such a file out of its messages; crossbind takes the control characters out of a failure that is not its own. A tool that keeps settings, plugins or logins in a home of its own gets one in the work directory, as `conan` does with `CONAN_HOME`: on the machine `HOME` is the developer\'s, and a recipe would meet theirs.',
        },
        {
            type: 'p',
            text: 'crossbind downloads no tool. Its images carry Conan; another source\'s tool runs from the `PATH` where `isLocal` is true, and elsewhere takes an image of your own that has it, which `DOCKER_IMAGE_WEB` and its like name ([Override points](/reference/config/overrides/)). With the default `RUNNER=DOCKER_RUN` a container sees the store and the work directory, not the project. The editor\'s types of a source\'s imports are ambient modules under `.crossbind/<name>/types/`: `@crossbind/typescript-config` includes `conan`\'s, and a project with another source adds that folder to its own `include`.',
        },
    ],
};
