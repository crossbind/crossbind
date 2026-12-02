// The instance extension's page, its README (extensions/instance/README.md), in Chinese (China), keyed by its English.
export default {
    instance: 'instance',
    'Keeps a desktop app to one instance, handing later launches to the one running.': '让桌面应用只运行一个实例，并把之后的启动交给正在运行的实例。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "A later launch brings the running app's window to the front and hands it its arguments.":
        '之后的启动会把正在运行的应用窗口带到前台，并把启动参数交给它。',
    Options: '选项',
    '`app.singleInstance: true` keeps the app to one instance. On Windows and Linux an app with URL schemes or file types has it without asking, as a link or a file starts the app again there; `false` turns that off.':
        '`app.singleInstance: true` 让应用只运行一个实例。在 Windows 和 Linux 上，带有 URL scheme 或文件类型的应用会自动启用它，因为在这些平台上，链接或文件会再次启动应用；设为 `false` 可以关闭这一行为。',
    Platforms: '平台',
    'macOS, Linux and Windows. A phone keeps every app to one instance itself.':
        'macOS、Linux 和 Windows。手机本身就会让每个应用只运行一个实例。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `instance`. An extension with `replaces: 'instance'` takes it; `app: { without: ['instance'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.singleInstance` is true stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `instance` 角色。带有 `replaces: 'instance'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['instance'] }` 会去掉它。在 `app.singleInstance` 为 true 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) has how a launch is handed over.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#one-instance) 介绍了启动是如何移交的。',
};
