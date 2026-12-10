// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Japanese, keyed by its English.
export default {
    'Build state and targets': 'ビルドの状態とターゲット',
    'The state and target objects a build hook receives, and every built-in target.':
        'ビルドフックが受け取る state と target のオブジェクトと、すべての組み込みのターゲット。',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        '`crossbind.build.js` のフックは、`state` オブジェクトと `target` オブジェクトを受け取ります。このページでは、その両方のすべてのキーと、組み込みのターゲットを一覧にします。',
    'The state object': 'state オブジェクト',
    'state.config (the resolved configuration)': 'state.config（解決済みの設定）',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        '`src/state/loadConfig.js` の `loadConfig()` の出力。すべてのキー：',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'ビルドの間、`.crossbind/cache.json` に保存されます：',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` は、このキャッシュと mtime を比較して、ターゲットを再ビルドするかどうかを決めます。',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        '`cache.json` とは別に、ビルドは成果物の横にフィンガープリントのファイルを書き出し、成果物が存在していても不一致はキャッシュミスとして扱います：',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Bridge ライブラリのブリッジファイルの集合（名前と内容、そして各ブリッジの `.key`：ヘッダーファイルを含め、ブリッジの元になったもののハッシュ）。そのため、より小さなブリッジの集合や、その後変更されたヘッダーファイルからビルドしたライブラリは、後のビルドの条件を満たしません。',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '設定の `emccFlags`。コンパイル時の状態（`CROSSBIND_JSPI`）にも使われます。',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        '最終リンクの入力：解決済みの `emccFlags`、各アーカイブのサイズと mtime を含むライブラリの一覧、プリロードするデータのマップ、成果物に同梱されるランタイムのアセット（`assets/js-runtime` + `assets/cpp-runtime`、内容のハッシュ付き）、そしてリンクのレイアウト（どのアーカイブが `--whole-archive` されるか。そのため `export.wholeArchive` を切り替えると自動的に再リンクされます）。',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'そのため、`emccFlags` の変更、`.h` のインポートの追加や削除、依存パッケージの再ビルド、crossbind のランタイムの編集は、`.crossbind` を消去しなくても自動的に再リンクされます。`crossbind build` は、既存の dist ファイルがあっても停止しません：リンクのフィンガープリントが判断し、dist を消去すると新たにリンクされます。`.crossbind` を消去するのは、ツールチェーン自体（Docker イメージや emsdk）が変わったときだけにしてください。',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        '`~/.crossbind/config.json` から読み込まれ、`core/crossbind/src/utils/systemKeys.js` の既定値とマージされます：',
    'The target object': 'target オブジェクト',
    'A single entry from `state.targets[]`. Every key:': '`state.targets[]` の 1 つの要素。すべてのキー：',
    'The 32 built-in targets': '32 個の組み込みのターゲット',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        '`core/crossbind/src/utils/targets.js` より（唯一の定義元で、state と wasi の bin ランナーの両方がこれを読みます）：',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt には `edge` の runtimeEnv はありません。** エッジランタイム（Cloudflare Workers、Deno Deploy）は Web Workers / SharedArrayBuffer を公開しないからです。[エッジ](/guide/edge/#limits)を参照してください。',
    'Wasm64 (memory-64; same axes)': 'Wasm64（memory-64、同じ軸）',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "上の wasm32 と同じ形ですが、`arch: 'wasm64'` です。4 GB を超える線形メモリが必要な場合に使います。ブラウザーの対応は一部のみです（Chrome 119 以降）。",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**単一モジュールのビルド**（`wasm32-wasip3`）：`wasi` は同じアーカイブからコマンドを、`http` は HTTP コンポーネント（`wasi:http/handler` のエクスポート）を作ります。どちらも JS のホストではなく、wasmtime のような WASI ランタイムで動きます。[実行可能ファイルと WASI](/guide/executables/#wasi) を参照してください。',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android は常に `mt` です。** シングルスレッドの版はありません。NDK API 33、NDK {ndk}。',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS は常に `mt` です。** シングルスレッドの版はありません。iOS のデプロイメントターゲットは 15.1（Xcode 27 は 15.0 未満を受け付けず、React Native の下限は 15.1）で、bitcode が埋め込まれます。',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        '`targetSpecs[]` の要素は設定のページにあります：[targetSpecs](/reference/config/crossbind-config/#target-specs)。',
    "When you write a hook, here's what to do": 'フックを書くときにすること',
    'You want to': 'やりたいこと',
    'Use this': '使うもの',
    'Read which target is being built': 'どのターゲットをビルドしているかを読む',
    'Find where source code is': 'ソースコードの場所を見つける',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build`（展開したアップストリームのソースがここに置かれます）',
    'Find where artifacts go': '成果物の出力先を見つける',
    "Find a dep's installed headers/libs": '依存関係のインストール済みのヘッダーファイル／ライブラリを見つける',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build': 'レシピのビルドに CMake の configure フラグ（`-D…`）を追加する',
    '`getBuildParams` return value': '`getBuildParams` の戻り値',
    'Add a compiler flag to the sources crossbind compiles itself': 'crossbind 自身がコンパイルするソースにコンパイラーフラグを追加する',
    'Add an emcc flag': 'emcc のフラグを追加する',
    'Inject env to the running Wasm': '実行中の Wasm に環境変数を注入する',
    'Patch upstream source': 'アップストリームのソースにパッチを当てる',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`crossbind.build.js` の `replaceList` または `sourceReplaceList(target, depPaths)` フック',
    'Bundle data files into the .data preload': 'データファイルを .data のプリロードに同梱する',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`': '`targetSpecs[].specs.data` またはプラットフォームの版の `data: {}`',
    'Run something before cmake': 'cmake の前に何かを実行する',
};
