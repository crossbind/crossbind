// The guide's "Edge" page (src/guide/pages/edge.js) in Japanese, keyed by its English.
export default {
    Edge: 'エッジ',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'C++ を Cloudflare Workers で、または wasmtime serve、Spin、wasmCloud の WASI HTTP コンポーネントとして実行します。',
    'Two builds reach the edge. `-o edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-o wasi-http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'エッジに届くビルドは 2 つあります。`-o edge` は、Cloudflare Worker 向けのシングルスレッドの WebAssembly モジュールとローダーを作ります。`-o wasi-http` は、`wasmtime serve`、Spin、wasmCloud 向けの WASI HTTP コンポーネント、つまり JavaScript を使わない C++ のリクエストハンドラーを作ります。',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'Workers は JavaScript を V8 の isolate で実行し、Web Worker も `SharedArrayBuffer` もありません。バンドラープラグインもなく、Worker がビルドの出力を直接インポートします。CLI をインストールし、プロジェクトに名前を付けます。この名前が出力ファイルの名前になります：',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'バンドラーなしでは、ビルドは `src/native` のすべての `.h` ファイルをバインドするので、ライブラリには独自のヘッダーファイルを通して到達します。ビルドすると、ローダーとその wasm が `dist` に置かれます：',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/reference/js/init-native/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        '`Native` は `src/native/native.h` のクラスです。Workers はバイト列から WebAssembly をコンパイルできないので、Worker は `.wasm` をモジュールとしてインポートし、`getWasmFunction`（[Runtime API](/reference/js/init-native/#options)）がそれをローダーに渡します。`initNative()` は isolate ごとに 1 回起動します。',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing-a-library/#package-types)).":
        'トップレベルの `await` ではなく、ハンドラーの中で起動してください。Workers はグローバルスコープでの乱数を禁止しており、Rust の標準ライブラリはモジュールの起動時に乱数を求めます。ビルドは `dist/edge/wasm.mjs` も書き出します。これは両方のインポートを行い、`initNative` とバインドされたすべての名前をエクスポートするもので、パッケージはこれをエッジ向けのエントリとして公開します（[パッケージの公開](/guide/publishing-a-library/#package-types)）。',
    'Wrangler bundles the `.wasm` import with no extra rules, and crossbind needs no `nodejs_compat` flag:':
        'Wrangler は追加のルールなしで `.wasm` のインポートをバンドルし、crossbind に `nodejs_compat` フラグは必要ありません：',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        '動く Worker から始めるには、`{create} -- {worker} Cloud "Cloudflare Worker"` で作成できます。',
    Limits: '制限',
    '**Single-threaded only.** `-t mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**シングルスレッドのみ。** `-t mt` と `useWorker` には Web Worker が必要ですが、isolate にはありません。',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**ファイルはメモリ上にある。** `m.FS` がファイルを保持するのは isolate が存続する間だけで、OPFS はありません。永続的なデータは R2 や KV などのストアに置き、JavaScript から渡してください。',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**ヘッダーファイルの定数はない。** `#define` と `const` の値がバインドされるのはアプリがインポートする名前だけで、Worker はヘッダーファイルをインポートしません。',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**プラットフォームの上限。** 無料の Worker にはリクエストごとに 10 ms の CPU 時間が与えられ、どのプランにも Worker のサイズの上限があります。`.wasm` がお使いのプランの上限内か確認してください。',
    'WASI HTTP components': 'WASI HTTP コンポーネント',
    '`-o wasi-http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        '`-o wasi-http` は、`wasi:http/handler@0.3.0`（`wasi:http/service` ワールド）をエクスポートするコンポーネントに C++ をリンクします。`main()` も JavaScript もありません。`src/native` が `<crossbind/http.h>` の宣言する 1 つの関数を定義し、ホストがリクエストごとにそれを呼び出します。',
    'Spin 4 serves the same file from a manifest, with `spin up`:': 'Spin 4 は、マニフェストから同じファイルを `spin up` で配信します：',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        'wasmCloud の `wash dev` は、それを `.wash/config.yaml` の `build.component_path` として受け取ります。ビルドは [WASI コマンド](/guide/executables/#wasi)と同じようにコンパイルされ、ライブラリはその `-wasi` パッケージからリンクされます。',
    '`Request` carries `method`, `authority` (else the `host` header), `path` and `query` as the client sent them (split at `?`, percent-encoding kept), `headers` with lowercase names, and `body`, read whole before `handle` runs, which takes it by value, so the body can move into the response. `Response` is `status` (200 unless set), `headers` and `body`.':
        '`Request` は、クライアントが送ったままの `method`、`authority`（なければ `host` ヘッダー）、`path`、`query`（`?` で分割し、パーセントエンコーディングはそのまま）、小文字の名前を持つ `headers`、そして `body` を持ちます。本文は `handle` の実行前に全体が読まれ、値で渡されるので、そのままレスポンスに移せます。`Response` は `status`（設定しなければ 200）、`headers`、`body` です。',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr, and so does a status outside 100 to 999. A response header the host rejects is logged and left out.':
        '`handle` から例外が出ると、500 で応答し、`crossbind: <method> <path> threw: <what>` を stderr に記録します。100～999 の範囲外のステータスも同様です。ホストが拒否するレスポンスヘッダーはログに記録され、除外されます。',
    'A body that does not fit in memory, or does not arrive whole, never reaches `handle`: the host gets `HTTP-request-body-size` or its own error instead (`wasmtime serve` answers 500).':
        'メモリに収まらない本文や、全体が届かない本文は `handle` に届きません：代わりにホストが `HTTP-request-body-size` か独自のエラーを受け取ります（`wasmtime serve` は 500 で応答します）。',
    "A host can reuse one instance for many requests, as `wasmtime serve` and Spin do (`wash dev` starts one per request), so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written. While a request's body is still arriving, its instance starts no other request, so a slow upload delays the others that instance was given.":
        '`wasmtime serve` や Spin のように、ホストは 1 つのインスタンスを多数のリクエストに再利用できる（`wash dev` はリクエストごとに 1 つ起動します）ので、静的な状態はリクエストよりも長く残ります。`handle` の呼び出しが重なることはありませんが、前のレスポンスの本文をまだ書き出している間に次の呼び出しが動くことはあります。リクエストの本文がまだ届いている間、そのインスタンスはほかのリクエストを始めないので、遅いアップロードは、そのインスタンスに割り当てられたほかのリクエストを遅らせます。',
    'Each request runs on a 1 MiB stack of its own, with no guard page below it; `-Wl,-z,stack-size=<bytes>` in `linkFlags` changes it.':
        '各リクエストは、下にガードページのない専用の 1 MiB のスタックで動きます。`linkFlags` の `-Wl,-z,stack-size=<bytes>` で変更できます。',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it. Tested with `wasmtime serve` 47 and Spin 4.2, and with `wash dev` 2.10 by hand.':
        'まだ対応していないもの：外向きのリクエスト（`wasi:http/client`）、ストリーミングのリクエストとレスポンスの本文、トレーラー、スレッド、Rust、そして PROJ、GDAL、OpenSSL のような依存関係のデータファイルと環境（どのホストもコンポーネントに渡しません）。コンポーネントは `wasi:cli` の環境、終了、ターミナルのインターフェイスもインポートするので、`wasi:http/service` のインポートだけを提供するホストはそれを拒否します。`wasmtime serve` 47 と Spin 4.2 でテスト済みで、`wash dev` 2.10 では手作業でテストしました。',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) は完全な Worker です。[e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) はコンポーネントをビルドし、`wasmtime serve` と Spin でテストします。',
};
