// The webpack extension's page, its README (extensions/webpack/README.md), in Japanese, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        'webpack と Rspack のプラグインリストに入れる `crossbind()`。必要なローダーと開発サーバーの部分も含みます。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'このプラグインは、ヘッダーファイルと `.rs` ファイルのルールを追加し、開発サーバーに、ページを分離するヘッダーと、起動コードが要求するグルーコードを public path の下でリンクして提供するミドルウェアを加えます。本番ビルドは、`crossbind.js` と `crossbind.wasm` を webpack の出力の横、または `crossbind.config.js` が指定する場所に置きます。',
    Replace: '置き換え',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `webpack` という名前の拡張機能が、これを置き換えます。',
};
