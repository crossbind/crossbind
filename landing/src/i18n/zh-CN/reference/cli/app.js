// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Chinese (China), keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "在 crossbind Lab 中预览 VR",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "在混合版本中，**在窗口中打开**会阻止 `openxr.*` 调用。**启用 VR 打开**仅允许已验证的项目在预览打开期间发起这些调用。调用 `session.end()` 后，项目可以启动新会话。在 VR 中按系统返回键后，请从 Lab 重新打开项目以再次授权。",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "用 `window`、`vr` 或 `hybrid` 覆盖 Lab 的自动检测。",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        '在 `app preview --web --snapshot <id>` 后添加此选项可输出私密链接。接收者需要使用自己拥有 `snapshots:read` 权限的项目密钥。浏览器会在沙盒中显示离线 Web 构建。要使用本地模拟器，请省略 `--link`。',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        '使用 `crossbind app preview --web` 或 `crossbind app dev --web` 可在浏览器中模拟原生控件，无需登录。该命令在 127.0.0.1 上提供 Web 构建，不能与 `--cloud` 或 `--remove` 同时使用。请用 `app dev` 检查外观和系统功能。',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        '用 `app preview --web` 打开 `crossbind cloud previews` 列表中可信的构建。你需要 `snapshots:read` 权限。构建必须能离线运行，且根目录下要有 `index.html`。CLI 通过新的本地端口提供内存中的构建。请省略 `--host` 和 `--port`。',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        '使用 `--snapshot` 时，请提供两个 ID，或设置 `CROSSBIND_WORKSPACE` 和 `CROSSBIND_PROJECT`。',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        '上传用 `--stage-package` 保存的目录，无需重新构建。指定一个商店和一个平台。',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        '如果最近测试的构建版本号不同，`release` 将停止。使用 `store --send` 单独提交 Google Play 商店详情更改。',
    'Use `store` to check this build in Google Play production or App Store review.':
        '使用 `store` 查看此构建在 Google Play 正式版渠道的状态或 App Store 审核状态。',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': '在开发期间运行应用，或分享预览。',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "在开发期间运行应用，或分享预览。安装[应用扩展](/guide/apps/)并选择 `output: 'app'`。Linux、Windows 和 Android 构建默认使用 Docker。可分发的应用用 [crossbind build](/reference/cli/build/) 构建。",
    Commands: '命令',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        '提供页面服务、打开应用并监视更改。重新构建失败时，上一个可用的版本会保持打开。',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        '构建 `crossbind build -p ios` 或 `-p android` 生成的项目，然后在 iOS Simulator、iPhone 或 iPad（使用 `-a device`）或已连接的 Android 设备上打开应用，使用应用自带的页面，不启动开发服务器。页面的控制台输出会显示在终端中，应用结束时命令也随之结束。',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        '运行 `crossbind app preview` 在 crossbind 应用中打开预览。使用 `--cloud` 获得云预览。',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        '列出密钥类型。使用 `crossbind key create <name>` 生成密钥。',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        '构建、打包并把文件发送到所选的商店。商店名称以逗号分隔。商店在一次调用中接收每组文件，每组只有一个版本。',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        '在所选的商店中发布待发布的版本。商店必须提供发布操作。`crossbind release app-store` 会把最新的 TestFlight 构建送交 App Review。`crossbind release microsoft-store` 会把提交送去认证。',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        '为一个平台构建应用页面的更新并签名。已安装的应用从 `updater()` 的 `pageUrl` 获取它。',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        '把 `updater build` 生成的更新上传到 `updater()` 的 `uploadTo` 指定的存储桶。',
    'Prepare a store page. Use `--send` to submit it.': '准备商店详情页。使用 `--send` 提交它。',
    Options: '选项',
    'Choose platforms, separated by commas. `host` selects this machine.': '选择平台，以逗号分隔。`host` 表示本机。',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        '选择一个或多个输出。当另一个输出生成相同的形式时，用 `-o app` 选择应用。',
    'Choose architectures, such as `arm64` or `x64`.': '选择架构，例如 `arm64` 或 `x64`。',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        '在输出同时支持两者时，选择 `st` 生成单线程代码，或选择 `mt` 生成多线程代码。',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        '连接了多台设备时，按名称选择一台已连接的 iPhone 或 iPad。对实体 iOS 设备使用 `-a device`。',
    'Choose the host for the development or preview server.': '选择开发服务器或预览服务器的主机。',
    'Choose its port.': '选择它的端口。',
    'Remove a preview.': '删除预览。',
    'Use crossbind cloud for a preview.': '使用 crossbind cloud 进行预览。',
    'Select the Google Play track on upload, for example `internal`.': '上传时选择 Google Play 轨道，例如 `internal`。',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        '上传时选择测试渠道：Snap Store 可选 `edge`、`beta` 或 `candidate`，Meta Horizon Store 可选 `alpha`、`beta`、`rc` 或你自己的渠道。',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        '在商店支持分阶段发布时限制发布范围。例如，`--rollout 10%` 请求百分之十。',
    'Send the store page.': '发送商店详情页。',
    'Open an app that `app open` built earlier instead of building it again.':
        '打开 `app open` 之前构建的应用，不重新构建。',
    'Require this app id. If the app has another, nothing is installed or removed.':
        '要求应用使用这个 ID。如果应用的 ID 不同，就不会安装或删除任何内容。',
    'Remove the app and its data before installing it.':
        '安装前先删除应用及其数据。',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        '应用打开后，把应用的 ID、设备和应用的路径写入这个文件。',
    'Page tool': '页面工具',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind 根据项目根目录中的配置文件选择页面工具。如果找到不止一个，请把 `page` 设为工具名称，例如 `page: 'webpack'`。要选择 Rspack 或 Rolldown，请加入它的配置文件。",
    Tool: '工具',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "对于自定义脚本，把 `page` 设为命令及其参数，例如 esbuild 用 `page: ['node', 'build.mjs']`，Bun 用 `page: ['bun', 'build.ts']`。对于脚本、Rollup 和 Rolldown，crossbind 会自己提供页面服务，并在编辑后重新运行该命令。",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "页面参数放在 `--` 之后。如果页面文件夹和应用文件夹重叠，请在 crossbind.config.js 中设置 `outDir: 'release'`，并把页面保留在 `dist` 中。",
};
