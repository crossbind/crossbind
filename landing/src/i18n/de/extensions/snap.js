// The snap extension's page, its README (extensions/snap/README.md), in German, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'Das Snap einer Linux-App, strikt abgeschottet, für den Snap Store.',
    npm: 'npm',
    Source: 'Quelle',
    Use: 'Verwendung',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'Ein Linux-Build schreibt dann ein `.snap`, benannt nach der App und ihrer Architektur, neben den Ordner der App. Es enthält nur die App: WebKitGTK und GTK kommen aus dem GNOME-Laufzeit-Snap, das snapd mit ihm installiert.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'Probiere es auf einem Linux-Rechner mit `sudo snap install --dangerous ./my-app-linux-x64.snap` aus und sende es dann mit [`snapStore()`](/guide/snap-store/) an den Snap Store.',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'Der Store aktualisiert die App. Eine Vorabversion wie `1.2.3-beta.1` lässt er nur in seine Kanäle `edge` und `beta`.',
    Permissions: 'Berechtigungen',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'Ein Snap erreicht nur, was seine Plugs nennen. Fenster, Ton, Netzwerk, Anmeldung und die Dateien des Benutzers bekommt die App ohne Nachfrage. `plugs` ergänzt weitere unter [ihren Namen bei snapd](https://snapcraft.io/docs/supported-interfaces), etwa `camera` und `audio-record`. Diese beiden schaltet der Benutzer in den Systemeinstellungen oder mit `sudo snap connect my-app:camera` ein und öffnet die App erneut.',
    Platforms: 'Plattformen',
    'Linux, x64 and arm64.': 'Linux, x64 und arm64.',
    'Replace or leave out': 'Ersetzen oder weglassen',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "Eine Erweiterung namens `snap` mit einem Installer nimmt ihren Platz ein, und `without: ['snap']` in `crossbind.config.js` lässt sie weg. [Die Referenz](/reference/extension-api/publishers/#installers) sagt, was ein Installer liefert.",
};
