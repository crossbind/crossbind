// The clipboard extension's page, its README (extensions/clipboard/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        '系統剪貼簿中的文字，可以在 macOS、iOS、Android、Windows 和 Linux 上從應用程式的頁面讀取和寫入。頁面也有 Web 的 `navigator.clipboard`，但它只有在使用者做出操作時才能讀取；這個擴充功能則在系統允許應用程式存取的任何時候都能讀寫。',
    npm: 'npm',
    Source: '來源',
    Install: '安裝',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        '這會用應用程式的套件管理工具安裝它，並把它列在應用程式的 `crossbind.config.js` 中，宿主會把它的原生程式碼一起建置進去：',
    Use: '用法',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        '角色為 `project`、來源由某個擴充功能提供的頁面，可以在所有平台上寫入剪貼簿，但只能在 iOS 和 Android 上讀取，而這兩個系統每次讀取都會告知使用者：在其他平台上，宿主會拒絕讓它讀取，就像宿主會拒絕頁面呼叫任何沒有指名該頁面角色的函式一樣（請參閱 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)）。',
    Platforms: '平台',
    'iOS asks its user before an app reads what another app copied.': '應用程式要讀取其他應用程式複製的內容之前，iOS 會先詢問使用者。',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android 只允許位於前景的應用程式讀取剪貼簿，從 Android 13 起，還會在應用程式讀取時告知使用者。',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        '如果剪貼簿被其他應用程式佔用，Windows 會等待片刻，然後拒絕。',
};
