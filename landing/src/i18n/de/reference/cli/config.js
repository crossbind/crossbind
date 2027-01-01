// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in German, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Sieh dir die lokalen Einstellungen an, die die Erweiterungen in diesem Projekt deklarieren.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Sieh dir die lokalen Einstellungen an, die die Erweiterungen in diesem Projekt deklarieren. Außerhalb eines Projekts sind nur die eingebauten Einstellungen verfügbar.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Verwende `crossbind config set NAME value` für gewöhnliche Werte. Lass bei einem Secret den Wert weg und gib ihn bei der Abfrage ein. Der Befehl zeigt, wo ein Secret gespeichert ist, und hält seinen Wert aus der Auflistung heraus. Dateieinstellungen nehmen Pfade.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Setze `CROSSBIND_` gefolgt vom Namen, um eine Einstellung für diesen Prozess zu überschreiben. Zum Beispiel nutzt `CROSSBIND_RUNNER=cloud crossbind build` den Cloud-Runner. Gewöhnliche Einstellungen liegen in `~/.crossbind/config.json`. Secrets nutzen den Schlüsselbund des Systems.',
    'Settings in an app with the store extensions': 'Einstellungen in einer App mit den Store-Erweiterungen',
    'Where commands run (crossbind).': 'Wo Befehle laufen (crossbind).',
    'The origin of the cloud service (cloud).': 'Der Ursprung des Cloud-Dienstes (cloud).',
    'The cloud token for a CI build (cloud).': 'Das Cloud-Token für einen CI-Build (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'Der App-Store-Connect-API-Schlüssel, eine .p8-Datei (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'Seine ID, wenn seine Datei nicht AuthKey_<key id>.p8 heißt (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'Seine Issuer ID (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'Das Apple-Team, das eine App signiert, deren Konfiguration keines nennt (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Die Developer ID, mit der eine macOS-App außerhalb des App Store signiert wird (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Die Adressen deiner Build-Server, durch Kommas getrennt (remote).',
    'One token per address, in the same order (remote).': 'Ein Token pro Adresse, in derselben Reihenfolge (remote).',
    'The local WASI SDK folder (wasi).': 'Der lokale WASI-SDK-Ordner (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Die Art des Schlüssels, der eine Windows-App signiert, wie jsign sie nennt (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Seine Datei oder sein Name beim Schlüsseldienst der Cloud (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Der Name des Schlüssels darin (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Sein Passwort (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Das eigene Passwort des Schlüssels (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Seine Zertifikate, wenn der Schlüssel ohne sie kommt (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Der Server, der bestätigt, wann ein Programm signiert wurde (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Das Repository, in das Releases gehen, als owner/name, wenn es nicht das aus package.json ist (github).',
    "What writes to the repository's contents (github).": 'Was in die Inhalte des Repositorys schreibt (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Das Dienstkonto, das hochlädt, per E-Mail-Adresse, dessen Token deine eigene gcloud-Anmeldung erhält (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Sein JSON-Schlüssel, wenn kein gcloud angemeldet ist (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Ein Zugriffstoken davon, wie eine CI es erstellt (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Die Anmeldung deines Google-Kontos, die ein Upload im Terminal anlegt (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Der Mandant der Entra-ID-Anwendung, die Partner Center kennt (microsoft-store).',
    'Its client id (microsoft-store).': 'Ihre Client-ID (microsoft-store).',
    'Its key (microsoft-store).': 'Ihr Schlüssel (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'Die Anmeldung beim Ubuntu-One-Konto, für das ein Snap registriert ist; ein Upload im Terminal erstellt sie (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Das Token deines Meta-Kontos, das Metas Dashboard erstellt und nach dem ein Upload im Terminal fragt (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Metas Programm ovr-platform-util, mit seinem Pfad oder seinem Namen im PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'Der Schlüssel, der die Updates einer App signiert (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'Die ID des Zugriffsschlüssels für den Bucket, in den Seiten-Updates kommen (updater).',
    'The secret of that access key (updater).':
        'Das Geheimnis dieses Zugriffsschlüssels (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Der Keystore des Schlüssels, der eine Android-App für einen Store signiert (android-key).',
    "The key's name in it (android-key).": 'Der Name des Schlüssels darin (android-key).',
    'Its password (android-key).': 'Sein Passwort (android-key).',
    "The key's own password, where it has one (android-key).":
        'Das eigene Passwort des Schlüssels, falls er eines hat (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Das Editor-Programm von Godot, etwa `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Der Meta XR Simulator, etwa `/Applications/MetaXRSimulator.app` (openxr).',
};
