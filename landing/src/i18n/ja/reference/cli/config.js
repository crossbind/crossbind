// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Japanese, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.': 'このプロジェクトの拡張機能が宣言するマシンの設定を確認します。',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'このプロジェクトの拡張機能が宣言するマシンの設定を確認します。プロジェクトの外では、組み込みの設定だけを使えます。',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        '通常の値には `crossbind config set NAME value` を使います。シークレットの場合は値を省略し、プロンプトで入力します。コマンドはシークレットの保存場所を示し、一覧にその値は表示しません。ファイルの設定はパスを受け取ります。',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'このプロセスで設定を上書きするには、`CROSSBIND_` に続けて名前を設定します。たとえば `CROSSBIND_RUNNER=cloud crossbind build` はクラウドのランナーを使います。通常の設定は `~/.crossbind/config.json` に保存されます。シークレットはシステムのキーチェーンを使います。',
    'Settings in an app with the store extensions': 'ストアの拡張機能を持つアプリの設定',
    'Where commands run (crossbind).': 'コマンドを実行する場所（crossbind）。',
    'The origin of the cloud service (cloud).': 'クラウドサービスのオリジン（cloud）。',
    'The cloud token for a CI build (cloud).': 'CI でのビルド用のクラウドトークン（cloud）。',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'App Store Connect の API キー。.p8 ファイル（macos、app-store）。',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'その ID。ファイル名が AuthKey_<key id>.p8 でない場合（macos、app-store）。',
    "Its issuer's ID (macos, app-store).": 'その発行者 ID（macos、app-store）。',
    'The Apple team that signs an app whose config names none (macos).': '設定でチームを指定していないアプリに署名する Apple のチーム（macos）。',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'App Store 以外で macOS アプリの署名に使う Developer ID（macos）。',
    'The addresses of your build servers, separated by commas (remote).': 'ビルドサーバーのアドレス。コンマ区切り（remote）。',
    'One token per address, in the same order (remote).': 'アドレスごとに 1 つのトークン。同じ順序で（remote）。',
    'The local WASI SDK folder (wasi).': 'ローカルの WASI SDK のフォルダー（wasi）。',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Windows アプリに署名する鍵の種類。jsign での呼び名（windows、msix、nsis）。',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'そのファイル、またはクラウドの鍵サービスでの名前（windows、msix、nsis）。',
    "The key's name in it (windows, msix, nsis).": 'その中の鍵の名前（windows、msix、nsis）。',
    'Its password (windows, msix, nsis).': 'そのパスワード（windows、msix、nsis）。',
    "The key's own password (windows, msix, nsis).": '鍵自体のパスワード（windows、msix、nsis）。',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'その証明書。鍵に証明書が付いていない場合（windows、msix、nsis）。',
    'The server that says when a program was signed (windows, msix, nsis).':
        'プログラムがいつ署名されたかを証明するサーバー（windows、msix、nsis）。',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'リリースの送り先のリポジトリ。package.json のものでない場合に owner/name の形式で（github）。',
    "What writes to the repository's contents (github).": 'リポジトリのコンテンツに書き込むもの（github）。',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'アップロードするサービスアカウント。メールアドレスで指定し、そのトークンは自分の gcloud のサインインで取得します（google-play）。',
    'Its JSON key, where no gcloud is signed in (google-play).': 'その JSON キー。gcloud にサインインしていない場合（google-play）。',
    'An access token of it, as a CI makes one (google-play).': 'そのアクセストークン。CI が作るもの（google-play）。',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Google アカウントのサインイン。ターミナルでのアップロードが作成します（google-play）。',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'パートナーセンターが認識している Entra ID アプリケーションのテナント（microsoft-store）。',
    'Its client id (microsoft-store).': 'そのクライアント ID（microsoft-store）。',
    'Its key (microsoft-store).': 'そのキー（microsoft-store）。',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'snap を登録した Ubuntu One アカウントへのサインイン。ターミナルでのアップロードが作成します（snap-store）。',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Meta アカウントのトークン。Meta のダッシュボードで作成し、ターミナルでのアップロードが尋ねます（meta-horizon-store）。',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Meta の ovr-platform-util プログラム。パスまたは PATH 上の名前で指定します（meta-horizon-store）。',
    "The key that signs an app's updates (updater).": 'アプリの更新に署名する鍵（updater）。',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'ページのアップデートを置くバケットのアクセスキーの ID（updater）。',
    'The secret of that access key (updater).':
        'そのアクセスキーのシークレット（updater）。',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'ストア向けの Android アプリに署名する鍵のキーストア（android-key）。',
    "The key's name in it (android-key).": 'その中の鍵の名前（android-key）。',
    'Its password (android-key).': 'そのパスワード（android-key）。',
    "The key's own password, where it has one (android-key).": '鍵自体のパスワード。ある場合（android-key）。',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Godot のエディターのプログラム。例：`/Applications/Godot.app/Contents/MacOS/Godot`（godot）。',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator。例：`/Applications/MetaXRSimulator.app`（openxr）。',
};
