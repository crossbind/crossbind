// The msix extension's page, its README (extensions/msix/README.md), in Chinese (China), keyed by its English.
export default {
    msix: 'msix',
    "A Windows app's MSIX package: for the Microsoft Store, which signs, hosts and updates it, or handed out, signed with the app's key.":
        'Windows 应用的 MSIX 包：可以用于 Microsoft Store（由商店负责签名、托管和更新），也可以用应用的密钥签名后直接分发。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    'For the Store, `app.windows.msix` in `crossbind.config.js` gives the identity Partner Center\'s Product identity page shows once the app\'s name is reserved as an "MSIX or PWA app":':
        '用于商店时，`crossbind.config.js` 中的 `app.windows.msix` 提供应用的标识：把应用名称保留为“MSIX or PWA app”后，Partner Center 的 Product identity 页面会显示这些标识：',
    "A Windows build then writes an `.msix` named after the app and its architecture beside the app's folder, unsigned, which Partner Center takes and the Store signs.":
        '之后，Windows 构建会在应用文件夹旁边写入一个以应用及其架构命名、未签名的 `.msix`，由 Partner Center 接收、商店签名。',
    "A package to hand out instead, with `msix` in `app.installers` and no `app.windows.msix`, takes the app's id as its name and its publisher from the certificate of the app's signing key (`CROSSBIND_WINDOWS_SIGNING_*`), which signs it too. Windows installs it where that certificate is trusted.":
        '如果要直接分发，在 `app.installers` 中加入 `msix` 且不设置 `app.windows.msix`，这样生成的包会以应用的 id 作为名称，并从应用签名密钥（`CROSSBIND_WINDOWS_SIGNING_*`）的证书中获取发布者，该密钥也会为包签名。在信任该证书的机器上，Windows 会安装它。',
    "The version is `package.json`'s, as `1.2.3.0`. A prerelease such as `1.2.3-beta.1` stops the build, as the Store cannot tell it from the release.":
        '版本号取自 `package.json`，写成 `1.2.3.0` 的形式。`1.2.3-beta.1` 这样的预发布版本会使构建停止，因为商店无法把它与正式版本区分开。',
    "The logos come from `app.icon`, and the URL schemes and file types from `app.urlSchemes` and `app.fileTypes`. The app also opens by its executable's name, as an alias.":
        '徽标来自 `app.icon`，URL scheme 和文件类型来自 `app.urlSchemes` 和 `app.fileTypes`。应用还可以通过其可执行文件的名称（作为别名）打开。',
    'An app from its package does not update itself: `updater.check()` rejects there, and the Store, or a newer package, updates it.':
        '通过包安装的应用不会自行更新：在这种情况下 `updater.check()` 会拒绝，由商店或更新的包来更新它。',
    Platforms: '平台',
    'Windows 10 1809 and later, x64 and arm64.': 'Windows 10 1809 及更高版本，x64 和 arm64。',
    'Replace or leave out': '替换或去掉',
    "An extension named `msix` with an installer takes its place, and `app: { without: ['msix'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名为 `msix` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['msix'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 说明了安装程序需要提供什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安装程序。',
};
