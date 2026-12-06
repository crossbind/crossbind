// The updater extension's page, its README (extensions/updater/README.md), in Chinese (China), keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.": '桌面应用自己的更新，每个更新都会用其 Ed25519 签名校验。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        '这会用应用的包管理器安装它，并把它连同列出更新的清单地址和用于校验更新的 Ed25519 公钥一起列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` 会下载 `updater.check` 找到的版本，签名校验通过后安装它，然后退出应用并打开新版本。',
    "`npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind app key updater` 会生成密钥对；在 `CROSSBIND_UPDATER_PRIVATE_KEY` 中提供私钥进行构建时，会在应用旁写出各平台的更新及其已签名的清单。',
    Platforms: '平台',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS、Linux 和 Windows。Linux 应用通过 `tar-gz` 生成的文件自行更新，Windows 应用通过 `nsis` 生成的文件自行更新。iOS 或 Android 应用通过其应用商店更新，从 MSIX 包安装的 Windows 应用则通过 Windows 更新：在这些情况下 `updater.check()` 会拒绝。',
    "A store whose build takes no update of the app's own, as the Microsoft Store and the Mac App Store, leaves updater out of the build it publishes. GitHub Releases reads its url to warn where the app would not update from the newest release.":
        '像 Microsoft Store 和 Mac App Store 这样构建不接受应用自带更新的商店，会在其发布的构建中去掉更新程序。GitHub Releases 会读取它的 url，在应用无法从最新发布更新时发出警告。',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) 介绍了清单及其存放位置。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '它在 `native/monocypher/` 中附带了 Monocypher 4.0.3（BSD-2-Clause 或 CC0-1.0），用其中的 Ed25519 和 SHA-512 校验更新；来源说明见其中的 README。',
};
