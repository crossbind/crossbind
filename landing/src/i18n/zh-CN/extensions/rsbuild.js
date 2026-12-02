// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Chinese (China), keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": 'Rsbuild 插件列表中的 `crossbind()`。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild 使用 Rspack 构建，crossbind 的 webpack 扩展就在 Rspack 之上构建页面：它会添加处理头文件和 `.rs` 文件的规则，并把 `crossbind.js` 和 `crossbind.wasm` 放在生产构建旁边。Rsbuild 的开发服务器和预览服务器会发送隔离页面的标头；开发服务器还会获得一个中间件，用于链接并提供启动代码所请求的胶水代码，并在原生源码改变后重新加载页面。',
    Replace: '替换',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '如果 `crossbind.config.js` 中列出了一个名为 `rsbuild` 且带有自己集成的扩展，它就会取代这个扩展。',
};
