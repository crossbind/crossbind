// The zip extension's page, its README (extensions/zip/README.md), in Chinese (China), keyed by its English.
export default {
    zip: 'zip',
    'A Windows zip, for those who take no setup program.': 'Windows zip 文件，供不想使用安装包的用户使用。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它随 `@crossbind/extension-app` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    'A Windows build writes a `.zip` of the signed app beside its folder. It registers nothing on the system.':
        'Windows 构建会在应用文件夹旁边写入一个包含已签名应用的 `.zip`。它不会在系统中注册任何东西。',
    Platforms: '平台',
    'Windows, x64 and arm64.': 'Windows，x64 和 arm64。',
    'Replace or leave out': '替换或去掉',
    "An extension named `zip` with an installer takes its place, and `without: ['zip']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "名为 `zip` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `without: ['zip']` 则会去掉它。[参考文档](/reference/extension-api/publishers/#installers)说明了安装程序需要提供什么。",
    "[The reference](/reference/app/installers/#installers) has every installer, and `app({ installers })` names those a build runs, as `['dmg']`.":
        "[参考文档](/reference/app/installers/#installers)列出了所有安装程序，`app({ installers })` 指定构建要运行哪些安装程序，例如 `['dmg']`。",
};
