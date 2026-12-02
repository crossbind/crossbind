// The esbuild extension's page, its README (extensions/esbuild/README.md), in Chinese (China), keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.": 'esbuild 插件列表中的 `crossbind()`，Bun 也一样。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        '插件会把头文件和 `.rs` 的导入变成模块，并把 `cargo:` 导入或依赖的头文件解析为对应的文件。每次构建后，它都会把 `crossbind.js` 和 `crossbind.wasm` 放在构建输出旁边，或放到 `crossbind.config.js` 指定的位置，页面则从 `publicPath` 或根目录加载它们。esbuild 自带的服务器不发送标头，因此多线程页面需要一个能隔离页面的服务器。',
    Replace: '替换',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '如果 `crossbind.config.js` 中列出了一个名为 `esbuild` 且带有自己集成的扩展，它就会取代这个扩展。',
};
