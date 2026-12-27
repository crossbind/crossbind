// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Chinese (China), keyed by its English.
export default {
    'Installers and signing': '安装程序与签名',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        '桌面应用构建生成的磁盘映像、Debian 软件包、安装程序和归档文件，以及为 macOS 或 Windows 应用签名的密钥。',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` 会在桌面应用旁生成其安装包：macOS 上是磁盘映像；Linux 上是 Debian 软件包、tar.gz，以及按需生成的 snap；Windows 上是安装程序、zip，以及按需生成的 MSIX 包。环境中的密钥会为 macOS 和 Windows 应用签名；没有密钥时应用照样可以构建，构建会提示用户将会看到什么。',
    'What each platform gets': '各平台得到什么',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`：一个磁盘映像，应用旁边放着指向“应用程序”文件夹的链接，供用户把应用拖进去。',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`：一个 Debian 软件包，它把应用放在 `/usr/lib/<package>`，把命令放在 `/usr/bin`，并把条目和图标放进菜单。',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`：应用的文件夹，可以解压到用户有写入权限的任何位置。',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`：用于 Snap Store 的 snap，仅当 `extensions` 列出 [`snap()`](/extensions/snap/) 时才会生成。',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`：一个安装程序，无需管理员权限，就能为当前用户把应用安装到 `%LOCALAPPDATA%\\Programs\\<app name>`。',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.": '`release/<name>-win32-<arch>.zip`：已签名的应用文件夹。',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`：一个 MSIX 包，只在需要时生成。设置 `msix({ name, publisher, publisherDisplayName })` 时，它带有 [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) 分配给应用的身份，并且不签名，因为由 Store 来签名；在 `extensions` 中列出 `msix()` 时，它用于直接分发，并用应用的密钥签名。',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Debian 软件包**依赖 WebKitGTK 4.1（2.40 或更高版本）、GTK 3，以及其扩展在 `linux.depends` 中列出的软件包；`apt install ./<name>-linux-<arch>.deb` 会一并安装它们。它的名称是小写的 `name`，并把下划线换成连字符；维护者和描述分别来自 `package.json` 的 `author` 和 `description`。它不签名：apt 校验的是软件源，而不是单个软件包。',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**安装程序**会把应用添加到“开始”菜单和“设置”中的应用列表，在那里卸载会移除应用但保留其数据。如果缺少 WebView2 Runtime，它会下载 Microsoft 的安装程序，并在校验 Microsoft 的签名后运行它。应用运行期间，更新或卸载会先要求关闭应用。`/S` 可以在不显示窗口的情况下安装。',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**tar.gz 和 zip** 既不会注册应用的链接 scheme，也不会添加菜单条目。',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        '软件包、快捷方式和文件夹都以应用的名称命名，因此如果 `name` 无法构成合法的 Debian 名称，或者应用名称中含有 `< > : / | ? *` 中的任何字符，或以空格或点结尾，`crossbind build` 都会在编译前停止。',
    'Choosing installers': '选择安装程序',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        '构建会运行其平台的所有安装程序，要跳过的在 `without` 中列出。',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        '这样只会分发一个磁盘映像和一个 Debian 包。列出了更新程序时，请为 Linux 保留 `tar-gz`、为 Windows 保留 `nsis`：应用的[更新](/guide/updates/)由它们承载。每种安装程序都是一个[扩展](/guide/using-extensions/)，因此你自己的扩展可以添加 AppImage 这样的格式。',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        '安装包和 MSIX 包都需要应用的 id，即上例中由 `app({ id })` 设置的值；从模板新建的应用已经有 id。没有 id 时，构建会跳过安装包并给出提示；如果 `extensions` 列出了 `msix()`，构建则会停止。',
    'Signing a macOS app': '为 macOS 应用签名',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        '没有密钥时，构建会对 macOS 应用进行临时（ad hoc）签名，这样的应用只能在构建它的那台 Mac 上打开。有 Developer ID 身份时，构建会用它在强化运行时（hardened runtime）下为应用签名。如果还有 App Store Connect API 密钥，Apple 会对应用进行公证，构建会在制作磁盘映像之前装订公证票据，这样应用在任何 Mac 上都能打开，离线时也一样。磁盘映像本身不签名。',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        '钥匙串中的代码签名身份，按名称或哈希指定，例如 `Developer ID Application: <name> (<team>)`。',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'API 密钥的 `.p8` 文件（App Store Connect 只提供一次），或其文本内容（即 CI secret 中保存的形式）。',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        '密钥的 ID。只要文件保留 App Store Connect 给它的名称 `AuthKey_<key id>.p8`，就不需要设置。',
    "The issuer ID of the key's team.": '密钥所属团队的 issuer ID。',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        '在你自己的 Mac 上，`crossbind config set APPLE_API_KEY <its .p8 file>` 和 `crossbind config set APPLE_API_ISSUER <its issuer ID>` 会把密钥保存在 `~/.crossbind/config.json` 中，其中只保存文件路径，从不保存密钥本身的文本；环境中设置的变量优先于这两项。',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        '仅有 API 密钥不会签名任何东西，因为它也用于 [App Store](/guide/app-store/) 上传：没有身份时，应用会被临时签名。如果钥匙串中缺少该身份，或其中有两个身份同名（例如续期之后），构建会在编译前停止。',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        '公证需要几分钟；构建在两小时后放弃等待，遭到拒绝时会停止并显示 Apple 的日志。已签名但未公证的应用，在其他 Mac 上需要用户在“系统设置”中允许后才能打开。',
    'Signing a Windows app': '为 Windows 应用签名',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        '没有密钥时，Windows 应用及其安装程序都不签名，因此下载后 SmartScreen 会对它们发出警告。环境中有密钥时，构建会使用 jsign，以 Authenticode 加时间戳的方式为应用、安装程序及其卸载程序签名。',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        '密钥可以是 jsign 支持的任何一种：云端密钥服务（Azure Artifact Signing，即原来的 Trusted Signing；Azure Key Vault；AWS 或 Google Cloud KMS；SSL.com eSigner）或 PKCS#12 文件。密钥文件以只读方式进入容器，密码也从不出现在命令行中：',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'jsign 的存储类型，例如 `TRUSTEDSIGNING`、`AZUREKEYVAULT`、`AWS`、`GOOGLECLOUD`、`ESIGNER` 或 `PKCS12`。',
    "The key store: the service's endpoint or name, or the PKCS#12 file.": '密钥存储：服务的端点或名称，或 PKCS#12 文件。',
    "The key's name in it.": '密钥在其中的名称。',
    "Its password, or the service's access token.": '它的密码，或服务的访问令牌。',
    "The key's password, where it is not the store's.": '密钥的密码（当它与存储的密码不同时）。',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        '证书链，以 `.p7b` 文件的形式提供，用于本身不带证书链的云端密钥。',
    'The timestamp server.': '时间戳服务器。',
    'With Azure Artifact Signing, for example:': '以 Azure Artifact Signing 为例：',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        '硬件令牌无法用于签名：容器访问不到它。SmartScreen 会随着下载量积累信誉而逐渐信任某个证书，因此新证书的最初几次下载仍可能出现警告。',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        '完整参考：[安装程序与签名](/reference/app/installers/)。',
};
