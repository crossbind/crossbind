// The clipboard extension's page, its README (extensions/clipboard/README.md), in Polish, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Tekst schowka systemowego, odczytywany i zapisywany ze strony aplikacji w systemach macOS, iOS, Android, Windows i Linux. Strona ma też webowe `navigator.clipboard`, które odczytuje tylko po geście użytkownika; to rozszerzenie odczytuje i zapisuje w każdej chwili, w której system na to pozwala aplikacji.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    Install: 'Instalacja',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'To polecenie instaluje je menedżerem pakietów aplikacji i wpisuje do `crossbind.config.js` aplikacji, której host wkompilowuje jego kod natywny:',
    Use: 'Użycie',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Strona z rolą `project`, ze źródła obsługiwanego przez rozszerzenie, zapisuje schowek na każdej platformie, a odczytuje go tylko w systemach iOS i Android, które informują użytkownika o każdym odczycie: gdzie indziej host odmawia jej odczytu, tak jak odmawia stronie każdej funkcji, która nie wymienia roli strony (zobacz [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Platformy',
    'iOS asks its user before an app reads what another app copied.':
        'iOS pyta użytkownika, zanim aplikacja odczyta to, co skopiowała inna aplikacja.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android pozwala odczytywać schowek tylko aplikacji na pierwszym planie, a od wersji Android 13 informuje użytkownika, gdy któraś to robi.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows czeka chwilę na inną aplikację, która trzyma schowek, a potem odrzuca żądanie.',
};
