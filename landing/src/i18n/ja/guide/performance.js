// The guide's "Performance and size" page (src/guide/pages/performance.js) in Japanese, keyed by its English.
export default {
    'Performance and size': 'パフォーマンスとサイズ',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'crossbind のバイナリに何が含まれるか、ビルドの既定値、変更しても安全なフラグ、速度の計測方法。',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'すべてのビルドは、インポートから届くものだけをリンクし、本番用のフラグでコンパイルします。ほとんどのアプリには以下の設定は必要なく、ネイティブコードが速いのは計測がそう示す場合だけです。',
    'What ends up in the binary': 'バイナリに含まれるもの',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'ライブラリは静的にリンクされるので、バインディングから届く部分だけが含まれます。リリースビルドは `-O3` でコンパイルされます。開発サーバーはデバッグビルドを配信するので、サイズと速度は本番ビルドで計測してください。',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        '何が届くかはバインディングで決まります。依存関係のヘッダーファイルからは、インポートしたものだけがバインドされ（[C++](/guide/cpp/#imports)）、インポートしたものから届かないライブラリのコードは含まれません：',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`、`import()`、`require`、そして単独の `import 'x.h'` は、ヘッダーファイル全体をバインドします。このサイトのライブラリのデモ（2.0.0-beta.63）では、インポートした関数だけをバインドすることで、wasm が GEOS で 47%、OpenSSL で 40%、zlib で 11%、GDAL で 4% 小さくなりました。",
    'Android ships libraries whole': 'Android ではライブラリ全体が含まれる',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind は Android のライブラリを共有ライブラリ（`.so`）としてビルドし、共有ライブラリはエクスポートするものをすべて保持します：Android では、インポートする関数を減らすと、ライブラリではなくバインディングが小さくなります。',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        '含まれるものを増やすものがさらに 2 つあります：宣言した[データファイル](/guide/data-files/)と、すべてのアーカイブを丸ごとリンクする `export.wholeArchive: true`（メンバーが静的イニシャライザーから自身を登録するライブラリ向け）です。',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        '[アプリ](/guide/apps/)にはブラウザーエンジンが含まれません。サンプルアプリは arm64 の Mac で 6.7 MB（zip で 1.8 MB）で、そのうち 6 MB はバインディングが動く JavaScript エンジンの Hermes です。M シリーズの Mac では、起動から 0.34 秒で最初のネイティブの結果を表示します。Windows の実行可能ファイルは x64 で 4.6 MB、iOS アプリは 4.7 MB、Android のリリース APK は両方の ABI を含めて 14.8 MB で、Google Play はそのうち 1 つを配信します。普通のアプリが持つ既定の拡張機能をすべて除くと、macOS では 12.82 MB のうち 0.22 MB、Linux では 5.20 MB のうち 0.23 MB が減りました。',
    'Speed: measure, do not assume': '速度：思い込まずに計測する',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'ネイティブコードが自動的に JavaScript より速くなるわけではありません。すべての呼び出しは引数と結果を変換し、小さな関数では、その変換が処理そのものより高くつくことがあります。呼び出しのコストは、境界を越えるものによって決まります。M シリーズの Mac 上の Node.js での計測値：',
    Call: '呼び出し',
    wasm: 'wasm',
    'Node-API addon': 'Node-API アドオン',
    'returns a short `std::string`': '短い `std::string` を返す',
    'about 160 ns': '約 160 ns',
    'about 70 ns': '約 70 ns',
    'takes a short `std::string`': '短い `std::string` を受け取る',
    'about 155 ns': '約 155 ns',
    'about 85 ns': '約 85 ns',
    'takes a `const char*`': '`const char*` を受け取る',
    'about 0.33 µs': '約 0.33 µs',
    'about 1.2 µs': '約 1.2 µs',
    'calls back into JavaScript': 'JavaScript をコールバックする',
    'about 0.5 µs': '約 0.5 µs',
    'about 2.1 µs': '約 2.1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        '計算量の多い処理では、結果はどちらにも転びました。処理をネイティブコードに移す前に：',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '代わりにリリースするはずの JavaScript と比べて、代表的な入力を使い、本番ビルドで**実際の処理をベンチマークします**。',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**ループはネイティブ側に置きます。** パイプライン全体を実行する 1 回の呼び出しは境界を一度だけ越えますが、要素ごとの呼び出しは毎回越えます。',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**ワーカーとの往復も数に入れます。** ブラウザーでは `useWorker` が既定で有効なので、すべての呼び出しは、モジュールのワーカーとの間を往復するメッセージにもなります（[Runtime API](/reference/js/init-native/#worker)）。',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**ブラウザーのツールでプロファイルします：** JavaScript と wasm で費やした時間には「Performance」タブ、ヒープには「Memory」タブ、ダウンロードには Lighthouse を使います。ダウンロードはページの読み込みの指標に含まれます。',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        '時間がどこにかかっているかを見るには、ブラウザーの「Performance」タブで実行時間を JavaScript と wasm に分け、「Memory」タブでヒープの割り当てを確認します。Lighthouse は、wasm のダウンロードをページの最初の描画に含めて計測します。',
    'The defaults': '既定の設定',
    'Every wasm build gets these. If the app works, leave them.': 'すべての wasm ビルドにはこれらが適用されます。アプリが動いているなら、そのままにしてください。',
    'An `-O` flag of your own comes later and replaces it.': '独自の `-O` フラグは後に置かれ、これを置き換えます。',
    '`-O3` in release builds, none in debug': 'リリースビルドでは `-O3`、デバッグではなし',
    'On in every wasm build.': 'すべての wasm ビルドで有効。',
    'A C++ throw reaches JavaScript as an `Error`.': 'C++ の throw は `Error` として JavaScript に届きます。',
    "Starts at Emscripten's initial size and grows on demand.": 'Emscripten の初期サイズで始まり、必要に応じて大きくなります。',
    'A fixed size with no guard page.': 'ガードページのない固定サイズ。',
    '64 KB, or 1 MB when the link includes Rust': '64 KB。リンクに Rust が含まれる場合は 1 MB',
    'At most two pthread workers; asking for more aborts.': 'pthread のワーカーは最大 2 つ。それ以上を求めると中止します。',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`、`Math.min(navigator.hardwareConcurrency || 1, 2)` 個のワーカーのプール、`PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': '`Cannot enlarge function table` が出たら増やします。',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`、OPFS、データファイルがこれらに依存します。',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        'すべてのビルドで `FORCE_FILESYSTEM=1`、ブラウザーと Node.js のビルドで `WASMFS`',
    'The module runs under a strict Content Security Policy.': 'モジュールは厳格な Content Security Policy の下で動きます。',
    'Strings crossing the boundary need it in Firefox and WebKit.': 'Firefox と WebKit では、境界を越える文字列にこれが必要です。',
    'Safe overrides': '安全な上書き',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Emscripten のフラグは、`targetSpecs` のエントリの `binary.emccFlags` に入れます。フラグが必要なビルドにだけ届くように、`platform`、`arch`、`runtime`、`buildType`、`runtimeEnv` でエントリを絞り込みます。',
    'Flags worth changing, and when:': '変える価値のあるフラグと、変えるべきとき：',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        '起動時にモデルや大きなデータセットのように多くのメモリを確保し、ヒープが大きくなる間に停止が見られる場合。',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'C++ が大きなローカル配列や深い再帰を使う場合。リリースビルドではオーバーフローは何も表示しません：後で、関係のない呼び出しが `unreachable` や `memory access out of bounds` で失敗します。その関数を見つけるには `-sSTACK_OVERFLOW_CHECK=2` を追加します。',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        '`mt` ビルドが、計測上 2 つを超えるスレッドで性能が伸びる場合。strict モード 1 では、中止せずに警告してプールを大きくします。',
    'A run fails with `Cannot enlarge function table`.': '実行が `Cannot enlarge function table` で失敗する場合。',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "wasm32 のヒープは 4 GB を超えられません。それ以上が必要なら `wasm64` をビルドします：`crossbind build -a wasm64`（通常のビルドではスキップされます）か、バンドラープラグインで `target: { arch: 'wasm64' }` を指定します。crossbind が設定するすべてのフラグは[上書きポイント](/reference/config/overrides/#defaults-reference)にあります。",
    'What to leave alone': '変えないほうがよいもの',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        'ファイルを小さくするための `-Os` や `-Oz`：`emccFlags` の `-O` フラグは既定の `-O3` の後に置かれてそれを置き換え、速度と引き換えにサイズを小さくします。採用する前に、自分のバイナリで両方を計測してください：GDAL のデモでは、ライブラリはコンパイル済みでフラグはリンクにしか効かないため、`-Oz` で wasm は 1.5%、brotli で送られるサイズは 0.1% しか減りませんでした。',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        '予測可能なメモリ確保のために `ALLOW_MEMORY_GROWTH` を無効にすること：その場合、初期のヒープを超える最初の確保は、ヒープが大きくなる代わりにメモリ不足で失敗します。',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        '並列処理のための 32 個の pthread のプール：各 pthread は、独自の起動処理、ランタイム、スタックを持つ Web Worker で（共有されるのはヒープだけ）、プールを大きくするのは、処理が伸びることを計測が示す範囲までにしてください。',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        '既定の設定と衝突するフラグ：ローダー、`m.FS`、OPFS、データファイルは `MODULARIZE`、`WASMFS`、`FORCE_FILESYSTEM` に依存し、厳格な CSP のページは `DYNAMIC_EXECUTION=0` に、JavaScript での C++ のエラーは `-fwasm-exceptions` に依存します（自分のコードが例外を投げなくても、標準ライブラリは投げます）。',
    Apps: 'アプリ',
};
