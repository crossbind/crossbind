// The guide's "App languages" page (src/guide/pages/app-languages.js) in Chinese (Taiwan), keyed by its English.
export default {
    'App languages': '應用程式的語言',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        '用使用者的語言顯示 crossbind 應用程式，並讓使用者在應用程式中選擇其他語言。',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        '列出你的頁面支援的語言。應用程式會以使用者系統偏好的語言開啟，你的頁面也可以提供其他語言。',
    'List the languages': '列出語言',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        '在 `app()` 中加入 `languages`，預設語言放在最前面。用其中每種語言寫明使用各裝置的理由。',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        '現在，系統會為你的應用程式列出這些語言，並用目前的語言顯示系統本身的對話框和 macOS 應用程式的選單。',
    'Show the page in it': '用該語言顯示頁面',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` 傳回要顯示的語言。頁面的文字由你自己管理：可以用任何 i18n 函式庫載入，也可以為每種語言準備一個檔案。',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        '應用程式回到前景時會觸發 `active` 事件，這時使用者可能已經在系統設定中變更了語言。',
    'Let the user choose': '讓使用者選擇',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` 為這個應用程式保存一種語言，傳入 `null` 則重新跟隨系統。它的傳回值與 `read()` 相同，因此頁面會立即改變。',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        '在 iOS、macOS 和 Android 13 或更新版本上，這個選擇就是系統為應用程式提供的設定，因此應用程式與系統設定始終一致。Android 12、Windows 和 Linux 沒有這樣的設定，由應用程式自行保存選擇。',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        '由系統繪製的內容，例如 macOS 應用程式的選單，會在應用程式下次啟動時換成新語言。請參閱[函式](/reference/js/app/#language)和[設定](/reference/app/window/#settings)。',
    'Right-to-left languages': '從右到左書寫的語言',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        '對於阿拉伯文、希伯來文或波斯文，請在頁面上設定 `dir="rtl"`，並使用 `margin-inline-start` 等邏輯屬性撰寫樣式。',
};
