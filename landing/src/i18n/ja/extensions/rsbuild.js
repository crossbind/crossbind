// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Japanese, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": 'Rsbuild のプラグインリストに入れる `crossbind()`。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild は Rspack でビルドし、その上で crossbind の webpack 拡張機能がページをビルドします。ヘッダーファイルと `.rs` ファイルのルールを追加し、`crossbind.js` と `crossbind.wasm` を本番ビルドの横に置きます。Rsbuild の開発サーバーとプレビューサーバーはページを分離するヘッダーを送り、開発サーバーには、起動コードが要求するグルーコードをリンクして提供し、ネイティブのソースが変わるとページを再読み込みするミドルウェアが加わります。',
    Replace: '置き換え',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `rsbuild` という名前の拡張機能が、これを置き換えます。',
};
