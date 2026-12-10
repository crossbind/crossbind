// The guide's "Vite" page (src/guide/pages/vite.js) in Japanese, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Vite のプロジェクトに crossbind を追加します：フレームワークのプラグインの横に crossbind() を入れると、開発サーバーが wasm を再ビルドし、ビルドがそれを含めて出力します。',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        'Vite の plugins に入れた `crossbind()` は、インポートした各ヘッダーファイルと `.rs` ファイルをモジュールに変えます。`vite` はネイティブのファイルが変わると wasm を再ビルドしてページを再読み込みし、`vite build` は wasm をバンドルの隣に置きます。React、Vue、Svelte、Solid、Preact では、それぞれのプラグイン以外に何も必要ありません。',
    'Set up': 'セットアップ',
    "Add `crossbind()` to the plugins, beside your framework's:": 'フレームワークのプラグインの横に、`crossbind()` を追加します：',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'プロジェクトのそれ以外の部分（`crossbind.config.js`、`src/native` の C++、ページがインポートするヘッダーファイル）は、どのバンドラーでも同じです：[ブラウザー](/guide/browser/#setup)を参照してください。',
    'Develop and build': '開発とビルド',
    'The plugin:': 'プラグインは次のことを行います：',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        '開発サーバーと `vite preview` から `Cross-Origin-Opener-Policy` と `Cross-Origin-Embedder-Policy` を送るので、マルチスレッドのビルドはサーバーの設定なしで動きます。',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'ネイティブのソース（`paths.native`。未設定なら `src/native`）を監視します：そこで `.cpp`、`.h`、`.rs` ファイルを保存すると、wasm を再ビルドしてページを再読み込みします。',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        '最新のビルドから `/crossbind.js`、`/crossbind.wasm`、`/crossbind.data.txt` を配信します。',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'それらを Vite の `base` から読み込むので、`--base /app/` を付けたビルドは `/app/` から動きます。',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` と `crossbind app build` も、ページからアプリを作るために Vite を実行します：[アプリ](/guide/apps/)を参照してください。',
    'Threads in production': '本番環境でのスレッド',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "プラグインが分離用のヘッダーを送るのは、開発サーバーと `vite preview` からだけです。マルチスレッドのビルド（`target.runtime: 'mt'`）は `vite preview` では動きますが、ヘッダーを送らないサーバーでは失敗し、ビルドの出力には何の警告も出ません：[スレッドとワーカー](/guide/threads/#coop-coep)に各サーバーでの設定方法があるので、サーバーで設定してください。シングルスレッドのビルドには必要ありません。",
    'Check it': '確認する',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` が起動し、「Network」タブに `/crossbind.js`、`/crossbind.wasm`、`/crossbind.data.txt` の 404 が表示されません。',
    'A call into the C++ returns, after `await initNative()`.': '`await initNative()` の後、C++ の呼び出しが値を返します。',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` が、バンドル、`crossbind.js`、`crossbind.wasm` を含む `dist/` を書き出します。',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` がビルドを配信し、マルチスレッドのページではコンソールで `crossOriginIsolated === true` になります。',
    Pitfalls: '注意点',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**独自の分離用ヘッダー。** プラグインは開発時とプレビューですでにヘッダーを送ります：さらに重ねても、次に設定を読む人を混乱させるだけです。',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Vite の設定にある crossbind のパス。** プラグインはパスを `crossbind.config.js` から読みます：そちらで変更してください。',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**意図と違うランタイム。** `crossbind.config.js` で `target.runtime: 'mt'` を設定しない限り、スレッドは動きません。",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**ページは読み込まれるのにビルドエラーがある。** 開発サーバーはオーバーレイに失敗を表示し、ページは最後に成功したビルドで動きます：`npx vite build` を一度実行すると、エラーの全体が表示されます。',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**C++ を編集しても再ビルドされない。** 開発サーバーは `paths.native` を監視します：ソースを `src/native` の外に移した場合は、その場所を指定してください。',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        '完全なプロジェクト：[web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite)、[web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite)、[web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite)。',
};
