// The next extension's page, its README (extensions/next/README.md), in Chinese (China), keyed by its English.
export default {
    next: 'next',
    '`crossbind(nextConfig)` around a Next.js config, under Turbopack or webpack. Next.js 16 or later.':
        '包装 Next.js 配置的 `crossbind(nextConfig)`，可在 Turbopack 或 webpack 下使用。需要 Next.js 16 或更高版本。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    "The C++ runs in the browser, so a component that calls it is a client component (`'use client'`) and calls `initNative()` in an effect.":
        "C++ 在浏览器中运行，因此调用它的组件是客户端组件（`'use client'`），并在 Effect 中调用 `initNative()`。",
    "The wrapper adds Turbopack's rules and webpack's for headers and `.rs` files, and finds the file of each `cargo:` import and dependency's header. `next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, and `next dev` serves them from crossbind as the page asks, linked again after a change. A multithreaded page gets the headers that isolate it on every route. Turbopack takes the named imports as the config loads, so under it `next dev` finds a new one after a restart.":
        '这个包装函数会为头文件和 `.rs` 文件添加 Turbopack 和 webpack 的规则，并找到每个 `cargo:` 导入和依赖头文件对应的文件。`next build` 把 `crossbind.js` 和 `crossbind.wasm` 放在 `/_next/static/crossbind/` 下，`next dev` 则在页面请求时从 crossbind 提供它们，并在改动后重新链接。多线程页面在每个路由上都会获得隔离它的标头。Turbopack 在加载配置时就读取具名导入，所以在 Turbopack 下，`next dev` 要重启后才能发现新的具名导入。',
    Replace: '替换',
    'An extension named `next` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '如果 `crossbind.config.js` 中列出了一个名为 `next` 且带有自己集成的扩展，它就会取代这个扩展。',
};
