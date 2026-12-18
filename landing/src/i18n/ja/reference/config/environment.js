// The reference's "Environment variables" page (src/reference/pages/config/environment.js) in Japanese, keyed by its English.
export default {
    'Environment variables': '環境変数',
    'The environment variables crossbind reads, at build time and in the app.': 'crossbind がビルド時とアプリ内で読む環境変数。',
    'The environment variables crossbind and the apps it builds read.': 'crossbind と、crossbind がビルドするアプリが読む環境変数。',
    'Opens this page instead of `crossbind://app/`, in a debug build only; the Vite plugin sets it to the dev server.':
        'デバッグビルドでのみ、`crossbind://app/` の代わりにこのページを開きます。Vite プラグインは開発サーバーに設定します。',
    "In a debug build on an iPhone or iPad, the dev server's address and port, as `192.168.1.6:5173` or `[2001:db8::5]:5173`: the app listens on the device's `localhost` at the port of `CROSSBIND_APP_URL` and carries every connection there to it. `crossbind app dev -p ios -a device` sets it, and `CROSSBIND_APP_URL` to `http://localhost:<port>/`.":
        'iPhone や iPad のデバッグビルドでの、`192.168.1.6:5173` や `[2001:db8::5]:5173` のような開発サーバーのアドレスとポート：アプリはデバイスの `localhost` で `CROSSBIND_APP_URL` のポートで待ち受け、そこへのすべての接続を開発サーバーに中継します。`crossbind app dev -p ios -a device` がこれを設定し、`CROSSBIND_APP_URL` を `http://localhost:<port>/` に設定します。',
    "Writes the page's console and uncaught errors to the app's output; on during development. A Windows app has no console of its own, so it writes only to an output that is redirected, as a development session's is. With it, an app that cannot start says why in its output alone, without a message box.":
        'ページのコンソールと捕捉されないエラーをアプリの出力に書き出します。開発中は有効です。Windows アプリには独自のコンソールがないので、開発セッションのようにリダイレクトされた出力にだけ書き出します。これを有効にすると、起動できないアプリはメッセージボックスを出さず、出力にだけ理由を示します。',
    "An Android app takes them as its activity's string extras (`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`) and writes to logcat, under the tag `Crossbind`: the URL only on `localhost`, and the console only in a debuggable app.":
        'Android アプリは、これらをアクティビティの文字列のエクストラとして受け取り（`adb shell am start --es CROSSBIND_APP_CONSOLE 1 …`）、`Crossbind` タグで logcat に書き出します：URL は `localhost` の場合だけ、コンソールはデバッグ可能なアプリの場合だけです。',
};
