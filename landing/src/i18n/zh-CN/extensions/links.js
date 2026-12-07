// The links extension's page, its README (extensions/links/README.md), in Chinese (China), keyed by its English.
export default {
    links: 'links',
    'URL schemes and, on a phone, the https links of your sites.': 'URL scheme，以及手机上你的网站的 https 链接。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它随 `@crossbind/extension-app` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    'Listening first, then asking, misses no link, the one the app was launched with among them.':
        '先监听、再查询，就不会错过任何链接，包括启动应用时所用的那个链接。',
    Options: '选项',
    "`app({ urlSchemes })` names the schemes whose links open the app, as `['myapp']`, and on iOS and Android `app({ links })` the https links of your sites, as `['example.com/invite']`. The app has this extension only where one of them is set.":
        "`app({ urlSchemes })` 指定哪些 scheme 的链接会打开应用，例如 `['myapp']`；在 iOS 和 Android 上，`app({ links })` 指定你的网站中会打开应用的 https 链接，例如 `['example.com/invite']`。只有设置了其中之一时，应用才会带有这个扩展。",
    Platforms: '平台',
    'URL schemes on macOS, Linux, Windows, iOS and Android; https links on iOS and Android.':
        'URL scheme 适用于 macOS、Linux、Windows、iOS 和 Android；https 链接适用于 iOS 和 Android。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `links`. An extension with `replaces: 'links'` takes it; `without: ['links']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ urlSchemes })` or `app({ links })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `links` 角色。带有 `replaces: 'links'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `without: ['links']` 会去掉它。在设置了 `app({ urlSchemes })` 或 `app({ links })` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) has the rules of each.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#links) 介绍了两者各自的规则。',
};
