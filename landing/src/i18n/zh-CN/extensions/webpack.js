// The webpack extension's page, its README (extensions/webpack/README.md), in Chinese (China), keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        'webpack 插件列表中的 `crossbind()`，Rspack 也一样，还包括它所需的 loader 和开发服务器部分。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        '插件会添加处理头文件和 `.rs` 文件的规则，并为开发服务器提供隔离页面的标头，以及在公共路径下链接并提供启动代码所请求的胶水代码的中间件。生产构建会把 `crossbind.js` 和 `crossbind.wasm` 放在 webpack 的输出旁边，或放到 `crossbind.config.js` 指定的位置。',
    Replace: '替换',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '如果 `crossbind.config.js` 中列出了一个名为 `webpack` 且带有自己集成的扩展，它就会取代这个扩展。',
};
