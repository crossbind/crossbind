// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Chinese (China), keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'conan() 的选项、配方能访问的范围、conan.lock、类型、许可证与限制。',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` 为项目提供 ConanCenter 的 C 和 C++ 包。本页列出它的前提条件、配方能访问的范围、它的锁文件、它绑定的类型、它报告的许可证以及它的限制。',
    Options: '选项',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` 接受 `conan:` 导入的包，每个包都使用其 Conan 包名：',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        '值可以是版本、Conan 版本范围，或者 `{ version, options, cmake }`。`options` 填写配方所定义的选项；配方没有对应选项时，用 `cmake` 填写 CMake 变量，例如 `cmake: { HDF5_ENABLE_THREADS: false }`。',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        '如果项目链接了 zlib 的移植版，例如使用 `gdal()` 或 `tiff()`，需要 zlib 的包就会基于该移植版及其版本构建。',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        '项目使用的库或扩展也可以用同样的方式声明它自己的包，例如 gdal 的 `jpeg2000` 功能会声明 openjpeg。每个包只安装一次：以项目自己的声明为准；否则，在各方选项一致时使用最高的版本，并用一行信息说明；选项不同时，构建会停止，直到项目声明该包为止。',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        '配方没有的选项会在 `conan install` 之后让构建停止。配方针对某个目标移除的默认选项（例如 zlib 在 Windows 上移除 `fPIC`）在那里会被跳过。',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` 指向包的 include 目录下的某个头文件，包括子目录中的头文件：`conan:libxml2/libxml/parser.h`。',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        '导入 `conan({ … })` 没有声明的包会让构建失败。另一个包所依赖的包（例如 libpng 之下的 zlib）无论如何都会被构建和链接，声明之后即可导入。',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        '在没有列出 conan 的项目中，`conan:` 导入会让构建停止，并给出 `crossbind add @crossbind/extension-conan`。',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` 不是你可以设置的选项：每个包都会静态链接到模块中。',
    Requirement: '前提条件',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        '使用默认的 Docker 运行器时，Web、Android、Linux 插件和 Windows 插件的构建无需安装任何东西：工具链镜像中已带有 Conan（2.33，自镜像系列 1.0.11 起）。无论使用哪种运行器，iOS 和 macOS 的包都在你的 Mac 上用 Xcode 构建，因此需要 `PATH` 中有 Conan 2.19 或更高版本以及 CMake（`brew install conan` 或 `pipx install conan`）；比你的 Xcode 更旧的 Conan 版本仍然接受它的 clang。`crossbind doctor` 会说明 `PATH` 中的 `conan` 是否接受。首次构建某个包时需要联网，用于访问 ConanCenter 以及下载其配方所需的源码。',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        '在 `RUNNER=local` 下，Web 构建需要 `PATH` 中有 Conan 2.19 或更高版本、Emscripten 和 CMake。Android、Linux 和 Windows 的包在这种模式下会被拒绝：它们需要镜像中的 NDK、sysroot 和 llvm-mingw。',
    'What a recipe can reach': '配方能访问什么',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        '配方是 Python 代码，它会运行包自身的构建系统。crossbind 会把它与其他一切隔离开来：',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        '每次 `conan install` 都有自己的工作目录和 Conan 主目录，两者在结束时都会被删除。配方写入那里的插件、钩子、远程仓库或设置都不会影响下一次安装，也不会沿用任何远程仓库的登录：包来自 ConanCenter，即 Conan 的默认远程仓库。',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        '在默认的 `RUNNER=docker` 下，容器只能看到包存储和该工作目录，看不到你的项目。它报告回来的内容会在复制任何东西之前接受检查：名称和库名必须是普通名称，每个路径（跟随链接之后）都必须位于存储中该包自己的文件夹之内。',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        '配方为使用它的代码声明的宏定义会作为一个参数传给你的编译，而且只能是带有普通值的普通名称（字母、数字和 `_`，值中还可以有 `. + - / , :`）；其他任何宏定义都会被省略，并给出提示。',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        '存储本身是共享且可写的：为一个项目构建的配方可能会改变另一个项目之后从中取用的内容，就像 crate 的构建脚本可以改变 cargo 的注册表缓存一样。删除 `~/.crossbind/cache/conan/store` 即可重新构建所有包。',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        '使用 `CROSSBIND_RUNNER=docker-exec` 时，conan 在该运行器为工作空间启动的长期运行的容器中运行。',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        '在 `RUNNER=remote` 下，conan 在该包所用镜像的运行器上运行：工作目录会被传送过去，源码和构建文件夹留在运行器上，构建好的包会传回本地存储（[远程构建](/guide/remote-builds/)）。',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        '在 `RUNNER=local` 下，以及在任何运行器上为 iOS 和 macOS 构建时，配方都以你的权限在你的机器上运行，与其他任何主机构建一样。',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        '首次安装会在 `crossbind.config.js` 旁写入 `conan.lock`。它固定了每个包的版本和配方修订版：请提交它。之后的安装会遵循它，并添加其中尚未列出的依赖项；删除它即可重新解析所有版本。',
    Types: '类型',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "每个 `conan:` 导入的类型由 `.crossbind/conan/types/` 下的环境模块声明 `declare module 'conan:zlib/zlib.h'` 提供，`@crossbind/typescript-config` 包含了这些类型（参见 [TypeScript](/reference/js/typescript/)）。",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        '这些声明会列出头文件中每个可绑定的函数，即使应用尚未导入它；只有被导入的函数才会被编译进去。包的 `ignoredDeclarations` 仍然适用。',
    Licenses: '许可证',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` 会列出构建中的每个 Conan 包，以及其配方声明的许可证（配方给出的列表表示全部适用，用 `AND` 连接）、配方下载的源码 URL 和 SHA-256，以及包附带的许可证文本。SBOM 将它命名为 `pkg:conan/<package>@<version>`。它读取的是上一次构建所安装的内容，所以在全新检出的代码上请先构建；在此之前，它会报错停止，而不是遗漏这些包。',
    Limits: '限制',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        '不支持 WASI 构建：Conan 根本没有 WASI 目标，因此只要 conan 在列表中，`-p wasi` 就会停止。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        '无法针对 Emscripten、NDK、iOS、macOS、Linux sysroot 或 llvm-mingw 构建的配方，会以 Conan 自己的错误让构建失败。通常可以用配方的选项关闭失败的部分。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Web 和 React Native 构建只链接包自身的归档文件：其配方要求的系统库和 Apple 框架不会被添加，因此在这些构建中需要它们的包会在链接其符号时让构建停止。',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        '头文件的绑定程度与预编译库的头文件相同（[C++ 类型](/reference/bindings/cpp/)）：C API 会被绑定，`gzprintf` 这样的可变参数函数在按名称导入时会被绑定，模板则不会。',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        '包只能来自 ConanCenter；不支持其他远程仓库，也不支持登录远程仓库。',
};
