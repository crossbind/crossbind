// The guide's "CLI" page (src/guide/pages/cli.js) in Chinese (China), keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'crossbind 的所有命令及其选项。',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        '`crossbind` 命令用于构建原生代码、构建并打开应用，以及管理扩展、许可证、构建容器和设置。打包工具插件和 React Native 会替你运行 `crossbind build`。',
    'Commands at a glance': '命令一览',
    Command: '命令',
    Does: '作用',
    'compiles the project': '编译项目',
    'builds an app, opens it on the dev server, or makes the key pair for its updates': '构建应用、在开发服务器上打开它，或为它的更新生成密钥对',
    'installs an extension and adds it to `crossbind.config.js`': '安装扩展并把它添加到 `crossbind.config.js`',
    'lists the licenses of the native dependencies': '列出原生依赖的许可证',
    'deletes the dependencies built from source': '删除从源码构建的依赖',
    'manages the toolchain containers': '管理工具链容器',
    'starts, removes or scaffolds build runners': '启动、删除构建运行器，或生成其部署文件',
    'checks this machine and the project for what a build needs': '检查本机和项目是否具备构建所需的条件',
    'your crossbind cloud account': '你的 crossbind cloud 账号',
    'the machine settings in `~/.crossbind/config.json`': '`~/.crossbind/config.json` 中的本机设置',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        '可以在包脚本中运行它，或使用 `npx crossbind`。`doctor`、`login`、`logout`、`usage`、`account`、`config` 和 `--version`（`-V`）在任何位置都可以使用；其他命令需要当前文件夹中有一个项目。在命令后加上 `--help` 会列出它的选项。设置 `DEBUG=1` 可以查看失败时的完整错误。',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`、`wasi`、`android`、`ios`、`darwin`、`linux`、`linuxmusl`、`win32`，或表示本机桌面平台的 `host`。',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`、`wasi`、`android` 和 `ios`；桌面平台只有在指定时才会构建',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`、`wasm64`、`arm64-v8a`、`x86_64`、`iphoneos`、`iphonesimulator`、`arm64` 或 `x64`。',
    'every arch but `wasm64`': '除 `wasm64` 之外的所有架构',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st`（单线程）或 `mt`（多线程）。',
    both: '两者都构建',
    '`release` or `debug`.': '`release` 或 `debug`。',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        '要生成的二进制文件：`browser`、`edge`、`node`、`native`、`wasi`、`http` 或 `app`。见下文。',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`crossbind.config.js` 中的 `target.runtimeEnv`；没有设置时，只生成归档',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        '从源码构建全部依赖（`all`）或指定的依赖（以逗号分隔），放入 `.crossbind/deps/`。`CROSSBIND_REBUILD_DEPS` 的作用相同。',
    'the prebuilt dependencies': '预编译的依赖',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        '还会把应用的 JavaScript 导入的内容绑定到 `browser` 模块中，并写出 `browser/imports.json`，供自行解析导入的页面使用，playground 就是这样做的。使用打包工具时，由插件完成这项工作。',
    'a `browser` module binds only the headers in `paths.native`': '`browser` 模块只绑定 `paths.native` 中的头文件',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        '列表类选项可以用逗号分隔，也可以重复使用：`-p darwin,linux` 或 `-p darwin -p linux`。并非所有组合都存在：`android`、`ios` 和桌面平台只构建 `mt`，`wasi` 和 `edge` 是单线程的，`ios` 和 `darwin` 只能在 Mac 上构建（在其他机器上会被跳过）。',
    'What `-e` makes on each platform:': '`-e` 在每个平台上生成什么：',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        '在 `wasm` 上：`browser`、`edge` 和 `node` 各自生成一个模块及其加载器。',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        '在桌面平台上：`node` 生成 Node-API 插件，`native` 生成可执行文件。',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        '在 `wasi` 上：`wasi` 生成命令，`http` 生成 wasi:http 组件。',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        '在任何应用平台上：`app` 生成不含页面的应用，页面由 `app build` 添加。在 `darwin`、`linux` 和 `win32` 上，这就是应用本身；在 `ios` 和 `android` 上，则是一个 Xcode 或 Gradle 项目。',
    'Android and iOS take no other value: React Native links their archives.':
        'Android 和 iOS 不接受其他值：React Native 会链接它们的归档。',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        '详见[浏览器](/guide/browser/)、[Node.js](/guide/node/) 和[可执行文件](/guide/executables/)。',
    '**What it touches:**': '**影响范围：**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        '每个步骤都在固定版本工具链镜像的容器中运行，或在[远程构建](/guide/remote-builds/)指定的位置运行。`ios` 和 `darwin` 在 Mac 上用 Xcode 编译。',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        '它会写入 `.crossbind/` 中的缓存、输出文件夹（`paths.output`，默认为 `.crossbind/build`），以及 `~/.crossbind/cache/` 中的共享缓存；没有构建在运行时，可以随时删除这些共享缓存，之后 `DOCKER_EXEC` 容器会被重新创建。',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        '使用 Conan 包或 crate 的项目，会在其配置文件旁得到 `conan.lock` 和 `crossbind.cargo.lock`。',
    'It downloads the crates, Conan packages and sources a build needs.': '它会下载构建所需的 crate、Conan 包和源码。',
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        '在开发服务器上打开应用。编辑页面会重新加载它；编辑原生代码会重新构建宿主并再次打开应用。',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        '在已连接的 iPhone 或 iPad（或指定的设备）上打开 iOS 应用，而不是在模拟器中打开。',
    'Builds the page and the host and writes the app to `dist/`.': '构建页面和宿主，并把应用写入 `dist/`。',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        '说明哪些密钥为应用签名，以及每个密钥保存在哪里。`app key upload` 会生成本机用于 Google Play 的上传密钥；`app key updater` 会为桌面应用的更新输出一个新的密钥对：公钥填入 `updater({ publicKey })`，私钥填入构建应用之处的 `CROSSBIND_UPDATER_PRIVATE_KEY`。',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` 会运行项目所用的工具（其配置中有 `crossbind()`）：Vite、Rsbuild、Rspack、webpack、Next.js、Rollup 或 Rolldown，或者 `crossbind.config.js` 中 `app({ build })` 指定的命令（例如 esbuild 或 Bun 脚本）。`-p` 可以是 `macos`、`linux`、`windows`、`ios` 或 `android`；未指定时，crossbind 使用 `CROSSBIND_APP_PLATFORM`，否则使用本机的桌面平台。工具自己的选项（例如 `--port` 或 `--mode`）会原样传给它。',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        '每个平台的构建会写入哪些内容，列在[应用](/guide/apps/#develop)中。`app build -p android` 会用本机的调试密钥签名，或者用 `CROSSBIND_ANDROID_KEYSTORE`、`CROSSBIND_ANDROID_KEY_ALIAS` 和 `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` 指定的上传密钥签名，此时还会写入 `dist/<name>-android.aab`，即 Google Play 接受的 bundle。',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**影响范围：**Linux、Windows 和 Android 应用在固定版本的 Docker 镜像中构建，因此需要 `RUNNER=DOCKER_RUN` 或 `DOCKER_EXEC`。Android 的 Gradle 缓存保存在 `~/.crossbind/cache/android/` 中，调试密钥保存在 `~/.crossbind/android/` 中。Android 应用通过本机的 `adb` 打开，crossbind 不会安装它。使用 `--device` 时，Xcode 会用已登录 Xcode 的账号为其团队签名应用，并把设备注册到该团队。',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        '用项目的包管理器安装一个扩展包（名称、`name@version` 或路径），并把它添加到 `crossbind.config.js` 的 `extensions` 中。库会连同项目所构建平台（或 `-p` 指定的平台）的包一起安装。对同一个包再次运行不会改变任何内容。在 Windows 上，名称或路径不能包含空格、引号或其他 shell 会解析的字符。',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        '输出每个打包进来的原生依赖，以及它的 SPDX 许可证、原生版本和源码 URL，并用 `!` 标记采用 copyleft 许可证的依赖。只有在选项要求时，它才会写入文件。',
    'Writes a third-party notices file in Markdown.': '写入 Markdown 格式的第三方许可声明文件。',
    'Writes a CycloneDX SBOM.': '写入 CycloneDX SBOM。',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`，或包的 `crossbind.provenance.sbom` 中指定的路径',
    'Writes the list with each license text.': '写入附带每个许可证全文的列表。',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        '当许可证字段缺失或不是有效的 SPDX 时，以非零状态退出。使用 `-e` 时，如果二进制文件缺少某个打包进来的运行时的许可证所要求的声明，也会以非零状态退出。',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        '加入该平台的二进制文件在包依赖图之外静态链接的内容：内置的第三方代码副本和工具链运行时。',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        '加入面向 `--platform` 的插件编译进去的 crossbind 运行时；未指定 `--platform` 时，加入其加载器打包的运行时。',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        '为 `--platform` 指定的应用，加入应用在其包之外附带的内容：crossbind 的运行时、Hermes、JSI 的 `jsi.cpp` 和 webview/webview。',
    "Adds musl's libc, which a static musl executable links.": '加入 musl 的 libc，静态 musl 可执行文件会链接它。',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        '与 `-e node` 一起使用：写入 Node-API 包的 `LICENSE`、`sbom.cdx.json`，以及其 `package.json` 中的许可证字段。',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` 会删除 `--rebuild-deps` 从源码构建的依赖（`.crossbind/deps/`），或只删除指定的依赖。下一次构建会重新使用它们的预编译归档。',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        '每个工具链镜像和项目对应一个容器。`[image]` 可以是 `web`（默认）、`android`、`android-app`、`linux` 或 `windows`。',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in': '创建 `RUNNER=DOCKER_EXEC` 运行步骤所用的长期运行容器',
    'starts it': '启动它',
    'stops it': '停止它',
    'removes it': '删除它',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        '像构建步骤那样，在 web 镜像中运行一个程序，工作目录为 `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        '默认的 `RUNNER=DOCKER_RUN` 不需要这些命令：它会为每个步骤启动固定版本镜像的一个新容器。',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        '在本地 Docker 中启动 `crossbind-local-runner-<role>`，并输出让构建指向它的命令。',
    'Stops and removes that container.': '停止并删除该容器。',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        '为 `fly`、`cloudflare`、`cloudrun` 或 `azure` 生成部署文件夹，并输出部署步骤和一个新令牌。它不会启动任何东西。',
    'Their options:': '它们的选项：',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        '运行器所带的工具链：`web`、`android`、`linux` 或 `windows`。每个 runner 命令都接受它。',
    '`start`: the port it listens on.': '`start`：它监听的端口。',
    '8787 to 8790, by role': '8787 到 8790，取决于角色',
    '`start`: the address it listens on.': '`start`：它监听的地址。',
    '`start`: the token builds send to it.': '`start`：构建发送给它的令牌。',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`，否则为新生成的令牌',
    '`init`: the folder to write.': '`init`：要生成的文件夹。',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '仅限 `cloudflare` 的 `init`：1 到 4 个 vCPU。',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        '构建如何使用运行器：[远程构建](/guide/remote-builds/#own-runner)。',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        '检查本机和当前文件夹中的项目是否具备 crossbind 构建所需的条件：Node；Docker，或 `RUNNER=REMOTE` 的运行器；在 Mac 上还有 Xcode、CMake 和 `@crossbind/bridge-tools`；项目的配置和扩展能否加载；对于应用，还有它的工具、`adb` 以及每个安装程序所需的条件。扩展可以加入自己的检查，例如 `@crossbind/extension-conan` 会检查 `PATH` 上的 `conan`。',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        '每项检查输出一行：通过时为 `✓`；警告为 `!`，会让部分构建停止；问题为 `✗`，会让构建停止；警告和问题都会说明该怎么做。有问题时以退出代码 1 退出。它不询问任何内容，也不修改任何内容，因此也可以在 CI 中运行；在项目之外，它只检查本机。关于应用商店和为应用签名的密钥，请运行 `crossbind app store` 和 `crossbind app key`。',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        '登录 crossbind cloud：在 crossbind.dev/device 上用 Apple、Google 或 GitHub 登录，输入终端中显示的验证码，然后在终端中输入页面显示的数字，因此它需要在终端中运行。令牌保存在 `~/.crossbind/credentials.json` 中。',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        '清除并吊销本机的令牌。`--all` 会吊销已登录该账号的所有机器的令牌。',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        '按镜像显示本月的云端构建时长及剩余时长，以及今天剩余的演练场编译次数。',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        '删除账号并让所有机器退出登录。不加 `--yes` 时，它不会删除任何内容。',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        '它们与 `CLOUD_URL` 通信：默认为 `https://api.crossbind.dev`，除非 `~/.crossbind/config.json` 或 `CROSSBIND_CLOUD_URL` 指定了其他地址。限制以及云端保存的内容：[远程构建](/guide/remote-builds/#cloud)。',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '输出 `<key>` 以及名称中包含它的每个键的值和默认值。',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '在 `~/.crossbind/config.json` 中设置一个键。未知的键会被拒绝。',
    'Removes a key, so its default applies again.': '删除一个键，使其默认值重新生效。',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        '输出本机设置（`system`，默认）。`all` 会加上项目解析后的配置，`project` 只输出项目配置，因此这两者都需要一个项目。',
    'Lists every key with its description and default.': '列出每个键及其说明和默认值。',
    'The keys:': '可用的键：',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        '工具链步骤的运行位置：`DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL` 或 `REMOTE`。环境变量：`CROSSBIND_RUNNER`。',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` 使用的运行器地址。环境变量：加上 `CROSSBIND_` 前缀的同名变量。',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        '账号命令和云端构建所用的 crossbind cloud。环境变量：`CROSSBIND_CLOUD_URL`。',
    'The Xcode development team iOS builds sign with.': 'iOS 构建签名所用的 Xcode 开发团队。',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '本地的 wasi-sdk（34 或更高版本），用于 `RUNNER=LOCAL` 下的 WASI 构建。环境变量：`CROSSBIND_WASI_SDK_PATH`。',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '拉取固定版本镜像所用的镜像仓库前缀；发布版本固定的摘要保持不变。环境变量：`CROSSBIND_REGISTRY_MIRROR`。',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '用来替代固定版本镜像的镜像。没有发布版本固定的摘要，构建将不再可复现。环境变量：`CROSSBIND_IMAGE_WEB` 等。',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        '运行器令牌不是配置键：`CROSSBIND_TOKEN` 和 `CROSSBIND_TOKEN_<IMAGE>` 只来自环境变量。',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        '另一个独立的包 `create-crossbind` 可以从模板生成项目。它会询问名称、文件夹和模板，参数按顺序回答这些问题：`<dir> <group> <framework|variant> [<variant>]`。分组有 Web、Mobile、Desktop、Backend、Cloud、Native、Library 和 Extension；`-- --help` 会列出所有模板。它会写入文件夹并输出后续步骤；它不会安装任何东西。',
};
