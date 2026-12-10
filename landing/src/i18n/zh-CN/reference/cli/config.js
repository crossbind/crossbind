// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Chinese (China), keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        '读写 ~/.crossbind/config.json 中的本机设置，并列出所有键。',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` 读写这台机器的设置，它们保存在 `~/.crossbind/config.json` 中。',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '输出 `<key>` 以及名称中包含它的每个键的值和默认值。',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '在 `~/.crossbind/config.json` 中设置一个键。未知的键会被拒绝。',
    'Removes a key, so its default applies again.': '删除一个键，使其默认值重新生效。',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        '输出本机设置（`system`，默认）。`all` 会加上项目解析后的配置，`project` 只输出项目配置，因此这两者都需要一个项目。',
    'Lists every key with its description and default.': '列出每个键及其说明和默认值。',
    'The keys:': '可用的键：',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        '工具链步骤的运行位置：`DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL` 或 `REMOTE`。环境变量：`CROSSBIND_RUNNER`。',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` 使用的运行器地址。环境变量：加上 `CROSSBIND_` 前缀的同名变量。',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        '账号命令和云端构建所用的 crossbind cloud。环境变量：`CROSSBIND_CLOUD_URL`。',
    'The Xcode development team iOS builds sign with.': 'iOS 构建签名所用的 Xcode 开发团队。',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        '本机的上传密钥（用于为 Android 应用的发布版及其 Google Play bundle 签名），以及它在密钥库中的别名；`crossbind app key upload` 会同时设置两者。环境变量：`CROSSBIND_ANDROID_KEYSTORE` 和 `CROSSBIND_ANDROID_KEY_ALIAS`。',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        '`crossbind app upload` 通过本机的 `gcloud` 登录、以其身份上传到 Google Play 的服务账号的电子邮件地址，因此不存在该账号的任何密钥。环境变量：`CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`。',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        '在没有 `gcloud` 的地方（例如 CI 中）使用的该服务账号的 JSON 密钥。环境变量：`CROSSBIND_GOOGLE_PLAY_KEY`。',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect API 密钥的 `.p8` 文件路径：`crossbind app store --send` 和 `crossbind app release` 用它访问 App Store Connect，上传用它代替 Xcode 的账号，Apple 也用它为 macOS 应用公证。`crossbind config set` 保存完整路径，绝不保存密钥本身的文本。环境变量：`CROSSBIND_APPLE_API_KEY`。',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        '密钥的 ID（如果文件名是 App Store Connect 给的 `AuthKey_<key id>.p8`，文件名本身就给出了 ID），以及 App Store Connect 在密钥列表上方显示的 issuer ID。环境变量：`CROSSBIND_APPLE_API_KEY_ID` 和 `CROSSBIND_APPLE_API_ISSUER`。',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '本地的 wasi-sdk（34 或更高版本），用于 `RUNNER=LOCAL` 下的 WASI 构建。环境变量：`CROSSBIND_WASI_SDK_PATH`。',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '拉取固定版本镜像所用的镜像仓库前缀；发布版本固定的摘要保持不变。环境变量：`CROSSBIND_REGISTRY_MIRROR`。',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '用来替代固定版本镜像的镜像。没有发布版本固定的摘要，构建将不再可复现。环境变量：`CROSSBIND_IMAGE_WEB` 等。',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        '运行器令牌不是配置键：`CROSSBIND_TOKEN` 和 `CROSSBIND_TOKEN_<IMAGE>` 只来自环境变量。',
};
