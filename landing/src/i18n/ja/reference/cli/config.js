// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Japanese, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        '~/.crossbind/config.json のマシンの設定を読み書きし、すべてのキーを一覧表示します。',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` は、`~/.crossbind/config.json` にあるこのマシンの設定を読み書きします。',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        '`<key>` と、名前にそれを含むすべてのキーについて、値と既定値を表示します。',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        '`~/.crossbind/config.json` のキーを設定します。不明なキーは拒否されます。',
    'Removes a key, so its default applies again.': 'キーを削除し、既定値が再び適用されるようにします。',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'マシンの設定を表示します（`system`、既定）。`all` はプロジェクトの解決済みの設定も加え、`project` はそれだけを表示するので、どちらにもプロジェクトが必要です。',
    'Lists every key with its description and default.': 'すべてのキーを、説明と既定値とともに一覧表示します。',
    'The keys:': 'キー：',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'ツールチェーンの手順を実行する場所：`DOCKER_RUN`、`DOCKER_EXEC`、`LOCAL`、`REMOTE` のいずれか。環境変数：`CROSSBIND_RUNNER`。',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        '`RUNNER=REMOTE` のランナーのアドレス。環境変数：`CROSSBIND_` を前に付けた同じ名前。',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'アカウントのコマンドとクラウドビルドが使う crossbind cloud。環境変数：`CROSSBIND_CLOUD_URL`。',
    'The Xcode development team iOS builds sign with.': 'iOS のビルドが署名に使う Xcode の開発チーム。',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Android アプリのリリースと Google Play 向けのバンドルに署名する、このマシンのアップロード鍵と、キーストア内のそのエイリアス。`crossbind app key upload` が両方を設定します。環境変数：`CROSSBIND_ANDROID_KEYSTORE` と `CROSSBIND_ANDROID_KEY_ALIAS`。',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        '`crossbind app upload` が、このマシンの `gcloud` のログインを通じて、Google Play へのアップロードに使うサービスアカウントのメールアドレス。そのため、そのキーは存在しません。環境変数：`CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`。',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'CI のように `gcloud` がない場所で使う、そのサービスアカウントの JSON キー。環境変数：`CROSSBIND_GOOGLE_PLAY_KEY`。',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'App Store Connect の API キーの `.p8` ファイルのパス。このキーで、`crossbind app store --send` と `crossbind app release` は App Store Connect にアクセスし、アップロードは Xcode のアカウントの代わりにこのキーで送られ、Apple は macOS アプリを公証します。`crossbind config set` はパスをそのまま保存し、キーの本文は決して保存しません。環境変数：`CROSSBIND_APPLE_API_KEY`。',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'キーの ID（ファイル名が App Store Connect の付けた `AuthKey_<key id>.p8` のままなら、ファイル名からわかります）と、App Store Connect がキーの上に表示する発行者 ID。環境変数：`CROSSBIND_APPLE_API_KEY_ID` と `CROSSBIND_APPLE_API_ISSUER`。',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        '`RUNNER=LOCAL` での WASI のビルドに使う、ローカルの wasi-sdk（34 以降）。環境変数：`CROSSBIND_WASI_SDK_PATH`。',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        '固定したイメージを取得するレジストリのプレフィックス。リリースのダイジェストはそのままです。環境変数：`CROSSBIND_REGISTRY_MIRROR`。',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        '固定したイメージの代わりに使うイメージ。リリースのダイジェストがないと、ビルドは再現できなくなります。環境変数：`CROSSBIND_IMAGE_WEB` など。',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'ランナーのトークンはキーではありません：`CROSSBIND_TOKEN` と `CROSSBIND_TOKEN_<IMAGE>` は環境変数からだけ取得されます。',
};
