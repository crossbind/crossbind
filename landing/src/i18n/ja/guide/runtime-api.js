// The guide's "Runtime API" page (src/guide/pages/runtime-api.js) in Japanese, keyed by its English.
export default {
    'Runtime API': 'Runtime API',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) のすべて：どこから来るのか、受け取るすべてのオプション、解決されるモジュール。',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` はネイティブのランタイムを起動し、モジュールに解決されます。生成されるすべてのモジュールがこれをエクスポートし、1 回の呼び出しでアプリのすべてのネイティブのインポートに対応します。オプションは実行時の選択です：ビルドの `env` を除き、`crossbind.config.js` はこれに届きません。',
    'The 30-second model': '30 秒でわかる仕組み',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'ビルド時には、`crossbind build`（またはバンドラープラグイン）が `crossbind.config.js` のとおりにネイティブコードをコンパイルします。実行時には、アプリが `initNative()` を一度呼び出し、それが解決されると、すべてのバインディングが使えるようになります。',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        '名前付きインポートは、Promise が解決されるまで `null` です。ランタイムの起動後にインポートしたモジュールは、読み込まれるとすぐにバインドされます。',
    'Where it comes from': 'どこから来るのか',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'バンドラープラグインを使う場合は、すでにインポートしているヘッダーファイル、`.rs` ファイル、`cargo:` のクレート、`conan:` のヘッダーファイルのどれからでもインポートします：どれも同じ関数をエクスポートしています。最初の呼び出しがランタイムを起動し、インポートしたすべてのモジュールをバインドします。以降の呼び出しは同じモジュールに解決され、オプションは無視されます。',
    'Without a bundler, import the built loader from the output folder (`paths.output`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'バンドラーを使わない場合は、出力フォルダー（`paths.output`、ここでは `dist`）からビルドしたローダーをインポートし、そのデフォルトエクスポートを呼び出します。Node.js とエッジのビルドは、`initNative` とバインドされたすべての名前をエクスポートする ES モジュールもランタイムごとに書き出します：`node/wasm.mjs`、`node/napi.mjs`、`edge/wasm.mjs`。素のページでは、ブラウザーのローダーを読み込む `<script>` タグが、グローバルの `initNative` を定義します。',
    Options: 'オプション',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'wasm のランタイム（ブラウザー、Node.js、エッジ）は、既定値は異なりますが、同じオプションを受け取ります。ランタイムは、使わないオプションを無視します。',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'ブラウザー：モジュールを Web Worker で実行するので、すべての呼び出しが Promise を返します（[ワーカーモード](#worker)）。OPFS にはこれが必要です。',
    '`true` where `Worker` exists, as in every browser': '`Worker` がある場所（すべてのブラウザー）では `true`',
    'Browser, worker mode: the script the worker starts from.': 'ブラウザー、ワーカーモード：ワーカーが開始するスクリプト。',
    'the loader script': 'ローダーのスクリプト',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/filesystem/).':
        'ブラウザー：オリジンプライベートファイルシステムを、ワーカーの中でだけ `/opfs` にマウントします。[ファイル](/guide/filesystem/)を参照してください。',
    '`true` in an `mt` browser build, `false` in an `st` one': '`mt` のブラウザービルドでは `true`、`st` では `false`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'ネイティブのプロセスの環境変数。ビルドのものに上書きでマージされます。値の中の `_CROSSBIND_DATA_PATH_` はデータフォルダーになります。',
    "the build's `env`": 'ビルドの `env`',
    'Receives each line the C++ writes to stdout.': 'C++ が stdout に書き込む各行を受け取ります。',
    '`console.debug` with a `wasm stdout:` prefix': '`wasm stdout:` を前に付けた `console.debug`',
    'Receives each line written to stderr.': 'stderr に書き込まれる各行を受け取ります。',
    '`console.error` with a `wasm stderr:` prefix': '`wasm stderr:` を前に付けた `console.error`',
    'Runs once the runtime is ready, before the promise resolves.': 'ランタイムの準備ができたとき、Promise が解決される前に実行されます。',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        '`.wasm` を取得する代わりに、すでに手元にあるモジュールをインスタンス化します。エッジランタイムではこれが必要で、`dist/edge/wasm.mjs` が自動で渡します。',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'ローダーが `.wasm`、データ、ワーカーのファイルを探す場所：URL、ルートからのパス、またはページからの相対パス。',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'バンドラーのベース。素のページでは `/`、Node.js ではローダーのフォルダー',
    'File names under `path`. A bundler plugin sets them itself and ignores yours.':
        '`path` の下のファイル名。バンドラープラグインは自分で設定し、指定したものは無視します。',
    "the build's file names": 'ビルドのファイル名',
    'Function options do not cross into a worker': '関数のオプションはワーカーに渡らない',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        '`useWorker: true` では、`logHandler`、`errorHandler`、`onRuntimeInitialized`、`getWasmFunction` は無視されます：関数はワーカーに送れないので、ワーカーは既定のプレフィックスでログを出力します。これらが必要な場合は `useWorker: false` を渡します。',
    'A Node-API addon (`-e node` on a desktop platform) takes three options:':
        'Node-API のアドオン（デスクトップのプラットフォームでの `-e node`）は 3 つのオプションを受け取ります：',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        '環境変数。ここで渡した値はプロセス自身の値を置き換えますが、ビルドからの値は置き換えません。',
    'Where the addon is.': 'アドオンの場所。',
    'next to the loader, or in its platform package': 'ローダーの隣、またはそのプラットフォームのパッケージの中',
    'The data folder. It cannot change once the addon has started.': 'データフォルダー。アドオンの起動後は変更できません。',
    '`data/` next to the loader': 'ローダーの隣の `data/`',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'React Native では、`initNative()` はオプションを受け取らず、ビルドの `env` が適用されます。',
    'The module': 'モジュール',
    'The promise resolves to the module: the bound classes, functions, enums and constants (the same values the named imports get), plus these helpers:':
        'Promise はモジュールに解決されます：バインドされたクラス、関数、列挙型、定数（名前付きインポートが受け取るものと同じ値）と、次のヘルパーです：',
    'Returns a bound `std::vector` as an array. Every runtime.': 'バインドされた `std::vector` を配列として返します。すべてのランタイム。',
    'Returns an array as a bound vector; takes the class or its name. Every runtime.':
        '配列をバインドされた vector として返します。クラスかその名前を受け取ります。すべてのランタイム。',
    'The Emscripten virtual filesystem, in memory on the edge. Wasm builds only: browser, Node.js and edge.':
        'Emscripten の仮想ファイルシステム。エッジではメモリ上にあります。wasm ビルドのみ：ブラウザー、Node.js、エッジ。',
    'A file as a `Uint8Array`; a recursive `[{ path, size }]` listing. Browser and Node.js wasm builds.':
        '`Uint8Array` としてのファイル。`[{ path, size }]` 形式の再帰的な一覧。ブラウザーと Node.js の wasm ビルド。',
    'OPFS and in-memory mounts, and files the user picked; see [Files](/guide/filesystem/). Browser only.':
        'OPFS とメモリ上のマウント、そしてユーザーが選んだファイル。[ファイル](/guide/filesystem/)を参照してください。ブラウザーのみ。',
    'Where C++ takes a `std::vector`, a plain array converts on every call in worker mode. Elsewhere it converts only for functions and constructors, so pass `toVector(...)` to a method.':
        'C++ が `std::vector` を受け取る場所では、ワーカーモードではすべての呼び出しで普通の配列が変換されます。それ以外では、関数とコンストラクターでしか変換されないので、メソッドには `toVector(...)` を渡します。',
    'A module that binds a pointer also exports the pointer helpers (`cstring`, `allocBuffer`, `readBuffer` and the rest); see [C++](/guide/bindings/#pointers). Every header module also exports `AllSymbols`, the started module itself; importing it binds every function of that header.':
        'ポインターをバインドするモジュールは、ポインターのヘルパー（`cstring`、`allocBuffer`、`readBuffer` など）もエクスポートします。[C++](/guide/bindings/#pointers) を参照してください。すべてのヘッダーモジュールは、起動したモジュールそのものである `AllSymbols` もエクスポートし、これをインポートすると、そのヘッダーファイルのすべての関数がバインドされます。',
    'A C++ exception thrown by a call reaches JavaScript as an `Error`; see [Exceptions](/guide/bindings/#exceptions).':
        '呼び出しが投げた C++ の例外は、`Error` として JavaScript に届きます。[例外](/guide/bindings/#exceptions)を参照してください。',
    'Worker mode': 'ワーカーモード',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'ブラウザーでは、`useWorker: false` を渡さない限り、モジュールは Web Worker で動きます。その場合、すべての呼び出し、すべての `new`、読み取るすべての値（定数やフィールドも含む）が Promise を返します：',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': '呼び出しが返すもの',
    'the value': '値',
    'a promise of it': '値の Promise',
    '`new X(...)` returns': '`new X(...)` が返すもの',
    'the instance': 'インスタンス',
    'a promise: write `await new X(...)`': 'Promise：`await new X(...)` と書きます',
    'A returned `std::vector`': '返された `std::vector`',
    'a vector object': 'vector のオブジェクト',
    'a plain array': '普通の配列',
    'A JavaScript function passed to C++': 'C++ に渡した JavaScript の関数',
    works: '動く',
    'cannot cross into the worker': 'ワーカーに渡せない',
    'Function options of `initNative`': '`initNative` の関数のオプション',
    apply: '適用される',
    ignored: '無視される',
    'A path under `/opfs`': '`/opfs` の下のパス',
    throws: '例外が投げられる',
    'works while `fs.opfs` is on and the browser supports OPFS': '`fs.opfs` が有効で、ブラウザーが OPFS に対応していれば動く',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too.":
        "生成される型も Promise を返すように、`crossbind.config.js` で `dts: 'promise'` を設定します。",
    '`initNative.terminate()` stops the worker, and the calls it has not answered reject with an `AbortError`: that is how a page stops a call that is still running. The next `initNative()` starts a fresh one.':
        '`initNative.terminate()` はワーカーを停止し、まだ応答していない呼び出しは `AbortError` で拒否されます：ページは、この方法でまだ実行中の呼び出しを止めます。次の `initNative()` は新しいワーカーを起動します。',
    'Logging and environment': 'ログと環境変数',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        '既定では、stdout の行は `wasm stdout:` を前に付けて `console.debug` に、stderr の行は `wasm stderr:` を前に付けて `console.error` に送られます。独自のロガーに送るには、モジュールをページのスレッドに置きます：',
    'Runtime `env` values are strings, merged over the `env` the build declares in `targetSpecs` ([Data files](/guide/assets/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        '実行時の `env` の値は文字列で、ビルドが `targetSpecs` で宣言する `env` に上書きでマージされます（[データファイル](/guide/assets/#env)）。値の中の `_CROSSBIND_DATA_PATH_` はデータフォルダーになります：ブラウザーとエッジでは `/crossbind`、Node.js ではローダーの隣の `data/` です。',
    'Object lifetime': 'オブジェクトのライフタイム',
    'A C++ object is freed when the garbage collector reclaims its handle, at a time you do not control. That holds in the browser, in Node.js and in React Native 0.88 and later. `.delete()` frees it at once: call it when an object holds a file, a socket or a lot of memory, and on objects made in a loop. On React Native before 0.88, `.delete()` is the only way.':
        'C++ のオブジェクトは、ガベージコレクターがそのハンドルを回収したときに解放されますが、そのタイミングは制御できません。これはブラウザー、Node.js、React Native 0.88 以降で当てはまります。`.delete()` はオブジェクトをすぐに解放します：ファイル、ソケット、大量のメモリを保持するオブジェクトや、ループの中で作ったオブジェクトには、これを呼び出してください。React Native 0.88 より前では、`.delete()` が唯一の方法です。',
    "An object or memory a library returns through a raw pointer stays the library's: free it with the library's own function.":
        'ライブラリが生のポインターを通して返すオブジェクトやメモリは、ライブラリのものです：ライブラリ自身の関数で解放してください。',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'ブラウザーと Node.js の wasm ビルドでは、`initNative.terminate()` はモジュールを破棄し（ワーカーモードではワーカーも停止し）、次の `initNative()` は新しいモジュールを起動します。Node-API のアドオンはアンロードできません：次の呼び出しは、ネイティブの状態をそのまま保った同じモジュールに解決されます。',
    TypeScript: 'TypeScript',
    'crossbind writes declarations for every native import under `.crossbind/types/`, `.crossbind/rust-crates/types/` and `.crossbind/conan/types/`. Install the shared config and extend it once (TypeScript 5.5 or later):':
        'crossbind は、すべてのネイティブのインポートの宣言を `.crossbind/types/`、`.crossbind/rust-crates/types/`、`.crossbind/conan/types/` に書き出します。共有の設定をインストールし、一度だけそれを継承します（TypeScript 5.5 以降）：',
    "From a C++ header, classes get typed constructors, fields and methods; other names are `any`, and `initNative` returns `Promise<unknown>`. In worker mode, set `dts: 'promise'` so every generated return type is a `Promise`. Constructors stay typed as synchronous, since TypeScript has no async constructor: write `await new X()` anyway.":
        "C++ のヘッダーファイルからは、クラスに型付きのコンストラクター、フィールド、メソッドが生成されます。ほかの名前は `any` で、`initNative` は `Promise<unknown>` を返します。ワーカーモードでは、生成されるすべての戻り値の型が `Promise` になるように `dts: 'promise'` を設定します。TypeScript には非同期のコンストラクターがないので、コンストラクターは同期的な型のままです：それでも `await new X()` と書いてください。",
    'Common pitfalls': 'よくある間違い',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`crossbind.config.js` の `useWorker: true` は何もしません：実行時のオプションは `initNative()` に渡します。',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        'ブラウザーでの `x.method is not a function` は、たいてい、Promise を await していない `new X()` が原因です。',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/bindings/#imports).":
        '`m.GDALVersionInfo is not a function`（ワーカーでは `crossbind: GDALVersionInfo is not bound in the native module`）：モジュールを通してしか使わない依存関係のヘッダーファイルの関数にも、名前付きインポートが必要です。[ライブラリのヘッダーファイルがバインドするもの](/guide/bindings/#imports)を参照してください。',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'ページのスレッドから `/opfs/...` をマウントすると例外が投げられ、`fs.opfs` が無効な間は、どの `/opfs` のパスでも同じです。',
    "`runtime: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threading/).":
        "`runtime: 'mt'` は、開発サーバーでは動きますが、ホストが COOP/COEP ヘッダーを送らない本番環境では失敗します。[スレッドとワーカー](/guide/threading/)を参照してください。",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'エッジランタイムには Web Worker がありません：`useWorker` も OPFS も `mt` もありません。',
    'Full reference: [init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) and [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md).':
        '完全なリファレンス：[init.md](https://github.com/crossbind/crossbind/blob/main/docs/api/init.md) と [lifecycle-and-types.md](https://github.com/crossbind/crossbind/blob/main/docs/api/lifecycle-and-types.md)。',
};
