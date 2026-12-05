// The next extension's page, its README (extensions/next/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '包住 Next.js 設定的 `crossbind(nextConfig)`，適用 Turbopack 或 webpack。需要 Next.js 16 或以上版本。',
    npm: 'npm',
    Source: '來源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它列為依賴套件：不需要安裝，也不需要列出。',
    Use: '用法',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ 在瀏覽器中執行，所以呼叫它的元件是用戶端元件（`'use client'`），並在 Effect 中呼叫 `initNative()`。",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        '這個包裝函式會為標頭檔和 `.rs` 檔案加入 Turbopack 和 webpack 的規則，並找出每個 `cargo:` 匯入和依賴套件標頭檔對應的檔案。`next build` 會把 `crossbind.js` 和 `crossbind.wasm` 放在 `/_next/static/crossbind/` 下，`next dev` 則會在頁面要求時從 crossbind 提供它們，修改後會重新連結。多執行緒的頁面在每個路由上都會取得啟用跨來源隔離的標頭。Turbopack 會在載入設定時讀取具名匯入，所以使用它時，`next dev` 要重新啟動後才會找到新的具名匯入。',
    Replace: '取代',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '名為 `next`、列在 `crossbind.config.js` 中且帶有自己整合的擴充功能，會取代它。',
};
