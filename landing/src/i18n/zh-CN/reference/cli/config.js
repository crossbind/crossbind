// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Chinese (China), keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.': '查看本项目中的扩展声明的本机设置。',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        '查看本项目中的扩展声明的本机设置。在项目之外，只有内置设置可用。',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        '普通的值用 `crossbind config set NAME value` 设置。对于机密，省略值并在提示时输入。该命令会显示机密的保存位置，并且不会在列表中显示它的值。文件类设置接受路径。',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        '设置名为 `CROSSBIND_` 加上设置名称的环境变量，即可为当前进程覆盖该设置。例如，`CROSSBIND_RUNNER=cloud crossbind build` 会使用云运行器。普通设置保存在 `~/.crossbind/config.json` 中，机密使用系统钥匙串。',
    'Settings in an app with the store extensions': '带商店扩展的应用中的设置',
    'Where commands run (crossbind).': '命令在哪里运行（crossbind）。',
    'The origin of the cloud service (cloud).': '云服务的源（cloud）。',
    'The cloud token for a CI build (cloud).': 'CI 构建使用的云令牌（cloud）。',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'App Store Connect API 密钥，一个 .p8 文件（macos、app-store）。',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        '它的 ID，用于文件名不是 AuthKey_<key id>.p8 的情况（macos、app-store）。',
    "Its issuer's ID (macos, app-store).": '它的颁发者 ID（macos、app-store）。',
    'The Apple team that signs an app whose config names none (macos).': '为配置中未指定团队的应用签名的 Apple 团队（macos）。',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        '在 App Store 之外为 macOS 应用签名所用的 Developer ID（macos）。',
    'The addresses of your build servers, separated by commas (remote).': '你的构建服务器的地址，以逗号分隔（remote）。',
    'One token per address, in the same order (remote).': '每个地址一个令牌，顺序相同（remote）。',
    'The local WASI SDK folder (wasi).': '本地 WASI SDK 文件夹（wasi）。',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        '为 Windows 应用签名的密钥类型，按 jsign 的命名（windows、msix、nsis）。',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).": '它的文件，或它在云密钥服务中的名称（windows、msix、nsis）。',
    "The key's name in it (windows, msix, nsis).": '密钥在其中的名称（windows、msix、nsis）。',
    'Its password (windows, msix, nsis).': '它的密码（windows、msix、nsis）。',
    "The key's own password (windows, msix, nsis).": '密钥自身的密码（windows、msix、nsis）。',
    'Its certificates, where the key comes without them (windows, msix, nsis).': '它的证书，用于密钥不带证书的情况（windows、msix、nsis）。',
    'The server that says when a program was signed (windows, msix, nsis).': '证明程序签名时间的服务器（windows、msix、nsis）。',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        '发布所在的仓库，写作 owner/name，用于它不是 package.json 中的仓库的情况（github）。',
    "What writes to the repository's contents (github).": '用于写入仓库内容的凭据（github）。',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        '负责上传的服务账号，以其电子邮件地址表示，由你自己的 gcloud 登录获取它的令牌（google-play）。',
    'Its JSON key, where no gcloud is signed in (google-play).': '它的 JSON 密钥，用于没有登录 gcloud 的情况（google-play）。',
    'An access token of it, as a CI makes one (google-play).': '它的访问令牌，例如 CI 生成的令牌（google-play）。',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        '你的 Google 账号登录凭据，在终端中上传时生成（google-play）。',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Partner Center 已知的 Entra ID 应用所属的租户（microsoft-store）。',
    'Its client id (microsoft-store).': '它的客户端 ID（microsoft-store）。',
    'Its key (microsoft-store).': '它的密钥（microsoft-store）。',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        '注册 snap 的 Ubuntu One 账号的登录凭据，由终端中的上传创建（snap-store）。',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        '你的 Meta 账号的令牌，由 Meta 的控制台生成，在终端中上传时会询问（meta-horizon-store）。',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Meta 的 ovr-platform-util 程序，用路径或它在 PATH 中的名称指定（meta-horizon-store）。',
    "The key that signs an app's updates (updater).": '为应用的更新签名的密钥（updater）。',
    'The ID of the access key to the bucket that page updates go to (updater).':
        '存放页面更新的存储桶的访问密钥 ID（updater）。',
    'The secret of that access key (updater).':
        '该访问密钥的机密值（updater）。',
    'The keystore of the key that signs an Android app for a store (android-key).':
        '为商店的 Android 应用签名的密钥所在的密钥库（android-key）。',
    "The key's name in it (android-key).": '密钥在其中的名称（android-key）。',
    'Its password (android-key).': '它的密码（android-key）。',
    "The key's own password, where it has one (android-key).": '密钥自身的密码，如果有的话（android-key）。',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Godot 编辑器程序，例如 `/Applications/Godot.app/Contents/MacOS/Godot`（godot）。',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator，例如 `/Applications/MetaXRSimulator.app`（openxr）。',
};
