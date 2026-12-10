// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Chinese (China), keyed by its English.
export default {
    'crossbind app': 'crossbind app',
    app: 'app',
    'Builds an app, opens it on the dev server, and signs, uploads and releases it.': '构建应用，在开发服务器上打开它，并为它签名、上传和发布。',
    '`crossbind app` builds the project as an app, opens it on the dev server, and signs, uploads and releases it. Its commands come with `app()` in `crossbind.config.js`.':
        '`crossbind app` 把项目构建为应用，在开发服务器上打开它，并为它签名、上传和发布。它的命令随 `crossbind.config.js` 中的 `app()` 提供。',
    Commands: '命令',
    "Builds the host and opens the app on the tool's dev server. An edit to the page reloads it; an edit to native code, or to what the page imports from it, rebuilds the host and opens the app again. The page's console shows in the terminal, and ending the app ends the session.":
        '构建宿主，并在工具的开发服务器上打开应用。编辑页面会重新加载它；编辑原生代码，或编辑页面从原生代码导入的内容，会重新构建宿主并再次打开应用。页面的控制台输出会显示在终端中，结束应用就会结束这次会话。',
    "Builds the page and the host and writes the app, with what installs it, into the tool's output folder, as `dist/`. What each platform's build writes is listed in [Apps](/guide/apps/#develop).":
        '构建页面和宿主，并把应用连同安装它所需的文件写入工具的输出文件夹，例如 `dist/`。各平台的构建会写入哪些内容，列在[应用](/guide/apps/#develop)中。',
    "Says which keys sign the app and where each is kept: this machine's upload key, and each key an extension adds, as the updater's pair. With a key's name it makes that key: `app key updater` prints a new key pair for a desktop app's updates, the public key for `updater({ publicKey })` and the private one for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        '说明哪些密钥为应用签名，以及每个密钥保存在哪里：本机的上传密钥，以及扩展添加的每个密钥（例如更新程序的密钥对）。加上密钥名称时，它会生成该密钥：`app key updater` 会为桌面应用的更新输出一个新的密钥对：公钥用于 `updater({ publicKey })`，私钥用于构建应用之处的 `CROSSBIND_UPDATER_PRIVATE_KEY`。',
    "Makes this machine's upload key, which signs an Android app's bundle for Google Play, and keeps its password in the system keychain.":
        '生成本机的上传密钥，用于为 Google Play 的 Android 应用 bundle 签名，并把它的密码保存在系统钥匙串中。',
    "Builds the app and uploads it to a store's testers, as `google-play`, `app-store`, `microsoft-store` or `github`, or a store an extension adds. Without a store, it uploads to each one `app({ stores })` names, in its order, for the platforms each one takes. A store takes options of its own after its name, which `crossbind app upload --help` lists ([Stores](/reference/app/stores/)).":
        '构建应用并上传给商店的测试人员，商店可以是 `google-play`、`app-store`、`microsoft-store` 或 `github`，也可以是扩展添加的商店。不指定商店时，它会按顺序上传到 `app({ stores })` 指定的每个商店，各自针对其接受的平台。商店在其名称之后接受自己的选项，`crossbind app upload --help` 会列出这些选项（[应用商店](/reference/app/stores/)）。',
    "Puts out to everyone what a store's testers have, with no build, and the page `store/<store>` holds with it: Google Play's newest testing release on production, the newest TestFlight build to App Review, the Microsoft Store's submission to certification, the GitHub release out of its draft. Without a store, it goes to each one `app({ stores })` names ([Releasing to everyone](/reference/app/stores/#releasing-to-everyone)).":
        '在无需构建的情况下，把商店测试人员手中的版本发布给所有人，并把 `store/<store>` 中的页面一起发送：Google Play 把测试轨道上最新的版本发布到正式版，把最新的 TestFlight 构建提交给 App Review，把 Microsoft Store 的提交送去认证，把 GitHub Release 从草稿正式发布。不指定商店时，它会作用于 `app({ stores })` 指定的每个商店（[向所有用户发布](/reference/app/stores/#releasing-to-everyone)）。',
    "Says of each store, or the one it names, what an upload sends, what a release puts out, what `--send` sends from `store/`, what the store would refuse of it, the steps only the store's own site takes, with the values and files to enter there, and what the store has now where the credentials an upload takes are at hand. It builds nothing, and exits with 1 at a problem ([What each store takes](/reference/app/stores/#what-each-store-takes)).":
        '针对每个商店（或其指定的商店）说明：上传会发送什么、发布会推出什么、`--send` 会从 `store/` 发送什么、其中哪些会被商店拒绝、只能在商店自己的网站上完成的步骤（附有要填写的值和文件），以及在上传所需的凭据就在手边时，商店现在有什么。它不构建任何内容，遇到问题时以 1 退出（[各商店需要的内容](/reference/app/stores/#what-each-store-takes)）。',
    "`app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        '`app build -p android` 会用本机的调试密钥签名，或者用 `CROSSBIND_ANDROID_KEYSTORE`、`CROSSBIND_ANDROID_KEY_ALIAS` 和 `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` 指定的上传密钥签名，此时还会写入 `dist/<name>-android.aab`，即 Google Play 接受的 bundle。',
    '`crossbind build -e app` builds the host alone, with no page in it and nothing that installs it: `-p host` writes `<paths.output>/<name>.darwin-<arch>.app` on macOS and `<paths.output>/<name>.linux-<arch>` on Linux, and `-p linux` or `-p win32` a Linux or a Windows app from a Mac as well. `-p ios` writes the Xcode project `<paths.output>/<name>-ios`, and `-p android` the Gradle project `<paths.output>/<name>-android`, each with `.debug` after it for a debug build; a release build of `-p android` packages it as `app build -p android` does.':
        '`crossbind build -e app` 只构建宿主，其中不含页面，也不含安装它所需的文件：`-p host` 在 macOS 上写入 `<paths.output>/<name>.darwin-<arch>.app`，在 Linux 上写入 `<paths.output>/<name>.linux-<arch>`；在 Mac 上，`-p linux` 或 `-p win32` 也可以写出 Linux 或 Windows 应用。`-p ios` 写入 Xcode 项目 `<paths.output>/<name>-ios`，`-p android` 写入 Gradle 项目 `<paths.output>/<name>-android`，调试构建会在其后加上 `.debug`；`-p android` 的发布构建会像 `app build -p android` 一样打包它。',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**影响范围：**Linux、Windows 和 Android 应用在固定版本的 Docker 镜像中构建，因此需要 `RUNNER=DOCKER_RUN` 或 `DOCKER_EXEC`。Android 的 Gradle 缓存保存在 `~/.crossbind/cache/android/` 中，调试密钥保存在 `~/.crossbind/android/` 中。Android 应用通过本机的 `adb` 打开，crossbind 不会安装它。使用 `--device` 时，Xcode 会用已登录 Xcode 的账号为其团队签名应用，并把设备注册到该团队。',
    Options: '选项',
    "The app's platform: `macos`, `linux`, `windows`, `ios` or `android`. `dev` and `build` build it; `upload` without a store uploads to the store that goes first for it; `release` and `store` send its release or its page alone, as `app-store`'s `ios` or `macos`.":
        '应用的平台：`macos`、`linux`、`windows`、`ios` 或 `android`。`dev` 和 `build` 构建该平台；不指定商店的 `upload` 会上传到该平台排在第一位的商店；`release` 和 `store` 只发送该平台的版本或页面，例如 `app-store` 的 `ios` 或 `macos`。',
    "`CROSSBIND_APP_PLATFORM`, else this machine's for `dev`, `build` and a store of desktop apps, else every platform the store takes":
        '`CROSSBIND_APP_PLATFORM`；未设置时，`dev`、`build` 和桌面应用的商店使用这台机器的平台，其他情况下为商店接受的所有平台',
    '`dev -p ios`: opens the app on the iPhone or iPad connected, or on the one named by its name or UDID, instead of the Simulator.':
        '`dev -p ios`：在已连接的 iPhone 或 iPad（或按名称或 UDID 指定的设备）上打开应用，而不是在 Simulator 中打开。',
    '`key upload`: makes a key you have the upload key instead, once it opens with its password.':
        '`key upload`：改用你已有的某个密钥作为上传密钥，前提是能用它的密码打开。',
    '`key upload`: the alias of the key in the keystore `--use` names.': '`key upload`：`--use` 指定的密钥库中该密钥的别名。',
    '`key upload`: keeps the password in no keychain, so builds ask for it.': '`key upload`：不把密码保存在任何钥匙串中，因此构建时会询问密码。',
    '`key upload`: prints the password the keychain keeps, for another machine or CI.':
        '`key upload`：输出钥匙串中保存的密码，供另一台机器或 CI 使用。',
    '`release`: starts with this share of the users, as `10` or `10%`, which Google Play and the Microsoft Store raise. App Store Connect releases in its own phases over 7 days, and a store that reaches every user at once, as `github`, takes none.':
        '`release`：先提供给这一比例的用户，例如 `10` 或 `10%`，之后由 Google Play 和 Microsoft Store 提高比例。App Store Connect 会按自己的阶段在 7 天内发布，而会立即发布给所有用户的商店（例如 `github`）不接受该选项。',
    "`store`: sends the app's page in `store/` to each store, with no build: its listing, screenshots and settings.":
        '`store`：在无需构建的情况下，把 `store/` 中应用的页面发送给每个商店：商店详情页、截图和设置。',
    "`dev`, `build` and `upload` pass the tool's own options, as `--port` or `--mode`, on to it.":
        '`dev`、`build` 和 `upload` 会把工具自己的选项（例如 `--port` 或 `--mode`）传给它。',
    'The tool': '工具',
    "`crossbind app` runs the project's tool, which the tool's integration finds by its config file. A tool no integration finds, as an esbuild or Bun script, runs as `app({ build })` in `crossbind.config.js` names it, a program and its arguments, with the command line's other options after them; `app({ build })` comes before any tool's config.":
        '`crossbind app` 会运行项目的工具，工具的集成会通过其配置文件找到它。没有任何集成能找到的工具（例如 esbuild 或 Bun 脚本），会按 `crossbind.config.js` 中 `app({ build })` 所写的程序及其参数运行，命令行的其他选项附加在其后；`app({ build })` 优先于任何工具的配置。',
    Tool: '工具',
    '`app dev` runs': '`app dev` 运行',
    '`app build` runs': '`app build` 运行',
    'Vite, by `vite.config.js`': 'Vite，通过 `vite.config.js`',
    'Rsbuild, by `rsbuild.config.js`': 'Rsbuild，通过 `rsbuild.config.js`',
    'Rspack, by `rspack.config.js`': 'Rspack，通过 `rspack.config.js`',
    'webpack, by `webpack.config.js`': 'webpack，通过 `webpack.config.js`',
    'Next.js, by `next.config.js`': 'Next.js，通过 `next.config.js`',
    'Rolldown, by `rolldown.config.js`': 'Rolldown，通过 `rolldown.config.js`',
    "Rolldown's watch": 'Rolldown 的监听模式',
    'Rollup, by `rollup.config.js`': 'Rollup，通过 `rollup.config.js`',
    "Rollup's watch": 'Rollup 的监听模式',
    'esbuild or Bun': 'esbuild 或 Bun',
    '`app({ build })`, anew at each edit': '`app({ build })`，每次编辑后重新运行',
    "Each tool runs from its own packages beside `crossbind` and `@crossbind/extension-app`: `vite`; `@rsbuild/core`; `@rspack/cli`, `@rspack/core` and `@rspack/dev-server`; `webpack`, `webpack-cli` and `webpack-dev-server`; `next`, `react` and `react-dom`; `rolldown`; `rollup`; `esbuild`. Bun is a program of its own. Vite's integration runs the `vite` command of the package `vite` resolves to; where that package has none, as `@voidzero-dev/vite-plus-core`, which vite-plus maps `vite` to, it runs the `cli.js` beside the package's entry.":
        '每个工具都从 `crossbind` 和 `@crossbind/extension-app` 旁边它自己的包运行：`vite`；`@rsbuild/core`；`@rspack/cli`、`@rspack/core` 和 `@rspack/dev-server`；`webpack`、`webpack-cli` 和 `webpack-dev-server`；`next`、`react` 和 `react-dom`；`rolldown`；`rollup`；`esbuild`。Bun 是一个独立的程序。Vite 的集成会运行 `vite` 解析到的包的 `vite` 命令；如果该包没有这个命令（例如 vite-plus 把 `vite` 映射到的 `@voidzero-dev/vite-plus-core`），它会运行该包入口旁边的 `cli.js`。',
    "With Vite, `app dev` opens the app from Vite's own dev server. With Rsbuild, Rspack, webpack and Next, crossbind holds the session: it starts the dev server in development mode, unless `--mode` names another, on the port `--port` names or the first free one from 5173, opens the app at its root once it listens, and opens it anew as the native code or the page's sources change. Closing the app ends the dev server, and ending the dev server closes the app.":
        '使用 Vite 时，`app dev` 从 Vite 自己的开发服务器打开应用。使用 Rsbuild、Rspack、webpack 和 Next 时，由 crossbind 掌管会话：它以开发模式启动开发服务器（除非 `--mode` 指定了其他模式），端口为 `--port` 指定的端口，或从 5173 开始的第一个空闲端口；开发服务器开始监听后，在其根路径打开应用，并在原生代码或页面源码变化时重新打开应用。关闭应用会结束开发服务器，结束开发服务器也会关闭应用。',
    "Rollup, Rolldown and the command of `app({ build })` have no dev server, so `app dev` serves the page itself, on the same port, and builds it anew as you edit: Rollup and Rolldown through their own watch, of the files the config and its plugins know, and `app({ build })` by running the whole command again at each edit of the native code or of the project's own folders but the page's. A script that writes into those folders sets itself off again, which crossbind notes. The watch takes its options from the config alone, which may export them, a list of them or a function that gives either, and `app dev` stops at a tool option on the command line, or at a config whose outputs go to more than one folder.":
        'Rollup、Rolldown 和 `app({ build })` 的命令没有开发服务器，因此 `app dev` 会自己在同一个端口上提供页面，并在你编辑时重新构建：Rollup 和 Rolldown 通过它们自己的监听模式，监听配置及其插件所知道的文件；`app({ build })` 则在每次编辑原生代码或项目自己的文件夹（页面的文件夹除外）时，重新运行整个命令。向这些文件夹写入内容的脚本会再次触发自己，crossbind 会对此给出提示。监听模式只从配置中获取选项，配置可以导出选项、选项列表，或返回其中之一的函数；命令行上出现工具选项，或配置的输出指向多个文件夹时，`app dev` 会停止。',
    'Each of these builds runs with `CROSSBIND_APP_DEV=1`, in which `crossbind()` builds the page alone and crossbind the debug host. A page whose host must change waits for it while the app goes on working, and then the app opens anew with both; any other page reloads in the same window. A page or a host that fails to build leaves the app as it is, and the next edit builds again.':
        '每次这样的构建都带有 `CROSSBIND_APP_DEV=1`，此时 `crossbind()` 只构建页面，由 crossbind 构建调试版宿主。如果页面需要宿主随之改变，页面会等待宿主构建完成，期间应用照常工作，然后应用带着两者重新打开；其他页面则在同一个窗口中重新加载。页面或宿主构建失败时，应用保持原样，下一次编辑会再次构建。',
    "With Next, the app's page is its static export: `app build` sets `output: 'export'`, and stops where the Next config sets another `output`, or a `distDir`, which would move the export. `next build` exports into `out/` and empties it at every build, so crossbind puts the page into the apps once the build has ended, and the apps go in `dist/`. What `next build` cannot export, as a page rendered at each request, an app's page cannot have.":
        "使用 Next 时，应用的页面就是它的静态导出：`app build` 会设置 `output: 'export'`，如果 Next 配置设置了其他 `output`，或者设置了会移动导出位置的 `distDir`，构建就会停止。`next build` 会导出到 `out/`，并在每次构建时清空它，因此 crossbind 会在构建结束后把页面放进应用中，应用则放在 `dist/` 中。`next build` 无法导出的内容（例如每次请求时渲染的页面），应用的页面也无法拥有。",
    "`crossbind app` sets `CROSSBIND_APP_PLATFORM` to the platform `-p` names; without `-p` it keeps the variable the environment sets, and without that builds this machine's desktop app. `--device` sets `CROSSBIND_APP_DEVICE` to the device it names, or to the UDID of the only one connected. The tool takes the variables as well.":
        '`crossbind app` 会把 `CROSSBIND_APP_PLATFORM` 设为 `-p` 指定的平台；没有 `-p` 时，保留环境中设置的变量，环境也没有设置时，构建这台机器的桌面应用。`--device` 会把 `CROSSBIND_APP_DEVICE` 设为它指定的设备，或唯一已连接设备的 UDID。工具同样会接收这些变量。',
    "A build keeps what the app's other platforms wrote in the tool's output folder, as `dist/`, so `app build`, `-p linux`, `-p windows`, `-p ios` and `-p android` leave their apps and what installs them side by side. With Vite and Rsbuild it empties the rest, as they would, and writes its own platform's anew; with webpack, Rspack, Rollup, Rolldown, esbuild, Bun and Next it empties nothing there, as for any build. The tool empties the whole folder, as for any build, with `build.emptyOutDir` in Vite's config or its `--emptyOutDir`, `output.cleanDistPath` in Rsbuild's, `output.clean` in webpack's or Rspack's, or `output.cleanDir` in Rolldown's.":
        '构建会保留应用的其他平台写入工具输出文件夹（例如 `dist/`）的内容，因此 `app build`、`-p linux`、`-p windows`、`-p ios` 和 `-p android` 会把各自的应用及其安装文件并排放在一起。使用 Vite 和 Rsbuild 时，它会像它们本来那样清空其余内容，并重新写入自己平台的内容；使用 webpack、Rspack、Rollup、Rolldown、esbuild、Bun 和 Next 时，它不会清空那里的任何内容，与任何构建相同。设置了 Vite 配置中的 `build.emptyOutDir` 或其 `--emptyOutDir`、Rsbuild 配置中的 `output.cleanDistPath`、webpack 或 Rspack 配置中的 `output.clean`，或者 Rolldown 配置中的 `output.cleanDir` 时，工具会清空整个文件夹，与任何构建相同。',
};
