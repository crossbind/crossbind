// The github extension's page, its README (extensions/github/README.md), in Chinese (China), keyed by its English.
export default {
    github: 'github',
    "Puts a desktop app's installers and update on a GitHub release.": '把桌面应用的安装程序和更新放到 GitHub Release 上。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "An upload builds the desktop app and puts its installers, and with `app.updater` its update and the update's manifest, on the draft GitHub release of the version `package.json` gives. A release puts the draft out, with no build.":
        '上传会构建桌面应用，并把它的安装程序（设置了 `app.updater` 时，还有更新及其清单）放到与 `package.json` 版本对应的 GitHub Release 草稿上。发布则在无需构建的情况下把草稿正式发布出去。',
    Platforms: '平台',
    'macOS, Linux and Windows apps.': 'macOS、Linux 和 Windows 应用。',
    'Replace or leave out': '替换或去掉',
    "An extension named `github` with a publisher takes its place, and `app: { without: ['github'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名为 `github` 且带有发布器的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['github'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 说明了发布器需要提供什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) has the token it takes and the address `app.updater.url` points at.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#github-releases) 介绍了它所需的令牌，以及 `app.updater.url` 指向的地址。',
};
