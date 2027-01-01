// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Polish, keyed by its English.
export default {
    'Extension descriptors': 'Deskryptory rozszerzeń',
    'Import the package root in the build config and call its default export.':
        'Zaimportuj katalog główny pakietu w konfiguracji budowania i wywołaj jego domyślny eksport.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Zaimportuj katalog główny pakietu w konfiguracji budowania i wywołaj jego domyślny eksport. Zwrócony deskryptor określa, co to rozszerzenie dostarcza i których rozszerzeń potrzebuje.',
    'A native app part': 'Natywna część aplikacji',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Stała nazwa rozszerzenia, używana w diagnostyce, w `without` i w poleceniach rozszerzenia.',
    'Absolute package folder for the extension’s files.':
        'Bezwzględna ścieżka folderu pakietu dla plików rozszerzenia.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Inne rozszerzenia, które to rozszerzenie wnosi. Pakiety, które importuje, zadeklaruj jako zależności.',
    'Platforms where the extension works.': 'Platformy, na których rozszerzenie działa.',
    'Options received from the project.': 'Opcje otrzymane od projektu.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Wkłady do kanału otwieranego przez inne rozszerzenie. Aplikacja otwiera kanał `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` podaje wersję tego API, dla której napisano rozszerzenie. Ta wersja crossbind obsługuje wersje od `13` do `15`. Podaj najstarszą, która zawiera wszystko, czego używa rozszerzenie, aby budowało się z jak największą liczbą wersji crossbind.',
    'The oldest version this crossbind takes.': 'Najstarsza wersja obsługiwana przez tę wersję crossbind.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Dodaje `usePage()` i `nativePart()` do [kodu natywnego](/reference/extension-api/native/), `assets`, `hybridManifests` i `window.hybrid` do [części Androida](/reference/extension-api/mobile/), `inStore` do [części](/reference/extension-api/descriptor/#parts) oraz `output()` do [polecenia](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Dodaje `tv` i klasę Java `BackHolder` do [części Androida](/reference/extension-api/mobile/) oraz `optIn: false` do [wyjścia](/reference/extension-api/api/#the-api). `install` [źródła pakietów](/reference/extension-api/libraries/#package-sources) otrzymuje `libraries`, czyli biblioteki, które linkuje projekt.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Przy każdej innej wersji budowanie zatrzymuje się i podaje, co zaktualizować: rozszerzenie czy crossbind. Rozszerzenie, które działa też z wersjami sprzed zmiany powodującej niezgodność, wymienia je, na przykład `contract: [12, 13]`. Aby użyć nowszej funkcji tylko tam, gdzie host ją ma, sprawdź `#if CROSSBIND_EXTENSION_CONTRACT >= 15` w C++ i `Extension.CONTRACT` w Javie. [Kontrakt](/guide/using-extensions/#contract) wyjaśnia, które zmiany podnoszą wersję.',
    'Parts and roles': 'Części i role',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Ustaw `roles` na role, które realizuje część. Jeśli część przejmuje `tray` tylko w systemie macOS, inne platformy zachowują zasobnik systemowy hosta. Ustaw `app:part.options` na wartość JSON albo zwróć ją z funkcji `{ platform, app, project }`. Natywny punkt wejścia odczytuje ją przez `registry.options()`. Część, która aktualizuje aplikację, dostarcza `update`. Kod zewnętrzny wymień w `bundled`, aby polecenie `crossbind licenses` mogło go uwzględnić.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Kompilacja dla sklepu, który sam aktualizuje swoje aplikacje, pomija rozszerzenie, którego część ma `update`. Aby zamiast niej była tam inna część, podaj ją jako `inStore` obok `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Wspólne pliki umieść w `sources`, a pliki właściwe dla platformy w `macos`, `linux`, `windows`, `ios` lub `android`. Platforma może w razie potrzeby dodać `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` i `maven`. Zobacz [części mobilne](/reference/extension-api/mobile/), [kod natywny](/reference/extension-api/native/) i [żądania strony](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "W macOS i iOS `localizedPlist` podaje tekst z `plist` w pozostałych językach aplikacji, na przykład `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Kompilacja zapisuje teksty języków, które wymienia `app({ languages })`.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'W `app:part` użyj `ios.swiftPackages` dla produktów Swift o ustalonej wersji, `ios.xcodeSources` dla plików Swift kompilowanych w ramach celu aplikacji oraz `android.strings` dla publicznych identyfikatorów w zasobach Androida.',
    'Other contributions': 'Inne wkłady',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Archiwa, przepisy i źródła pakietów](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[Pliki źródłowe i bindingi](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Budowanie i serwowanie strony](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Opisz maszyny i łańcuch narzędzi platformy.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Dla każdego kroku zwróć jedno polecenie jako tablicę ciągów znaków. Krok dostarcza `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (tylko nazwy), `hasNetwork` i `isHeavy`. Dla źródeł pakietów `step.sourceRoot` daje stały punkt montowania `{ host, container }`, który obejmuje magazyn pakietów i katalog roboczy. Trwały runner może go użyć zamiast osobnych punktów montowania. Runner decyduje, jak montować narzędzia i czy ciężkie zadania muszą czekać na swoją kolej. Rozszerzenie aplikacji wymaga `runner.usesDocker = true` dla swoich lokalnych budowań obrazów Docker. Runner może odczytać własne `settings`. Są one pomijane przy serializacji kroku. Runner, który przesyła pliki, ustawia `runner.transfersFiles = true`, więc źródła pakietów muszą zadeklarować foldery magazynu do zwrócenia. Runner, który obsługuje `step.cache` (lokalny katalog i nazwy zmiennych sccache), ustawia `runner.supportsSccache = true`. Opcjonalna funkcja `runner.describe(settings, { exec, hasImage })` zwraca wiersze dla polecenia `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Budowanie plików dla wybranych celów](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Tworzenie pliku do dystrybucji](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Wysyłanie plików lub projektu](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Dodawanie poleceń](/reference/extension-api/publishers/#commands) pod nazwą rozszerzenia.',
    'Declare settings the extension reads on this machine.':
        'Zadeklaruj ustawienia, które rozszerzenie odczytuje na tej maszynie.',
    'Describe keys the project can manage with `crossbind key`.':
        'Opisz klucze, którymi projekt może zarządzać za pomocą `crossbind key`.',
};
