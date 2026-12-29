// The updater extension's page, its README (extensions/updater/README.md), in Chinese (China), keyed by its English.
export default {
    updater: 'updater',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        '应用自己的更新，可更新整个应用或仅更新其页面，每个更新都会用其 Ed25519 签名校验。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the address of the manifest an update is listed in and the Ed25519 public key that checks it:":
        '这会用应用的包管理器安装它，并把它连同列出更新的清单地址和用于校验更新的 Ed25519 公钥一起列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    '`updater.install` downloads the version `updater.check` found, installs it once its signature holds, then quits the app and opens the new one.':
        '`updater.install` 会下载 `updater.check` 找到的版本，签名校验通过后安装它，然后退出应用并打开新版本。',
    'With `pageUrl` beside `publicKey`, an app from a store takes a new page without a new version there. `npx crossbind updater build` makes that update, `npx crossbind updater upload` puts it into the Cloudflare R2 bucket `uploadTo` names, and the page keeps it with `updater.ready()`. [The guide](/guide/updates/#page-updates) has the steps.':
        '在 `publicKey` 旁设置 `pageUrl` 后，从商店安装的应用无需商店中的新版本就能获取新页面。`npx crossbind updater build` 制作该更新，`npx crossbind updater upload` 把它上传到 `uploadTo` 指定的 Cloudflare R2 存储桶，页面用 `updater.ready()` 保留它。步骤参见[指南](/guide/updates/#page-updates)。',
    "`npx crossbind key create updater` makes the key pair; a build with the private key in `CROSSBIND_UPDATER_PRIVATE_KEY` writes each platform's update and its signed manifest beside the app.":
        '`npx crossbind key create updater` 会生成密钥对；在 `CROSSBIND_UPDATER_PRIVATE_KEY` 中提供私钥进行构建时，会在应用旁写出各平台的更新及其已签名的清单。',
    Platforms: '平台',
    'macOS, Linux and Windows. A Linux app updates itself from what `tar-gz` makes, and a Windows app from what `nsis` makes. An iOS or Android app updates through its store, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there, unless the app takes updates of its page.':
        'macOS、Linux 和 Windows。Linux 应用通过 `tar-gz` 生成的文件自行更新，Windows 应用通过 `nsis` 生成的文件自行更新。iOS 或 Android 应用通过其应用商店更新，从 MSIX 包安装的 Windows 应用则通过 Windows 更新：在这些情况下 `updater.check()` 会拒绝，除非应用接受其页面的更新。',
    'The Mac App Store, the Microsoft Store and the Snap Store update their apps themselves: in the builds they get, updater takes updates of the page alone. GitHub Releases reads its url to warn where the app would not update from the newest release.':
        'Mac App Store、Microsoft Store 和 Snap Store 自行更新其应用：在提交给它们的构建中，更新程序只接受页面更新。GitHub Releases 会读取它的 url，在应用无法从最新发布更新时发出警告。',
    '[The reference](/reference/app/updates/) has the manifest and where to put it.':
        '[参考文档](/reference/app/updates/)介绍了清单及其存放位置。',
    'It carries Monocypher 4.0.3 (BSD-2-Clause or CC0-1.0), whose Ed25519 and SHA-512 check an update, in `native/monocypher/`; provenance in its README.':
        '它在 `native/monocypher/` 中附带了 Monocypher 4.0.3（BSD-2-Clause 或 CC0-1.0），用其中的 Ed25519 和 SHA-512 校验更新；来源说明见其中的 README。',
};
