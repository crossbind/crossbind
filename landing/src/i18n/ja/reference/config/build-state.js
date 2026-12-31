// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Japanese, keyed by its English.
export default {
    'Targets and build state': 'ターゲットとビルドの状態',
    'A platform defines the machines available to a build.': 'プラットフォームは、ビルドに使えるマシンを定義します。',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'プラットフォームは、ビルドに使えるマシンを定義します。出力は、そのうちどのマシンを使えるかを指定します。crossbind は、ツールを呼び出す前に、それらの互換性のある組み合わせを選びます。',
    'One target': '1 つのターゲット',
    'The public platform name, such as `macos`.': 'プラットフォームの公開名（例：`macos`）。',
    'The architecture or device choice for the platform.': 'プラットフォームに対して選んだアーキテクチャまたはデバイス。',
    '`st` or `mt`.': '`st` か `mt`。',
    '`release` by default, or `debug`.': 'デフォルトは `release`、または `debug`。',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        '選択した出力。コンパイラーはアーカイブを複数の出力で共有できるので、`compileFlags` は出力なしで評価されます。',
    'Machine information provided by the platform.': 'プラットフォームが提供するマシンの情報。',
    'Choosing targets': 'ターゲットの選択',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'プロジェクトは複数の出力とプラットフォームを選べます。現在のマシンのプラットフォームを選ぶには `crossbind build -p host` を使います。アーキテクチャを 1 つだけ要求するには `-a` を使います。',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'ブラウザー、edge、Node の出力は `wasm` を使います。デフォルトはシングルスレッドの wasm32 です。マルチスレッドのブラウザー向けビルドには、クロスオリジン分離が必要です。',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        '出力とランタイムが対応している場合に、`-a wasm64` を明示的に選択します。',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        '`wasi` では、コマンドには `wasi-cli` を、HTTP コンポーネントには `wasi-http` を選択します。',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'マシンは `arm64`、`x64`、32 ビットの `arm` で、テレビによっては最後のものしか実行できません。ライブラリ自身のパッケージは 3 つすべてをビルドします。アプリはテレビ向けパッケージで `arm` をビルドし、ほかの出力は明示的に指定しない限りビルドしません。React Native は Gradle からネイティブモジュールを要求します。',
    'Extension context': '拡張機能のコンテキスト',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        '拡張機能のコールバックの引数を読みます。crossbind がどのコールバックを呼び出すかは[記述子](/reference/extension-api/descriptor/)で決まります。',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[プロジェクトの設定](/reference/config/crossbind-config/)は選択したターゲットに適用されます。拡張機能は自身のオプションを受け取ります。',
    Reuse: '再利用',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'プロジェクトの `.crossbind` フォルダーには中間ファイルが置かれます。バインドするヘッダーファイルのリストが新しくなると、別のブリッジディレクトリが作られることがあります。リストが変わらなければ、同じディレクトリを再利用します。',
    'Machine settings': 'マシンの設定',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[マシンの設定](/reference/cli/config/)は、それを宣言する拡張機能に属します。',
    'Target-specific settings': 'ターゲット固有の設定',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'フラグ、環境、データには[ターゲットの関数](/reference/config/crossbind-config/#target-specs)を使います。',
    'Build tools': 'ビルドツール',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'レシピのヘルパーには [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) を使います。',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'SDK を区別するには `device` か `simulator` を使います。',
};
