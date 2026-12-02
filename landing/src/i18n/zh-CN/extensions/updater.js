// The updater extension's page, its README (extensions/updater/README.md), in Chinese (China), keyed by its English.
export default {
    updater: 'updater',
    "A desktop app's own updates, each checked against its Ed25519 signature.": '桌面应用自己的更新，每个更新都会用其 Ed25519 签名校验。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` 会下载 `updater.check` 找到的版本，签名校验通过后安装它，然后退出应用并打开新版本。',
    Options: '选项',
    "`app.updater` turns it on: `{ url, publicKey }`, the address of the manifest an update is listed in and the Ed25519 public key that checks it. `npx crossbind app key updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`app.updater` 会开启它：`{ url, publicKey }`，即列出更新的清单地址，以及用于校验更新的 Ed25519 公钥。`npx crossbind app key updater` 会生成密钥对；在 `CROSSBIND_UPDATER_PRIVATE_KEY` 中提供私钥的构建，会在应用旁边写入每个平台的更新及其签名清单。',
    Platforms: '平台',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'macOS、Linux 和 Windows。Linux 应用通过 `tar-gz` 生成的文件自行更新，Windows 应用通过 `nsis` 生成的文件自行更新。iOS 或 Android 应用通过其应用商店更新，从 MSIX 包安装的 Windows 应用则通过 Windows 更新：在这些情况下 `updater.check()` 会拒绝。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `updater`. An extension with `replaces: 'updater'` takes it; `app: { without: ['updater'] }` in `crossbind.config.js` leaves it out. Its update goes with it. Leaving it out while `app.updater` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `updater` 角色。带有 `replaces: 'updater'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['updater'] }` 会去掉它，它的更新功能也随之去掉。在设置了 `app.updater` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) has the manifest and where to put it.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates) 介绍了清单及其存放位置。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '它在 `native/monocypher/` 中附带了 Monocypher 4.0.3（BSD-2-Clause 或 CC0-1.0），用其中的 Ed25519 和 SHA-512 校验更新；来源说明见其中的 README。',
};
