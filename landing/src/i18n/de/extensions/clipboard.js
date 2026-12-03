// The clipboard extension's page, its README (extensions/clipboard/README.md), in German, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'Der Text der Systemzwischenablage, gelesen und geschrieben von der Seite einer App unter macOS, iOS, Android, Windows und Linux. Die Seite hat auch das `navigator.clipboard` des Webs, das nur auf eine Geste hin liest; diese Erweiterung liest und schreibt jederzeit, wenn das System es einer App erlaubt.',
    npm: 'npm',
    Source: 'Quelle',
    Install: 'Installation',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'Das installiert sie mit dem Paketmanager der App und trägt sie in `crossbind.config.js` der App ein, deren Host ihren nativen Code einkompiliert:',
    Use: 'Verwendung',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'Eine Seite der Rolle `project` aus einem Ursprung, den eine Erweiterung bereitstellt, schreibt die Zwischenablage auf jeder Plattform und liest sie nur unter iOS und Android, die bei jedem Lesen Bescheid geben: Anderswo verweigert der Host ihr das Lesen, wie er einer Seite jede Funktion verweigert, die die Rolle der Seite nicht nennt (siehe [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'Plattformen',
    'iOS asks its user before an app reads what another app copied.':
        'iOS fragt nach, bevor eine App liest, was eine andere App kopiert hat.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'Android lässt nur die App im Vordergrund die Zwischenablage lesen und meldet ab Android 13, wenn eine es tut.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'Windows wartet einen Moment auf eine andere App, die die Zwischenablage hält, und lehnt dann ab.',
};
