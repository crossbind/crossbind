// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Chinese (China), keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        '用 conan: 前缀导入 ConanCenter 上的 C 或 C++ 库，由 crossbind 从源码构建。',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        '在 `crossbind.config.js` 的 `conan({ … })` 中声明一个 ConanCenter 包，并用 `conan:` 前缀导入它的头文件。crossbind 会从源码构建该包、静态链接它，并像绑定预编译库的头文件一样绑定该头文件。',
    'What you need': '所需环境',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        '使用默认的 Docker 运行器时，Web、Android、Linux 和 Windows 构建无需安装任何东西：镜像中已带有 Conan。无论使用哪种运行器，iOS 和 macOS 的包都在你的 Mac 上用 Xcode 构建，因此需要 `PATH` 中有 Conan 2.19 或更高版本以及 CMake。首次构建某个包时需要联网。',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        '在 `RUNNER=local` 下，Web 构建需要 `PATH` 中有 Conan 2.19 或更高版本、Emscripten 和 CMake；Android、Linux 和 Windows 的包无法在这种模式下构建。',
    'Declare the package': '声明包',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` 会安装 conan 并把它列出；它的调用中写的是 `conan:` 导入的内容。键是 Conan 包名；值是一个版本、一个 Conan 版本范围，或 `{ version, options }`，其中配方的选项为字符串、数字或布尔值。',
    '`shared` cannot be set: every package links statically.': '不能设置 `shared`：每个包都是静态链接的。',
    'Import a header': '导入头文件',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` 指向包的 include 文件夹（包括子文件夹）中的头文件：`conan:libxml2/libxml/parser.h`。导入 `conan({ … })` 未声明的包会导致构建失败。被其他包依赖的包（libpng 下的 zlib）无论如何都会被构建和链接；如果也要导入它，请声明它。你的项目列出的库也可以向 conan 声明包：每个包只构建一次，按你的项目的声明，否则取选项一致的最高版本。',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        '该头文件的绑定方式与任何[库的头文件](/guide/cpp/#imports)相同。不使用打包工具时，Node.js 通过 `crossbind build -o node` 生成的钩子解析 `conan:` 导入（[Node.js](/guide/node/)）。',
    'Through your own header': '通过你自己的头文件',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        '每个包的头文件都在你的原生 include 路径中，所以你自己的头文件可以使用它们。这也是使用无法直接绑定的内容（例如模板和仅头文件库）的方法：',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        '包内部抛出的异常（例如 libfmt 的 `fmt::format_error`）会到达你的 `catch`。你的源码在编译时会带上配方为其使用者声明的宏定义，例如 Windows 上 libcurl 的 `CURL_STATICLIB`。',
    'React Native and Node.js': 'React Native 和 Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 33: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        '同样的导入也适用于 Android 和 iOS 上的 React Native 应用。Android 的包针对 API 级别 33 构建：在 `minSdkVersion` 更低的应用中，调用了较新 libc 函数的包会链接失败。iOS 的包针对 iOS 15.1 构建，包括真机和模拟器，由 `react-native-crossbind` pod 链接它们的归档；Metro 读取 Android 的 arm64-v8a 头文件，因此即使应用只构建 x86_64，这些包也会被构建。原生构建会在 Metro 打包桥接层之前安装这些包，而在首次构建之前启动的 Metro 服务器会在包就位后获取它们。',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        '面向 macOS、Linux 或 Windows 的 [Node.js 插件](/guide/node/#addon)会链接对应目标的包，以及它们的配方所要求的系统库。这些包的符号只留在插件内部，因此永远不会与 Node.js 导出的 zlib 和 OpenSSL 冲突。',
    'What a build does': '构建时会发生什么',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        '包会在构建开始时安装：Vite 和 Rollup 的 `buildStart`、Webpack 和 Rspack 的 `beforeRun` 与 `watchRun`、`crossbind build`，以及 React Native 应用的 Gradle 或 Xcode 构建，都会为它们需要的每个发布目标运行 `conan install`，并使用 crossbind 根据自身工具链写出的配置文件（profile）：',
    Target: '目标',
    Built: '构建位置',
    With: '使用的工具',
    wasm: 'wasm',
    'in the web image': '在 web 镜像中',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '镜像中的 `emcc`、`-fwasm-exceptions -msimd128`，`mt` 上加 `-pthread`，wasm64 上加 `-sMEMORY64=1`',
    Android: 'Android',
    'in the android image': '在 android 镜像中',
    "its NDK through the NDK's own CMake toolchain, API level 33 and `c++_static`":
        '镜像中的 NDK，通过 NDK 自带的 CMake 工具链，API 级别 33 和 `c++_static`',
    iOS: 'iOS',
    'on your Mac': '在你的 Mac 上',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        '`/Applications/Xcode.app` 中的 clang 和归档工具，arm64、iOS 15.1 和 `libc++`',
    'Linux addons': 'Linux 插件',
    'in the linux image': '在 linux 镜像中',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        '基于 glibc 2.28 或 musl sysroot 的 clang，使用 `libc++`、`-fPIC` 和 `-pthread`',
    'macOS addons': 'macOS 插件',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        '`xcode-select` 选定的 clang，面向 macOS 11.0，使用 `libc++` 和 `-pthread`',
    'Windows addons': 'Windows 插件',
    'in the windows image': '在 windows 镜像中',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'llvm-mingw 的 clang，使用 `libc++` 和 `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        '每一项都与 crossbind 自身库的归档相匹配，所有包都以静态方式链接。在 Mac 上，Conan 会优先找到 Xcode 的 `ar`、`nm`、`ranlib` 和 `strip`，而不是你 `PATH` 中的其他版本（例如 Homebrew 的 binutils，Apple 的链接器无法读取它生成的归档），并且 CMake 和 pkg-config 会忽略 Homebrew 和 MacPorts 安装的内容。',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter 不为这些工具链发布二进制文件，因此一个包的首次构建会从源码编译它，在 android 镜像中更慢，因为该镜像在 Apple 芯片上以模拟方式运行。crossbind 会把每个包复制到 `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`，即预编译库的布局，并像链接预编译库一样链接它。构建好的包保存在 `~/.crossbind/cache/conan/store` 中，由所有项目共享（iOS、macOS 和 `RUNNER=local` 使用 `~/.crossbind/cache/conan-local/store`）。只有当向 conan 声明的包、工具链或 `conan.lock` 发生变化时，目标才会重新安装。调试构建会链接发布版归档。如果某个包的头文件会随 `NDEBUG` 变化（例如 joltphysics），该构建也会用 `NDEBUG` 编译你的代码，并给出提示。此时 `assert()` 不起作用：需要它的文件应在该包的头文件之后写上 `#undef NDEBUG` 和 `#include <cassert>`。',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        '每次安装都会把 Conan 的完整日志写入 `.crossbind/conan/logs/<target>.log`；安装失败时还会输出日志的末尾部分。',
    'What a recipe can reach': '配方能访问什么',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        '配方是运行包自身构建系统的 Python 代码，因此 crossbind 会在运行器允许的范围内对它加以隔离：',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        '每次 `conan install` 都有自己的工作目录和 Conan 主目录，结束时即被删除：配方写入的插件、钩子、远程仓库或设置都不会影响下一次安装。',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        '在默认的 Docker 运行器中，容器只能看到包存储和该工作目录，看不到你的项目；它报告回来的每个路径都会在复制任何内容之前接受检查。[远程运行器](/guide/remote-builds/)只会传回构建好的包。',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        '包存储是共享且可写的，因此为一个项目构建的配方可能会改变另一个项目之后从中取用的内容。删除 `~/.crossbind/cache/conan/store` 即可重新构建所有包。',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        '在 `RUNNER=local` 下，以及在任何运行器上为 iOS 和 macOS 构建时，配方都以你的权限在你的机器上运行。',
    'The lockfile': '锁文件',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        '首次安装会在 `crossbind.config.js` 旁写入 `conan.lock`。它固定了每个包的版本和配方修订版：请提交它。之后的安装会遵循它；删除它即可重新解析所有版本。',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        '每个 `conan:` 导入的类型由 `.crossbind/conan/types/` 中的声明提供，`@crossbind/typescript-config` 已包含该目录；自行定义 `include` 的 tsconfig 需要在其中加入 `.crossbind/conan/types/**/*.d.ts`。类型中列出了头文件的所有函数，但只有你导入的函数才会被编译进来。',
    Licenses: '许可证',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` 会列出构建中的每个 Conan 包及其许可证、来源和许可证文本。它读取的是上一次构建所安装的内容，所以在全新检出的代码上请先构建（[CLI](/reference/cli/licenses/)）。',
    Limits: '限制',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        '不支持 WASI：Conan 没有 WASI 目标，因此只要 conan 在列表中，`crossbind build -p wasi` 就会停止。',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        '无法针对 Emscripten、NDK、iOS、macOS、Linux sysroot 或 llvm-mingw 构建的配方，会以 Conan 自己的错误失败；通常可以用它的选项关闭失败的部分。',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Web 和 React Native 构建只链接包自身的归档文件：其配方要求的系统库和 Apple 框架不会被添加。',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        '头文件的绑定程度与预编译库的头文件相同：C API 会被绑定，可变参数函数在按名称导入时会被绑定，模板则不会。',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        '包只能来自 ConanCenter；不支持其他远程仓库，也不支持登录远程仓库。',
};
