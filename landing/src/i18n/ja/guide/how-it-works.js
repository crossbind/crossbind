// The guide's "How it works" page (src/guide/pages/how-it-works.js) in Japanese, keyed by its English.
export default {
    'How it works': '仕組み',
    'What runs when you build: targets, bridges, the toolchain boundary, and the cache.':
        'ビルドのときに何が動くか：ターゲット、ブリッジ、ツールチェーンの境界、キャッシュ。',
    'You never call the compiler yourself, so it helps to know what a crossbind build does, from `crossbind build` to the files your bundler picks up.':
        'コンパイラーを自分で呼び出すことはないので、`crossbind build` からバンドラーが取り込むファイルまで、crossbind のビルドが何をするかを知っておくと役に立ちます。',
    'The pipeline': 'パイプライン',
    '**Config.** `crossbind.config.js` is read and merged with the extensions listed by the project and the machine settings in `~/.crossbind/config.json`. Dependencies of dependencies come along; if any is multithreaded, the project builds `mt`.':
        '**設定。** `crossbind.config.js` が読み込まれ、プロジェクトが挙げる拡張機能と、`~/.crossbind/config.json` のマシンの設定とマージされます。依存関係の依存関係も含まれ、そのどれかがマルチスレッドなら、プロジェクトは `mt` でビルドされます。',
    '**Targets.** CLI options narrow the target matrix to the `{platform, arch, threading, output, buildType}` combinations this machine can build.':
        '**ターゲット。** CLI のオプションが、ターゲットのマトリックスを、このマシンでビルドできる `{platform, arch, threading, output, buildType}` の組み合わせに絞り込みます。',
    '**Library.** Per target, your C++ compiles to a static library with CMake or configure: in Docker for wasm, Android and WASI, through Xcode for iOS.':
        '**ライブラリ。** ターゲットごとに、C++ が CMake か configure で静的ライブラリにコンパイルされます：wasm、Android、WASI では Docker の中で、iOS では Xcode を通して。',
    '**Bridges.** Each imported header becomes a bridge source that registers its bindings; that is what makes classes and functions appear in JavaScript.':
        '**ブリッジ。** インポートした各ヘッダーファイルが、そのバインディングを登録するブリッジのソースになります。これによって、クラスや関数が JavaScript に現れます。',
    "**Link.** The archives link into the wasm module or the WASI command, a Rust crate's archive is staged, and for iOS, Xcode links the archives the build lists.":
        '**リンク。** アーカイブは wasm モジュールや WASI コマンドにリンクされ、Rust クレートのアーカイブは所定の場所に置かれ、iOS では、ビルドが列挙するアーカイブを Xcode がリンクします。',
    '**Loader.** The JavaScript loader for the runtime environment is written next to the binary.':
        '**ローダー。** 実行環境向けの JavaScript のローダーが、バイナリの隣に書き出されます。',
    'Targets are the unit of work': 'ターゲットが作業の単位',
    'Everything after the config is per target, and the target is in every file name: `myapp-wasm-wasm32-st-release.browser.js` is platform, arch, runtime, build type and runtime environment. So `st` and `mt` builds cannot be confused, and mixing them in one bundle fails loudly.':
        '設定より後のすべてはターゲットごとで、ターゲットはすべてのファイル名に含まれます：`myapp-wasm-wasm32-st-release.browser.js` は、プラットフォーム、アーキテクチャ、ランタイム、ビルドの種類、実行環境です。そのため、`st` と `mt` のビルドを取り違えることはなく、1 つのバンドルで混ぜるとはっきりとしたエラーで失敗します。',
    'The JavaScript runtime layer': 'JavaScript のランタイム層',
    'The loader is one core with a small adapter per environment: how files are found (URLs in the browser, the filesystem in Node.js and on the edge), OPFS and file mounting in the browser, and the bridge to a worker. So `initNative()` behaves the same everywhere.':
        'ローダーは、1 つのコアと、環境ごとの小さなアダプターでできています：ファイルの見つけ方（ブラウザーでは URL、Node.js とエッジではファイルシステム）、ブラウザーでの OPFS とファイルのマウント、ワーカーへのブリッジ。そのため、`initNative()` はどこでも同じように動きます。',
    'Where the toolchain lives': 'ツールチェーンの場所',
    Target: 'ターゲット',
    'Runs in': '実行場所',
    Needs: '必要なもの',
    'wasm, Android': 'wasm, Android',
    'the digest-pinned Docker image': 'ダイジェストで固定した Docker イメージ',
    Docker: 'Docker',
    WASI: 'WASI',
    'Docker, or a local wasi-sdk when configured': 'Docker、または設定した場合はローカルの wasi-sdk',
    'Docker or wasi-sdk 34+': 'Docker か wasi-sdk 34 以降',
    iOS: 'iOS',
    'the host': 'ホスト',
    'macOS, Xcode, CocoaPods': 'macOS, Xcode, CocoaPods',
    Rust: 'Rust',
    "Rust's tool image beside the platform's; the host for iOS and macOS":
        'プラットフォームのイメージと並ぶ Rust のツールイメージ。iOS と macOS ではホスト',
    'Docker; on a Mac, the cargo toolchain': 'Docker。Mac では cargo のツールチェーン',
    "Docker sees the project's workspace root, the nearest folder up with a `pnpm-workspace.yaml` or a `package.json` that has `workspaces`, else the project folder, and each package linked in from outside it, read-only.":
        'Docker は、プロジェクトのワークスペースのルート（`pnpm-workspace.yaml`、または `workspaces` を持つ `package.json` がある最も近い上位のフォルダー。なければプロジェクトのフォルダー）と、その外からリンクした各パッケージを、読み取り専用で参照します。',
    'Cache and rebuilds': 'キャッシュと再ビルド',
    Path: 'パス',
    'What it holds': '内容',
    'Safe to delete': '削除してよいか',
    "build cache: CMake output, the project's own archive, generated bridges, generated types":
        'ビルドキャッシュ：CMake の出力、プロジェクト自身のアーカイブ、生成されたブリッジ、生成された型',
    'yes; the next build remakes it': 'はい。次のビルドで作り直されます',
    "a library's static archive and headers, which other packages link against":
        'ライブラリの静的アーカイブとヘッダーファイル。ほかのパッケージがこれにリンクします',
    'yes, but dependents must rebuild': 'はい。ただし、依存するものは再ビルドが必要です',
    'what your app loads': 'アプリが読み込むもの',
    yes: 'はい',
    'A build is skipped when its output is newer than the sources. In dev, the bundler plugins rebuild when a `.h` or `.cpp` changes.':
        '出力がソースより新しい場合、ビルドはスキップされます。開発中は、`.h` や `.cpp` が変わるとバンドラープラグインが再ビルドします。',
    'When a change is not picked up': '変更が反映されない場合',
    'Restart the dev server first. A stale artifact almost always means the source is older than the output, or `nativeDir` does not point where you think it does.':
        'まず開発サーバーを再起動してください。古い成果物が残る原因は、ほとんどの場合、ソースが出力より古いか、`nativeDir` が想定している場所を指していないかのどちらかです。',
    'The override hierarchy': '上書きの階層',
    'To change what the build does, use the **highest** layer that works: the higher the layer, the less of the build you own.':
        'ビルドの動作を変えるには、目的を果たせる**最も高い**層を使います：層が高いほど、自分で管理するビルドの部分は少なくなります。',
    'Narrow which targets build: `target.{platform, arch, runtime, buildType}`.':
        'ビルドするターゲットを絞り込む：`target.{platform, arch, runtime, buildType}`。',
    'Compiler and linker options: `compileFlags` and `linkFlags` take lists or functions of the target.':
        'コンパイラーとリンカーのオプション：`compileFlags` と `linkFlags` は、リストかターゲットの関数を受け取ります。',
    'Project-wide: `extensions`, `overrides`, `without`, `platforms`, `output`.':
        'プロジェクト全体：`extensions`、`overrides`、`without`、`platforms`、`output`。',
    'Package authoring: `library.recipe` hooks - source fetch, patches, build parameters, extra libs.':
        'パッケージの作成：`library.recipe` のフック。ソースの取得、パッチ、ビルドのパラメーター、追加のライブラリ。',
    'Machine-wide: `~/.crossbind/config.json` (runner, Xcode team, local wasi-sdk).':
        'マシン全体：`~/.crossbind/config.json`（ランナー、Xcode のチーム、ローカルの wasi-sdk）。',
    'Layers one to three are in [Configuration](/reference/config/crossbind-config/), the fourth in [Publishing packages](/guide/publishing-a-library/#build-hooks). Every layer in full: [Override points](/reference/config/overrides/).':
        '1～3 番目の層は[設定](/reference/config/crossbind-config/)に、4 番目は[パッケージの公開](/guide/publishing-a-library/#build-hooks)にあります。すべての層の詳細：[上書きポイント](/reference/config/overrides/)。',
};
