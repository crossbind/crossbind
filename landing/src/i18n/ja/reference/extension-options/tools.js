// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Japanese, keyed by its English.
export default {
    'Bundler plugins': 'バンドラープラグイン',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'すべてのツールに 1 つのプラグイン crossbind()：Vite、Webpack、Rspack、Rsbuild、Rollup、esbuild、Bun のプラグインの一覧に入れる方法、Metro と Next.js の設定を包む方法、そしてほかのツールが加わる方法。',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        '1 つのプラグインがすべてのツールに対応します：`crossbind()`。インポートした各ヘッダーファイルと `.rs` ファイルを JavaScript のモジュールにします。Web 向けには、開発中に wasm をコンパイルし、バンドルとともに出力もします。React Native のアプリでは、アプリの Xcode と Gradle のビルドがネイティブコードをコンパイルします。',
    'What each tool takes': '各ツールに必要なもの',
    Tool: 'ツール',
    'Where `crossbind()` goes': '`crossbind()` を入れる場所',
    'Builds for': 'ビルド対象',
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'ブラウザー、アプリ',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup と Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild と Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'ブラウザー、`app({ build })` によるアプリ',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '設定を包む：`crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) と、Expo の Web ビルド',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': '設定を包む：`crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export': 'ブラウザー（Turbopack または webpack）、静的エクスポートからのアプリ',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'ツールが最初に `crossbind()` を使うときに、どのインテグレーションが応答するかが決まります：crossbind には Vite、Rollup、Webpack、Rsbuild、esbuild、Metro、Next.js のインテグレーションがあり、[ほかのツール](#own-plugin)は拡張機能を通して加わります。それぞれ、ツールが実行されるフォルダーからプロジェクトの `crossbind.config.js` か `crossbind.config.mjs` を読み込み、ガイドの各ツールのページでそのセットアップを説明しています。ページは[ブラウザー](/guide/browser/)向けにビルドされ、`crossbind app` がツールを実行するときは[アプリ](/guide/apps/)向けにもビルドされます（[ツール](/reference/cli/app/#tool)）。バンドラーのないページは、代わりに CLI でビルドします：[バンドラーなし](/guide/browser/#no-bundler)を参照してください。',
    'Another bundler': 'ほかのバンドラー',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind が知らないツールは、`integration` を提供する拡張機能を通して加わります：その `claims` は、`crossbind()` のどの最初の使用がそのツールのものかを示し、その `plugin(api)` は、crossbind が渡す api からツールのプラグインを作ります。プラグインの一覧がないツールは、代わりに `wraps` と `wrap` を通して、設定を包む `crossbind(config)` を受け付けます。拡張機能のリファレンスの[インテグレーション](/reference/extension-api/languages/#integrations)に契約が記載されており、リポジトリの `extensions/rollup` がコピーするのに最も小さいものです。作ったものは `crossbind.config.js` の `extensions` に登録します。',
    Browser: 'ブラウザー',
};
