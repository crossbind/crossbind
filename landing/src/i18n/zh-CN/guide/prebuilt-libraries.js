// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Chinese (China), keyed by its English.
export default {
    'Prebuilt libraries': '预编译库',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.': '使用 npm 上预编译的 C 或 C++ 库：添加它，导入它的头文件。',
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '18 个原生库以预编译 npm 包的形式发布：GDAL、OpenSSL、SQLite、GEOS、PROJ、libTIFF 等。`crossbind add` 会连同你构建的每个平台对应的包一起安装库，并把它列在 `crossbind.config.js` 中；然后导入该库自己的头文件。',
    'Add, import': '添加，导入',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` 会连同项目所构建平台（除非 `-p` 指定了其他平台，否则为 Web、Android 和 iOS）的包一起安装库，并把它列在 `extensions` 中。你的构建只编译所导入头文件的绑定，并链接预编译的库。',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        '`@crossbind/extension-gdal/` 之后的路径相对于该库的 include 文件夹：`@crossbind/extension-gdal/gdal.h` 就是 GDAL 自己的 `gdal.h`。只有你导入的内容才会被绑定；参见[库的头文件会绑定什么](/guide/cpp/#imports)。',
    'Meta package and platform variants': '元包与平台变体',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        '每个库都是一个包系列。元包 `@crossbind/extension-gdal` 包含配方和许可证元数据，提供你导入头文件时所用的名称，也是你的配置列出的那个包；每个平台包都依赖它。每次构建都会链接对应目标的平台包：`-p` 会安装其他平台的包，而为缺少包的平台构建时会停止并给出包名。',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        '配方、许可证元数据、头文件名称，以及你的配置列出的内容。随每个变体一起安装。',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'wasm32 库（`st` 和 `mt`），用于浏览器、Node.js 和边缘运行环境。',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'arm64-v8a 和 x86_64 库，以及面向电视的 armeabi-v7a 库，用于[应用](/guide/apps/)和 [React Native](/guide/react-native/)。',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        '真机和模拟器库，用于[应用](/guide/apps/)和 [React Native](/guide/react-native/)。',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'arm64 和 x64 库，用于[应用](/guide/apps/)（`-linuxmusl` 除外）、[Node.js 插件](/guide/node/#addon)、[Electron](/guide/electron/) 和[原生可执行文件](/guide/executables/#native)。',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        '`wasm32-wasip3` 库，用于 [WASI](/guide/executables/#wasi) 命令和组件。',
    'Prebuilt Node-API addons: Node.js with nothing to build.': '预编译的 Node-API 插件：在 Node.js 中无需任何构建。',
    'The upstream command-line tools, as npm commands that run on wasmtime.': '上游的命令行工具，以在 wasmtime 上运行的 npm 命令形式提供。',
    Licenses: '许可证',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        '库在 npm 上的 `license` 字段就是其上游的许可证，每个平台包都以 `LICENSE` 文件附带其许可证文本（GDAL 的包还在 `dist/licenses/` 中附带了它所编译进来的库的许可证）。包中不含许可声明文件或 SBOM：请用 `crossbind licenses --notices --sbom` 为你的构建所链接的内容生成它们，该命令还会标出 copyleft 许可证，例如 GEOS 和 libiconv 的 LGPL（[CLI](/reference/cli/licenses/)）。',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        '你自己的库也可以用同样的方式发布：参见[发布包](/guide/publishing-a-library/)。',
    'The catalog': '目录',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[目录](/extensions/#libraries)列出了每个库及其上游版本和许可证。每个库的页面都有适用于各平台的安装命令；如果有的话，还有在浏览器中运行的实时应用、完整示例和命令行工具。',
    'Nothing to build': '无需构建',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        '有两类包无需 crossbind 构建。除 Apache Arrow 外，每个库都有一个面向 Node.js 的 `-standalone-napi` 包：npm 会为你的机器安装预编译的插件，该包导出公开头文件中的所有函数、类和常量（[Node.js](/guide/node/#addon)）。对于其中 {count} 个库，`-standalone-wasi` 包会把上游命令行工具发布为在 wasmtime 上运行的 npm 命令（`gdalinfo-wasi`、`ogr2ogr-wasi`、`sqlite3-wasi`）（[可执行文件](/guide/executables/#tools)）。两者都附带 SBOM，以及涵盖所有链接内容的 `license` 字段。',
    'Rebuilding from source': '从源码重新构建',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        '库的 feature 可以开启预编译版本省略的功能，或关闭其中已有的功能：`gdal({ features: { jpeg2000: true, curl: false } })`。被要求使用与预编译版本不同的 feature 的库，或在 `overrides` 中列出以更改其版本、选项或补丁的库，会为你构建的每个平台从源码重新构建到 `.crossbind/deps/` 中，并改为链接它。',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'feature 可能会引入自己的库，其平台包由你的项目安装：GDAL 的 `parquet` 在 Web 上需要 `@crossbind/extension-arrow-wasm`。缺少其中某个包时，构建会停止并指出它的名称。',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` 会在依赖图链接某个库的所有位置去掉它。`overrides` 和 `without` 只在正在构建的项目中读取，并会阻止含有它们的库的发布。`crossbind build --rebuild-deps <names>` 会在没有覆盖的情况下重新构建一次。iOS 在 `pod install` 时读取覆盖，因此修改后请重新运行它。',
};
