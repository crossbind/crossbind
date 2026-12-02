// The page-navigation extension's page, its README (extensions/page-navigation/README.md), in Chinese (China), keyed by its English.
export default {
    'page-navigation': 'page-navigation',
    "Loads the app's pages and the origins it lists, and opens other links the user follows in the browser.":
        '加载应用的页面及其列出的源，并在浏览器中打开用户点击的其他链接。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    "The app's own pages load, and so do those of the origins `app.navigation.load` lists. A link to another origin that the user follows opens in the default browser; any other navigation loads nothing. It also holds `page-authentication` and answers nothing there, so the host cancels HTTP sign-ins and certificate errors; an extension that takes `page-authentication` can answer them.":
        '应用自己的页面会加载，`app.navigation.load` 列出的源的页面也会加载。用户点击的指向其他源的链接会在默认浏览器中打开；其他任何导航都不会加载内容。它还承担 `page-authentication` 角色，但在那里不做任何响应，因此宿主会取消 HTTP 登录和证书错误；接管 `page-authentication` 的扩展可以响应它们。',
    Options: '选项',
    "`app.navigation.load` lists the origins that load in the app, as `['https://login.example.com']`.":
        "`app.navigation.load` 列出在应用中加载的源，例如 `['https://login.example.com']`。",
    Platforms: '平台',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows 和 Android。',
    'Replace or leave out': '替换或去掉',
    "It holds the roles `page-authentication` and `page-navigation`. An extension with `replaces: 'page-authentication'` takes that role alone, and this one keeps the rest; `app: { without: ['page-navigation'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.navigation` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-authentication` 和 `page-navigation` 角色。带有 `replaces: 'page-authentication'` 的扩展只接管这一个角色，其余角色仍由这个扩展承担；`crossbind.config.js` 中的 `app: { without: ['page-navigation'] }` 会去掉它。在设置了 `app.navigation` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
