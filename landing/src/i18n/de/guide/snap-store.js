// The guide's "Snap Store" page (src/guide/pages/snap-store.js) in German, keyed by its English.
export default {
    'Snap Store': 'Snap Store',
    'Release a Linux app in the Snap Store with one command, to its testers first and then to everyone, with its page kept in files.':
        'Veröffentliche eine Linux-App mit einem Befehl im Snap Store, zuerst für ihre Testgruppe und dann für alle, mit ihrer Seite in Dateien.',
    "`crossbind upload snap-store -p linux` builds the Linux app's snaps, x64 and arm64, and puts them out to the testers of a Snap Store channel, `edge` unless you name another; `crossbind release snap-store -p linux` then puts them out to everyone.":
        '`crossbind upload snap-store -p linux` baut die Snaps der Linux-App, x64 und arm64, und gibt sie für die Testgruppe eines Kanals des Snap Store frei, `edge`, sofern du keinen anderen nennst; `crossbind release snap-store -p linux` gibt sie dann für alle frei.',
    'What it needs': 'Voraussetzungen',
    'Both extensions: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installs and lists them.':
        'Beide Erweiterungen: `crossbind add @crossbind/extension-snap @crossbind/extension-snap-store` installiert sie und listet sie auf.',
    "The snap's name, registered to your account on [the Store's page](https://dashboard.snapcraft.io/register-snap/). It is the `name` in `crossbind.config.js`, in lower case with a hyphen for each underscore and dot.":
        'Den Namen des Snaps, auf [der Seite des Stores](https://dashboard.snapcraft.io/register-snap/) für dein Konto registriert. Es ist der `name` in `crossbind.config.js`, in Kleinbuchstaben und mit einem Bindestrich für jeden Unterstrich und Punkt.',
    'A [sign-in](#sign-in) to that account.': 'Eine [Anmeldung](#sign-in) bei diesem Konto.',
    'The upload checks all of it before the build, and `crossbind store snap-store` lists it at any time, with what each channel has now.':
        'Der Upload prüft all das vor dem Build, und `crossbind store snap-store` listet es jederzeit auf, zusammen mit dem, was jeder Kanal gerade hat.',
    'Signing in': 'Anmeldung',
    "The Snap Store takes uploads from an Ubuntu One account. The first upload in a terminal signs you in to it in your browser, on Ubuntu One's own page, so crossbind never sees your password. The browser has to run on the same machine. The system keychain keeps the sign-in, which lasts a year; `crossbind config delete SNAP_STORE_CREDENTIALS` removes it.":
        'Der Snap Store nimmt Uploads von einem Ubuntu-One-Konto an. Der erste Upload im Terminal meldet dich in deinem Browser dort an, auf der eigenen Seite von Ubuntu One, sodass crossbind dein Passwort nie sieht. Der Browser muss auf demselben Rechner laufen. Der Schlüsselbund des Systems bewahrt die Anmeldung auf, die ein Jahr gilt; `crossbind config delete SNAP_STORE_CREDENTIALS` entfernt sie.',
    'Channels and rollouts': 'Kanäle und Roll-outs',
    'The testing channel an upload puts the snaps on: `edge`, `beta` or `candidate`. A prerelease version, such as `1.2.3-beta.1`, goes to `edge` and `beta` alone.':
        'Der Testkanal, auf den ein Upload die Snaps stellt: `edge`, `beta` oder `candidate`. Eine Vorabversion wie `1.2.3-beta.1` geht nur auf `edge` und `beta`.',
    'Testers get the app with `sudo snap install <name> --edge`. The Store checks each snap, and a person may look at the first one and at one with a new permission: the upload says so, and the snap goes out to its channel once it is let through.':
        'Die Testgruppe bekommt die App mit `sudo snap install <name> --edge`. Der Store prüft jedes Snap, und das erste sowie eines mit einer neuen Berechtigung sieht sich eventuell ein Mensch an: Der Upload sagt das, und das Snap erscheint auf seinem Kanal, sobald es freigegeben ist.',
    '`crossbind release snap-store` puts the newest snaps the testing channels have on `stable`, with no build, after the [page](#page). `--rollout 10` gives them to that percent of the devices first, and a release with a higher `--rollout`, or none, raises it.':
        '`crossbind release snap-store` sendet zuerst die [Seite](#page) und stellt dann ohne Build die neuesten Snaps der Testkanäle auf `stable`. `--rollout 10` gibt sie zuerst diesem Prozentsatz der Geräte, und eine Freigabe mit höherem `--rollout` oder ohne erhöht ihn.',
    "The app's page": 'Die Seite der App',
    "The first snap brings its title, summary and description to the page. A release or `crossbind store snap-store --send` adds the app's icon where the page has none. `store/snap-store` holds the rest, in one language, as the Snap Store shows a page in one:":
        'Das erste Snap bringt seinen Titel, seine Zusammenfassung und seine Beschreibung auf die Seite mit. Ein Release oder `crossbind store snap-store --send` ergänzt das Symbol der App, wenn die Seite keines hat. `store/snap-store` enthält den Rest, in einer Sprache, da der Snap Store eine Seite in nur einer zeigt:',
    '`crossbind store snap-store --send` sends what differs from the page the Store has, and a release sends it too. What the folder leaves out stays as the Store has it. Images are PNG or JPEG, and one the Store would refuse stops the command before anything goes.':
        '`crossbind store snap-store --send` sendet, was von der Seite im Store abweicht, und eine Freigabe sendet es ebenfalls. Was der Ordner auslässt, bleibt, wie der Store es hat. Bilder sind PNG oder JPEG, und eines, das der Store ablehnen würde, stoppt den Befehl, bevor etwas gesendet wird.',
    Permissions: 'Berechtigungen',
    "The user turns on the camera and the microphone of a snap, as [`snap()`](/extensions/snap/#permissions) says. The Store's reviewers can turn one on from the start for an app that needs it: ask in [the Store's forum](https://forum.snapcraft.io/c/store-requests/19).":
        'Die Kamera und das Mikrofon eines Snaps schaltet der Benutzer ein, wie [`snap()`](/extensions/snap/#permissions) beschreibt. Für eine App, die eines davon braucht, kann das Prüfteam des Stores es von Anfang an einschalten: Frage im [Forum des Stores](https://forum.snapcraft.io/c/store-requests/19) danach.',
    'From CI': 'Aus der CI',
    "CI asks nothing, so it takes the sign-in from `CROSSBIND_SNAP_STORE_CREDENTIALS`, a secret that holds what this command of Canonical's snapcraft prints:":
        'Die CI fragt nichts, daher nimmt sie die Anmeldung aus `CROSSBIND_SNAP_STORE_CREDENTIALS`, einem Secret mit der Ausgabe dieses Befehls von snapcraft, dem Werkzeug von Canonical:',
    "The snaps build in crossbind's linux image, so any Linux runner with Docker uploads them. A release builds nothing and runs anywhere.":
        'Die Snaps werden im Linux-Image von crossbind gebaut, daher lädt sie jeder Linux-Runner mit Docker hoch. Eine Freigabe baut nichts und läuft überall.',
    'The [snap-store](/extensions/snap-store/) extension is this publisher; an extension of yours with that name replaces it ([Extensions](/guide/using-extensions/#replace)). Full reference: [Stores](/reference/app/stores/).':
        'Die Erweiterung [snap-store](/extensions/snap-store/) ist dieser Publisher; eine eigene Erweiterung mit diesem Namen ersetzt sie ([Erweiterungen](/guide/using-extensions/#replace)). Vollständige Referenz: [Stores](/reference/app/stores/).',
};
