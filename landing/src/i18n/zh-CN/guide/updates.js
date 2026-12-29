// The guide's "Updates" page (src/guide/pages/updates.js) in Chinese (China), keyed by its English.
export default {
    Updates: '更新',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        '用只由你的密钥签名的更新，来更新整个桌面应用，或更新从商店安装的应用的页面。',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        '桌面应用可以从 `updater({ url })` 中的地址自我更新，更新由只有你持有的密钥签名。构建会在应用旁生成每个更新，由你的页面决定何时安装。从商店安装的应用通过商店更新，但在两次更新之间也可以从你的服务器[获取新页面](/guide/updates/#page-updates)。',
    'The key': '密钥',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` 会安装更新程序并把它列出，`crossbind key create updater` 会生成密钥对。公钥写在它的调用中，放在更新清单的地址旁边：',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        '私钥放在构建应用的环境中的 `CROSSBIND_UPDATER_PRIVATE_KEY` 里，不要放在其他任何地方：任何持有它的人都可以签名应用会安装的更新。',
    'What the build writes': '构建会生成什么',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        '有私钥时，`crossbind build` 会在每个桌面应用旁生成用 Ed25519 签名的更新：',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`，即清单：包含 `package.json` 中的版本、更新文件及其签名。',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        '更新文件：在 macOS 上是 `release/<name>-darwin-<arch>.app.zip`，即已签名并公证的应用；在 Linux 上是 `tar-gz` 安装程序生成的 `.tar.gz`；在 Windows 上是 `nsis` 安装程序生成的安装包。不要在 `without` 中列出这些打包器。',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        '把两者都上传到 `url` 指向的位置，并让文件与清单放在一起；`{platform}` 为 `darwin`、`linux` 或 `win32`，`{arch}` 为 `x64` 或 `arm64`。GitHub release 可以直接使用：[GitHub Releases](/guide/github-releases/#updates) 会上传它们并给出地址。',
    'Checking from the page': '从页面检查更新',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        '页面会检查更新，并在它决定的时候安装（例如在用户同意之后）；应用从不自行询问：',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '当清单中的版本比应用的版本更新（按 semver 比较）时，`updater.check()` 解析为 `{ version }`，否则为 `null`。',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` 会下载文件，并且只有在签名涵盖应用的 id、平台、架构、版本以及文件的 SHA-512 时才会安装。随后应用会退出并打开新版本，所以请先保存需要保存的内容；安装失败时，Promise 会被拒绝。',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        '同一时间只能运行一次检查或安装；在此期间发起的其他调用会被拒绝。超过 64 KiB 的清单或超过 2 GiB 的文件会导致失败。',
    'In development, `check()` works but `install()` replaces nothing.':
        '在开发环境中，`check()` 可以正常工作，但 `install()` 不会替换任何内容。',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        '应用的 C++ 可以通过 `<crossbind/extension.h>` 中的 `invoke("updater.check", …)` 按名称调用相同的功能。',
    'How it installs': '安装方式',
    "**macOS:** the bundle in the zip takes the app's place, and opens.": '**macOS：**zip 中的 bundle 取代原来的应用并打开。',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux：**归档中的文件夹取代原来的应用，并打开其中的可执行文件。',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows：**安装程序最多等待 30 秒让应用退出，然后安装更新并打开它；如果应用没有退出，它会重新打开旧版本。',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        '在 macOS 和 Linux 上，替换一步完成，APFS 和 ext4 等本地文件系统支持这种操作；在网络共享上，更新会失败，应用保持原样。应用只能在用户有权修改的位置更新：从磁盘映像或下载文件夹运行的 macOS 应用，移到“应用程序”文件夹后才能更新；通过 Debian 软件包安装的 Linux 应用则通过包管理器更新。',
    'Who an update comes from': '更新来自谁',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        '为其平台签名的应用只接受来自其自身签名者的更新，因此仅凭更新程序密钥无法安装其他任何东西：',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS：**zip 中的 bundle 必须满足应用自身签名中声明的要求；对于 Developer ID，该要求会指明其标识符和团队。',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows：**安装程序必须带有 Windows 信任的 Authenticode 签名，且其证书的通用名称与应用证书的相同。通用名称只是一个名称：任何受 Windows 信任的证书颁发机构，都可以为它认定的持有者签发该名称的证书，而且 Windows 不会为此检查吊销状态。',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        '续期后的证书保留团队和通用名称，因此用它签名的更新可以安装。临时签名或未签名的应用，以及 Linux 应用，会接受该密钥签名的任何更新。使用 Windows 不信任的证书（例如自签名证书）签名的 Windows 应用不会安装任何更新，并会说明原因。',
    'Updating the page of a store app': '更新商店应用的页面',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        '从 App Store、Google Play 或其他商店安装的应用，无需在商店发布新版本，就能从你的服务器获取新页面：它的 HTML、CSS、JavaScript 以及与之一起的文件。它的 C++、扩展及其选项保持商店安装时的样子。请在把应用提交到商店之前，在调用中加上 `pageUrl`，因为没有它的应用从不检查更新：',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        '在商店之外没有桌面版本的应用不需要 `url`。在页面中，等页面绘制完成且对 C++ 的调用有响应后，调用 `updater.ready()`，然后检查更新：',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` 会保留更新。如果更新的页面在用户面前显示 10 秒内，或在三次启动中都没有调用它，应用就会回到之前的页面，并且不再安装该版本。',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` 会从应用下次启动起显示新页面。不设置时，所有窗口会立即显示新页面，因此请先保存你需要的内容。',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        '要发送更新，请提高 `package.json` 中的版本号，在设置好私钥的情况下为每个平台构建页面，然后把 `release/updates/` 中的内容上传到 `pageUrl` 指向的位置，最后上传 `.page-update` 文件：',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "如果 `pageUrl` 展示的是 Cloudflare R2 的存储桶，上传可以交给 `crossbind updater upload`。在 `updater()` 中以 `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'` 的形式写明存储桶，并用 `crossbind config set UPDATER_ACCESS_KEY_ID` 和 `crossbind config set UPDATER_SECRET_ACCESS_KEY` 保存它的访问密钥。",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        '对提交到商店的每个版本也这样做，让它的地址从第一天起就有响应。在 C++、某个扩展或 crossbind 发生变化后，已发布的应用不会接受该更新，命令也会指出这一点：请通过商店发送这类改动。',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        '请将它用于修复、文案和小改动。Apple 的 App Review Guideline 2.5.2 不允许应用下载会增加或改变其功能的代码，因此新功能要通过商店发布。[页面更新](/reference/app/updates/#page-updates)列出了文件、限制以及更新适用于哪些应用。',
    'What the build checks': '构建会检查什么',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '除非满足以下条件，否则 `crossbind build` 会在编译前停止：`url` 使用 https（在 localhost 上可以是 http）并指向一个清单，公钥有效，`package.json` 中的版本符合 semver，并且私钥与公钥是一对。',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        '[updater](/extensions/updater/) 扩展会完成这一切；只有配置列出了它的应用才会有它。完整参考：[更新](/reference/app/updates/)。',
};
