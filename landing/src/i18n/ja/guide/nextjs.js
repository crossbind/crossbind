// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Japanese, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Next.js のアプリに crossbind を追加します：Turbopack でも webpack でも設定を crossbind(nextConfig) で包み、C++ はクライアントコンポーネントから呼び出します。',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js にはプラグインの一覧がないので、Next 16 以降では、既定の Turbopack でも webpack（`--webpack`）でも、`crossbind()` が設定を包みます。C++ はブラウザーで動くので、クライアントコンポーネントから呼び出します。',
    'Set up': 'セットアップ',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'CommonJS の設定でも `module.exports = crossbind(nextConfig)` と同じように使え、関数の設定は関数のままです：`crossbind((phase) => ({ ... }))`。App Router でも Pages Router でも同じように使えます。',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'C++ はクライアントコンポーネントから呼び出し、`initNative()` はエフェクトの中で呼びます：',
    'What the wrapper adds': 'ラッパーが追加するもの',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` は `crossbind.js` と `crossbind.wasm` を `/_next/static/crossbind/` の下に置き、`next start` がそれを配信します。',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` はデバッグ用のグルーコードを `/_crossbind/` の下で配信し、C++ を変更した後は、ページが要求したときに再リンクします：ページを再読み込みしてください。',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "`target.runtime: 'mt'` のマルチスレッドのページは、`next dev` と `next start` からすべてのルートで分離用のヘッダーを受け取ります。静的エクスポート（`output: 'export'`）にはサーバーがないので、ホスティングするサーバーがそれを送ります：[スレッドとワーカー](/guide/threads/#coop-coep)。",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'ラッパーは、独自のキーに加えて、Turbopack の `rules` と `resolveAlias`、`webpack` フック、`next dev` での `/_crossbind/:file` の `rewrites` エントリ、`mt` ビルド用の分離の `headers`、そして独自のものの後に実行される `compiler.runAfterProductionCompile` を追加します。',
    'C++ on the server, and apps': 'サーバーでの C++ とアプリ',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'ラッパーはブラウザー向けの wasm をビルドします。サーバーで C++ が必要なルートハンドラーやサーバーコンポーネントは、Node 向けのビルドを使います：[Node.js](/guide/node/) を参照してください。`crossbind app build` は、サイトの静的エクスポートからデスクトップアプリやモバイルアプリを作り、その C++ はアプリの中でネイティブに動きます：[アプリ](/guide/apps/)を参照し、Next の実行方法については[ツール](/reference/cli/app/#tool)を参照してください。',
    'Check it': '確認する',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`：C++ の呼び出しが値を返し、グルーコードは `/_crossbind/crossbind.js` で 200 を返します。',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`：`.next/static/crossbind/` に `crossbind.js` と `crossbind.wasm` があります。',
    '`npx next start`: the same page works.': '`npx next start`：同じページが動作します。',
    'Both again with `--webpack`, if the project builds with webpack.':
        'プロジェクトを webpack でビルドする場合は、`--webpack` を付けて両方をもう一度確認します。',
    Pitfalls: '注意点',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**C++ を呼び出すサーバーコンポーネント。** クライアントコンポーネントから呼び出し、`initNative()` はエフェクトの中で呼んでください。',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Turbopack での新しいインポート。** Turbopack は、`cargo:` のインポートと依存関係のヘッダーファイルを設定の読み込み時に取り込みます：追加した後は `next dev` を再起動してください。',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**別のホスト名。** `localhost` で動く開発サーバーを `127.0.0.1` で開いた場合のように、自身のものとは別のホスト名で開いた開発サーバーには、Next は `/_next/*` のファイルを渡しません：表示されたホストを開くか、`allowedDevOrigins` を設定してください。',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 以前。** `crossbind(nextConfig)` には、ビルドフックと開発時の出力フォルダーのため、Next 16 が必要です。',
};
