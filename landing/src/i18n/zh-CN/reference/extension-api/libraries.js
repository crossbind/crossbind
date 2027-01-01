// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Chinese (China), keyed by its English.
export default {
    'Libraries and package sources': '库与包来源',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        '库扩展描述原生归档、与它一起使用的文件以及它的构建方法。',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        '库扩展描述原生归档、与它一起使用的文件以及它的构建方法。项目在 `extensions` 中列出该库一次。',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        '把平台名称映射到提供其归档的包。一个包可以负责它自己的所有平台。',
    'Use `false` to compile from source in the consuming project.': '使用 `false`，在使用该库的项目中从源码编译。',
    'A source directory or list of directories. Mutually exclusive with `recipe`.': '一个源码目录或目录列表。与 `recipe` 互斥。',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[准备并构建源码树](/reference/config/crossbind-build/)。',
    'The library’s output folder, relative to its package.': '库的输出文件夹，相对于它的包。',
    'Library name or names in link order. A function can choose them per target.': '按链接顺序排列的一个或多个库名称。函数可以按目标选择它们。',
    'Choose `static` or `shared` where supported.': '在支持时选择 `static` 或 `shared`。',
    'Require a threading mode, for example `mt`.': '要求某种线程模式，例如 `mt`。',
    'Compiler arguments required by consumers.': '使用该库的项目所需的编译器参数。',
    'Linker arguments required by consumers.': '使用该库的项目所需的链接器参数。',
    'Default environment for consumers.': '使用该库的项目的默认环境变量。',
    'Data files from the library’s built files.': '来自库的构建产物的数据文件。',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        '库自己的环境变量名称或前缀。库不能用 `*` 请求全部变量。',
    'Commands the recipe can build from the library’s source.': '配方可以从库的源码构建的命令。',
    'License information for code bundled with the library.': '与库捆绑的代码的许可证信息。',
    'Dependency graph': '依赖图',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        '在 `extensions` 中列出其他库，并在 package.json 中声明它们的包。可选组件使用 `features`。配方的 `deps` 包含它使用的依赖。项目可以在不编辑已安装库的情况下[覆盖字段](/reference/config/overrides/)。',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Rust 库在其描述符的 `extensions` 中声明 `rust({ crate: '.' })`。这样，使用该库的项目就能看到 crate 的绑定，同时保留自己的语言和构建选项。",
    'Package sources': '包来源',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        '在一次链接中，每个库只选择一个来源。这条规则也包括间接依赖。例如，`gdal()` 会带入 expat 的移植版。Conan 的 `libkml` 也会带入 expat，即使你在 `conan({ … })` 中省略了 `expat`。zlib 是例外：Conan 的包会[使用移植版](/reference/extension-options/conan/#options)。',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind 首先检查声明的名称。解析包之后，它会在编译你的代码之前，为每个目标检查包名和库名。例如，`tiff()` 和 Conan 的 `libtiff` 都提供 `tiff`。错误信息会指出这两个来源。请保留移植版，或者从同一个包管理器获取需要共享某个依赖的那些库。改变它们的顺序无法选择版本。',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        '包来源从另一个包管理器解析指定的包。例如，[Conan](/reference/extension-options/conan/) 提供 C 和 C++ 库。在需要它的地方的 `extensions` 中列出该来源。它的包名也会出现在配方的 `deps` 中。',
};
