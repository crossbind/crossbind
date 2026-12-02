// The page-dialogs extension's page, its README (extensions/page-dialogs/README.md), in Chinese (China), keyed by its English.
export default {
    'page-dialogs': 'page-dialogs',
    "A page's alert, confirm and prompt, as the system's dialogs.": '把页面的 alert、confirm 和 prompt 显示为系统对话框。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    "The page's `alert()`, `confirm()` and `prompt()` show as the system's own dialogs, under the app's name, or for a page of an origin an extension serves under that origin's label, and the page waits for their answer, as in a browser.":
        '页面的 `alert()`、`confirm()` 和 `prompt()` 会显示为系统自己的对话框，标题为应用的名称；对于来自扩展所提供的源的页面，标题则为该源的标签。页面会像在浏览器中一样等待对话框的答复。',
    Platforms: '平台',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows 和 Android。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-dialogs`. An extension with `replaces: 'page-dialogs'` takes it; `app: { without: ['page-dialogs'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-dialogs` 角色。带有 `replaces: 'page-dialogs'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['page-dialogs'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
