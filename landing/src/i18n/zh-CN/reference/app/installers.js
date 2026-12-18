// The reference's "Installers and signing" page (src/reference/pages/app/installers.js) in Chinese (China), keyed by its English.
export default {
    'Installers and signing': '安装程序与签名',
    'The installers crossbind makes for each desktop system, and how it signs macOS and Windows apps.':
        'crossbind 为各桌面系统制作的安装程序，以及它如何为 macOS 和 Windows 应用签名。',
    'The settings of `app()` for the installers of a desktop app and the signing of macOS and Windows apps.':
        '`app()` 中有关桌面应用安装程序以及 macOS 和 Windows 应用签名的设置。',
    Installers: '安装程序',
    '`crossbind build` writes what installs a desktop app beside it, with each installer of its platform:':
        '`crossbind build` 会在桌面应用旁写出安装它所需的文件，使用其平台的每种安装程序：',
    'macOS, `dmg`: `release/<name>.dmg`, a disk image that holds the app beside a link to Applications, onto which its user drags it.':
        'macOS，`dmg`：`release/<name>.dmg`，一个磁盘映像，其中应用旁边放着指向“应用程序”文件夹的链接，供用户把应用拖进去。',
    "Linux, `deb`: `release/<name>-linux-<arch>.deb`, a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin` and its entry and icon in the menu. It depends on WebKitGTK 4.1, release 2.40 or later, GTK 3 and what its extensions' `linux.depends` name, which `apt install ./<name>-linux-<arch>.deb` installs with it. The package is named after `name`, in lower case with a hyphen for each underscore, from its first letter or digit; package.json's `author` and `description` are its maintainer and description, and the app's name stands for both without them.":
        'Linux，`deb`：`release/<name>-linux-<arch>.deb`，一个 Debian 软件包，它把应用放在 `/usr/lib/<package>` 中，把命令放在 `/usr/bin` 中，并把菜单项和图标放进菜单。它依赖 WebKitGTK 4.1（2.40 或更高版本）、GTK 3，以及其扩展在 `linux.depends` 中列出的软件包，`apt install ./<name>-linux-<arch>.deb` 会一并安装它们。软件包以 `name` 命名：转为小写，把每个下划线换成连字符，并从第一个字母或数字开始；维护者和描述分别来自 package.json 的 `author` 和 `description`，缺少时都用应用的名称代替。',
    "Linux, `tar-gz`: `release/<name>-linux-<arch>.tar.gz`, the app's folder, which unpacks anywhere its user can write.":
        'Linux，`tar-gz`：`release/<name>-linux-<arch>.tar.gz`，应用的文件夹，可以解压到用户有写入权限的任何位置。',
    "Windows, `nsis`: `release/<name>-win32-<arch>-setup.exe`, which installs the app for the user who runs it, with no administrator's approval, in `%LOCALAPPDATA%\\Programs\\<app name>`. It adds the app to the Start menu and to the apps Settings lists, which name package.json's `author` as its publisher and whose Uninstall removes it again and leaves its data, and when the system has no WebView2 Runtime it downloads Microsoft's bootstrapper and, once it carries a valid signature of Microsoft's, runs it, which installs the runtime. While the app runs, an update or Uninstall asks to close it and changes nothing. `/S` installs without a window. NSIS, in crossbind's windows image, builds it.":
        'Windows，`nsis`：`release/<name>-win32-<arch>-setup.exe`，它为运行它的用户把应用安装到 `%LOCALAPPDATA%\\Programs\\<app name>` 中，无需管理员批准。它会把应用添加到开始菜单和 Settings 的应用列表中，列表中以 package.json 的 `author` 作为发布者，其 Uninstall 会再次移除应用并保留其数据；如果系统没有 WebView2 Runtime，它会下载 Microsoft 的引导程序，并在确认其带有 Microsoft 的有效签名后运行它，由它安装运行时。应用运行期间，更新或 Uninstall 会要求先关闭应用，并且不做任何更改。`/S` 会在不显示窗口的情况下安装。它由 crossbind 的 windows 镜像中的 NSIS 构建。',
    "Windows, `zip`: `release/<name>-win32-<arch>.zip`, the app's folder as signed.":
        'Windows，`zip`：`release/<name>-win32-<arch>.zip`，已签名的应用文件夹。',
    "Windows, `msix`: `release/<name>-win32-<arch>.msix`, the app's MSIX package, which a build makes only where it is asked for: with `msix({ name, publisher, publisherDisplayName })`, the identity the Microsoft Store gives the app, unsigned, as the Store signs it (see [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store)); or where the project lists `msix()`, handed out, named after the app's id and signed with the app's key, whose certificate's subject is its publisher, so that Windows installs it where that certificate is trusted. Windows 10 1809 and later install it for the user, with the app in the Start menu and the apps Settings lists, its URL schemes and file types, and an alias, `<name>.exe`, and start the app with the package's identity. Its logos come from `app({ icon })`, which it needs, and its version is package.json's as `1.2.3.0`: a prerelease stops the build, as the Store cannot tell it from its release.":
        'Windows，`msix`：`release/<name>-win32-<arch>.msix`，应用的 MSIX 包，只有在明确要求时构建才会生成它：使用 `msix({ name, publisher, publisherDisplayName })`（Microsoft Store 为应用分配的标识）时，生成的包不签名，因为由商店签名（参见 [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store)）；或者在项目列出 `msix()` 时，生成用于分发的包，以应用的 id 命名，并用应用的密钥签名（其证书的主题就是发布者），这样 Windows 会在信任该证书的地方安装它。Windows 10 1809 及更高版本会为用户安装它，把应用放进开始菜单和 Settings 的应用列表，注册它的 URL scheme 和文件类型以及别名 `<name>.exe`，并以包的标识启动应用。它的徽标来自 `app({ icon })`（必须设置），版本是 package.json 的版本，写成 `1.2.3.0` 的形式：预发布版本会让构建停止，因为商店无法区分它和正式版本。',
    'To leave out a package format, set `without` in the project. List `msix()` from `@crossbind/extension-msix` to produce an MSIX package.':
        '要去掉某种包格式，请在项目中设置 `without`。要生成 MSIX 包，请列出 `@crossbind/extension-msix` 中的 `msix()`。',
    "The Debian package and the shortcut and folder take their names from the app's, so a `name` that makes no Debian name, or an app name with any of `< > : / | ? *` or a space or dot at its end, stops `crossbind build` before anything compiles.":
        'Debian 软件包、快捷方式和文件夹都以应用的名称命名，因此如果 `name` 无法构成合法的 Debian 名称，或者应用名称中含有 `< > : / | ? *` 中的任何字符，或以空格或点结尾，`crossbind build` 都会在编译任何内容之前停止。',
    'A macOS or Windows app is signed with a key in the environment, as the next sections tell. The Debian package is not signed: apt checks the signature of a repository, not of a package.':
        'macOS 或 Windows 应用用环境中的密钥签名，具体见下面几节。Debian 软件包不签名：apt 校验的是软件源的签名，而不是单个软件包的签名。',
    'Signing a macOS app': '为 macOS 应用签名',
    '`crossbind build` signs a macOS app ad hoc, which opens it on the Mac that built it alone, and says so. With a Developer ID it signs the app and its framework with that identity instead, in the hardened runtime, and with an App Store Connect API key Apple also notarizes the app, whose ticket the build staples to it before it makes the disk image: the app then opens on any Mac, offline too. The disk image stays unsigned, so that Gatekeeper judges the app in it, which Apple has notarized. Both come from the environment, and the key from `~/.crossbind/config.json` too:':
        '`crossbind build` 会对 macOS 应用进行临时（ad hoc）签名，这样的应用只能在构建它的那台 Mac 上打开，构建也会给出提示。有 Developer ID 时，它会改用该身份在强化运行时（hardened runtime）下为应用及其框架签名；如果还有 App Store Connect API 密钥，Apple 还会对应用进行公证，构建会在制作磁盘映像之前把公证票据装订到应用上：这样应用在任何 Mac 上都能打开，离线时也一样。磁盘映像本身不签名，以便 Gatekeeper 评估其中已由 Apple 公证的应用。两者都来自环境，密钥也可以来自 `~/.crossbind/config.json`：',
    'A code signing identity in the keychain, by name or hash, as `Developer ID Application: <name> (<team>)`.':
        '钥匙串中的代码签名身份，按名称或哈希指定，例如 `Developer ID Application: <name> (<team>)`。',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it; with the text, `CROSSBIND_APPLE_API_KEY_ID` names the ID.":
        'API 密钥的 `.p8` 文件（App Store Connect 只提供一次），或其文本内容（即 CI secret 中保存的形式）；使用文本时，由 `CROSSBIND_APPLE_API_KEY_ID` 指定 ID。',
    "The key's ID, which the file's name tells where it keeps the one App Store Connect gives it, `AuthKey_<key id>.p8`.":
        '密钥的 ID。如果文件保留了 App Store Connect 给它的名称 `AuthKey_<key id>.p8`，文件名本身就给出了 ID。',
    "The issuer ID of the key's team.": '密钥所属团队的 issuer ID。',
    "On a Mac of your own, `~/.crossbind/config.json` keeps the key under the same names without `CROSSBIND_`, and each variable the environment sets wins: `crossbind config set APPLE_API_KEY <its .p8 file>` keeps the file's full path, and refuses the key's own text, which goes in no file; `crossbind config set APPLE_API_ISSUER <its issuer ID>` keeps the issuer, and `APPLE_API_KEY_ID` the ID where the file has another name. The key then serves `crossbind store app-store --send`, releases and App Store Connect uploads too.":
        '在你自己的 Mac 上，`~/.crossbind/config.json` 用去掉 `CROSSBIND_` 的同名键保存密钥，环境中设置的每个变量都优先：`crossbind config set APPLE_API_KEY <its .p8 file>` 保存文件的完整路径，并拒绝密钥本身的文本（文本不写入任何文件）；`crossbind config set APPLE_API_ISSUER <its issuer ID>` 保存 issuer，文件名不同时，`APPLE_API_KEY_ID` 保存 ID。这样，该密钥也可用于 `crossbind store app-store --send`、发布以及 App Store Connect 上传。',
    "An identity the keychain does not hold or a name two of its identities share, as after a renewal, stops `crossbind build` before anything compiles, and so does a key beside the identity that lacks one of its three variables or comes with an identity other than a Developer ID Application one. Without an identity the key signs nothing here, as it serves iOS uploads too (see [Stores](/reference/app/stores/)), and the app is signed ad hoc. Apple takes a few minutes to check the app, two hours at most before the build gives up, and a rejection stops the build with Apple's log. A signed app that is not notarized opens on another Mac only once its user allows it in System Settings, and the build says so.":
        '如果钥匙串中没有该身份，或者有两个身份同名（例如续期之后），`crossbind build` 会在编译任何内容之前停止；如果与身份一起提供的密钥缺少三个变量中的某一个，或者搭配的不是 Developer ID Application 身份，也会如此。没有身份时，密钥在这里不签名任何内容，因为它也用于 iOS 上传（参见[应用商店](/reference/app/stores/)），应用会进行临时签名。Apple 检查应用需要几分钟，最多两小时，超时后构建会放弃；如果被拒绝，构建会停止并给出 Apple 的日志。已签名但未公证的应用，只有在用户于系统设置中允许后才能在其他 Mac 上打开，构建也会给出提示。',
    'The App Sandbox': 'App Sandbox',
    "`app({ macos: { sandbox: true } })` runs a macOS app in the App Sandbox, which the Mac App Store takes alone. Its signature claims the sandbox, the connections its page and native code open, the files its user picks, opens or saves, and the devices of `app({ permissions })`, the microphone by the sandbox's own key as well. An ad hoc signature serves to try it on the Mac that built it, and a Developer ID one to hand it out. In the sandbox:":
        '`app({ macos: { sandbox: true } })` 会让 macOS 应用在 App Sandbox 中运行，Mac App Store 只接受这样的应用。它的签名会声明沙盒、页面和原生代码打开的连接、用户选择、打开或保存的文件，以及 `app({ permissions })` 中的设备（麦克风还要使用沙盒自己的键）。临时签名可用于在构建它的 Mac 上试用，Developer ID 签名则可用于分发。在沙盒中：',
    "The app's folders are in its container, `~/Library/Containers/<app({ id })>/Data/Library/…`, and what a build outside the sandbox keeps in `~/Library/Application Support/<app({ id })>` is not there.":
        '应用的文件夹位于它的容器 `~/Library/Containers/<app({ id })>/Data/Library/…` 中，沙盒之外的构建保存在 `~/Library/Application Support/<app({ id })>` 中的内容在这里不存在。',
    "The app starts in its container's `Data` folder, whatever folder launched it: `app.launchArgs().cwd` is that folder, and a relative path among its arguments is made absolute against it.":
        '无论从哪个文件夹启动，应用都会在其容器的 `Data` 文件夹中启动：`app.launchArgs().cwd` 就是该文件夹，参数中的相对路径也会基于它转换为绝对路径。',
    'The page and native code reach the container, and a file or folder its user picked in a dialog, saved to or opened the app with during this run; the system refuses any other path. A path kept for a later run takes picking again.':
        '页面和原生代码可以访问容器，以及用户在本次运行中通过对话框选择、保存到或用来打开应用的文件或文件夹；系统会拒绝其他任何路径。为以后的运行保存的路径需要重新选择。',
    'A download its user saves where the save panel says arrives in a folder the system gives for a file that replaces another, and takes its place once whole.':
        '用户通过保存面板指定位置的下载，会先写入系统为替换文件提供的文件夹，下载完整后再放到目标位置。',
    'Signing a Windows app': '为 Windows 应用签名',
    "`crossbind build` leaves a Windows app and its setup program unsigned, so SmartScreen warns about them once they are downloaded, and says so. With a key in the environment, jsign in crossbind's windows image signs the app before its zip is made, and the setup program and its uninstaller as NSIS writes them, with Authenticode and a timestamp. The key is jsign's own: a cloud's key service whose credentials jsign takes as its password, such as Azure Artifact Signing, formerly Trusted Signing, Azure Key Vault, AWS or Google Cloud KMS, or SSL.com eSigner, or a PKCS#12 file. Its files reach the container read-only, and its passwords by name, never on a command line:":
        '`crossbind build` 不会为 Windows 应用及其安装包签名，因此它们被下载后 SmartScreen 会发出警告，构建也会给出提示。环境中有密钥时，crossbind 的 windows 镜像中的 jsign 会在制作 zip 之前为应用签名，并在 NSIS 写出安装包及其卸载程序时为它们签名，使用 Authenticode 并加上时间戳。密钥可以是 jsign 支持的任何一种：凭据由 jsign 作为密码接收的云端密钥服务（例如 Azure Artifact Signing，即原来的 Trusted Signing；Azure Key Vault；AWS 或 Google Cloud KMS；SSL.com eSigner），或者 PKCS#12 文件。密钥的文件以只读方式进入容器，密码则按名称传递，绝不出现在命令行中：',
    "Jsign's store type, as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'jsign 的存储类型，例如 `TRUSTEDSIGNING`、`AZUREKEYVAULT`、`AWS`、`GOOGLECLOUD`、`ESIGNER` 或 `PKCS12`。',
    "The key store: the service's endpoint or name, or the PKCS#12 file.": '密钥存储：服务的端点或名称，或 PKCS#12 文件。',
    "The key's name in it.": '密钥在其中的名称。',
    "Its password, or the service's access token.": '它的密码，或服务的访问令牌。',
    "The key's password, where it is not the store's.": '密钥的密码（当它与存储的密码不同时）。',
    'The certificate chain a cloud key comes without, as a `.p7b` file.': '云端密钥不附带的证书链，以 `.p7b` 文件的形式提供。',
    'The timestamp server; `http://timestamp.digicert.com` without it.':
        '时间戳服务器；未设置时为 `http://timestamp.digicert.com`。',
    'With Azure Artifact Signing, for one:': '以 Azure Artifact Signing 为例：',
    "A variable without the store type, a store type jsign does not take, a key file that is not there, or a hardware token, which the container does not reach, stops `crossbind build` before anything compiles. SmartScreen trusts a signed app as its certificate's downloads build a reputation, so the first downloads of a new certificate may still warn.":
        '设置了变量却没有存储类型、存储类型不被 jsign 支持、密钥文件不存在，或者使用容器访问不到的硬件令牌，都会让 `crossbind build` 在编译任何内容之前停止。SmartScreen 会随着证书的下载量积累信誉而逐渐信任已签名的应用，因此新证书的最初几次下载仍可能出现警告。',
};
