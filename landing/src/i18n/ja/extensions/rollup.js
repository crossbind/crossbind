// The rollup extension's page, its README (extensions/rollup/README.md), in Japanese, keyed by its English.
export default {
    rollup: 'rollup',
    "`crossbind()` in Rollup's plugin list, and Rolldown's.": 'Rollup と Rolldown のプラグインリストに入れる `crossbind()`。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "A module that imports a header gets the header's bindings, and the build puts `crossbind.js` and `crossbind.wasm`, which the page's boot code loads, beside its output. Watch mode builds again after the native code changes.":
        'ヘッダーファイルをインポートするモジュールは、そのヘッダーファイルのバインディングを受け取り、ビルドは、ページの起動コードが読み込む `crossbind.js` と `crossbind.wasm` を出力の横に置きます。ウォッチモードでは、ネイティブコードが変わるとビルドし直します。',
    Replace: '置き換え',
    'An extension named `rollup` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `rollup` という名前の拡張機能が、これを置き換えます。',
};
