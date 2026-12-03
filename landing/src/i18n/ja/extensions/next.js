// The next extension's page, its README (extensions/next/README.md), in Japanese, keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        'Turbopack でも webpack でも、Next.js の設定を包む `crossbind(nextConfig)`。Next.js 16 以降に対応します。',
    npm: 'npm',
    Source: 'ソース',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind の依存関係に含まれているので、インストールも設定への記載も要りません。',
    Use: '使い方',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ はブラウザーで動くので、それを呼び出すコンポーネントはクライアントコンポーネント（`'use client'`）にし、エフェクトの中で `initNative()` を呼び出します。",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        'このラッパーは、ヘッダーファイルと `.rs` ファイル用の Turbopack のルールと webpack のルールを追加し、各 `cargo:` インポートと依存パッケージのヘッダーのファイルを見つけます。`next build` は `crossbind.js` と `crossbind.wasm` を `/_next/static/crossbind/` の下に置き、`next dev` はページの要求に応じて crossbind からそれらを提供し、変更後にはリンクし直します。マルチスレッドのページには、すべてのルートでページを分離するヘッダーが付きます。Turbopack は設定の読み込み時に名前付きインポートを取り込むため、Turbopack では、新しいインポートを `next dev` が見つけるのは再起動後です。',
    Replace: '置き換え',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '`crossbind.config.js` に記載された、独自のインテグレーションを持つ `next` という名前の拡張機能が、これを置き換えます。',
};
