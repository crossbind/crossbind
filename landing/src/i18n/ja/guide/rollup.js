// The guide's "Rollup" page (src/guide/pages/rollup.js) in Japanese, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Rollup や Rolldown と crossbind() でライブラリやツールをビルドします：モジュールとしてのヘッダーファイル、ネイティブのソースの監視、バンドルの隣のグルーコード。',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Rollup や Rolldown で直接バンドルするライブラリやツール向けです。アプリには代わりに [Vite](/guide/vite/) を使ってください。Vite は、crossbind のものを含む Rollup のプラグインフックを、開発サーバーと分離用のヘッダーとともに実行します。',
    'Set up': 'セットアップ',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown は、`rolldown.config.js` で同じ `crossbind()` を受け付けます。パッケージを自分で解決するので、node-resolve プラグインは必要ありません。',
    'What the plugin does': 'プラグインが行うこと',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'グルーコードである `/crossbind.js` をバンドルから除外し（バンドルは実行時にそれを読み込みます）、`cargo:` のインポートと依存関係のヘッダーファイルをそのファイルに解決します。',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        '各ヘッダーファイルと `.rs` ファイルを、そのバインディングの JavaScript に変換します。',
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        '依存関係をビルドし、ネイティブのソース（`nativeDir`）を Rollup の監視対象に追加します。',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'wasm をリンクし、`crossbind.js`、`crossbind.wasm`、`crossbind.data.txt` をバンドルのアセットとして出力します。',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        '素の Rollup にはベースパスがないので、バンドルはそれらをサイトのルートから読み込みます。開発サーバーもありません：`rollup -c -w` はネイティブのファイルが変わると wasm を再ビルドしますが、ページを再読み込みするものはありません。',
    "As an app's page": 'アプリのページとして',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "[アプリ](/guide/apps/)では、`crossbind build` は `rollup -c` または `rolldown -c` を実行します。Rolldown を選ぶには Rolldown の設定ファイルを含めます。両方の設定がある場合は、`page: 'rolldown'` または `page: 'rollup'` を設定します。各ツールが実行するコマンドは[ページのツール](/reference/cli/app/#tool)を参照してください。",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` はページを配信し、ファイルが変わるとビルドコマンドを再実行します。ビルドが失敗しても、アプリは最後に動作したページを表示し続けます。',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "アプリは `output.dir` フォルダー全体、または `output.file` を含むフォルダーを受け取ります。以前のビルドで残ったファイルもアプリに入ります。ページにはクリーンなフォルダーを使い、`outDir: 'release'` でアプリをその外に置いてください。",
    Threads: 'スレッド',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "`threading: 'mt'` でビルドしたライブラリは、どこで動く場合も分離用のヘッダーが必要ですが、Rollup はバンドルを書き出すだけです：ライブラリを使うアプリがヘッダーを送ります（[スレッドとワーカー](/guide/threads/#coop-coep)）。",
    'Check it': '確認する',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` がエラーなしで実行され、`dist/` にバンドル、`crossbind.js`、`crossbind.wasm` があります。',
    'With `-w`, editing a `.cpp` file builds again.': '`-w` を付けると、`.cpp` ファイルの編集で再ビルドされます。',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'ライブラリを使うプロジェクトから呼び出せます：`await initNative()` の後に関数を呼びます。',
    Pitfalls: '注意点',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**別の場所にあるネイティブのソース。** 監視対象は `nativeDir`（未設定なら `src/native`）です：ソースを別の場所に移したら設定が必要で、そうしないと編集してもビルドされません。',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Node 向けの IIFE や UMD のライブラリ。** ローダーは標準のモジュールを前提としています：`esm` か `cjs` を使ってください。',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**ライブラリにバンドルされたグルーコード。** プラグインは `/crossbind.js` を除外するので、ライブラリを使うプロジェクトはビルドされたものを読み込みます：バンドルしないでください。',
};
