// The page-permissions extension's page, its README (extensions/page-permissions/README.md), in Chinese (China), keyed by its English.
export default {
    'page-permissions': 'page-permissions',
    'What a page may use, such as the camera and the microphone.': '页面可以使用的功能，例如摄像头和麦克风。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/extension-app`: there is nothing to install or list.':
        '它随 `@crossbind/extension-app` 一起提供：无需安装，也无需列出。',
    'What it does': '作用',
    "The page gets the devices `app({ permissions })` lists, such as the camera and the microphone, and the clipboard's text on a user gesture, and nothing else, so the webview never asks the app's user anything itself. The system still asks for each device.":
        '页面可以使用 `app({ permissions })` 列出的设备（例如摄像头和麦克风），以及在用户操作时读取剪贴板中的文本，除此之外什么也不能用，因此 webview 自己永远不会向应用的用户询问任何事。系统仍会为每个设备询问用户。',
    Options: '选项',
    "`app({ permissions })` lists each device with the reason the system shows, as `{ camera: 'To scan barcodes' }`.":
        "`app({ permissions })` 列出每个设备，以及系统要显示的理由，例如 `{ camera: 'To scan barcodes' }`。",
    Platforms: '平台',
    'macOS, iOS, Linux, Windows and Android.': 'macOS、iOS、Linux、Windows 和 Android。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `page-permissions`. An extension with `replaces: 'page-permissions'` takes it; `without: ['page-permissions']` in `crossbind.config.js` leaves it out. Leaving it out while `app({ permissions })` is set stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `page-permissions` 角色。带有 `replaces: 'page-permissions'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `without: ['page-permissions']` 会去掉它。在设置了 `app({ permissions })` 的情况下去掉它，会使构建停止。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) has the hooks a replacement answers.':
        '[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-pages-requests) 列出了替代扩展需要响应的钩子。',
};
