// The guide's "Metro" page (src/guide/pages/metro.js) in Japanese, keyed by its English.
export default {
    Metro: 'Metro',
    "crossbind() around Metro's config, for React Native and Expo apps and Expo's web build: your own config, other wrappers, workspaces and the web.":
        'React Native と Expo のアプリ、そして Expo の Web ビルドのために、Metro の設定を包む crossbind()：独自の設定、ほかのラッパー、ワークスペース、Web。',
    "Metro bundles a React Native app's JavaScript, and an Expo app's web build. It has no plugin list, so `crossbind()` wraps its config: as Metro bundles, header, `.i` and `.rs` imports become modules, and the C++ bridge of each header is written.":
        'Metro は React Native アプリの JavaScript と、Expo アプリの Web ビルドをバンドルします。Metro にはプラグインの一覧がないので、`crossbind()` がその設定を包みます：Metro がバンドルする間に、ヘッダーファイル、`.i`、`.rs` のインポートがモジュールになり、各ヘッダーファイルの C++ のブリッジが書き出されます。',
    'Set up': 'セットアップ',
    "An Expo app starts from `expo/metro-config` instead, never from `@react-native/metro-config`. The rest of the app's setup, its packages, `crossbind.config.mjs` and native builds, is in [React Native](/guide/react-native/#setup).":
        'Expo のアプリは、`@react-native/metro-config` ではなく `expo/metro-config` から始めます。アプリのセットアップの残り（パッケージ、`crossbind.config.mjs`、ネイティブビルド）は [React Native](/guide/react-native/#setup) にあります。',
    'Your own config and other wrappers': '独自の設定とほかのラッパー',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for but another wrapper cannot read as a config. So it wraps the rest: a config of your own merges inside it, and a wrapper that adds to the config, as one for styles does, goes inside it too, as `crossbind(withOther(getDefaultConfig(__dirname)))`.':
        '`crossbind(config)` は設定の Promise を Metro に渡します。Metro と Expo はそれを待ちますが、ほかのラッパーはそれを設定として読めません。そのため、crossbind がほかのすべてを包みます：独自の設定はその内側でマージし、スタイル用のラッパーのように設定に追加するラッパーも、`crossbind(withOther(getDefaultConfig(__dirname)))` のようにその内側に置きます。',
    "In a workspace, Metro needs the repository's root in `watchFolders`, or it cannot resolve the workspace packages the app depends on:":
        'ワークスペースでは、Metro の `watchFolders` にリポジトリのルートが必要です。そうしないと、アプリが依存するワークスペースのパッケージを解決できません：',
    "Set `server.enhanceMiddleware` on the config `crossbind()` wraps, which chains it: one set after `crossbind()` replaces the middleware that serves the wasm, and the web build's requests for it answer 404 though the app runs.":
        '`server.enhanceMiddleware` は `crossbind()` が包む設定に設定してください。そうすれば crossbind がそれをチェーンします。`crossbind()` の後で設定すると、wasm を配信するミドルウェアが置き換えられ、アプリは動いても、Web ビルドの wasm へのリクエストは 404 になります。',
    "Expo's web build": 'Expo の Web ビルド',
    "The web bundle loads the browser build a Vite or webpack build makes: wasm32, single-threaded unless `crossbind.config.js` or one of its dependencies sets `target.runtime: 'mt'`. Expo's own commands build it, in an app with `react-native-web`, which Expo's web needs; crossbind adds no step. A multithreaded build needs the isolation headers, which `expo start --web` sends itself, on every response, and the production host must send too. They reach the whole app, which is why the web build stays single-threaded unless asked: [Threads and workers](/guide/threads/#coop-coep).":
        "Web のバンドルは、Vite や webpack のビルドが作るのと同じブラウザー向けのビルドを読み込みます：wasm32 で、`crossbind.config.js` かその依存関係のいずれかが `target.runtime: 'mt'` を設定しない限りシングルスレッドです。Expo の Web に必要な `react-native-web` を入れたアプリでは、Expo 自身のコマンドがそれをビルドし、crossbind が手順を追加することはありません。マルチスレッドのビルドには分離用のヘッダーが必要で、`expo start --web` はすべてのレスポンスでそれを自ら送り、本番環境のサーバーも送る必要があります。このヘッダーはアプリ全体に影響するので、Web ビルドは求められない限りシングルスレッドのままです：[スレッドとワーカー](/guide/threads/#coop-coep)。",
    'Before it hands Metro the config, `crossbind(config)` stages the Conan packages and builds the cargo dependencies the web build needs: Metro resolves a `conan:` import against the files it found as it started, so the staging cannot wait for the first page.':
        '`crossbind(config)` は、Metro に設定を渡す前に、Web ビルドに必要な Conan のパッケージを配置し、cargo の依存関係をビルドします：Metro は `conan:` のインポートを起動時に見つけたファイルに対して解決するので、配置を最初のページまで待つことはできません。',
    '`npx expo start --web` builds the wasm, a debug build, when the page first asks for `crossbind.js`, and serves `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. The build runs inside the dev server, so a cold one holds up every client of that server until it ends. Metro does not watch the C++ sources: after an edit, reload the page, and its request for `crossbind.js` builds again what changed.':
        '`npx expo start --web` は、ページが初めて `crossbind.js` を要求したときに wasm をデバッグビルドでビルドし、`crossbind.js`、`crossbind.wasm`、`crossbind.data.txt` を配信します。ビルドは開発サーバーの中で実行されるので、キャッシュのない最初のビルドが終わるまで、そのサーバーのすべてのクライアントが待たされます。Metro は C++ のソースを監視しません：編集後にページを再読み込みすると、その `crossbind.js` へのリクエストで、変更された部分が再びビルドされます。',
    "`npx expo export -p web` writes the files Metro's serializer hands it; once every module has transformed, crossbind links the release wasm there and adds `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. With `web.output: 'server'` they land among the client's files, in `dist/client`.":
        "`npx expo export -p web` は Metro のシリアライザーが渡すファイルを書き出します。すべてのモジュールの変換が終わると、crossbind はそこにリリース用の wasm をリンクし、`crossbind.js`、`crossbind.wasm`、`crossbind.data.txt` を追加します。`web.output: 'server'` では、それらはクライアントのファイルとともに `dist/client` に置かれます。",
    '`experiments.baseUrl` holds: the bundle asks for the files under it.':
        '`experiments.baseUrl` も有効です：バンドルはその下のファイルを要求します。',
    Pitfalls: '注意点',
    '**An export from a warm cache.** Give `expo export` the `--clear` flag: it runs again the `.h` transforms that write the bridges, which a warm Metro cache skips.':
        '**キャッシュが残った状態でのエクスポート。** `expo export` には `--clear` フラグを付けてください：Metro のキャッシュが残っているとスキップされる、ブリッジを書き出す `.h` の変換が再び実行されます。',
    '**A binding missing on the web.** A web binding that is `undefined` after `.crossbind` was deleted comes from a warm Metro cache, which skipped the transforms that write the bridges, so the wasm linked without them: start again with `expo start --web --clear`. The bridges are shared with the native builds, so a header whose declarations differ on Android needs the same restart after an Android build.':
        '**Web でバインディングがない。** `.crossbind` を削除した後に Web のバインディングが `undefined` になるのは、Metro のキャッシュが残っていて、ブリッジを書き出す変換がスキップされ、wasm がブリッジなしでリンクされたためです：`expo start --web --clear` で起動し直してください。ブリッジはネイティブのビルドと共有されるので、Android で宣言が異なるヘッダーファイルも、Android のビルドの後に同じように再起動が必要です。',
    "**A Conan package missing on the web.** `'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` means the app lacks `react-native-web`: the config stages the web build's packages only in an app that has it. Install it, then start Metro again.":
        "**Web で Conan のパッケージがない。** `'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` は、アプリに `react-native-web` がないことを意味します：設定は、それがあるアプリでだけ Web ビルドのパッケージを配置します。インストールしてから、Metro を起動し直してください。",
};
