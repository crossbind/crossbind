// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in German, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "VR-Vorschau in crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "In Hybrid-Builds blockiert **Im Fenster öffnen** Aufrufe von `openxr.*`. Mit **Mit VR öffnen** darf nur das geprüfte Projekt diese Aufrufe ausführen, solange die Vorschau geöffnet ist. Nach `session.end()` kann das Projekt eine neue Sitzung starten. Wenn du in VR die Zurück-Taste gedrückt hast, öffne das Projekt erneut in Lab, um den Zugriff wieder zu gewähren.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Mit `window`, `vr` oder `hybrid` die Erkennung von Lab überschreiben.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Ergänze `app preview --web --snapshot <id>` um diese Option, um einen privaten Browserlink auszugeben. Wer den Link öffnet, braucht einen eigenen Projektschlüssel mit der Berechtigung `snapshots:read`. Der Browser zeigt den Offline-Web-Build in einer Sandbox an. Für den lokalen Simulator lässt du `--link` weg.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Mit `crossbind app preview --web` oder `crossbind app dev --web` kannst du native Bedienelemente ohne Anmeldung im Browser simulieren. Der Befehl stellt den Web-Build unter 127.0.0.1 bereit und lässt sich nicht mit `--cloud` oder `--remove` kombinieren. Prüfe das Aussehen und die Systemfunktionen mit `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Öffne mit `app preview --web` einen vertrauenswürdigen Build aus der Liste von `crossbind cloud previews`. Du brauchst die Berechtigung `snapshots:read`. Der Build muss offline funktionieren und `index.html` im Stammverzeichnis enthalten. Die CLI stellt ihn aus dem Arbeitsspeicher an einem neuen lokalen Port bereit. Lass `--host` und `--port` weg.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Gib für `--snapshot` beide IDs an oder setze `CROSSBIND_WORKSPACE` und `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Lade das mit `--stage-package` gespeicherte Verzeichnis ohne erneuten Build hoch. Gib genau einen Store und eine Plattform an.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Bei abweichender Nummer des zuletzt getesteten Builds stoppt `release`. Sende Änderungen am Google Play-Eintrag separat mit `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Prüfe mit `store` den Status dieses Builds im Produktions-Track von Google Play oder bei der Prüfung im App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Führe eine App während der Entwicklung aus oder teile eine Vorschau.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Führe eine App während der Entwicklung aus oder teile eine Vorschau. Installiere [die App-Erweiterung](/guide/apps/) und wähle `output: 'app'`. Builds für Linux, Windows und Android nutzen standardmäßig Docker. Eine verteilbare App baust du mit [crossbind build](/reference/cli/build/).",
    Commands: 'Befehle',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Liefert die Seite aus, öffnet die App und beobachtet Änderungen. Ein fehlgeschlagener Neubau lässt die letzte funktionierende Version geöffnet.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Baut das Projekt, das `crossbind build -p ios` oder `-p android` geschrieben hat, und öffnet die App im iOS-Simulator, mit `-a device` auf einem iPhone oder iPad oder auf dem angeschlossenen Android-Gerät, mit ihrer eigenen Seite und ohne Entwicklungsserver. Die Konsole der Seite erscheint im Terminal, und der Befehl endet, wenn die App endet.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Führe `crossbind app preview` aus, um eine Vorschau in der crossbind-App zu öffnen. Verwende `--cloud` für eine Cloud-Vorschau.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Listet die Schlüsseltypen auf. Mit `crossbind key create <name>` erzeugst du einen Schlüssel.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Baut, paketiert und sendet Dateien an die gewählten Stores. Liste Store-Namen durch Kommas getrennt auf. Ein Store erhält jede Gruppe von Dateien in einem Aufruf mit einer einzigen Version.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Gibt die ausstehende Version in den gewählten Stores frei. Ein Store muss eine Freigabeaktion bereitstellen. `crossbind release app-store` sendet den neuesten TestFlight-Build an App Review. `crossbind release microsoft-store` sendet die Einreichung zur Zertifizierung.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Baut und signiert ein Update der Seite der App für eine Plattform. Installierte Apps holen es sich von der `pageUrl` in `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Lädt die Updates, die `updater build` erstellt hat, in den Bucket hoch, den `uploadTo` in `updater()` nennt.',
    'Prepare a store page. Use `--send` to submit it.':
        'Bereitet eine Store-Seite vor. Mit `--send` reichst du sie ein.',
    Options: 'Optionen',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Wähle Plattformen, durch Kommas getrennt. `host` wählt diesen Rechner.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Wähle eine oder mehrere Ausgaben. Verwende `-o app`, um die App zu wählen, wenn eine andere Ausgabe dieselbe Form erzeugt.',
    'Choose architectures, such as `arm64` or `x64`.': 'Wähle Architekturen, etwa `arm64` oder `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Wähle `st` für Code mit einem Thread oder `mt` für Code mit mehreren Threads, wo die Ausgabe beides unterstützt.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Wähle ein verbundenes iPhone oder iPad per Name, wenn mehrere verbunden sind. Verwende `-a device` für ein physisches iOS-Gerät.',
    'Choose the host for the development or preview server.':
        'Wähle den Host für den Entwicklungs- oder Vorschauserver.',
    'Choose its port.': 'Wähle seinen Port.',
    'Remove a preview.': 'Entferne eine Vorschau.',
    'Use crossbind cloud for a preview.': 'Verwende die crossbind cloud für eine Vorschau.',
    'Select the Google Play track on upload, for example `internal`.':
        'Wähle beim Upload den Google-Play-Track, zum Beispiel `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Wähle beim Upload den Testkanal: `edge`, `beta` oder `candidate` im Snap Store, `alpha`, `beta`, `rc` oder einen eigenen im Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Begrenze die Freigabe, wo der Store ein gestaffeltes Roll-out unterstützt. Zum Beispiel fordert `--rollout 10%` zehn Prozent an.',
    'Send the store page.': 'Sende die Store-Seite.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Öffne eine App, die `app open` zuvor gebaut hat, ohne sie neu zu bauen.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Verlange diese App-ID. Hat die App eine andere, wird nichts installiert oder entfernt.',
    'Remove the app and its data before installing it.':
        'Entferne die App mit ihren Daten, bevor sie installiert wird.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Schreibe die App-ID, das Gerät und den Pfad der App in diese Datei, sobald die App geöffnet ist.',
    'Page tool': 'Seiten-Tool',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind wählt das Seiten-Tool anhand der Konfigurationsdateien im Stammordner des Projekts. Findet es mehrere, setze `page` auf den Namen des Tools, zum Beispiel `page: 'webpack'`. Um Rspack oder Rolldown zu wählen, lege dessen Konfigurationsdatei an.",
    Tool: 'Tool',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Setze `page` für ein eigenes Skript auf den Befehl und seine Argumente, zum Beispiel `page: ['node', 'build.mjs']` für esbuild oder `page: ['bun', 'build.ts']` für Bun. Für Skripte, Rollup und Rolldown liefert crossbind die Seite selbst aus und führt den Befehl bei Änderungen erneut aus.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Übergib Seitenargumente hinter `--`. Überschneiden sich der Seiten- und der App-Ordner, setze `outDir: 'release'` in crossbind.config.js und behalte die Seite in `dist`.",
};
