// The files extension's page, its README (extensions/files/README.md), in Chinese (China), keyed by its English.
export default {
    files: 'files',
    'The files the system opens the app with.': '系统用这个应用打开的文件。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它随 `@crossbind/extension-app` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    Options: '选项',
    "`app({ fileTypes })` lists the types of files the app opens, as `[{ name: 'GeoJSON', extensions: ['geojson'] }]`. The page gets those no extension's type takes. The app has this extension only where a type is listed.":
        "`app({ fileTypes })` 列出应用可以打开的文件类型，例如 `[{ name: 'GeoJSON', extensions: ['geojson'] }]`。没有被任何扩展的类型认领的文件会交给页面。只有列出了类型时，应用才会带有这个扩展。",
    Platforms: '平台',
    'macOS, Linux, Windows, iOS and Android.': 'macOS、Linux、Windows、iOS 和 Android。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `files`. An extension with `replaces: 'files'` takes it; `without: ['files']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ fileTypes })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `files` 角色。带有 `replaces: 'files'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `without: ['files']` 会去掉它。在设置了 `app({ fileTypes })` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) has each platform's rules.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#files) 介绍了每个平台的规则。',
};
