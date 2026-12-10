// The guide's "Browser" page (src/guide/pages/browser.js) in Japanese, keyed by its English.
export default {
    Browser: 'ブラウザー',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'ブラウザーでの WebAssembly：セットアップ、バンドラーなしのページ、ワーカー、本番環境でのホスティング。',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'ブラウザーでは、C++ は JavaScript ローダーの背後で WebAssembly として動きます。[バンドラープラグイン](/reference/extension-options/tools/)が、インポートした各ヘッダーファイルをモジュールに変え、wasm をバンドルに同梱します。バンドラーがない場合は、CLI が `<script>` タグ向けに両方をビルドします。',
    Setup: 'セットアップ',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'ブラウザーのプロジェクトには、バンドラー用のプラグイン、ルートの `crossbind.config.js`、アプリのコードからインポートするヘッダーファイルが必要です。プロジェクトの作成ツールは、Vite 上の React、Vue、Svelte、Rspack 上の React、またはバンドラーなしのページ向けに、この 3 つすべてを用意します：',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        '既存のアプリでは、バンドラーに `crossbind()` を追加し（[バンドラープラグイン](/reference/extension-options/tools/)）、次の設定を加えます：',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'C++ は `src/native` に置きます。ヘッダーファイルをインポートし、`initNative()` を 1 回呼び出します：',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'モジュールが既定で Web Worker の中で動くので、呼び出しは Promise を返します。[ワーカーとストレージ](#runtime)を参照してください。',
    'No bundler': 'バンドラーなし',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        '静的なページは CLI でビルドし、結果を `<script>` タグで読み込みます。`paths.output` を配信するフォルダーに向け、ブラウザー向けにビルドします：',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'これで `dist/my-app-wasm-wasm32-st-release.browser.js` とその `.wasm` が書き出されます。スクリプトは従来の `<script>` タグで読み込みます。これはグローバルの `initNative` を定義します。`path` は、ページからの相対パスでファイルの場所を示します。',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'バンドラーなしでは、ビルドは `src/native` のすべての `.h` ファイルをバインドし、ライブラリは独自のヘッダーファイルを通してページに届きます。開発サーバーも、保存時の再ビルドもありません。',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        '`npx serve` のように、どの静的サーバーでもページを表示できます。`dist` フォルダーごとデプロイしてください。ページはそこからファイルを読み込みます。マルチスレッドビルド（`-r mt`）には[分離用のヘッダー](/guide/threads/#coop-coep)も必要で、`serve` は起動したフォルダーにある `serve.json` からそれを読み込みます。',
    'Workers and storage': 'ワーカーとストレージ',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "ブラウザーでは、`initNative()` がモジュールを Web Worker の中で開始します。ページが C++ でブロックされることはなく、すべての呼び出しが、オブジェクトの生成も含めて（`await new X()`）、Promise を返します。生成される型も同じになるように、`crossbind.config.js` で `dts: 'promise'` を設定してください。",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'モジュールをページスレッドに置くには `useWorker: false` を渡します。そこでは呼び出しが値を直接返し、時間のかかる呼び出しはページをブロックします：',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "`/opfs/<app>/` 以下のファイルは再読み込みしても残ります。OPFS にはワーカーが必要で、既定で有効なのは `mt` のビルドだけです。`/memfs/<app>/` 以下のファイルはセッションの間だけ残ります。詳しくは[ファイル](/guide/files/)を参照してください。`useWorker` と `runtime: 'mt'` は独立した選択です（[スレッドとワーカー](/guide/threads/)）。",
    Development: '開発',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        '最初の開発サーバーの起動では Docker（または[リモートランナー](/guide/remote-builds/)）でコンパイルするので、しばらく時間がかかります。以降の起動では `.crossbind/` のキャッシュを再利用します。開発サーバーはデバッグビルドを、本番用のビルドはリリースビルドを作ります。',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        '`src/native` のヘッダーファイル、C++ のソース、`.rs` ファイルを保存すると、再ビルドしてページを再読み込みします。Vite と webpack の開発サーバー、および `vite preview` は COOP/COEP ヘッダーを送るので、マルチスレッドのビルドもローカルで動きます。',
    'Production build': '本番用のビルド',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        '本番用のビルド（`vite build`、`rspack build`、webpack）は、`crossbind.js`、`crossbind.wasm`、そして[データファイル](/guide/data-files/)がある場合は `crossbind.data.txt` を出力フォルダーに書き出します。これらをバンドルとともにデプロイしてください。Vite の `base` や webpack の `output.publicPath` から読み込まれるので、サブパスにあるアプリでも見つけられます。',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "シングルスレッドのビルドに特別なヘッダーは不要です。`runtime: 'mt'` のビルドには `SharedArrayBuffer` が必要で、ブラウザーはそれをクロスオリジン分離されたページでしか有効にしないので、本番環境のサーバーは次のヘッダーを送る必要があります：",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'これがないとモジュールは起動に失敗します。デプロイしたページのコンソールで、`crossOriginIsolated` が `true` でなければなりません。各サーバーでの送り方は[スレッドとワーカー](/guide/threads/#coop-coep)にあります。GitHub Pages は送れないので、マルチスレッドのビルドはそこでは動きません。',
    Limits: '制限',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** にはリポジトリ内の例もテストもなく、webpack のプラグインは Turbopack では動きません。',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**開発時の COEP。** 開発サーバーは、シングルスレッドを含むすべてのビルドで `Cross-Origin-Embedder-Policy: require-corp` を送るので、`Cross-Origin-Resource-Policy` ヘッダーのないクロスオリジンの画像やスクリプトは、本番環境では読み込めても、開発時には読み込みに失敗します。',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**ページのコードへの同期的なコールバック**はワーカーを越えられません。Promise の往復として設計するか、`useWorker: false` を設定してください。',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        '完全なアプリ（それぞれプロジェクト作成ツールのテンプレートでもあります）：[web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite)、[web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)、[web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)、[web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack)、[web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla)。',
};
