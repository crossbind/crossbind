// The guide's "Metro" page (src/guide/pages/metro.js) in Chinese (China), keyed by its English.
export default {
    Metro: 'Metro',
    "crossbind() around Metro's config, for React Native and Expo apps and Expo's web build: your own config, other wrappers, workspaces and the web.":
        '用 crossbind() 包装 Metro 的配置，用于 React Native 和 Expo 应用以及 Expo 的 Web 构建：你自己的配置、其他包装器、工作空间和 Web。',
    "Metro bundles a React Native app's JavaScript, and an Expo app's web build. It has no plugin list, so `crossbind()` wraps its config: as Metro bundles, header, `.i` and `.rs` imports become modules, and the C++ bridge of each header is written.":
        'Metro 负责打包 React Native 应用的 JavaScript，以及 Expo 应用的 Web 构建。它没有插件列表，因此由 `crossbind()` 包装它的配置：在 Metro 打包时，头文件、`.i` 和 `.rs` 导入会变成模块，并为每个头文件写出 C++ 桥接层。',
    'Set up': '设置',
    "An Expo app starts from `expo/metro-config` instead, never from `@react-native/metro-config`. The rest of the app's setup, its packages, `crossbind.config.mjs` and native builds, is in [React Native](/guide/react-native/#setup).":
        'Expo 应用则从 `expo/metro-config` 开始，而不是从 `@react-native/metro-config` 开始。应用的其余设置（包、`crossbind.config.mjs` 和原生构建）见 [React Native](/guide/react-native/#setup)。',
    'Your own config and other wrappers': '你自己的配置和其他包装器',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for but another wrapper cannot read as a config. So it wraps the rest: a config of your own merges inside it, and a wrapper that adds to the config, as one for styles does, goes inside it too, as `crossbind(withOther(getDefaultConfig(__dirname)))`.':
        '`crossbind(config)` 交给 Metro 的是配置的 Promise，Metro 和 Expo 会等待它完成，但其他包装器无法把它当作配置来读取。因此它要包在其他内容的外面：你自己的配置在它里面合并，会往配置里添加内容的包装器（例如处理样式的那种）也放在它里面，例如 `crossbind(withOther(getDefaultConfig(__dirname)))`。',
    "In a workspace, Metro needs the repository's root in `watchFolders`, or it cannot resolve the workspace packages the app depends on:":
        '在工作空间中，Metro 需要在 `watchFolders` 中包含仓库的根目录，否则它无法解析应用所依赖的工作空间包：',
    "Set `server.enhanceMiddleware` on the config `crossbind()` wraps, which chains it: one set after `crossbind()` replaces the middleware that serves the wasm, and the web build's requests for it answer 404 though the app runs.":
        '请在 `crossbind()` 所包装的配置上设置 `server.enhanceMiddleware`，它会把你的中间件串联起来：在 `crossbind()` 之后设置的会替换提供 wasm 的中间件，此时虽然应用能运行，但 Web 构建对 wasm 的请求会返回 404。',
    "Expo's web build": 'Expo 的 Web 构建',
    "The web bundle loads the browser build a Vite or webpack build makes: wasm32, single-threaded unless `crossbind.config.js` or one of its dependencies sets `target.runtime: 'mt'`. Expo's own commands build it, in an app with `react-native-web`, which Expo's web needs; crossbind adds no step. A multithreaded build needs the isolation headers, which `expo start --web` sends itself, on every response, and the production host must send too. They reach the whole app, which is why the web build stays single-threaded unless asked: [Threads and workers](/guide/threads/#coop-coep).":
        "Web bundle 加载的是与 Vite 或 webpack 构建相同的浏览器构建：wasm32，单线程，除非 `crossbind.config.js` 或它的某个依赖设置了 `target.runtime: 'mt'`。它由 Expo 自己的命令构建，前提是应用中有 Expo Web 所需的 `react-native-web`；crossbind 不会增加任何步骤。多线程构建需要隔离标头，`expo start --web` 会在每个响应中自己发送这些标头，生产环境的服务器也必须发送。这些标头作用于整个应用，因此除非明确要求，Web 构建始终是单线程的：[线程与 worker](/guide/threads/#coop-coep)。",
    'Before it hands Metro the config, `crossbind(config)` stages the Conan packages and builds the cargo dependencies the web build needs: Metro resolves a `conan:` import against the files it found as it started, so the staging cannot wait for the first page.':
        '在把配置交给 Metro 之前，`crossbind(config)` 会准备好 Web 构建所需的 Conan 包，并构建所需的 cargo 依赖：Metro 会根据它启动时找到的文件来解析 `conan:` 导入，因此准备工作不能等到第一个页面请求时才进行。',
    '`npx expo start --web` builds the wasm, a debug build, when the page first asks for `crossbind.js`, and serves `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. The build runs inside the dev server, so a cold one holds up every client of that server until it ends. Metro does not watch the C++ sources: after an edit, reload the page, and its request for `crossbind.js` builds again what changed.':
        '`npx expo start --web` 会在页面第一次请求 `crossbind.js` 时构建 wasm（调试构建），并提供 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt`。构建在开发服务器内部运行，因此冷构建会阻塞该服务器的所有客户端，直到构建结束。Metro 不会监听 C++ 源码：修改后请重新加载页面，页面对 `crossbind.js` 的请求会重新构建发生变化的部分。',
    "`npx expo export -p web` writes the files Metro's serializer hands it; once every module has transformed, crossbind links the release wasm there and adds `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt`. With `web.output: 'server'` they land among the client's files, in `dist/client`.":
        "`npx expo export -p web` 会写出 Metro 序列化器交给它的文件；所有模块都转换完成后，crossbind 会在那里链接发布版 wasm，并加入 `crossbind.js`、`crossbind.wasm` 和 `crossbind.data.txt`。设置 `web.output: 'server'` 时，它们会和客户端文件放在一起，位于 `dist/client` 中。",
    '`experiments.baseUrl` holds: the bundle asks for the files under it.':
        '`experiments.baseUrl` 同样有效：bundle 会在它下面请求这些文件。',
    Pitfalls: '常见陷阱',
    '**An export from a warm cache.** Give `expo export` the `--clear` flag: it runs again the `.h` transforms that write the bridges, which a warm Metro cache skips.':
        '**从热缓存导出。**给 `expo export` 加上 `--clear` 选项：它会重新运行写出桥接层的 `.h` 转换，而 Metro 的热缓存会跳过这些转换。',
    '**A binding missing on the web.** A web binding that is `undefined` after `.crossbind` was deleted comes from a warm Metro cache, which skipped the transforms that write the bridges, so the wasm linked without them: start again with `expo start --web --clear`. The bridges are shared with the native builds, so a header whose declarations differ on Android needs the same restart after an Android build.':
        '**Web 上缺少绑定。**删除 `.crossbind` 后，Web 绑定变成 `undefined`，是因为 Metro 的热缓存跳过了写出桥接层的转换，所以 wasm 在链接时没有它们：请用 `expo start --web --clear` 重新启动。桥接层与原生构建共享，因此如果某个头文件在 Android 上的声明不同，在 Android 构建之后也需要同样重新启动。',
    "**A Conan package missing on the web.** `'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` means the app lacks `react-native-web`: the config stages the web build's packages only in an app that has it. Install it, then start Metro again.":
        "**Web 上缺少 Conan 包。**`'conan:<pkg>/<header>' - <pkg> is declared in conan({ … }) but not installed` 表示应用缺少 `react-native-web`：配置只会在有它的应用中准备 Web 构建的包。请安装它，然后重新启动 Metro。",
};
