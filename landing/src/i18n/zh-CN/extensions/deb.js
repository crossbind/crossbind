// The deb extension's page, its README (extensions/deb/README.md), in Chinese (China), keyed by its English.
export default {
    deb: 'deb',
    'A Debian package for Linux, whose dependencies bring WebKitGTK.': 'Linux 的 Debian 包，它的依赖会带上 WebKitGTK。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    'A Linux build writes a `.deb` named after the app beside its folder. Its dependencies bring the WebKitGTK and GTK the app runs on, and whatever its extensions list.':
        'Linux 构建会在应用文件夹旁边写入一个以应用命名的 `.deb`。它的依赖会带上应用运行所需的 WebKitGTK 和 GTK，以及应用的扩展所列出的任何依赖。',
    Platforms: '平台',
    'Linux, x64 and arm64.': 'Linux，x64 和 arm64。',
    'Replace or leave out': '替换或去掉',
    "An extension named `deb` with an installer takes its place, and `app: { without: ['deb'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名为 `deb` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['deb'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 说明了安装程序需要提供什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安装程序，`app.installers` 指定构建要运行哪些安装程序，例如 `['dmg']`。",
};
