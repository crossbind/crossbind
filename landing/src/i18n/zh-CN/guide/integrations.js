// The Integrations page of the guide (src/guide/pages/integrations.js) in Chinese (China), keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'crossbind 支持的打包工具、移动端和桌面端框架、运行环境和包注册表，点击即可查看各自的配置方法。',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'crossbind 可配合使用的工具，从项目中的打包工具到原生代码所来自的注册表。',
    Bundlers: '打包工具',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page': '保存原生文件即可重新构建 wasm 并刷新页面',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        '在其 plugins 中加入 crossbind()，它会添加加载器规则和开发服务器的标头',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API": '同一个 crossbind()，通过 Rspack 兼容 Webpack 的 API 使用',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        '在 Rsbuild 的 plugins 中加入 crossbind()，附带开发服务器的中间件和标头',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': '在普通的 Rollup 或 Rolldown 构建中使用 crossbind()',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        '在 esbuild 的 plugins 中加入 crossbind()，胶水代码写在构建产物旁',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": '在 Bun.build 的 plugins 中使用同一个 crossbind()',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        '用 crossbind(nextConfig) 包裹其配置，支持 Turbopack 或 webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles': '在 Metro 打包时，把头文件、`.i` 和 `.rs` 导入转换为模块',
    'No bundler': '不用打包工具',
    'The CLI builds a loader and its wasm for a classic script tag': 'CLI 为传统的 script 标签构建加载器及其 wasm',
    'Mobile and desktop': '移动端和桌面端',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI': '你的 C++ 以原生代码运行在 iOS 和 Android 上，通过 JSI 调用',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        '同样的包加一个配置插件，在开发构建中使用，因为 Expo Go 无法加载 C++',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': '主进程以 Node-API 插件的形式加载你的 C++',
    Runtimes: '运行环境',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access': 'WebAssembly，或使用 Node-API 插件访问原生内存和系统',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both': 'Worker 导入加载器及其 wasm，由 Wrangler 将两者一起打包',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        '运行构建为 WASI 命令的 C 和 C++，并提供 WASI HTTP 组件服务',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': '用 `spin up` 提供同一个 WASI HTTP 组件服务',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': '用 `wash dev` 提供同一个 WASI HTTP 组件服务',
    'Package registries': '包注册表',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        '预编译库：{count} 个 C 和 C++ 库，基于固定版本的上游源码构建',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`': '在 `cargo({ … })` 中声明并通过 `cargo:` 导入的 crate',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target': '在 `conan({ … })` 中声明的包，为每个目标从源码构建',
    'Coding agents': '编程智能体',
    'crossbind skill': 'crossbind skill',
    'Teaches a coding agent to check the fit, pick the integration and verify the build': '教编程智能体判断是否适用、选择集成方式并验证构建',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        '这里没有插件的打包工具也能驱动构建：[其他打包工具](/reference/extension-options/tools/#own-plugin)列出了插件要调用的函数。其他问题，请在 [Discussions](https://github.com/crossbind/crossbind/discussions) 中提问。',
    Integrations: '集成',
};
