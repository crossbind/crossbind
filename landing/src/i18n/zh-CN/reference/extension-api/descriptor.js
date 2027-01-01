// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Chinese (China), keyed by its English.
export default {
    'Extension descriptors': '扩展描述符',
    'Import the package root in the build config and call its default export.': '在构建配置中导入包的根，并调用它的默认导出。',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        '在构建配置中导入包的根，并调用它的默认导出。返回的描述符说明该扩展提供什么，以及它需要哪些扩展。',
    'A native app part': '应用的原生部分',
    'Stable extension name used in diagnostics, `without` and extension commands.': '在诊断、`without` 和扩展命令中使用的稳定扩展名称。',
    'Absolute package folder for the extension’s files.': '扩展文件所在的包文件夹的绝对路径。',
    'Other extensions this one brings. Declare the packages it imports as dependencies.': '该扩展带入的其他扩展。把它导入的包声明为依赖。',
    'Platforms where the extension works.': '该扩展可以工作的平台。',
    'Options received from the project.': '从项目接收的选项。',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        '对另一个扩展所开放的通道的贡献。应用开放 `app:part`。',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` 写明扩展所针对的此 API 的版本。此 crossbind 支持版本 `13` 到 `15`。请写明包含扩展所用全部功能的最旧版本，这样扩展就能用尽可能多的 crossbind 版本构建。',
    'The oldest version this crossbind takes.': '此 crossbind 支持的最旧版本。',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        '为[原生代码](/reference/extension-api/native/)新增 `usePage()` 和 `nativePart()`，为 [Android 部分](/reference/extension-api/mobile/)新增 `assets`、`hybridManifests` 和 `window.hybrid`，为[部分](/reference/extension-api/descriptor/#parts)新增 `inStore`，为[命令](/reference/extension-api/publishers/#commands)新增 `output()`。',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        '为 [Android 部分](/reference/extension-api/mobile/)新增 `tv` 和 Java 类 `BackHolder`，为[输出](/reference/extension-api/api/#the-api)新增 `optIn: false`。[包来源](/reference/extension-api/libraries/#package-sources)的 `install` 会收到 `libraries`，即项目所链接的库。',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        '遇到其他任何版本时，构建会停止，并说明需要更新扩展还是 crossbind。如果扩展也能用于破坏性变更之前的版本，请将它们一并列出，例如 `contract: [12, 13]`。要仅在宿主具备某个较新的函数时才使用它，请在 C++ 中检查 `#if CROSSBIND_EXTENSION_CONTRACT >= 15`，在 Java 中检查 `Extension.CONTRACT`。哪些变更会提高版本号，请参阅[约定](/guide/using-extensions/#contract)。',
    'Parts and roles': '部分和角色',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        '把 `roles` 设为该部分实现的角色。如果某个部分只在 macOS 上承担 `tray`，其他平台会保留宿主的托盘。把 `app:part.options` 设为一个 JSON 值，或从以 `{ platform, app, project }` 为参数的函数中返回它。原生入口通过 `registry.options()` 读取它。更新应用的部分提供 `update`。在 `bundled` 中列出第三方代码，以便 `crossbind licenses` 包含它们。',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        '为自行更新应用的商店构建时，会去掉部分中带有 `update` 的扩展。要在那里改用另一个部分，请在 `update` 旁以 `inStore` 给出它。',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        '把共享文件放在 `sources` 下，把平台专用文件放在 `macos`、`linux`、`windows`、`ios` 或 `android` 下。平台可以按需添加 `frameworks`、`libraries`、`plist`、`entitlements`、`manifest` 和 `maven`。参见[移动部分](/reference/extension-api/mobile/)、[原生代码](/reference/extension-api/native/)和[页面请求](/reference/extension-api/page/)。',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "在 macOS 和 iOS 上，`localizedPlist` 用应用的其他语言提供 `plist` 中的文字，例如 `{ tr: { NSLocalNetworkUsageDescription: '…' } }`。构建会写入 `app({ languages })` 所列语言的文字。",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        '在 `app:part` 中，使用 `ios.swiftPackages` 指定固定版本的 Swift 产品，使用 `ios.xcodeSources` 指定在应用目标中编译的 Swift 文件，使用 `android.strings` 设置 Android 资源中的公开标识符。',
    'Other contributions': '其他贡献',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[归档、配方和包来源](/reference/extension-api/libraries/)。',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[源文件和绑定](/reference/extension-api/languages/)。',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[构建并提供页面](/reference/extension-api/languages/#integrations)。',
    'Describe a platform’s machines and toolchain.': '描述平台的机器和工具链。',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        '为每个步骤返回一条命令，形式为字符串数组。步骤提供 `image`、`argv`、`cwd`、`env`、`mounts`、`tools`、`secrets`（仅名称）、`hasNetwork` 和 `isHeavy`。对于包来源，`step.sourceRoot` 提供一个稳定的 `{ host, container }` 挂载，涵盖存储和工作目录。长期运行的运行器可以用它代替各个单独的挂载。如何挂载工具、繁重的作业是否必须轮流运行，由运行器决定。应用扩展要求 `runner.usesDocker = true`，用于它在本地构建 Docker 镜像。运行器可以读取自己的 `settings`，序列化步骤时会省略这些设置。传输文件的运行器会设置 `runner.transfersFiles = true`，因此包来源必须声明要取回的存储文件夹。处理 `step.cache`（本地目录和 sccache 变量名）的运行器会设置 `runner.supportsSccache = true`。可选的 `runner.describe(settings, { exec, hasImage })` 返回供 `crossbind doctor` 显示的行。',
    '[Build files for selected targets](/reference/extension-api/api/).': '[为所选目标构建文件](/reference/extension-api/api/)。',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[生成分发文件](/reference/extension-api/publishers/#installers)。',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[发送文件或项目](/reference/extension-api/publishers/)。',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '在扩展名称下[添加命令](/reference/extension-api/publishers/#commands)。',
    'Declare settings the extension reads on this machine.': '声明扩展在本机读取的设置。',
    'Describe keys the project can manage with `crossbind key`.': '描述项目可以用 `crossbind key` 管理的密钥。',
};
