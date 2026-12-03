// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Japanese, keyed by its English.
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
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[ブラウザー](/guide/browser/)と[アプリ](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'ブラウザー',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) と Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) と Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`': '設定を包む：`crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) と、Expo の Web ビルド',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': '設定を包む：`crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'ブラウザー（Turbopack または webpack）',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'ツールが最初に `crossbind()` を使うときに、どのインテグレーションが応答するかが決まります：crossbind には Vite、Rollup、Webpack、Rsbuild、esbuild、Metro、Next.js のインテグレーションがあり、[ほかのツール](#own-plugin)は拡張機能を通して加わります。それぞれ、ツールが実行されるフォルダーからプロジェクトの `crossbind.config.js` か `crossbind.config.mjs` を読み込みます。バンドラーのないページは、代わりに CLI でビルドします：[バンドラーなし](/guide/browser/#no-bundler)を参照してください。',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'フレームワークのプラグインの隣に置きます。React、Vue、Svelte では、ほかに何も必要ありません。',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'コンパイラーが適用すると、`crossbind()` は、ヘッダーファイルと `.rs` ファイルをモジュールにするルールと、開発サーバーの COOP/COEP ヘッダー、そしてコンパイルしたモジュールを配信するミドルウェアを追加します。独自の `devServer` ブロックはそのまま残ります：crossbind のヘッダーはその `headers` に加わり、crossbind のミドルウェアは `setupMiddlewares` の前に入ります。',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.': 'Rspack は、Webpack 互換の API を通して同じプラグインを受け付けます。',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        '`tools.rspack` ではなく、Rsbuild 自身の `plugins` に入れます：そこから、Rsbuild の Rspack でページをビルドし、開発サーバーとプレビューサーバーに COOP/COEP を、開発サーバーにはコンパイルしたモジュールを配信するミドルウェアを与えます。',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        '素の Rollup や Rolldown のビルド向けです。Rollup には開発サーバーがありません：`rollup -c -w` はネイティブのファイルが変わると wasm を再ビルドしますが、ページを再読み込みするものはありません。',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'バンドルの段階で、`crossbind.js` と `crossbind.wasm` が出力ディレクトリに書き出されます。素の Rollup にはベースパスがないので、生成されたコードはそれらをサイトのルートから読み込みます。',
    'esbuild and Bun': 'esbuild と Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:': 'Bun は 1.2.22 から、`Bun.build` で同じプラグインを受け付けます：',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        '各ビルドは `crossbind.js` と `crossbind.wasm` を出力の隣に書き出し、ページはそれらを `publicPath` から、なければサイトのルートから読み込みます。esbuild 自身のサーバーはヘッダーを送らないので、マルチスレッドのページにはヘッダーを送るサーバーが必要です。',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro にはプラグインの一覧がないので、`crossbind()` が一番外側のラッパーとして設定を包みます。設定は React Native アプリのほかの部分と一緒に行います：[React Native](/guide/react-native/#metro) を、また Expo が作る Web ビルドについては [Expo](/guide/react-native/#expo) を参照してください。',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js にもプラグインの一覧がないので、Next 16 以降では、Turbopack でも webpack でも、`crossbind()` が設定を包みます。',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'C++ はブラウザーで動くので、クライアントコンポーネントから呼び出し、`initNative()` はエフェクトの中で呼び出します。`next build` はコンパイルしたモジュールを `/_next/static/crossbind/` に置き、`next dev` はページの要求に応じてそれを配信し、マルチスレッドのページはすべてのルートで COOP/COEP を受け取ります。Turbopack では、`next dev` が新しい `cargo:` のインポートやパッケージのヘッダーファイルを見つけるのは再起動の後です。',
    'Another bundler': 'ほかのバンドラー',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'crossbind が知らないツールは、`integration` を提供する拡張機能を通して加わります：その `claims` は、`crossbind()` のどの最初の使用がそのツールのものかを示し、その `plugin(api)` は、crossbind が渡す API からツールのプラグインを作ります。プラグインの一覧がないツールは、代わりに `wraps` と `wrap` を通して、設定を包む `crossbind(config)` を受け付けます。拡張機能のリファレンスの [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) に仕様があり、リポジトリの `extensions/rollup` がコピーするのに最も小さいものです。作ったものは `crossbind.config.js` の `extensions` に登録します。',
};
