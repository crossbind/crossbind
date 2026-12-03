// The clipboard extension's page, its README (extensions/clipboard/README.md), in French, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Le texte du presse-papiers du système, lu et écrit depuis la page d’une app sur macOS, iOS, Android, Windows et Linux. La page dispose aussi du `navigator.clipboard` du Web, qui ne lit que lors d’un geste utilisateur\u202f; cette extension lit et écrit à tout moment, dès que le système le permet à une app.',
    npm: 'npm',
    Source: 'Code source',
    Install: 'Installation',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Cette commande l’installe avec le gestionnaire de paquets de l’app et la déclare dans le fichier `crossbind.config.js` de l’app, dont l’hôte compile alors le code natif de l’extension\u00a0:',
    Use: 'Utilisation',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Une page de rôle `project`, d’une origine que sert une extension, écrit dans le presse-papiers sur toutes les plateformes, et ne le lit que sur iOS et Android, qui signalent chaque lecture\u00a0: ailleurs, l’hôte lui refuse la lecture, comme il refuse à une page toute fonction qui ne nomme pas le rôle de la page (voir [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Plateformes',
    'iOS asks its user before an app reads what another app copied.':
        'iOS demande l’autorisation avant qu’une app lise ce qu’une autre app a copié.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android ne laisse que l’app au premier plan lire le presse-papiers et, depuis Android 13, signale chaque lecture.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows attend un instant quand une autre app détient le presse-papiers, puis rejette l’appel.',
};
