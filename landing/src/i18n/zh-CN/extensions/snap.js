// The snap extension's page, its README (extensions/snap/README.md), in Simplified Chinese, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Linux 应用的 snap，严格隔离，用于 Snap Store。',
    npm: 'npm',
    Source: '来源',
    Use: '用法',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        '之后，Linux 构建会在应用文件夹旁生成一个以应用及其架构命名的 `.snap`。其中只有应用本身：WebKitGTK 和 GTK 来自 snapd 随它一起安装的 GNOME 运行时 snap。',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        '在 Linux 机器上用 `sudo snap install --dangerous ./my-app-linux-x64.snap` 试用，然后用 [`snapStore()`](/guide/snap-store/) 把它发送到 Snap Store。',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        '应用由商店更新。`1.2.3-beta.1` 这样的预发布版本只能进入 `edge` 和 `beta` 渠道。',
    Permissions: '权限',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'snap 只能访问其 plug 列出的内容。窗口、声音、网络、登录和用户的文件，应用无需询问即可使用。`plugs` 按 [snapd 中的名称](https://snapcraft.io/docs/supported-interfaces)添加其他权限，例如 `camera` 和 `audio-record`。这两项由用户在系统设置中或用 `sudo snap connect my-app:camera` 开启，然后重新打开应用。',
    Platforms: '平台',
    'Linux, x64 and arm64.': 'Linux，x64 和 arm64。',
    'Replace or leave out': '替换或去掉',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "名为 `snap` 且带有安装程序的扩展会取代它，`crossbind.config.js` 中的 `without: ['snap']` 则会去掉它。[参考文档](/reference/extension-api/publishers/#installers)说明了安装程序需要提供什么。",
};
