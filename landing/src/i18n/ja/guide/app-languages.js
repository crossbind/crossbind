// The guide's "App languages" page (src/guide/pages/app-languages.js) in Japanese, keyed by its English.
export default {
    'App languages': 'アプリの言語',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'crossbind アプリをユーザーの言語で表示し、アプリの中で別の言語を選べるようにします。',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'ページが対応する言語を列挙します。アプリはユーザーのシステムが優先する言語で開き、ページはほかの言語も選べるようにできます。',
    'List the languages': '言語を列挙する',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        '`app()` に `languages` を追加し、既定の言語を先頭に置きます。デバイスごとの理由は、すべての言語で書きます。',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'これで、システムがアプリの言語としてこれらを一覧に表示し、システムのダイアログと macOS アプリのメニューを使用中の言語で表示します。',
    'Show the page in it': 'その言語でページを表示する',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` は、表示する言語を返します。ページの文言は自分で用意します。好みの i18n ライブラリか、言語ごとのファイルから読み込んでください。',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        '`active` イベントは、アプリが前面に戻ったときに届きます。その間に、ユーザーがシステムの設定で言語を変えている可能性があります。',
    'Let the user choose': 'ユーザーが選べるようにする',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` はこのアプリの言語を保存し、`null` を渡すと再びシステムに従います。`read()` と同じ値を返すので、ページはすぐに切り替わります。',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'iOS、macOS、Android 13 以降では、この選択がシステムのアプリごとの設定そのものなので、アプリとシステムの設定は常に一致します。Android 12、Windows、Linux にはそのような設定がないため、アプリが選択を自分で保存します。',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'macOS アプリのメニューのようにシステムが描くものは、次にアプリを起動したときに新しい言語になります。[関数](/reference/js/app/#language)と[設定](/reference/app/window/#settings)を参照してください。',
    'Right-to-left languages': '右から左に書く言語',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'アラビア語、ヘブライ語、ペルシア語ではページに `dir="rtl"` を設定し、スタイルは `margin-inline-start` のような論理プロパティで書きます。',
};
