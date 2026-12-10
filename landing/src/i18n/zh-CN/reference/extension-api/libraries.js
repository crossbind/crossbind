// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Chinese (China), keyed by its English.
export default {
    'Libraries and package sources': '库与包来源',
    'How a library extension is linked, the graph of extensions, and package sources.': '库扩展如何被链接、扩展的依赖图，以及包来源。',
    'How a library extension gives a project what it links, how extensions name the ones they need, and how a package source gives the packages of another package manager.':
        '库扩展如何为项目提供要链接的内容，扩展如何写明它们需要的扩展，以及包来源如何提供另一个包管理器的包。',
    "A library is an extension whose `library` names its platform packages: what a build links for each platform, its headers, archives and the licenses of what it carries, built as crossbind's own libraries build them. `@crossbind/extension-gdal` is one:":
        '库是 `library` 写明了其平台包的扩展：构建为每个平台链接的内容，包括它的头文件、归档以及它所附带内容的许可证，按 crossbind 自带的库的构建方式构建。`@crossbind/extension-gdal` 就是一个库：',
    '`library.platforms`: The platform package of each platform it builds, by its npm name, or `library.package`, one package serving every platform. Its `package.json` names it in `"crossbind": { "extension": … }`, as any extension\'s does.':
        '`library.platforms`：它所构建的每个平台的平台包，使用 npm 名称；或者 `library.package`，一个服务于所有平台的包。它的 `package.json` 在 `"crossbind": { "extension": … }` 中指明它，与任何扩展相同。',
    "What a platform package links is what its `package.json` lists among its `dependencies` that has a crossbind config: pnpm installs and builds them in that order ([ADR-0002](https://github.com/crossbind/crossbind/blob/main/docs/adr/0002-pnpm-topological-build-order.md)), and the graph brings each one's library. A linked package outside the range the one that links it was built against is said in a line, naming what to rebuild.":
        '平台包链接的内容，是其 `package.json` 的 `dependencies` 中带有 crossbind 配置的那些包：pnpm 按这个顺序安装和构建它们（[ADR-0002](https://github.com/crossbind/crossbind/blob/main/docs/adr/0002-pnpm-topological-build-order.md)），依赖图会带来每个包的库。如果被链接的包超出了链接它的包构建时所针对的范围，构建会用一行输出说明，并指出需要重新构建什么。',
    "`crossbind add @crossbind/extension-gdal` installs the library and its platform packages for the project's platforms: an app's web build and those it builds, else every platform but the desktop ones and WASI, which `-p` adds, as `crossbind add @crossbind/extension-gdal -p wasm,darwin`. A library builds the platforms its packages are installed for: a build `-p` asks for another stops, naming the package to install.":
        '`crossbind add @crossbind/extension-gdal` 会为项目的平台安装该库及其平台包：对于应用，是它的 Web 构建以及它所构建的平台；否则是除桌面平台和 WASI 之外的所有平台，这些平台可以用 `-p` 添加，例如 `crossbind add @crossbind/extension-gdal -p wasm,darwin`。库会为其平台包已安装的平台构建：`-p` 要求其他平台的构建会停止，并指出要安装的包。',
    "`features`: Its optional parts. `default` lists those its prebuilts are built with; each other key names one, with `extensions`, a function that gives what it brings, as a source with the packages it needs, `getBuildParams(target, depPaths)`, the params that build the library with it, and `getOffBuildParams`, those that build it without one of `default`. A project turns them on and off in the library's call, as `gdal({ features: ['jpeg2000'] })` or `gdal({ features: { jpeg2000: true, curl: false } })`: a library whose features the graph asks otherwise than its prebuilt is built builds from source in the project, once, with what every declarer asked for, and says so. One that any declarer asks on stays on, said in a line. A feature the library's author left out the project defines in `overrides.<name>.features` with the same keys and turns on in the call, said at each build, and over the library's own where the library defines one of that name.":
        "`features`：它的可选部分。`default` 列出其预编译版本构建时包含的部分；其他每个键定义一个部分，带有 `extensions`（返回它所带来内容的函数，例如带有它所需包的包来源）、`getBuildParams(target, depPaths)`（构建包含它的库所用的参数）和 `getOffBuildParams`（构建不包含 `default` 中某一项的库所用的参数）。项目在库的调用中开启或关闭它们，例如 `gdal({ features: ['jpeg2000'] })` 或 `gdal({ features: { jpeg2000: true, curl: false } })`：如果依赖图要求的 feature 与库的预编译版本不同，库会按所有声明者的要求在项目中从源码构建一次，并给出提示。只要有任何声明者要求开启，feature 就会保持开启，并用一行输出说明。库作者未包含的 feature 由项目在 `overrides.<name>.features` 中用相同的键定义，并在调用中开启，每次构建都会给出提示；如果库定义了同名的 feature，项目的定义会优先。",
    "A library's call takes `features` alone. Its own `crossbind.config.js`, with the `extensions` its own build lists, serves that build: a project that links it reads its descriptor.":
        '库的调用只接受 `features`。库自己的 `crossbind.config.js`（以及其自身构建所列出的 `extensions`）只服务于库自己的构建：链接它的项目读取的是它的描述符。',
    'The graph': '依赖图',
    "The extensions a build has are a graph from the project's list: each brings those its descriptor's `extensions` give, and a library those its platform packages link, breadth first. Its rules:":
        '构建所拥有的扩展构成一个从项目列表出发的依赖图：每个扩展带来其描述符的 `extensions` 所给出的扩展，库还会带来其平台包所链接的库，按广度优先展开。其规则如下：',
    "One extension of a name: the project's own listing wins, and a name it lists twice stops the build. Others of one package are one, the highest version, which a line says where they differ; two packages that give one name stop the build unless the project lists the one to use. The package manager's `overrides` forces an older one.":
        '每个名称只有一个扩展：项目自己列出的优先，项目把同一个名称列出两次会让构建停止。来自同一个包的其他扩展视为一个，取最高版本，版本不同时用一行输出说明；给出同一个名称的两个不同的包会让构建停止，除非项目列出了要使用的那一个。包管理器的 `overrides` 可以强制使用较旧的版本。',
    'Extensions that bring each other stop the build, naming the way round: a static link has no order for them.':
        '相互引入的扩展会让构建停止，并指出循环的路径：静态链接无法为它们确定顺序。',
    "`without` leaves out those it names, wherever the graph reaches them, and `overrides` changes how a library builds: both are read in the project being built alone. In a library's own build, one that changes a dependency is said, and stops the build npm runs before publishing (`prepublishOnly` or `prepack`), which would publish what was never tested.":
        '`without` 会排除它列出的扩展，无论依赖图在何处到达它们；`overrides` 会改变库的构建方式：两者都只在被构建的项目中读取。在库自己的构建中，修改依赖的设置会被报告，并让 npm 在发布前运行的构建（`prepublishOnly` 或 `prepack`）停止，否则会发布从未测试过的内容。',
    'What the graph declares to a package source is merged, as [Package sources](/reference/extension-api/libraries/#package-sources) says, and the features it asks of a library, as [Libraries](/reference/extension-api/libraries/#libraries) says.':
        '依赖图向包来源声明的内容会被合并，参见[包来源](/reference/extension-api/libraries/#package-sources)；它向库要求的 feature 也是如此，参见[库](/reference/extension-api/libraries/#libraries)。',
    'An extension that brings another has its package as a dependency, as `cargo` has `rust`, so that it installs with it.':
        '带来另一个扩展的扩展要把那个扩展的包列为依赖，例如 `cargo` 依赖 `rust`，这样它们会一起安装。',
    'Package sources': '包来源',
    "An extension's `packageSource` gives a project the packages of another package manager: the project declares them and imports their headers, and crossbind installs them with the source's tool for each target of a build, checks what the tool reports and links them like a prebuilt library. crossbind's own are `conan`, for ConanCenter's packages ([ConanCenter](/guide/conan/)), and `cargo`, for crates.io's ([Rust](/guide/rust/)), which a project adds as any extension, `crossbind add @crossbind/extension-conan`, and calls with its packages. A source needs no app, so every kind of project takes one. It names `contract: 11`, as [Versions](/reference/extension-api/descriptor/#versions) says.":
        '扩展的 `packageSource` 为项目提供另一个包管理器的包：项目声明这些包并导入它们的头文件，crossbind 为构建的每个目标用该来源的工具安装它们，检查工具报告的内容，并像预编译库一样链接它们。crossbind 自带的包来源有 `conan`，用于 ConanCenter 的包（[ConanCenter](/guide/conan/)），以及 `cargo`，用于 crates.io 的包（[Rust](/guide/rust/)），项目像添加任何扩展一样添加它们（`crossbind add @crossbind/extension-conan`），并以其包调用它们。包来源不需要应用，因此任何类型的项目都可以使用。它写明 `contract: 11`，参见[版本](/reference/extension-api/descriptor/#versions)。',
    "The extension's `name` is the source's: one word of lowercase letters and digits, and none that means something already, which a build names: an import scheme of a bundler or a runtime, as `node`, `npm` or `bun`, a folder of crossbind's, or a device's name on Windows. All that is the source's goes by it, as `conan`'s does:":
        '扩展的 `name` 就是包来源的名称：一个由小写字母和数字组成的单词，并且不能是已有含义的名称，构建会指出这样的名称：打包工具或运行时的导入 scheme（例如 `node`、`npm` 或 `bun`）、crossbind 的文件夹名，或 Windows 上的设备名。属于该来源的一切都以它命名，`conan` 就是如此：',
    What: '内容',
    Where: '位置',
    'The packages a project declares': '项目声明的包',
    '`conan({ … })` in `crossbind.config.js`, and in the descriptors of the libraries and extensions that need them':
        '`crossbind.config.js` 中的 `conan({ … })`，以及需要它们的库和扩展的描述符中',
    "An import of a package's header": '对包的头文件的导入',
    'The versions it resolved': '它解析出的版本',
    '`conan.lock`, beside `crossbind.config.js`': '`crossbind.config.js` 旁边的 `conan.lock`',
    "What a build staged, its logs and the editor's types": '构建暂存的内容、它的日志以及编辑器使用的类型',
    'Its store, which every project of the machine shares': '它的存储，这台机器上的所有项目共享',
    '`~/.crossbind/cache/conan/`, and `~/.crossbind/cache/conan-local/` where its tool runs on the machine itself':
        '`~/.crossbind/cache/conan/`；工具直接在本机上运行时为 `~/.crossbind/cache/conan-local/`',
    "A header imported by a scheme no extension of the project takes, as `conan:zlib/zlib.h` where conan is not listed, stops the build, naming `@crossbind/extension-<scheme>`, crossbind's own where it has one; an import of a JS module by a scheme, as `virtual:`, is the bundler's.":
        '通过项目中没有任何扩展接管的 scheme 导入的头文件（例如未列出 conan 时的 `conan:zlib/zlib.h`）会让构建停止，并指出 `@crossbind/extension-<scheme>`（crossbind 自带该扩展时）；通过 scheme 导入 JS 模块（例如 `virtual:`）则由打包工具处理。',
    "The packages are the source's call's: its function takes them and gives them back as the extension's `packages`. A library or an extension declares its own the same way, as `gdal`'s feature `jpeg2000` brings `conan({ openjpeg: '2.5.3' })`, and the source gets what the whole graph declares to it, one entry a package. Where two declarers ask for one package otherwise, the source's `combine(pkg, declarations)` settles it from each declaration, `{ spec, via, isRoot }`, where `via` names the declarer and `isRoot` is true for the project's own, and what it throws stops the build: `conan` takes the project's own where it declares the package, else the highest version where the options agree, and `cargo` the project's version, else the highest one caret meets, with every feature any declarer turns on. A source without `combine` takes the project's, and stops the build where the project declares none, naming each declarer. Each settled package is said in a line. The `packages` key of `crossbind.config.js` and `crossbind.overrides.js` are no longer read, and stop the config as it loads, naming where they go now.":
        "包来自包来源的调用：它的函数接收这些包，并作为扩展的 `packages` 返回。库或扩展以同样的方式声明自己的包，例如 `gdal` 的 feature `jpeg2000` 会带来 `conan({ openjpeg: '2.5.3' })`，包来源会得到整个依赖图向它声明的内容，每个包一个条目。两个声明者对同一个包的要求不同时，由包来源的 `combine(pkg, declarations)` 根据每个声明 `{ spec, via, isRoot }` 做出决定，其中 `via` 指明声明者，对于项目自己的声明 `isRoot` 为 true；它抛出的异常会让构建停止：`conan` 在项目声明了该包时采用项目的声明，否则在选项一致时采用最高版本；`cargo` 采用项目的版本，否则采用 caret 范围所满足的最高版本，并包含任一声明者开启的每个 feature。没有 `combine` 的包来源采用项目的声明，项目没有声明时构建会停止，并指出每个声明者。每个确定下来的包都会用一行输出说明。`crossbind.config.js` 的 `packages` 键和 `crossbind.overrides.js` 不再被读取，它们会在配置加载时让配置停止，并指出它们现在应放在哪里。",
    "Takes what the graph declares to the source, settled, undefined where nothing declares any, and returns the packages to install: a map of package names to what each asks for, in plain JSON. A package's name is of lowercase letters, digits and `_ + . -`, the first of them a letter, a digit or `_`, which crossbind checks; what each asks for is the source's to check, as a version its tool would take for an option. What it throws stops the config as it loads.":
        '接收依赖图向该来源声明并已确定的内容（没有任何声明时为 undefined），返回要安装的包：从包名到各自要求的映射，使用纯 JSON。包名由小写字母、数字和 `_ + . -` 组成，第一个字符为字母、数字或 `_`，由 crossbind 检查；各自的要求则由包来源检查，例如其工具会把某个版本误当作选项的情况。它抛出的异常会在配置加载时让配置停止。',
    "Installs one target's packages with the source's tool and returns `{ packages, lock }`, or a promise of it. `dependencies` is what `check` returned, `toolchain` what crossbind builds the target with, and `lock` the text of `<name>.lock`, or null without one. The `lock` it returns is the text crossbind writes there, of 8 MiB at most, or null, which leaves the file: it comes back from where recipes ran, so the source returns what it has read as a lock alone.":
        '用该来源的工具安装一个目标的包，并返回 `{ packages, lock }` 或它的 Promise。`dependencies` 是 `check` 返回的内容，`toolchain` 是 crossbind 构建该目标所用的工具链，`lock` 是 `<name>.lock` 的文本，没有时为 null。它返回的 `lock` 是 crossbind 要写入那里的文本，最多 8 MiB，或者为 null，此时文件保持不变：它来自配方运行的地方，因此包来源只返回它作为锁文件读取到的内容。',
    'Whatever else its packages are made from, as a JSON value, such as the profile it writes, the version of a tool of the machine, and a number it raises when its own way of installing changes: a target is installed again once it changes. It runs as every build starts, for each target, so it runs no build and keeps what it asked a tool. Optional.':
        '其包所依据的其他任何内容，以 JSON 值给出，例如它写出的配置文件（profile）、本机某个工具的版本，以及在它自己的安装方式改变时会递增的数字：这些内容改变后，目标会被重新安装。它在每次构建开始时为每个目标运行，因此它不运行任何构建，并保存它向工具查询的结果。可选。',
    "The folders of its store that never change once written, each a path with `*` for a folder's name, as `'p/*/p'`: all a remote runner sends back of the store, so `RUNNER=REMOTE` refuses a source that names none. Optional elsewhere.":
        "其存储中一旦写入就不再改变的文件夹，每个都是用 `*` 代表文件夹名的路径，例如 `'p/*/p'`：远程运行器只会发回存储中的这些文件夹，因此 `RUNNER=REMOTE` 会拒绝没有写明任何文件夹的包来源。在其他情况下可选。",
    "A target is installed again only when what it was made from changes: the declared packages, the toolchain, the image its tool runs in or the compiler of the machine, the lock, and the source's `inputs`. Each install writes what its tool printed to stderr to `.crossbind/<name>/logs/<target>.log`, and a failed one also prints the end of it.":
        '只有当目标所依据的内容改变时，它才会被重新安装：声明的包、工具链、其工具运行所在的镜像或本机的编译器、锁文件，以及包来源的 `inputs`。每次安装都会把工具输出到 stderr 的内容写入 `.crossbind/<name>/logs/<target>.log`，安装失败时还会打印其末尾部分。',
    "The `toolchain` is what crossbind builds the target's own archives with, which a package matches, as it links into the same module:":
        '`toolchain` 是 crossbind 构建目标自身归档所用的工具链，包要与它匹配，因为它们会链接进同一个模块：',
    'The target: `wasm`, `android`, `ios`, `linux`, `linuxmusl`, `darwin` or `win32`, its architecture as crossbind names it, and `st` or `mt`. A source names the platforms it builds in its `platforms`, as `conan` names every one but `wasi`: a build that `-p` asks for another stops before anything installs.':
        '目标：`wasm`、`android`、`ios`、`linux`、`linuxmusl`、`darwin` 或 `win32`，crossbind 所称的架构，以及 `st` 或 `mt`。包来源在其 `platforms` 中写明它所构建的平台，例如 `conan` 写明了除 `wasi` 之外的所有平台：`-p` 要求其他平台的构建会在安装任何内容之前停止。',
    "The C++ standard the project's own sources compile as, `'20'`.": "项目自己的源码编译时所用的 C++ 标准，`'20'`。",
    'What every archive of the target compiles and links with, as `-fwasm-exceptions`, `-pthread` and `-fPIC`.':
        '目标的每个归档编译和链接时都使用的标志，例如 `-fwasm-exceptions`、`-pthread` 和 `-fPIC`。',
    "`{ c, cpp }`, and `rc` on Windows, as the image or the machine has them. None on iOS, where Xcode's are found with `xcrun` for the SDK that `arch` names.":
        '`{ c, cpp }`，在 Windows 上还有 `rc`，取自镜像或本机。iOS 上没有，那里用 `xcrun` 为 `arch` 指定的 SDK 查找 Xcode 的编译器。',
    "The environment the target's library archives build in, as `CC`, `AR` and `PKG_CONFIG_LIBDIR`.":
        '构建目标的库归档时所用的环境，例如 `CC`、`AR` 和 `PKG_CONFIG_LIBDIR`。',
    "Linux and Windows: the image's CMake toolchain file and the target's triple.":
        'Linux 和 Windows：镜像的 CMake 工具链文件以及目标三元组。',
    'Linux: `glibc` or `musl`.': 'Linux：`glibc` 或 `musl`。',
    "Android: the NDK's folder in the image, and the API level.": 'Android：镜像中 NDK 的文件夹，以及 API 级别。',
    'iOS and macOS: the oldest system the target runs on.': 'iOS 和 macOS：目标能运行的最旧系统版本。',
    "macOS: the prefixes of the machine's own packages, which a build keeps out of reach.":
        'macOS：本机自身软件包的前缀，构建会避免访问它们。',
    'Each package `install` returns:': '`install` 返回的每个包：',
    'Its name, as a package name is, and a plain version of letters, digits and `_ . + -`.':
        '它的名称（与包名的规则相同），以及由字母、数字和 `_ . + -` 组成的纯版本号。',
    '`<name>/<version>`, which a `@user/channel` and a `#` with a revision of hexadecimal digits may follow: what a moved revision changes, so that headers bind again.':
        '`<name>/<version>`，后面可以跟 `@user/channel` 以及带有十六进制修订号的 `#`：修订变动时它会改变，从而让头文件重新绑定。',
    'For the license report: an SPDX expression, or a list of them where each applies, a web address, and `{ url, sha256 }` of the source it was built from, or null.':
        '用于许可证报告：一个 SPDX 表达式（或者在各自适用时给出它们的列表）、一个网址，以及构建它所用源码的 `{ url, sha256 }`，或 null。',
    'The static libraries it gives, each `lib<name>.a` in one of its `libdirs`.':
        '它提供的静态库，每个都是其某个 `libdirs` 中的 `lib<name>.a`。',
    'The names of the packages among those returned that it links against: crossbind links each before what it requires.':
        '它所链接的、在返回结果之中的包的名称：crossbind 会把每个包链接在它所依赖的包之前。',
    "What its recipe asks of what uses it: libraries of the system and Apple frameworks a Node.js addon or a native executable links, and the macros the project's code compiles with.":
        '它的配方对使用它的一方的要求：Node.js 插件或原生可执行文件要链接的系统库和 Apple 框架，以及项目代码编译时使用的宏。',
    'Where the tool put it, as the tool names the paths: its own folder in the store, and the folders of its headers and archives, absolute or relative to it.':
        '工具把它放在哪里，使用工具给出的路径：它在存储中自己的文件夹，以及其头文件和归档所在的文件夹（绝对路径，或相对于前者的路径）。',
    'What a tool reports comes from recipes, which are code, so crossbind checks it before anything is copied: names and library names are plain names, a define that is no plain name with a plain value is left out, with a notice, and every path, links followed, stays inside the folder the package reports as its own, a folder of the store below its top level. It then copies each package to `.crossbind/<name>/packages/<package>/dist/prebuilt/<target>/`, the layout a prebuilt library ships, with the `licenses/` its folder holds, and for iOS makes each library an xcframework. `crossbind licenses` lists each package, and the SBOM names it `pkg:<name>/<package>@<version>`.':
        '工具报告的内容来自配方，而配方是代码，因此 crossbind 会在复制任何内容之前检查它：名称和库名必须是普通名称；不是“普通名称加普通值”的宏定义会被去掉，并给出提示；每个路径（跟随链接后）都必须位于包报告为自己所有的文件夹内，该文件夹是存储中顶层以下的某个文件夹。随后，crossbind 把每个包复制到 `.crossbind/<name>/packages/<package>/dist/prebuilt/<target>/`（预编译库发布时的布局），连同其文件夹中的 `licenses/`，并为 iOS 把每个库做成 xcframework。`crossbind licenses` 会列出每个包，SBOM 则把它命名为 `pkg:<name>/<package>@<version>`。',
    "A source's steps import nothing of crossbind's: each gets an `api` of its own, frozen.":
        '包来源的步骤不导入 crossbind 的任何内容：每个步骤都会得到一个属于它自己的、被冻结的 `api`。',
    "The source's name.": '包来源的名称。',
    'Whether its tool runs on the machine itself, from the `PATH`, as under `RUNNER=LOCAL` and for iOS and macOS always, and not in an image.':
        '它的工具是否直接在本机上从 `PATH` 运行而不是在镜像中运行，例如在 `RUNNER=LOCAL` 下，以及对于 iOS 和 macOS 始终如此。',
    "`{ dir, path(...segments), read(...segments) }`: the run's work directory, new for each install and deleted with it. `dir` is where the extension's own code writes the tool's inputs, and `path()` names a file of it as the tool sees it, which in a container is another path. `read()` gives a file the tool left there as text, or null where there is none.":
        '`{ dir, path(...segments), read(...segments) }`：本次运行的工作目录，每次安装都会新建，并随安装一起删除。`dir` 是扩展自己的代码写入工具输入的位置，`path()` 给出其中某个文件在工具看来的路径，在容器中这是另一个路径。`read()` 以文本形式返回工具留在那里的文件，没有时为 null。',
    "`{ dir, path(...segments) }`: the source's store, which outlives every run, named the same two ways.":
        '`{ dir, path(...segments) }`：包来源的存储，比每次运行都更长久，同样有这两种表示方式。',
    "Runs the tool to its end where the target's packages build, in the work directory: `command` is the program and its arguments, and `env` the variables it adds. It returns `{ stdout, stderr }`, and a failure throws with the end of what the tool printed. On the machine the tool's environment is rebuilt from a short list, as `PATH`, `HOME`, the proxy and certificate variables and Emscripten's, and `env` is laid over it. A container's and a remote runner's command line shows `env`, so it carries no secret.":
        '在构建目标的包的地方，于工作目录中运行工具直到结束：`command` 是程序及其参数，`env` 是它添加的变量。它返回 `{ stdout, stderr }`，失败时会抛出异常，并附带工具输出的末尾部分。在本机上，工具的环境由一份简短的列表重新构建，例如 `PATH`、`HOME`、代理和证书变量以及 Emscripten 的变量，再在其上叠加 `env`。容器和远程运行器的命令行会显示 `env`，因此其中不能包含任何机密。',
    "The file an install's log is written to, for a message to name. Null in `inputs`.":
        '安装日志写入的文件，供消息中指出。在 `inputs` 中为 null。',
    "A line of crossbind's output.": 'crossbind 输出中的一行。',
    "In `inputs`, where `isLocal` is true, the work directory is a folder of the source's that stays and `run` runs a tool of the machine in it. Elsewhere the image says what runs: there is nothing to ask, `run` refuses, and the folder is only named.":
        '在 `inputs` 中，如果 `isLocal` 为 true，工作目录是包来源的一个会保留下来的文件夹，`run` 会在其中运行本机的工具。在其他情况下，镜像决定了运行什么：没有什么需要询问的，`run` 会拒绝，文件夹只是被命名而已。',
    "Recipes run inside `run`, and write to the work directory and the store as the tool does. So a source reads what the tool left with `work.read()`, which follows no link a recipe planted to a file of the developer's, and keeps the text of such a file out of its messages; crossbind takes the control characters out of a failure that is not its own. A tool that keeps settings, plugins or logins in a home of its own gets one in the work directory, as `conan` does with `CONAN_HOME`: on the machine `HOME` is the developer's, and a recipe would meet theirs.":
        '配方在 `run` 中运行，并像工具一样写入工作目录和存储。因此，包来源用 `work.read()` 读取工具留下的内容，它不会跟随配方放置的指向开发者文件的链接，并且包来源不会让这类文件的文本出现在它的消息中；对于不是 crossbind 自己产生的失败，crossbind 会去掉其中的控制字符。在自己的主目录中保存设置、插件或登录信息的工具，会在工作目录中得到一个主目录，`conan` 就通过 `CONAN_HOME` 这样做：在本机上，`HOME` 是开发者的主目录，配方会接触到开发者的这些内容。',
    "crossbind downloads no tool. Its images carry Conan; another source's tool runs from the `PATH` where `isLocal` is true, and elsewhere takes an image of your own that has it, which `DOCKER_IMAGE_WEB` and its like name ([Override points](/reference/config/overrides/)). With the default `RUNNER=DOCKER_RUN` a container sees the store and the work directory, not the project. The editor's types of a source's imports are ambient modules under `.crossbind/<name>/types/`: `@crossbind/typescript-config` includes `conan`'s, and a project with another source adds that folder to its own `include`.":
        'crossbind 不会下载任何工具。它的镜像自带 Conan；其他包来源的工具在 `isLocal` 为 true 时从 `PATH` 运行，在其他情况下则需要一个包含该工具的你自己的镜像，由 `DOCKER_IMAGE_WEB` 等变量指定（[覆盖点](/reference/config/overrides/)）。在默认的 `RUNNER=DOCKER_RUN` 下，容器能看到存储和工作目录，但看不到项目。包来源导入的编辑器类型是 `.crossbind/<name>/types/` 下的环境模块：`@crossbind/typescript-config` 包含了 `conan` 的类型，使用其他包来源的项目要把那个文件夹加入自己的 `include`。',
};
