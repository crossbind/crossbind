// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Japanese, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Rsbuild のプロジェクトに crossbind を追加します：Rsbuild の plugins に crossbind() を入れ、Rsbuild の Rspack でビルドし、開発サーバーとプレビューサーバーのヘッダーも扱います。',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        'Rsbuild の plugins に入れた `crossbind()` は、各 Web 環境で Rsbuild の Rspack を使ってページをビルドし、Rsbuild の開発サーバーとプレビューサーバーにページが必要とするものを与えます。Rsbuild 2 と、そのどのフレームワークプラグインでも使えます。',
    'Set up': 'セットアップ',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        '`tools.rspack` ではなく、Rsbuild 自身の `plugins` に入れます。Rsbuild を使わない Rspack では Webpack と同じように使います：[Webpack と Rspack](/guide/webpack-rspack/) を参照してください。プロジェクトのそれ以外の部分は、どのバンドラーでも同じです：[ブラウザー](/guide/browser/#setup)。',
    'What crossbind() adds': 'crossbind() が追加するもの',
    'Header and `.rs` imports become modules in every web environment.':
        'ヘッダーファイルと `.rs` のインポートは、すべての Web 環境でモジュールになります。',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` は `crossbind.js` と `crossbind.wasm` をビルドの隣に置きます。',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` はグルーコードを配信し、C++ を変更すると再リンクしてページを再読み込みし、分離用のヘッダーを送ります。`rsbuild preview` もヘッダーを送ります。本番環境では、ホスティングするサーバーが送ります：[スレッドとワーカー](/guide/threads/#coop-coep)。',
    'Check it': '確認する',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`：`/crossbind.js` や `/crossbind.wasm` の 404 なしで、ページの C++ の呼び出しが値を返します。',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`：`dist/` に `crossbind.js` と `crossbind.wasm` があります。',
    '`npx rsbuild preview`: the same page works from the build.': '`npx rsbuild preview`：ビルドから同じページが動作します。',
    Pitfalls: '注意点',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Rspack のツール設定にあるプラグイン。** `tools.rspack.plugins` に入れると、Webpack のインテグレーションとしてビルドはされますが、Rsbuild のサーバーにはグルーコードのミドルウェアもヘッダーも加わりません：`plugins` に入れてください。',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**サーバーの環境。** crossbind は Web 環境にだけ追加します：C++ はブラウザーで動きます。',
};
