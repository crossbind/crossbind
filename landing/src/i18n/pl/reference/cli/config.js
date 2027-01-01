// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Polish, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Sprawdź ustawienia maszyny zadeklarowane przez rozszerzenia w tym projekcie.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Sprawdź ustawienia maszyny zadeklarowane przez rozszerzenia w tym projekcie. Poza projektem dostępne są tylko ustawienia wbudowane.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Użyj `crossbind config set NAME value` dla zwykłych wartości. Dla sekretu pomiń wartość i wpisz ją po wyświetleniu monitu. Polecenie pokazuje, gdzie jest przechowywany sekret, i nie pokazuje jego wartości na liście. Ustawienia plików przyjmują ścieżki.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Ustaw `CROSSBIND_` z nazwą ustawienia, aby nadpisać je dla tego procesu. Na przykład `CROSSBIND_RUNNER=cloud crossbind build` używa runnera w chmurze. Zwykłe ustawienia znajdują się w `~/.crossbind/config.json`. Sekrety trafiają do systemowego magazynu poświadczeń.',
    'Settings in an app with the store extensions': 'Ustawienia w aplikacji z rozszerzeniami sklepów',
    'Where commands run (crossbind).': 'Gdzie działają polecenia (crossbind).',
    'The origin of the cloud service (cloud).': 'Źródło usługi w chmurze (cloud).',
    'The cloud token for a CI build (cloud).': 'Token chmury dla budowania w CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'Klucz API serwisu App Store Connect, plik .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'Jego identyfikator, gdy jego plik nie nazywa się AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'Identyfikator jego wystawcy (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'Zespół Apple, który podpisuje aplikację, której konfiguracja żadnego nie wskazuje (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Developer ID, którym podpisywana jest aplikacja dla systemu macOS poza sklepem App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Adresy Twoich serwerów budowania, rozdzielone przecinkami (remote).',
    'One token per address, in the same order (remote).': 'Jeden token na adres, w tej samej kolejności (remote).',
    'The local WASI SDK folder (wasi).': 'Lokalny folder WASI SDK (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Rodzaj klucza, który podpisuje aplikację dla systemu Windows, tak jak nazywa go narzędzie jsign (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'Jego plik lub jego nazwa w usłudze kluczy chmury (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Nazwa klucza w nim (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Jego hasło (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Własne hasło klucza (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Jego certyfikaty, gdy klucz ich nie zawiera (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Serwer, który poświadcza, kiedy program został podpisany (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Repozytorium, do którego trafiają wydania, w postaci owner/name, gdy nie jest to repozytorium z package.json (github).',
    "What writes to the repository's contents (github).": 'To, co zapisuje zawartość repozytorium (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Konto usługi, które przesyła, wskazane adresem e-mail, którego token uzyskuje Twoje własne logowanie gcloud (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Jego klucz JSON, gdy nie jest zalogowane żadne gcloud (google-play).',
    'An access token of it, as a CI makes one (google-play).':
        'Jego token dostępu, taki, jaki tworzy CI (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Logowanie Twojego konta Google, które tworzy przesyłanie w terminalu (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Dzierżawa aplikacji Entra ID, którą zna Centrum partnerskie (microsoft-store).',
    'Its client id (microsoft-store).': 'Jej identyfikator klienta (microsoft-store).',
    'Its key (microsoft-store).': 'Jej klucz (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'Logowanie na konto Ubuntu One, na którym zarejestrowano snap; tworzy je przesyłanie w terminalu (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Token Twojego konta Meta, który tworzy jej panel i o który pyta przesyłanie w terminalu (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Program ovr-platform-util firmy Meta, podany ścieżką lub nazwą w PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'Klucz, który podpisuje aktualizacje aplikacji (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'Identyfikator klucza dostępu do bucketu, do którego trafiają aktualizacje strony (updater).',
    'The secret of that access key (updater).':
        'Tajna część tego klucza dostępu (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Magazyn kluczy z kluczem, który podpisuje aplikację dla systemu Android na potrzeby sklepu (android-key).',
    "The key's name in it (android-key).": 'Nazwa klucza w nim (android-key).',
    'Its password (android-key).': 'Jego hasło (android-key).',
    "The key's own password, where it has one (android-key).": 'Własne hasło klucza, jeśli je ma (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Program edytora Godota, na przykład `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, na przykład `/Applications/MetaXRSimulator.app` (openxr).',
};
