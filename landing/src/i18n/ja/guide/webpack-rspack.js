// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Japanese, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack と Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Webpack や Rspack のプロジェクトに crossbind を追加します：plugins に crossbind() を入れると、ローダーのルールと、開発サーバーのヘッダーとミドルウェアが加わります。',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack と Rspack は、plugins に同じ `crossbind()` を受け付けます：どちらもまずプラグインの `apply(compiler)` を呼び出し、crossbind の webpack インテグレーションはどちらにも応えます。ヘッダーファイルと `.rs` ファイルをモジュールにし、コンパイルしたモジュールを開発サーバーから分離用のヘッダーとともに配信し、ビルドの隣に書き出します。',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'webpack と Rspack の両方に設定がある場合は、`page` に使いたいツールを設定します。`rspack` を選ぶときは Rspack の設定を含めてください。',
    'Set up': 'セットアップ',
    'Add `crossbind()` to the plugins. In Rspack:': 'plugins に `crossbind()` を追加します。Rspack では：',
    'In Webpack, the same:': 'Webpack でも同じです：',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'プロジェクトのそれ以外の部分（`crossbind.config.js`、`src/native` の C++、ページがインポートするヘッダーファイル）は、どのバンドラーでも同じです：[ブラウザー](/guide/browser/#setup)を参照してください。',
    'What crossbind() adds': 'crossbind() が追加するもの',
    'As the compiler applies it, `crossbind()` adds:': 'コンパイラーが適用すると、`crossbind()` は次のものを追加します：',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'ヘッダーファイルと `.rs` ファイルをモジュールにするローダーのルール。`cargo:` のクレートのインポート、`conan:` のヘッダーファイルのインポート、Rust パッケージの素のインポートも解決します。',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        '開発サーバーの分離用のヘッダーと、独自のミドルウェアより前に置かれる、`/crossbind.js`、`/crossbind.wasm`、`/crossbind.data.txt` をリンクして配信するミドルウェア。`nativeDir` の下が変わるとページを再読み込みします。',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'ランタイムは、webpack が解決した `output.publicPath`（`auto` を含む）から読み込まれるので、`/app/` から配信するアプリはそこでランタイムを見つけます。本番環境のビルドは、webpack の出力の隣に `crossbind.js`、`crossbind.wasm`、そして[データファイル](/guide/data-files/)がある場合は `crossbind.data.txt` を書き出します。',
    'Your own devServer': '独自の devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        '独自の `devServer` ブロックはそのまま残ります：crossbind は独自のヘッダーに自身のヘッダーを加え、`setupMiddlewares` が与えるミドルウェアより前に自身のミドルウェアを置きます。',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        '`Cross-Origin-Opener-Policy` や `Cross-Origin-Embedder-Policy` という名前の独自のヘッダーは crossbind のものに置き換わり、マルチスレッドのビルドではそれらが `same-origin` と `require-corp` である必要があります。本番環境では、ホスティングするサーバーが送ります：[スレッドとワーカー](/guide/threads/#coop-coep)。',
    'Check it': '確認する',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        '開発サーバーが起動し、`/crossbind.js` や `/crossbind.wasm` の 404 なしでページが読み込まれます。',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        '`src/native` の下の `.cpp` や `.h` ファイルを保存すると、再ビルドしてページを再読み込みします。',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        '本番環境のビルドが、`crossbind.js` と `crossbind.wasm`、データファイルを事前に読み込む場合は `crossbind.data.txt` を含む `dist/` を書き出します。',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        '`await initNative()` の後に C++ の呼び出しが値を返し、マルチスレッドのページでは `crossOriginIsolated === true` になります。',
    Pitfalls: '注意点',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**ヘッダーファイル用の独自のルール。** `crossbind()` が `.h` ファイルのルールを追加します。別のルールがあると、C を解析できない Babel や SWC にそれが渡されてしまいます。',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**別の分離用ヘッダー。** `devServer.headers` に `same-origin` と `require-corp` 以外の値があると、マルチスレッドのビルドは停止します。',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js。** プラグインではなく、`crossbind(nextConfig)` で設定を包みます：[Next.js](/guide/nextjs/) を参照してください。',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        '完全なプロジェクト：[web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack)。',
};
