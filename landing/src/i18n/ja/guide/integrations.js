// The Integrations page of the guide (src/guide/pages/integrations.js) in Japanese, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'crossbind と連携するバンドラー、モバイルとデスクトップのフレームワーク、実行環境、パッケージレジストリ。それぞれからセットアップを開けます。',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'プロジェクトのバンドラーから、ネイティブコードの取得元のレジストリまで、crossbind と連携するツール。',
    Bundlers: 'バンドラー',
    '[{name}]({href}): {summary}': '[{name}]({href})：{summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page': 'ネイティブのファイルを保存すると、wasm を再ビルドしてページを再読み込みします',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'plugins に crossbind() を追加すると、ローダーのルールと開発サーバーのヘッダーが加わります',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API": '同じ crossbind() を、Rspack の Webpack 互換 API で使います',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'Rsbuild の plugins に crossbind() を追加し、開発サーバーのミドルウェアとヘッダーも設定します',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': '通常の Rollup や Rolldown のビルドで crossbind() を使います',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'esbuild の plugins に crossbind() を追加します。グルーコードはビルドの横に書き出されます',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'Bun.build の plugins で同じ crossbind() を使います',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        '設定を crossbind(nextConfig) で包みます。Turbopack でも webpack でも動きます',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Metro のバンドル時に、ヘッダーファイル、`.i`、`.rs` のインポートをモジュールに変換します',
    'No bundler': 'バンドラーなし',
    'The CLI builds a loader and its wasm for a classic script tag': 'CLI が、従来の script タグ向けにローダーとその wasm をビルドします',
    'Mobile and desktop': 'モバイルとデスクトップ',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'C++ が iOS と Android でネイティブコードとして動き、JSI 経由で呼び出されます',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        '同じパッケージと config plugin を開発ビルドで使います。Expo Go では C++ を読み込めないためです',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': 'メインプロセスが C++ を Node-API アドオンとして読み込みます',
    Runtimes: '実行環境',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly、またはネイティブのメモリとシステムへのアクセス用の Node-API アドオン',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker がローダーとその wasm をインポートし、Wrangler が両方をバンドルします',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'WASI コマンドとしてビルドした C と C++ を実行し、WASI HTTP コンポーネントを提供します',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': '`spin up` で同じ WASI HTTP コンポーネントを提供します',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': '`wash dev` で同じ WASI HTTP コンポーネントを提供します',
    'Package registries': 'パッケージレジストリ',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'ビルド済みライブラリ：固定したアップストリームのソースからビルドした、{count} 個の C と C++ のライブラリ',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`': '`cargo({ … })` で宣言し、`cargo:` でインポートするクレート',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        '`conan({ … })` で宣言し、ターゲットごとにソースからビルドするパッケージ',
    'Coding agents': 'コーディングエージェント',
    'crossbind skill': 'crossbind のスキル',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        '適しているかの確認、インテグレーションの選択、ビルドの検証をコーディングエージェントに教えます',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'ここにプラグインのないバンドラーでもビルドを動かせます。プラグインが呼び出す関数は[ほかのバンドラー](/reference/extension-options/tools/#own-plugin)に載っています。そのほかのことは [Discussions](https://github.com/crossbind/crossbind/discussions) で質問してください。',
    Integrations: 'インテグレーション',
};
