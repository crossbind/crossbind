// The metro extension's page, its README (extensions/metro/README.md), in Chinese (China), keyed by its English.
export default {
    metro: 'metro',
    "`crossbind(config)` around Metro's config, for React Native and Expo apps and Expo's web.":
        '包装 Metro 配置的 `crossbind(config)`，用于 React Native 和 Expo 应用，以及 Expo 的 Web 版。',
    npm: 'npm',
    Source: '来源',
    'crossbind has it as a dependency: there is nothing to install or list.': 'crossbind 已把它作为依赖：无需安装，也无需列出。',
    Use: '用法',
    '`crossbind(config)` gives Metro a Promise of the config, which Metro and Expo wait for, so it wraps the others: a wrapper that adds to the config, as one for styles does, goes inside it.':
        '`crossbind(config)` 交给 Metro 的是配置的 Promise，Metro 和 Expo 会等待它完成，因此它要包在其他包装函数的外面：会往配置里添加内容的包装函数（例如处理样式的那种）要放在它里面。',
    "Expo's web": 'Expo 的 Web 版',
    "`expo start --web` and `expo export --platform web` run as they are. In an app with `react-native-web`, the config stages the web build's dependencies before Metro starts, the dev server serves the glue the page asks for, and an export puts `crossbind.js` and `crossbind.wasm` beside the page.":
        '`expo start --web` 和 `expo export --platform web` 照常运行。在使用 `react-native-web` 的应用中，配置会在 Metro 启动前准备好 Web 构建的依赖，开发服务器会提供页面所请求的胶水代码，导出时则会把 `crossbind.js` 和 `crossbind.wasm` 放在页面旁边。',
    Replace: '替换',
    'An extension named `metro` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        '如果 `crossbind.config.js` 中列出了一个名为 `metro` 且带有自己集成的扩展，它就会取代这个扩展。',
};
