// The dmg extension's page, its README (extensions/dmg/README.md), in Chinese (China), keyed by its English.
export default {
    dmg: 'dmg',
    'A macOS disk image, which is also what Apple notarizes.': 'macOS 磁盘映像，也是 Apple 进行公证的对象。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    'A macOS build writes a `.dmg` named after the app beside it: a window with the app and a link to Applications, which its user drags it to. With a Developer ID and an App Store Connect key, the disk image is what Apple notarizes.':
        'macOS 构建会在应用旁边写入一个以应用命名的 `.dmg`：一个窗口，里面有应用和指向“应用程序”文件夹的链接，用户把应用拖进去即可。有 Developer ID 和 App Store Connect 密钥时，Apple 公证的就是这个磁盘映像。',
    Platforms: '平台',
    'macOS.': 'macOS。',
    'Replace or leave out': '替换或去掉',
    "An extension named `dmg` with an installer takes its place, and `app: { without: ['dmg'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名为 `dmg` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['dmg'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 说明了安装程序需要提供什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安装程序，`app.installers` 指定构建要运行哪些安装程序，例如 `['dmg']`。",
};
