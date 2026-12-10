// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Japanese, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild と Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'esbuild の JS API や Bun.build のビルドスクリプトに crossbind を追加します：plugins に crossbind() を入れると、グルーコードが出力の隣に書き出されます。',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'esbuild の JS API と `Bun.build` は、plugins に `crossbind()` を受け付けます。ヘッダーファイルと `.rs` のインポートはモジュールになり、`cargo:` のインポートや依存関係のヘッダーファイルはそのファイルに解決され、各ビルドは出力の隣に `crossbind.js` と `crossbind.wasm` を書き出します。',
    'Set up': 'セットアップ',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 以降は、`bundle: true` を指定した JS API（`esbuild.build`、`esbuild.context`）で受け付けます。コマンドラインだけではプラグインを使えません：',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 以降は `Bun.build` で：',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'ページはグルーコードを、ビルドの `publicPath` かサイトのルートから読み込みます：`outdir` をサブフォルダーから配信する場合は `publicPath` を設定してください。プロジェクトのそれ以外の部分は、どのバンドラーでも同じです：[ブラウザー](/guide/browser/#setup)。',
    "As an app's page": 'アプリのページとして',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "どのスクリプトがページをビルドするかを crossbind に示す設定ファイルはないので、`app({ build: ['node', 'build.mjs'] })` や `['bun', 'build.bun.mjs']` のように `crossbind.config.js` で指定します（[アプリ](/guide/apps/)）。スクリプトは `CROSSBIND_APP_PLATFORM` にアプリのプラットフォームが入った状態で実行され、`crossbind()` はアプリのホストをビルドし、ビルドがページを書き出すと、ビルドの `outdir` の隣でページをアプリに入れます。`crossbind app dev` は編集のたびにスクリプトを実行し直し、ページを自ら配信します：[ツール](/reference/cli/app/#tool)。",
    Threads: 'スレッド',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        'esbuild の `serve` は独自のヘッダーを送らないので、マルチスレッドのページには、開発時には別のサーバー（`serve.json` を置いた `serve` のように、2 つのヘッダーを送る任意の静的サーバー）が、本番環境ではホスティングするサーバーのヘッダーが必要です：[スレッドとワーカー](/guide/threads/#coop-coep)。',
    'Check it': '確認する',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'ビルドが 0 で終了し、`dist/` にバンドル、`crossbind.js`、`crossbind.wasm` があります。',
    "Served with the page's `index.html`, the C++ call returns.": 'ページの `index.html` と一緒に配信すると、C++ の呼び出しが値を返します。',
    Pitfalls: '注意点',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**バンドルしない。** `bundle: false` では、esbuild はヘッダーファイルのインポートをそのまま残し、ブラウザーはヘッダーファイルを読み込めません。',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**1.2.22 より前の Bun。** プラグインは、Bun が 1.2.22 で追加した `onEnd` でリンクします。それより古い Bun ではビルドが停止します。',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**監視モード。** `context.watch()` は、C++ を編集すると再ビルドして再リンクします。新しい wasm を使うにはページを再読み込みしてください。',
};
