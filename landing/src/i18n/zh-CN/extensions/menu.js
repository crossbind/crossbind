// The menu extension's page, its README (extensions/menu/README.md), in Chinese (China), keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.": '应用的菜单和上下文菜单、托盘图标和系统通知。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        '点击带 id 的菜单项会触发 `menu` 事件；`menu.popup` 会在页面的指定位置打开上下文菜单。',
    Platforms: '平台',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS、Linux 和 Windows；`menu.setDock` 仅适用于 macOS。在手机上，每个调用都会被拒绝。Linux 的托盘及其通知通过 D-Bus 实现，Windows 的通知则显示为托盘图标的气泡提示。',
    'Replace or leave out': '替换或去掉',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `menu`、`notification` 和 `tray` 角色。带有 `replaces: 'menu'` 的扩展只接管这一个角色，其余角色仍由这个扩展承担；`crossbind.config.js` 中的 `app: { without: ['menu'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) 介绍了菜单项，[托盘与通知](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications)一节介绍了其余部分。',
};
