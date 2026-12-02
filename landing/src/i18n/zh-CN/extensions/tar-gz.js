// The tar-gz extension's page, its README (extensions/tar-gz/README.md), in Chinese (China), keyed by its English.
export default {
    'tar-gz': 'tar-gz',
    'A Linux archive, which a Linux app updates itself from.': 'Linux 归档文件，Linux 应用通过它自行更新。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    'A Linux build writes a `.tar.gz` named after the app beside its folder: the app, which unpacks anywhere its user can write and registers nothing. A Linux app with `app.updater` updates itself from it.':
        'Linux 构建会在应用文件夹旁边写入一个以应用命名的 `.tar.gz`：里面就是应用本身，可以解压到用户有写入权限的任何位置，不会在系统中注册任何东西。设置了 `app.updater` 的 Linux 应用会通过它自行更新。',
    Platforms: '平台',
    'Linux, x64 and arm64.': 'Linux，x64 和 arm64。',
    'Replace or leave out': '替换或去掉',
    "An extension named `tar-gz` with an installer takes its place, and `app: { without: ['tar-gz'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名为 `tar-gz` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['tar-gz'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 说明了安装程序需要提供什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安装程序，`app.installers` 指定构建要运行哪些安装程序，例如 `['dmg']`。",
};
