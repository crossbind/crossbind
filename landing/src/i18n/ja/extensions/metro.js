// The metro extension's page, its README (extensions/metro/README.md), in Japanese, keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        'React Native と Expo のアプリ、そして Expo の Web のために、Metro の設定を包む `crossbind(config)`。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` は設定の Promise を Metro に渡し、Metro と Expo はそれを待ちます。そのため、ほかのラッパーを外側から包みます。スタイル用のラッパーのように設定に追加するラッパーは、その内側に置きます。',
    "Expo's web": 'Expo の Web',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` と `expo export --platform web` はそのまま動きます。`react-native-web` を使うアプリでは、Metro が起動する前に設定が Web ビルドの依存関係を準備し、開発サーバーはページが要求するグルーコードを提供し、エクスポートでは `crossbind.js` と `crossbind.wasm` がページの横に置かれます。',
    Replace: '置き換え',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `metro` という名前の拡張機能が、これを置き換えます。',
};
