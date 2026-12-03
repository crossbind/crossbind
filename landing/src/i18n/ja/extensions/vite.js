// The vite extension's page, its README (extensions/vite/README.md), in Japanese, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        'Vite のプラグインリストに入れる `crossbind()`。Web ビルドのページ、アプリのページ、プレビューのページに使います。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "ページは、`import { initNative, Native } from './native/native.h'` のように、ヘッダーファイルをモジュールとしてインポートします。`vite` はページの起動コードが要求するグルーコードを提供し、ネイティブコードが変わるとリンクし直します。`vite build` は `crossbind.js` と `crossbind.wasm` をページの横に置きます。",
    Builds: 'ビルド',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Web ビルド：ブラウザー向けの wasm で、`crossbind.config.js` が求める場合はマルチスレッドになります。開発サーバーと `vite preview` は、ページを分離するヘッダーを付けて提供します。',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'アプリのビルド：`crossbind app build` と `crossbind app dev` が Vite を実行するときのビルドです。アプリのホストと、アプリを開き、ネイティブの変更後に開き直すセッションを扱います。',
    'A preview, which `crossbind app preview` runs.': 'プレビュー：`crossbind app preview` が実行します。',
    Replace: '置き換え',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `vite` という名前の拡張機能が、これを置き換えます。',
};
