// The page-files extension's page, its README (extensions/page-files/README.md), in Chinese (China), keyed by its English.
export default {
    'page-files': 'page-files',
    "The system's picker for a page's file input, on macOS and Android.": '在 macOS 和 Android 上，为页面的文件输入提供系统的文件选择器。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    "A page's file input opens the system's picker, with the types and the multiple choice the input asks for. The picker closes as its page goes before its user picks: as another page replaces it, its origin ends or its window closes.":
        '页面的文件输入会打开系统的文件选择器，并按照输入所要求的类型和多选设置显示。如果页面在用户选择之前离开（被另一个页面取代、它的源结束或窗口关闭），选择器也会随之关闭。',
    Platforms: '平台',
    'macOS and Android; the other webviews show their own picker.': 'macOS 和 Android；其他 webview 会显示它们自己的选择器。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-files`. An extension with `replaces: 'page-files'` takes it; `app: { without: ['page-files'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-files` 角色。带有 `replaces: 'page-files'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['page-files'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
