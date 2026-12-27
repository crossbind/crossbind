// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Japanese, keyed by its English.
export default {
    'Threads and workers': 'スレッドとワーカー',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st と mt、useWorker、そして本番環境で必要な COOP/COEP ヘッダー。',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "2 つの独立したスイッチがあります：`threading: 'st' | 'mt'` は wasm モジュール内のスレッドについてのビルド時の選択で、`useWorker` はモジュールが動く JavaScript のスレッドについての実行時の選択です。どちらか一方だけ、両方、どちらも使わない、のいずれも選べます。",
    'The two axes': '2 つの軸',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`（ブラウザーでの既定）',
    'wasm in one Web Worker, main thread stays free': 'wasm は 1 つの Web Worker で動き、メインスレッドは空いたまま',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm はワーカーで動き、pthread はそこから開始：COOP/COEP が必要。OPFS は既定で有効',
    'wasm on the main thread, synchronous calls': 'wasm はメインスレッドで動き、呼び出しは同期的',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'メインスレッドで `SharedArrayBuffer` を通した pthread：COOP/COEP が必要',
    'You want': '目的',
    Pick: '選択',
    'The quickest path to C++ in the browser': 'ブラウザーで C++ を使う最短の方法',
    '`st`, the defaults': '`st`、既定の設定',
    'Synchronous calls from the page': 'ページからの同期的な呼び出し',
    'Persistent storage in the browser (OPFS)': 'ブラウザーでの永続的なストレージ（OPFS）',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`、または [`-sJSPI`](/reference/bindings/cpp/#jspi) を付けた `st`（既定のワーカーで）',
    'CPU-bound parallelism (image, geo, crypto)': 'CPU 負荷の高い並列処理（画像、地理空間、暗号）',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': '`st` のみ、ワーカーなし',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': '常に `mt`。ホストの設定は不要',
    'Turning on multithreading': 'マルチスレッドを有効にする',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        '依存関係のどれかが `mt` なら、プロジェクトも `mt` になります：マルチスレッドのライブラリはシングルスレッドでは使えません。',
    'The COOP/COEP requirement': 'COOP/COEP の要件',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'マルチスレッドの wasm には `SharedArrayBuffer` が必要ですが、ブラウザーはこれをクロスオリジン分離の下でしか使えないようにしています。ホストは 2 つのレスポンスヘッダーを送る必要があります：',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'これらがないと `SharedArrayBuffer` は未定義になり、初期化は何も表示せずに失敗します。デプロイしたページのコンソールで確認してください：',
    Host: 'ホスト',
    'Where the headers go': 'ヘッダーの設定場所',
    'Vite dev server and preview': 'Vite の開発サーバーとプレビュー',
    'sent by `crossbind()`': '`crossbind()` が送ります',
    'Webpack and Rspack dev servers': 'Webpack と Rspack の開発サーバー',
    'Rsbuild dev server and preview': 'Rsbuild の開発サーバーとプレビュー',
    '`next dev` and `next start`': '`next dev` と `next start`',
    'sent by `crossbind(nextConfig)`': '`crossbind(nextConfig)` が送ります',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': '`vercel.json` の `headers` 配列',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': '`_headers` ファイル',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` と、COEP の同様の行',
    'Express or your own server': 'Express や独自のサーバー',
    'middleware that sets both on every response': 'すべてのレスポンスに両方を設定するミドルウェア',
    '`serve`, for a static page': '`serve`（静的なページ向け）',
    'a `serve.json` in the folder it starts in': '起動したフォルダーにある `serve.json`',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'レスポンスヘッダーポリシー',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there': 'なし：独自のヘッダーを送らないので、`mt` ビルドは動きません',
    'require-corp blocks third-party assets': 'require-corp はサードパーティのアセットをブロックする',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'クロスオリジンの画像、フォント、スクリプトは、`Cross-Origin-Resource-Policy: cross-origin` を送らない限り読み込まれなくなります。CORS に応答するサーバーから `crossorigin` 属性を付けて読み込むか、`Cross-Origin-Embedder-Policy: credentialless` に切り替えるか、自分のオリジン経由でプロキシしてください。',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'ヘッダーはページ全体に影響し、`Cross-Origin-Opener-Policy: same-origin` は、ページとそれが開く別のオリジンのポップアップとのつながりも断ち切ります。ポップアップでのサインインは、このつながりを使います。',
    'What changes with useWorker': 'useWorker で変わること',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'モジュールは専用の Web Worker で動き、ページはプロキシを通してモジュールとやり取りします：API は同じですが、すべての呼び出しが Promise を返します。すべてのブラウザーで既定で有効です。モジュールをページのスレッドに置くには `useWorker: false` を渡します。変わることはすべて[ワーカーモード](/reference/js/init-native/#worker)に一覧があります。',
    'Where it does not apply': '適用されない場所',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**エッジランタイム**（Cloudflare Workers、Deno Deploy、Vercel Edge）には、Worker コンストラクターも `SharedArrayBuffer` もありません：`st` のみで、`m.FS` はメモリ上にあります。',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        '**React Native** のビルドは、デバイス自身のスレッドを使い、常に `mt` です：ヘッダーは不要で、`useWorker` は適用されません。Expo アプリの Web ビルドはブラウザー向けのビルドなので、そこでの `mt` にはヘッダーが必要です。',
    '**Node.js** runs `mt` without any host configuration.': '**Node.js** は、ホストの設定なしで `mt` を実行します。',
    Pitfalls: '注意点',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**開発では動くが、本番では失敗する。** `mt` ビルドには、開発サーバーは送るものの、ホストは送らないかもしれないヘッダーが必要です。`crossOriginIsolated` を確認してください。',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**ビルドの混在。** 1 つのバンドルで `mt` と `st` のビルドを混ぜると、ストリーミングコンパイルのエラーで失敗します。切り替えた後は、クリーンな状態から再ビルドしてください。',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**マルチスレッドの起動がエラーなしで止まる。** まず、ストレージのバックエンドがブロックされていないか疑ってください：Playwright が同梱する WebKit のように、OPFS があっても動くとは限りません。ランタイムはマウントの前に OPFS を試し、エラーをログに記録して `/memfs/` に切り替えます。',
};
