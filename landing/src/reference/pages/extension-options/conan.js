export default {
    slug: 'extension-options/conan',
    title: 'conan()',
    description: 'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.',
    lede: '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.',
    blocks: [
        { type: 'h2', id: 'options', text: 'Options' },
        {
            type: 'p',
            text: '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import conan from '@crossbind/extension-conan';

export default {
    extensions: [
        conan({
            zlib: '1.3.2',
            libpng: '[>=1.6 <2]',
            sqlite3: { version: '3.53.4', options: { enable_fts5: true } },
        }),
    ],
};`,
        },
        {
            type: 'ul',
            items: [
                'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.',
                'Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port\'s version.',
                'A library or an extension the project uses may declare packages of its own the same way, as gdal\'s `jpeg2000` feature declares openjpeg. Each package is installed once: the project\'s own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.',
                'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.',
                '`conan:<package>/<header>` names a header under the package\'s include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.',
                'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.',
                'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.',
                '`shared` is not an option you can set: every package links statically into the module.',
            ],
        },

        { type: 'h2', id: 'requirement', text: 'Requirement' },
        {
            type: 'p',
            text: 'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.',
        },
        {
            type: 'p',
            text: 'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images\' NDK, sysroots and llvm-mingw.',
        },

        { type: 'h2', id: 'what-a-recipe-can-reach', text: 'What a recipe can reach' },
        {
            type: 'p',
            text: 'A recipe is Python, and it runs the package\'s own build system. crossbind keeps that away from everything else:',
        },
        {
            type: 'ul',
            items: [
                'Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan\'s default remote.',
                'With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package\'s own folder in the store.',
                'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.',
                'The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate\'s build script can change cargo\'s registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.',
                'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.',
                'With `RUNNER=remote`, conan runs on the runner of the package\'s image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).',
                'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.',
            ],
        },

        { type: 'h2', id: 'conan-lock', text: 'conan.lock' },
        {
            type: 'p',
            text: 'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.',
        },

        { type: 'h2', id: 'types', text: 'Types' },
        {
            type: 'p',
            text: 'Each `conan:` import is typed by an ambient module, `declare module \'conan:zlib/zlib.h\'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).',
        },
        {
            type: 'p',
            text: 'The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package\'s `ignoredDeclarations` still apply.',
        },

        { type: 'h2', id: 'licenses', text: 'Licenses' },
        {
            type: 'p',
            text: '`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe\'s list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.',
        },

        { type: 'h2', id: 'limits', text: 'Limits' },
        {
            type: 'ul',
            items: [
                'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.',
                'A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan\'s own error. The recipe\'s options can often switch the failing part off.',
                'Web and React Native builds link a package\'s own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.',
                'A header binds as far as a prebuilt library\'s headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.',
                'Packages come from ConanCenter only; another remote or a login to one is not supported.',
            ],
        },
    ],
};
