// The reference's "cpp()" page (src/reference/pages/extension-options/cpp.js) in Chinese (China), keyed by its English.
export default {
    'cpp()': 'cpp()',
    'Every option of cpp(), the extension that binds C and C++ headers.': '绑定 C 和 C++ 头文件的扩展 cpp() 的每个选项。',
    '`cpp()` of `@crossbind/extension-cpp` builds C and C++ sources and binds their headers. Its options say where the headers and sources are.':
        '`@crossbind/extension-cpp` 的 `cpp()` 会构建 C 和 C++ 源文件并绑定其头文件。它的选项说明头文件和源文件在哪里。',
    "`cpp({ … })`, from `@crossbind/extension-cpp`, binds C and C++ headers through SWIG. A project with headers of its own lists it, with where they are and what it binds; a library that ships headers brings it from its descriptor, with what SWIG needs to read them. What a library gives reaches its own headers alone: a project never reads the `extensions` a dependency's own config lists.":
        '来自 `@crossbind/extension-cpp` 的 `cpp({ … })` 通过 SWIG 绑定 C 和 C++ 头文件。有自己头文件的项目会列出它，并写明头文件在哪里以及要绑定什么；附带头文件的库则从其描述符中带来它，并写明 SWIG 读取这些头文件所需的内容。库给出的设置只作用于它自己的头文件：项目永远不会读取依赖项自身配置中列出的 `extensions`。',
    'Every option, with its default:': '每个选项及其默认值：',
    "The project's headers": '项目的头文件',
    "The folders of the project's headers, relative to `crossbind.config.js`. A library gives its own, relative to its descriptor's package.":
        '项目头文件所在的文件夹，相对于 `crossbind.config.js`。库给出它自己的文件夹，相对于其描述符所在的包。',
    'The folders of its SWIG modules, the `.i` files of [Custom bindings](/guide/custom-bindings/).':
        '它的 SWIG 模块所在的文件夹，即[自定义绑定](/guide/custom-bindings/)中的 `.i` 文件。',
    "The path to the project's `CMakeLists.txt`, relative to `crossbind.config.js`. For example, `cpp({ paths: { cmake: 'code/CMakeLists.txt' } })` selects the file in `code`. By default crossbind checks only the root of the project.":
        "项目的 `CMakeLists.txt` 的路径，相对于 `crossbind.config.js`。例如，`cpp({ paths: { cmake: 'code/CMakeLists.txt' } })` 选择 `code` 中的文件。默认情况下，crossbind 只检查项目的根目录。",
    '`CMakeLists.txt` if present': '`CMakeLists.txt`（如果存在）',
    'The endings of C and C++ source files.': 'C 和 C++ 源文件的扩展名。',
    'The endings of header files.': '头文件的扩展名。',
    'The endings of SWIG modules.': 'SWIG 模块的扩展名。',
    "Publishes the package's types: one `.d.ts` over every public header, in `<output>/types/index.d.ts`, with `types` and a `typesVersions` map of `*.h` in `package.json`, so an app that imports `<package>/<any>.h` gets full types. A package meant for worker mode adds `dts: 'promise'`.":
        "发布包的类型：一个涵盖所有公共头文件的 `.d.ts`，位于 `<output>/types/index.d.ts`，并在 `package.json` 中写入 `types` 和一个 `*.h` 的 `typesVersions` 映射，因此导入 `<package>/<any>.h` 的应用能得到完整的类型。面向 worker 模式的包要加上 `dts: 'promise'`。",
    "Headers of dependencies bound into the package's Node.js addons with every function and constant, as `import * as` binds them in an app: a header's path, as `'@crossbind/extension-zlib/zlib.h'`, or a package's name, for the headers its library gives as `publicHeaders`. Their names join the project's own in `<output>/node/napi.mjs`, which exports each once `initNative()` resolves, with its declarations in `napi.d.mts`; the `@crossbind/extension-<name>-standalone-napi` packages export it as their root. Addons in `<package>-<platform>-<arch>` packages listed as `optionalDependencies` are found there.":
        "连同每个函数和常量一起绑定到包的 Node.js 插件中的依赖项头文件，就像 `import * as` 在应用中绑定它们那样：头文件的路径，例如 `'@crossbind/extension-zlib/zlib.h'`，或者包的名称，表示其库以 `publicHeaders` 给出的头文件。它们的名称会与项目自己的名称一起放进 `<output>/node/napi.mjs`，该文件会在 `initNative()` resolve 之后导出每个名称，其声明位于 `napi.d.mts`；`@crossbind/extension-<name>-standalone-napi` 包会把它作为包的根导出。列在 `optionalDependencies` 中的 `<package>-<platform>-<arch>` 包里的插件会在那里被找到。",
    'Public headers': '公共头文件',
    'A library sets these for its own headers, and a project for its own.': '库为它自己的头文件设置这些选项，项目则为它自己的头文件设置。',
    "The headers of the library's public API, by include path, as `['zlib.h']`. A project that names the library's package in `bindings.headers` binds these.":
        "库的公共 API 的头文件，按 include 路径给出，例如 `['zlib.h']`。在 `bindings.headers` 中指定该库的包的项目会绑定这些头文件。",
    "Headers included ahead of a public header of the library when JavaScript imports it, for a library whose headers are not self-contained: spatialite needs `sqlite3.h` first. An array applies to every header; an object lists them by include path, `'*'` for all: `{ '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }`. SWIG still wraps only the imported header. The headers that define the classes it holds in `std::unique_ptr` are found in the package and included after it, and the headers that define the classes and enums the imported names reach are bound into the same module.":
        "当 JavaScript 导入库的某个公共头文件时，要先于它包含的头文件，用于头文件不能自给自足的库：spatialite 需要先包含 `sqlite3.h`。数组适用于每个头文件；对象则按 include 路径列出，`'*'` 表示全部：`{ '*': ['cpl_port.h'], 'gdal_multidim.h': ['gdal_rat.h'] }`。SWIG 仍然只封装被导入的头文件。定义它以 `std::unique_ptr` 持有的类的头文件会在包中找到并在它之后包含，定义被导入名称所涉及的类和枚举的头文件会被绑定到同一个模块中。",
    "Declarations of the library's public headers that its bindings leave out, for those the library never defines: GDAL declares `VRTAverageFilteredSource` but never implements it, so its bindings could not link. Entries are SWIG `%ignore` names, in the forms of `headerPrelude`: `{ 'vrtdataset.h': ['VRTAverageFilteredSource'] }`.":
        "库的公共头文件中、其绑定要省略的声明，用于库从未定义的那些声明：GDAL 声明了 `VRTAverageFilteredSource` 却从未实现它，因此它的绑定无法链接。各项是 SWIG 的 `%ignore` 名称，写法与 `headerPrelude` 相同：`{ 'vrtdataset.h': ['VRTAverageFilteredSource'] }`。",
    "SWIG preprocessor lines put right before a public header of the library, in the forms of `headerPrelude`. GDAL keeps its C SRS API behind `#ifndef SWIG` for its own bindings (`'ogr_srs_api.h': ['#undef SWIG']`), and makes `VSIStatBufL` a typedef or a macro by whether the platform defines `VSI_STAT64_T`: defining it as itself (`'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T']`) keeps the name, so each platform's compiler resolves it.":
        "紧接在库的某个公共头文件之前放入的 SWIG 预处理行，写法与 `headerPrelude` 相同。GDAL 为了自己的绑定，把它的 C SRS API 藏在 `#ifndef SWIG` 之后（`'ogr_srs_api.h': ['#undef SWIG']`），并根据平台是否定义了 `VSI_STAT64_T`，把 `VSIStatBufL` 定义为 typedef 或宏：把它定义为它自身（`'cpl_vsi.h': ['#define VSI_STAT64_T VSI_STAT64_T']`）可以保留这个名称，让每个平台的编译器自行解析它。",
    "Files SWIG reads inline in a public header of the library, by the header's include path. SWIG follows no `#include`, so libgeotiff, which fills its key and code enums from `.inc` files included inside the enum bodies, lists `{ 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }`. SWIG reads a copy with each listed `#include` line replaced by that file's text, so its warnings give the copy's line numbers; the compiler still includes the real header. A listed file the header does not include fails the build.":
        "SWIG 在库的某个公共头文件中内联读取的文件，按头文件的 include 路径给出。SWIG 不跟随任何 `#include`，因此 libgeotiff（它的键和代码枚举由枚举体内包含的 `.inc` 文件填充）会列出 `{ 'geokeys.h': ['geokeys.inc', 'geokeys_v1_1.inc'] }`。SWIG 读取的是一份副本，其中每个列出的 `#include` 行都被替换为对应文件的文本，因此它的警告给出的是副本的行号；编译器仍然包含真正的头文件。头文件没有包含的已列出文件会让构建失败。",
};
