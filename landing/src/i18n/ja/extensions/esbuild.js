// The esbuild extension's page, its README (extensions/esbuild/README.md), in Japanese, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": 'esbuild と Bun のプラグインリストに入れる `crossbind()`。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'このプラグインは、ヘッダーファイルと `.rs` のインポートをモジュールに、`cargo:` のインポートや依存パッケージのヘッダーをそのファイルに変換します。ビルドのたびに `crossbind.js` と `crossbind.wasm` を、ビルドの出力の横、または `crossbind.config.js` が指定する場所に置き、ページはそれらを `publicPath`、またはルートから読み込みます。esbuild 自身のサーバーはヘッダーを送らないため、マルチスレッドのページには、ページを分離するサーバーが必要です。',
    Replace: '置き換え',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `esbuild` という名前の拡張機能が、これを置き換えます。',
};
