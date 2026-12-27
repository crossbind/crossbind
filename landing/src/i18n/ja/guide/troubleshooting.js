// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Japanese, keyed by its English.
export default {
    Troubleshooting: 'トラブルシューティング',
    'The errors people actually hit, and the standard fix for each.': '実際によく起きるエラーと、それぞれの標準的な対処法。',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'ほとんどの失敗には、生成されたファイルに触れない標準的な対処法があります。エラーを読み、その層（ビルド、リンク、バインディング、ランタイム、ホスティング）を見つけ、その層で可能な最小の修正を適用してください。',
    'Build errors': 'ビルドのエラー',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        '依存関係がまだビルドされていません。グラフ全体をビルドする（`npm install && npm run build`）か、先にその依存関係をビルドしてください：1 つのパッケージに絞ったビルドは、その依存関係をスキップします。',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**ライブラリが見つからない。** `extensions` 内のどのライブラリもそのシンボルを提供していないか、このプラットフォーム向けのパッケージがインストールされていません：`crossbind add` で追加し、プロジェクトがデフォルトでビルドしないプラットフォームには `-p` を付けます。',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**シンボルの衝突。** 2 つのライブラリが同じ名前をエクスポートする場合は、レシピの `edits` エントリで一方のシンボルの名前を変えるか、そのプラットフォームで選ぶライブラリを変えます。',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        '依存関係はビルドされましたが、想定と異なる名前の `.a` ができています。そのパッケージの `export.libName` を確認し、その `dist/.../lib/` の下にファイルがあることを確かめてください。',
    'CPU intrinsics that will not compile': 'コンパイルできない CPU の組み込み関数',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        '`__asm__`、`CPL_CPUID`、`<immintrin.h>` を使うアップストリームのコードには、wasm での同等のものがありません。`edits` のエントリを使い、`#ifdef __wasm__` で分岐させてください：',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'マルチスレッドのリンクが、アトミック操作なしでビルドされた Rust のアーカイブを取り込みました。ほとんどの場合、Rust のパッケージの古いビルド済みのものです。（`rustup toolchain install nightly --component rust-src` の後に）そのパッケージの wasm の出力を再ビルドするか、`mt` のビルド済みのものがアトミック操作を含むバージョンに更新してください。',
    'RuntimeError: index out of bounds during the build': 'ビルド中の RuntimeError: index out of bounds',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "リンク中に Emscripten 自体のメモリが不足しました。`linkFlags: ['-sINITIAL_MEMORY=512MB']` で増やしてください。",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find …（autotools のライブラリ）',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'パッケージの `configure` ビルドが、依存関係のヘッダーファイルやライブラリを見つけられません。依存関係を登録し、`--with-x=${depPaths.x.header}` のように `getBuildParams` からそのフォルダーを渡してください。キーが依存関係の短い名前になっているか確認します：キーが間違っていると、CMake と configure は何も言わずにシステムのヘッダーファイルを使います。',
    'Code signing fails on a build utility (iOS)': 'ビルド用のユーティリティでコード署名が失敗する（iOS）',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'アップストリームのプロジェクトが独自のツールをビルドして署名しようとしますが、開発者証明書がありません。iOS のターゲットでは、libjpeg-turbo のレシピが SIMD のカバレッジツールのために行っているように、レシピの `getBuildParams` から `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` と `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` を返してください。',
    'Binding errors': 'バインディングのエラー',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        '関数はバインドされますが、そのシグネチャにブリッジが知らない型が含まれるので、呼び出すと例外が投げられます。詳細は[バインディングのルール](/guide/cpp/#rules)にあります：',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        '`Buffer<int>` のようなテンプレートのインスタンス化：普通のクラスで包みます。',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`、`std::tuple`、`std::array`、`std::set`、`std::unordered_map`、`std::variant`：構造体か、バインドできる [vector や map](/guide/cpp/#containers) を返します。',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'クラスを値で持つ vector：`std::vector<std::shared_ptr<MyClass>>` を返します。',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'オブジェクトかモジュールにその名前がありません：',
    'A method of a second base class: a class binds with its first base only.':
        '2 番目の基底クラスのメソッド：クラスは最初の基底クラスとだけバインドされます。',
    'A template, or a method inherited from one.': 'テンプレート、またはテンプレートから継承したメソッド。',
    'A private member or an operator.': 'private のメンバーや演算子。',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        '`.cpp` の中や匿名の名前空間の中でだけ宣言された関数やクラス：公開する部分はヘッダーファイルに置く必要があります。',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'アプリが名前でインポートしていない、ライブラリのヘッダーファイルの関数：[ライブラリのヘッダーファイルがバインドするもの](/guide/cpp/#imports)を参照してください。',
    'An overload answers with an argument error': 'オーバーロードが引数のエラーを返す',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'オーバーロードは引数の数で区別されるので、同じ数の 2 つのうち、最初に宣言されたものだけがバインドされ、もう一方を意図した呼び出しでは `int takes a number, got "…"` のような `TypeError` が投げられます。ビルドは除外した各オーバーロードを表示するので、それに別の名前を付けてください。',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        '2 つの登録が JavaScript で 1 つの名前を共有しています。すべての言語は 1 つの名前空間に登録するので、あるヘッダーファイルの C++ の `class Counter` と `.rs` のインポートの Rust の `pub struct Counter` は衝突し、ページは起動時に停止します。どちらかの名前を変えてください。もう一方の登録は、予想外の場所にあることがよくあります：インポートしたすべてのヘッダーファイル、`.rs` ファイル、`cargo:` のクレートで、メッセージにある名前を検索してください。',
    'SWIG fails to generate a binding': 'SWIG がバインディングの生成に失敗する',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        '`%feature` のエラーや `Unable to find …` は、生成されたインターフェイスがヘッダーファイルに合わないことを意味します：[カスタムバインディング](/guide/custom-bindings/)にあるように、`.i` ファイルを自分で書いてください。',
    'Runtime errors': '実行時のエラー',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        '分離のためのヘッダーを送らないホスト上のマルチスレッドのビルド。COOP/COEP を追加してください。[スレッドとワーカー](/guide/threads/#coop-coep)を参照してください。',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'ページのスレッドで `/opfs/...` をマウントしています。`initNative({ useWorker: true })` を使ってください。',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS が無効です：`st` ビルドでの既定か、`fs: { opfs: false }`。`fs: { opfs: true }` で有効にするか、`/memfs/...` の下に書き込んでください。',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        '待機できない場所で、C++ がネットワーク、`/opfs` の下のファイル、タイマー、または Promise を必要としました。待機できないのは、プロパティ、`m.FS`、そして別の C++ が JavaScript を通して呼び出す C++ の中です。その処理を、`await` を付けて呼び出す関数かメソッドに移してください。[待機する C++](/reference/bindings/cpp/#jspi) を参照してください。',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'ファイルが `/memfs/` の下に書き込まれており、これはセッションの間しか残りません。残すには、OPFS を有効にしたワーカーで `/opfs/<app>/` の下に書き込んでください：[ファイル](/guide/files/)を参照してください。',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'wasm のヒープが上限に達しました。`-sINITIAL_MEMORY` か `-sMAXIMUM_MEMORY` を増やすか、入力をすべて保持せずにストリーミングしてください。メモリは既定で大きくなるので、これはたいてい、設計が一度に多くを保持しすぎていることを意味します。',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        '[バインディングのルール](/guide/cpp/#rules)に違反しているか、`initNative()` が解決される前に呼び出しています。まずルールを、次に順序を確認してください。',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "ワーカーモードでは、構築が Promise を返しました。`const c = await new X(...)` と書き、`dts: 'promise'` を設定してください。[`-sJSPI`](/reference/bindings/cpp/#jspi) でリンクしたモジュールでは、どこでも `await` が必要です。",
    'Calls hang forever with useWorker: true': 'useWorker: true で呼び出しが止まったままになる',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'ワーカーが起動していない（「Network」タブでワーカーのスクリプトを確認してください）か、その中の C++ がループで止まっています（「Sources」タブにワーカーが表示されます）。',
    'Cross-cutting symptoms': '層をまたぐ症状',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**ストリーミングコンパイルが失敗する。** `wasm streaming compile failed` は、ホストが `.wasm` を `application/wasm` ではなく `application/octet-stream` として配信しているか、`mt` と `st` のビルドが混在していることを意味します：切り替えた後は、クリーンにして再ビルドしてください。',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**ビルドは成功するのに何も作られない。** `platforms` と `output` が互換性のあるターゲットを選んでいること、そしてコマンドラインもそれを選んでいることを確認してください。',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**ホットリロードが C++ の変更を無視する。** 開発サーバーを再起動し、`nativeDir` がどこを指しているかを確認してください：プラグインが監視するのは、まさにそのファイルです。',
    'When nothing above matches': 'どれにも当てはまらない場合',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        '[前提条件](/guide/quick-start/#prerequisites)を確認してください：おかしなビルドの失敗のほとんどは、ツールの不足が原因です。',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        '`DEBUG=1` を付けて `crossbind` コマンドを再実行してください：失敗時にエラーの全体、スタック、原因の連鎖が表示され、たいてい失敗した手順がわかります。',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        '最小の再現例に絞り込みます：失敗する依存関係だけを持つ新しいプロジェクト。',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'ソースでエラーの文字列を検索します。エラーメッセージは十分に固有なので、どこで投げられたかを見つけられます。',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'エラーが設定やアップストリームのライブラリではなく、ツールチェーン自体から来ている場合は、Issue を作成してください。',
};
