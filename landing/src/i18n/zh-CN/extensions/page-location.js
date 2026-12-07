// The page-location extension's page, its README (extensions/page-location/README.md), in Chinese (China), keyed by its English.
export default {
    'page-location': 'page-location',
    'navigator.geolocation on macOS, which WKWebView leaves out.': 'macOS 上的 navigator.geolocation，WKWebView 没有提供它。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它随 `@crossbind/extension-app` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    'A macOS page gets `navigator.geolocation`, which WKWebView does not give it, when `app({ permissions })` lists the location. The system asks its user first.':
        '当 `app({ permissions })` 列出位置权限时，macOS 页面就可以使用 WKWebView 本身不提供的 `navigator.geolocation`。系统会先询问用户。',
    Options: '选项',
    "`app({ permissions: { location } })` turns it on, with the reason the system shows, as `{ location: 'To show where you are' }`.":
        "`app({ permissions: { location } })` 会开启它，并提供系统要显示的理由，例如 `{ location: 'To show where you are' }`。",
    Platforms: '平台',
    'macOS alone.': '仅限 macOS。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-location`. An extension with `replaces: 'page-location'` takes it; `without: ['page-location']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions: { location } })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-location` 角色。带有 `replaces: 'page-location'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `without: ['page-location']` 会去掉它。在设置了 `app({ permissions: { location } })` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
