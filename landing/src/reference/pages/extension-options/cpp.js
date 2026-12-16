export default {
    slug: 'extension-options/cpp',
    title: 'cpp()',
    description: 'Every option of cpp(), the extension that binds C and C++ headers.',
    lede: '`cpp()` of `@crossbind/extension-cpp` builds C and C++ sources and binds their headers. Its options say where the headers and sources are.',
    blocks: [
        {
            type: 'p',
            text: '`cpp({ … })`, from `@crossbind/extension-cpp`, binds C and C++ headers through SWIG. A project with headers of its own lists it, with where they are and what it binds; a library that ships headers brings it from its descriptor, with what SWIG needs to read them. What a library gives reaches its own headers alone: a project never reads the `extensions` a dependency\'s own config lists.',
        },
        { type: 'p', text: 'Every option, with its default:' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import cpp from '@crossbind/extension-cpp';

export default {
    extensions: [
        cpp({
            headerDir: undefined, moduleDir: undefined,
            paths: undefined,
            ext: { source: ['c', 'cpp', 'cxx', 'cc'], header: ['h', 'hpp', 'hxx', 'hh'], module: ['i'] },
            types: false,
            bindings: { headers: [] },
            publicHeaders: [],
            headerPrelude: [],
            ignoredDeclarations: [],
            swigPreamble: {},
            swigInlineIncludes: {},
        }),
    ],
};`,
        },

        { type: 'h2', id: 'project', text: 'The project\'s headers' },
        {
            type: 'entries',
            items: [
                {
                    name: '`headerDir`',
                    type: 'string[]',
                    text: 'The folders of the project\'s headers, relative to `crossbind.config.js`. A library gives its own, relative to its descriptor\'s package.',
                    default: '`nativeDir`',
                },
                {
                    name: '`moduleDir`',
                    type: 'string[]',
                    text: 'The folders of its SWIG modules, the `.i` files of [Custom bindings](/guide/custom-bindings/).',
                    default: '`nativeDir`',
                },
                {
                    name: '`paths.cmake`',
                    type: 'string',
                    text: 'The path to the project\'s `CMakeLists.txt`, relative to `crossbind.config.js`. For example, `cpp({ paths: { cmake: \'code/CMakeLists.txt\' } })` selects the file in `code`. By default crossbind checks only the root of the project.',
                    default: '`CMakeLists.txt` if present',
                },
                {
                    name: '`ext.source`',
                    type: 'string[]',
                    text: 'The endings of C and C++ source files.',
                    default: '`[\'c\', \'cpp\', \'cxx\', \'cc\']`',
                },
                {
                    name: '`ext.header`',
                    type: 'string[]',
                    text: 'The endings of header files.',
                    default: '`[\'h\', \'hpp\', \'hxx\', \'hh\']`',
                },
                {
                    name: '`ext.module`',
                    type: 'string[]',
                    text: 'The endings of SWIG modules.',
                    default: '`[\'i\']`',
                },
                {
                    name: '`types`',
                    type: 'boolean',
                    text: 'Publishes the package\'s types: one `.d.ts` over every public header, in `<output>/types/index.d.ts`, with `types` and a `typesVersions` map of `*.h` in `package.json`, so an app that imports `<package>/<any>.h` gets full types. A package meant for worker mode adds `dts: \'promise\'`.',
                    default: '`false`',
                },
                {
                    name: '`bindings.headers`',
                    type: 'string[]',
                    text: 'Headers of dependencies bound into the package\'s Node.js addons with every function and constant, as `import * as` binds them in an app: a header\'s path, as `\'@crossbind/extension-zlib/zlib.h\'`, or a package\'s name, for the headers its library gives as `publicHeaders`. Their names join the project\'s own in `<output>/node/napi.mjs`, which exports each once `initNative()` resolves, with its declarations in `napi.d.mts`; the `@crossbind/extension-<name>-standalone-napi` packages export it as their root. Addons in `<package>-<platform>-<arch>` packages listed as `optionalDependencies` are found there.',
                    default: '`[]`',
                },
            ],
        },

        { type: 'h2', id: 'public-headers', text: 'Public headers' },
        { type: 'p', text: 'A library sets these for its own headers, and a project for its own.' },
        {
            type: 'entries',
            items: [
                {
                    name: '`publicHeaders`',
                    type: 'string[]',
                    text: 'The headers of the library\'s public API, by include path, as `[\'zlib.h\']`. A project that names the library\'s package in `bindings.headers` binds these.',
                    default: '`[]`',
                },
                {
                    name: '`headerPrelude`',
                    type: 'string[] | { [header]: string[] }',
                    text: 'Headers included ahead of a public header of the library when JavaScript imports it, for a library whose headers are not self-contained: spatialite needs `sqlite3.h` first. An array applies to every header; an object lists them by include path, `\'*\'` for all: `{ \'*\': [\'cpl_port.h\'], \'gdal_multidim.h\': [\'gdal_rat.h\'] }`. SWIG still wraps only the imported header. The headers that define the classes it holds in `std::unique_ptr` are found in the package and included after it, and the headers that define the classes and enums the imported names reach are bound into the same module.',
                    default: '`[]`',
                },
                {
                    name: '`ignoredDeclarations`',
                    type: 'string[] | { [header]: string[] }',
                    text: 'Declarations of the library\'s public headers that its bindings leave out, for those the library never defines: GDAL declares `VRTAverageFilteredSource` but never implements it, so its bindings could not link. Entries are SWIG `%ignore` names, in the forms of `headerPrelude`: `{ \'vrtdataset.h\': [\'VRTAverageFilteredSource\'] }`.',
                    default: '`[]`',
                },
                {
                    name: '`swigPreamble`',
                    type: 'string[] | { [header]: string[] }',
                    text: 'SWIG preprocessor lines put right before a public header of the library, in the forms of `headerPrelude`. GDAL keeps its C SRS API behind `#ifndef SWIG` for its own bindings (`\'ogr_srs_api.h\': [\'#undef SWIG\']`), and makes `VSIStatBufL` a typedef or a macro by whether the platform defines `VSI_STAT64_T`: defining it as itself (`\'cpl_vsi.h\': [\'#define VSI_STAT64_T VSI_STAT64_T\']`) keeps the name, so each platform\'s compiler resolves it.',
                    default: '`{}`',
                },
                {
                    name: '`swigInlineIncludes`',
                    type: '{ [header]: string[] }',
                    text: 'Files SWIG reads inline in a public header of the library, by the header\'s include path. SWIG follows no `#include`, so libgeotiff, which fills its key and code enums from `.inc` files included inside the enum bodies, lists `{ \'geokeys.h\': [\'geokeys.inc\', \'geokeys_v1_1.inc\'] }`. SWIG reads a copy with each listed `#include` line replaced by that file\'s text, so its warnings give the copy\'s line numbers; the compiler still includes the real header. A listed file the header does not include fails the build.',
                    default: '`{}`',
                },
            ],
        },
    ],
};
