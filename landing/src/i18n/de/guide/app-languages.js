// The guide's "App languages" page (src/guide/pages/app-languages.js) in German, keyed by its English.
export default {
    'App languages': 'Sprachen einer App',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Zeige eine crossbind-App in der Sprache ihres Nutzers und lass ihn in der App eine andere wählen.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Liste die Sprachen auf, die deine Seite hat. Die App öffnet sich in der Sprache, die das System bevorzugt, und deine Seite kann die anderen anbieten.',
    'List the languages': 'Sprachen auflisten',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Füge `app()` die Option `languages` hinzu, die Standardsprache zuerst. Gib den Grund für jedes Gerät in allen Sprachen an.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Das System führt diese Sprachen jetzt für deine App auf und zeigt seine eigenen Dialoge und die Menüs einer macOS-App in der verwendeten.',
    'Show the page in it': 'Die Seite darin anzeigen',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` liefert die Sprache, die angezeigt werden soll. Die Texte deiner Seite sind deine eigenen: Lade sie mit einer beliebigen i18n-Bibliothek oder aus einer Datei pro Sprache.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'Das Ereignis `active` kommt, wenn die App wieder in den Vordergrund tritt; inzwischen kann die Sprache in den Systemeinstellungen geändert worden sein.',
    'Let the user choose': 'Den Nutzer wählen lassen',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` merkt sich eine Sprache für diese App, und mit `null` folgt sie wieder dem System. Die Antwort ist dieselbe wie bei `read()`, die Seite wechselt also sofort.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'Unter iOS, macOS und ab Android 13 ist die Wahl die eigene Einstellung des Systems für die App, sodass App und Systemeinstellungen immer übereinstimmen. Android 12, Windows und Linux haben keine solche Einstellung, dort merkt sich die App die Wahl selbst.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Was das System zeichnet, etwa die Menüs einer macOS-App, nimmt die neue Sprache beim nächsten Start der App an. Siehe [die Funktionen](/reference/js/app/#language) und [die Einstellungen](/reference/app/window/#settings).',
    'Right-to-left languages': 'Sprachen von rechts nach links',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Setze für Arabisch, Hebräisch oder Persisch `dir="rtl"` auf der Seite und schreibe deine Stile mit logischen Eigenschaften wie `margin-inline-start`.',
};
