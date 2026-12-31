// The guide's "App languages" page (src/guide/pages/app-languages.js) in Chinese (China), keyed by its English.
export default {
    'App languages': '应用的语言',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        '用用户的语言显示 crossbind 应用，并让用户在应用中选择其他语言。',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        '列出你的页面支持的语言。应用会以用户系统首选的语言打开，你的页面也可以提供其他语言。',
    'List the languages': '列出语言',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        '在 `app()` 中添加 `languages`，默认语言放在最前面。用其中每种语言写明使用各设备的理由。',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        '现在，系统会为你的应用列出这些语言，并用当前语言显示系统自己的对话框和 macOS 应用的菜单。',
    'Show the page in it': '用该语言显示页面',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` 返回要显示的语言。页面的文字由你自己管理：可以用任何 i18n 库加载，也可以为每种语言准备一个文件。',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        '应用回到前台时会触发 `active` 事件，此时用户可能已经在系统设置中更改了语言。',
    'Let the user choose': '让用户选择',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` 为此应用保存一种语言，传入 `null` 则重新跟随系统。它的返回值与 `read()` 相同，因此页面会立即改变。',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        '在 iOS、macOS 和 Android 13 或更高版本上，这个选择就是系统为应用提供的设置，因此应用与系统设置始终一致。Android 12、Windows 和 Linux 没有这样的设置，由应用自行保存选择。',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        '由系统绘制的内容，例如 macOS 应用的菜单，会在应用下次启动时换成新语言。参见[函数](/reference/js/app/#language)和[设置](/reference/app/window/#settings)。',
    'Right-to-left languages': '从右到左书写的语言',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        '对于阿拉伯语、希伯来语或波斯语，请在页面上设置 `dir="rtl"`，并使用 `margin-inline-start` 等逻辑属性编写样式。',
};
