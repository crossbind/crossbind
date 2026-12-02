// The page-downloads extension's page, its README (extensions/page-downloads/README.md), in Chinese (China), keyed by its English.
export default {
    'page-downloads': 'page-downloads',
    "Where a page's downloads go, asking on macOS, iOS and Android and saving to Downloads on Linux.":
        '页面下载的文件保存到哪里：在 macOS、iOS 和 Android 上会询问用户，在 Linux 上则保存到“下载”文件夹。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    "A download the page starts, as a link with the `download` attribute, asks where to save: in a save panel on macOS, in the system's export sheet on iOS and in its save picker on Android. On Linux it goes to the user's Downloads folder.":
        '页面发起的下载（例如带有 `download` 属性的链接）会询问保存位置：macOS 上使用存储面板，iOS 上使用系统的导出面板，Android 上使用系统的保存选择器。在 Linux 上，下载会保存到用户的“下载”文件夹。',
    Platforms: '平台',
    'macOS, iOS, Android and Linux; on Windows, WebView2 shows its own downloads.':
        'macOS、iOS、Android 和 Linux；在 Windows 上，WebView2 会显示它自己的下载界面。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-downloads`. An extension with `replaces: 'page-downloads'` takes it; `app: { without: ['page-downloads'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-downloads` 角色。带有 `replaces: 'page-downloads'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['page-downloads'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
