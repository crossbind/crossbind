// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Polish, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Odczytuje i zapisuje ustawienia maszyny w ~/.crossbind/config.json oraz wymienia każdy klucz.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` odczytuje i zapisuje ustawienia tej maszyny w `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'Wypisuje wartość i wartość domyślną klucza `<key>` oraz każdego klucza, którego nazwa go zawiera.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Ustawia klucz w `~/.crossbind/config.json`. Nieznany klucz jest odrzucany.',
    'Removes a key, so its default applies again.': 'Usuwa klucz, aby znów obowiązywała jego wartość domyślna.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'Wypisuje ustawienia maszyny (`system`, domyślnie). `all` dodaje rozwiązaną konfigurację projektu, a `project` wypisuje tylko ją, więc obie opcje wymagają projektu.',
    'Lists every key with its description and default.': 'Wymienia każdy klucz z jego opisem i wartością domyślną.',
    'The keys:': 'Klucze:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Gdzie działają kroki łańcucha narzędzi: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` lub `REMOTE`. Zmienna środowiskowa: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Adresy runnerów dla `RUNNER=REMOTE`. Zmienne środowiskowe: te same nazwy z prefiksem `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'Usługa crossbind cloud dla poleceń konta i budowania w chmurze. Zmienna środowiskowa: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.':
        'Zespół deweloperski Xcode, z którym podpisywane są kompilacje iOS.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Klucz przesyłania tej maszyny, który podpisuje wydanie aplikacji Android i jej pakiet dla Google Play, oraz jego alias w magazynie kluczy; `crossbind app key upload` ustawia oba. Środowisko: `CROSSBIND_ANDROID_KEYSTORE` i `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'Adres e-mail konta usługi, jako które `crossbind app upload` przesyła do Google Play przez logowanie `gcloud` tej maszyny, więc nie istnieje żaden jego klucz. Środowisko: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'Klucz JSON tego konta usługi tam, gdzie nie ma `gcloud`, na przykład w CI. Środowisko: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Ścieżka pliku `.p8` klucza API App Store Connect, z którym `crossbind app store --send` i `crossbind app release` łączą się z App Store Connect, przesyłania trafiają tam zamiast przez konto w środowisku Xcode, a Apple poświadcza aplikację dla systemu macOS. `crossbind config set` zachowuje całą ścieżkę, a nigdy sam tekst klucza. Środowisko: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'Identyfikator klucza, który wynika z nazwy pliku, gdy jest to nazwa nadana przez App Store Connect, `AuthKey_<key id>.p8`, oraz identyfikator wystawcy, który App Store Connect pokazuje nad swoimi kluczami. Środowisko: `CROSSBIND_APPLE_API_KEY_ID` i `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Lokalny wasi-sdk w wersji 34 lub nowszej, do kompilacji WASI z `RUNNER=LOCAL`. Zmienna środowiskowa: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Prefiks rejestru, z którego pobierane są przypięte obrazy; skrót (digest) wydania pozostaje. Zmienna środowiskowa: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Obraz używany zamiast przypiętego. Bez skrótu wydania budowania przestają być odtwarzalne. Zmienne środowiskowe: `CROSSBIND_IMAGE_WEB` i podobne.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Tokeny runnerów nie są kluczami: `CROSSBIND_TOKEN` i `CROSSBIND_TOKEN_<IMAGE>` pochodzą tylko ze środowiska.',
};
