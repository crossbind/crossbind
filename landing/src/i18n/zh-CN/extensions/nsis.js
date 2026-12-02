// The nsis extension's page, its README (extensions/nsis/README.md), in Chinese (China), keyed by its English.
export default {
    nsis: 'nsis',
    'A Windows setup program, which a Windows app updates itself from.': 'Windows 安装包，Windows 应用也通过它自行更新。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "A Windows build writes a `-setup.exe` named after the app beside its folder. It installs the app for the current user, with a Start menu shortcut, its URL schemes and file types, and an uninstaller; Settings lists the app with `package.json`'s `author` as its publisher. With a signing key in the environment, the setup program and its uninstaller are signed. A Windows app with `app.updater` updates itself from it.":
        'Windows 构建会在应用文件夹旁边写入一个以应用命名的 `-setup.exe`。它为当前用户安装应用，并创建“开始”菜单快捷方式、注册应用的 URL scheme 和文件类型，以及卸载程序；“设置”中列出的应用会以 `package.json` 的 `author` 作为发布者。环境中有签名密钥时，安装包及其卸载程序都会被签名。设置了 `app.updater` 的 Windows 应用会通过它自行更新。',
    Platforms: '平台',
    'Windows.': 'Windows。',
    "It carries NSIS 3.11's license (zlib, and MIT for its System plugin), whose stub and plugins the setup program holds, in `third_party/nsis/`; provenance in its README.":
        '它在 `third_party/nsis/` 中附带了 NSIS 3.11 的许可证（zlib，其 System 插件为 MIT），因为安装包中包含 NSIS 的存根程序和插件；来源说明见其中的 README。',
    'Replace or leave out': '替换或去掉',
    "An extension named `nsis` with an installer takes its place, and `app: { without: ['nsis'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) says what one gives.":
        "名为 `nsis` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['nsis'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#installers) 说明了安装程序需要提供什么。",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) has every installer, and `app.installers` names those a build runs, as `['dmg']`.":
        "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#installers) 列出了所有安装程序，`app.installers` 指定构建要运行哪些安装程序，例如 `['dmg']`。",
};
