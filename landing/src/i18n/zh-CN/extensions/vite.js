// The vite extension's page, its README (extensions/vite/README.md), in Chinese (China), keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        'Vite 插件列表中的 `crossbind()`：用于 Web 构建的页面、应用的页面和预览的页面。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "页面把头文件当作模块导入，就像 `import { initNative, Native } from './native/native.h'` 这样。`vite` 会提供页面启动代码所请求的胶水代码，并在原生代码改变后重新链接；`vite build` 则把 `crossbind.js` 和 `crossbind.wasm` 放在页面旁边。",
    Builds: '构建',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Web 构建：面向浏览器的 wasm，在 `crossbind.config.js` 要求时为多线程；开发服务器和 `vite preview` 提供它时，会带上隔离页面的标头。',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        '应用构建（`crossbind app build` 和 `crossbind app dev` 会运行 Vite）：应用的宿主，以及打开应用、并在原生代码改变后重新打开应用的会话。',
    'A preview, which `crossbind app preview` runs.': '预览，由 `crossbind app preview` 运行。',
    Replace: '替换',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '如果 `crossbind.config.js` 中列出了一个名为 `vite` 且带有自己集成的扩展，它就会取代这个扩展。',
};
