// The page-drops extension's page, its README (extensions/page-drops/README.md), in Chinese (China), keyed by its English.
export default {
    'page-drops': 'page-drops',
    'The paths of files dropped on a desktop page, which a web page never gets.': '拖放到桌面页面上的文件的路径，这是网页永远拿不到的。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    "When its user drops files on a desktop page, the page gets the event `drop`, `{ paths, x, y }`: their absolute paths, which a web page never gets, and where they were dropped. The page's own `drop` event still fires, with its `File`s.":
        '当用户把文件拖放到桌面页面上时，页面会收到 `drop` 事件 `{ paths, x, y }`：其中有这些文件的绝对路径（网页永远拿不到这些路径），以及它们被拖放的位置。页面自己的 `drop` 事件仍会照常触发，并带有对应的 `File` 对象。',
    Platforms: '平台',
    'macOS, Linux and Windows.': 'macOS、Linux 和 Windows。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-drops`. An extension with `replaces: 'page-drops'` takes it; `app: { without: ['page-drops'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-drops` 角色。带有 `replaces: 'page-drops'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['page-drops'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
