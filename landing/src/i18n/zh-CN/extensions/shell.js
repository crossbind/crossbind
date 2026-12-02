// The shell extension's page, its README (extensions/shell/README.md), in Chinese (China), keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        '在应用之外打开网址和文件、在文件管理器中显示它们、把它们移到回收站。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    Options: '选项',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` 列出 `shell.openPath` 可以打开文件的位置：`data`、`cache`、`logs` 和 `picked`。不设置它时，哪里都不能打开，因为打开一个程序就等于运行它。`shell.revealInFolder` 和 `shell.trash` 可以访问应用自己的文件夹，以及本次运行期间通过对话框选择的内容。应用的原生代码用 `invoke()` 按名称调用这些函数时，可以访问任何路径。角色为 `project` 的页面（来自扩展提供的源）只能使用 `shell.openExternal`，并且和任何页面一样，只能用于 http、https 或 mailto 地址。',
    Platforms: '平台',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` 适用于 macOS、Linux、Windows 和 iOS；其他函数仅适用于桌面。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `shell` 角色。带有 `replaces: 'shell'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['shell'] }` 会去掉它。在 `app.openPath` 列出了位置的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) 介绍了每个函数。',
};
