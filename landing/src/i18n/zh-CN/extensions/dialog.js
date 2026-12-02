// The dialog extension's page, its README (extensions/dialog/README.md), in Chinese (China), keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.': '在所有平台上提供打开对话框和消息对话框，在桌面上提供保存对话框。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` 和 `dialog.save` 会以用户选择的内容完成，用户取消时则为 `null`；`dialog.message` 会以所点击按钮的索引完成。通过对话框选择的文件，在本次运行期间可以被页面的 `shell` 函数访问。同一时间只显示一个对话框，显示期间再请求另一个会被拒绝；但如果某个消息对话框的调用已被取消、它仍在关闭中，这时请求的对话框会等它关闭后再显示。',
    Platforms: '平台',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` 和 `dialog.message` 适用于 macOS、Linux、Windows、iOS 和 Android；`dialog.save` 适用于 macOS、Linux 和 Windows。',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        '在手机上，`dialog.open` 会显示系统的文档选择器（不带标题），并在系统可能清空的临时文件夹中提供所选文件的副本。使用 `directory: true` 时，iOS 应用得到的是文件夹本身，在运行期间可以访问它；Android 只能选择文件。Android 在知道某个扩展名的类型时会按类型筛选，否则允许选择任何文件。手机把页面的文件保存为下载：iOS 上使用导出面板，Android 上使用保存选择器。',
    'Replace or leave out': '替换或去掉',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "它承担 `dialog` 角色。带有 `replaces: 'dialog'` 的扩展会接管这个角色；`crossbind.config.js` 中的 `app: { without: ['dialog'] }` 会去掉它。[指南](/guide/extensions/#replace)介绍了具体做法，[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) 说明了替代扩展需要响应什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) 列出了所有选项。',
};
