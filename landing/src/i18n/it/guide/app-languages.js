// The guide's "App languages" page (src/guide/pages/app-languages.js) in Italian, keyed by its English.
export default {
    'App languages': 'Lingue di un’app',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'Mostra un’app crossbind nella lingua di chi la usa e lascia scegliere un’altra lingua nell’app.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'Elenca le lingue della tua pagina. L’app si apre in quella preferita dal sistema di chi la usa, e la tua pagina può offrire le altre.',
    'List the languages': 'Elencare le lingue',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'Aggiungi `languages` ad `app()`, con la lingua predefinita per prima. Dai il motivo di ogni dispositivo in ognuna di esse.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'Ora il sistema elenca queste lingue per la tua app, e mostra le proprie finestre di dialogo e i menu di un’app macOS in quella in uso.',
    'Show the page in it': 'Mostrare la pagina in quella lingua',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        '`language.read()` risponde con la lingua da mostrare. I testi della pagina sono tuoi: caricali con qualsiasi libreria i18n, o da un file per ogni lingua.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'L’evento `active` arriva quando l’app torna in primo piano; nel frattempo la lingua può essere cambiata nelle impostazioni del sistema.',
    'Let the user choose': 'Lasciare scegliere all’utente',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        '`language.choose()` conserva una lingua per questa app, e `null` segue di nuovo il sistema. Risponde come `read()`, quindi la pagina cambia subito.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'Su iOS, macOS e Android 13 o versioni successive la scelta è l’impostazione propria del sistema per l’app, quindi l’app e le impostazioni del sistema coincidono sempre. Android 12, Windows e Linux non hanno un’impostazione simile, e l’app conserva la scelta da sé.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'Ciò che disegna il sistema, come i menu di un’app macOS, prende la nuova lingua al successivo avvio dell’app. Vedi [le funzioni](/reference/js/app/#language) e [le impostazioni](/reference/app/window/#settings).',
    'Right-to-left languages': 'Lingue da destra a sinistra',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'Imposta `dir="rtl"` sulla pagina per l’arabo, l’ebraico o il persiano, e scrivi gli stili con proprietà logiche, come `margin-inline-start`.',
};
