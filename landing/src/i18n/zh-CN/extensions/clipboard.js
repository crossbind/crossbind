// The clipboard extension's page, its README (extensions/clipboard/README.md), in Chinese (China), keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        '在 macOS、iOS、Android、Windows 和 Linux 上，从应用的页面读写系统剪贴板中的文本。页面也可以使用 Web 的 `navigator.clipboard`，但它只能在用户操作时读取；而这个扩展可以在系统允许应用访问的任何时候读写。',
    npm: 'npm',
    Source: '来源',
    Install: '安装',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        '这会用应用的包管理器安装它，并把它列入应用的 `crossbind.config.js`，应用的宿主会把它的原生代码一起构建进去：',
    Use: '用法',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        '角色为 `project` 的页面（来自扩展提供的源）在所有平台上都可以写入剪贴板，但只能在 iOS 和 Android 上读取，这两个系统会在每次读取时告知用户：在其他平台上，宿主会拒绝它读取，就像宿主会拒绝页面调用任何没有写明该页面角色的函数一样（参见 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)）。',
    Platforms: '平台',
    'iOS asks its user before an app reads what another app copied.': '应用读取另一个应用复制的内容之前，iOS 会先询问用户。',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android 只允许位于前台的应用读取剪贴板，并且从 Android 13 起，会在应用读取时告知用户。',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        '如果另一个应用占用着剪贴板，Windows 会稍等片刻，然后拒绝。',
};
