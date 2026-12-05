// The clipboard extension's page, its README (extensions/clipboard/README.md), in Italian, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Il testo degli appunti di sistema, letto e scritto dalla pagina di un’app su macOS, iOS, Android, Windows e Linux. La pagina ha anche `navigator.clipboard` del web, che legge solo a seguito di un gesto di chi la usa; questa estensione legge e scrive in qualsiasi momento il sistema lo consenta a un’app.',
    npm: 'npm',
    Source: 'Codice sorgente',
    Install: 'Installazione',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Questo la installa con il gestore di pacchetti dell’app e la elenca nel `crossbind.config.js` dell’app, il cui host ne incorpora il codice nativo:',
    Use: 'Utilizzo',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Una pagina del ruolo `project`, di un’origine servita da un’estensione, scrive negli appunti su ogni piattaforma, e li legge solo su iOS e Android, che avvisano chi li usa di ogni lettura: altrove l’host le rifiuta la lettura, come rifiuta a una pagina ogni funzione che non indica il ruolo della pagina (vedi [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Piattaforme',
    'iOS asks its user before an app reads what another app copied.':
        'iOS chiede a chi lo usa prima che un’app legga ciò che un’altra app ha copiato.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android consente solo all’app in primo piano di leggere gli appunti, e da Android 13 avvisa chi lo usa quando un’app lo fa.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows attende un momento un’altra app che tiene gli appunti, poi rifiuta la richiesta.',
};
