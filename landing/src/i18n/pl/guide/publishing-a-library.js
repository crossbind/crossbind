// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Polish, keyed by its English.
export default {
    'Publishing packages': 'Publikowanie pakietów',
    'A library package exports its descriptor from the package root.':
        'Pakiet biblioteki eksportuje swój deskryptor z katalogu głównego pakietu.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Pakiet biblioteki eksportuje swój deskryptor z katalogu głównego pakietu. Projekt instaluje go na potrzeby budowania i wymienia rozszerzenie w swojej konfiguracji.',
    'Choose the package layout': 'Wybierz układ pakietu',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Dla gotowej biblioteki zacznij od `npm create crossbind@beta -- my-lib Library Prebuilt`. Użyj jednego pakietu, jeśli źródła i archiwa obsługiwanych architektur mieszczą się razem. Przy dużych archiwach umieść deskryptor w pakiecie bazowym, a [pakiety platform](/reference/extension-api/libraries/#libraries) wymień w `library.packages`.',
    'Write the descriptor': 'Napisz deskryptor',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Zadeklaruj jako zależności pakiety, które importuje deskryptor. Ustaw `type` na `module`, wyeksportuj `./index.js` i dodaj słowo kluczowe `crossbind-extension`. Dołącz pliki nagłówkowe i archiwa do publikowanych plików. Zainstaluj narzędzia do budowania jako zależności deweloperskie.',
    'Build and try it': 'Zbuduj i wypróbuj',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Użyj `npm pack`, aby utworzyć archiwum tar. W czystym projekcie, który korzysta z biblioteki, uruchom `crossbind add ./paper-1.0.0.tgz` i wywołaj jedną z jej funkcji. Sprawdź każdą architekturę, którą zamierzasz opublikować.',
    'Platform packages': 'Pakiety platform',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Pakiet bazowy mówi platformie crossbind, gdzie znajdują się archiwa każdej platformy. Zbuduj każdy pakiet platformy przed spakowaniem go. Budowanie dla systemu iOS linkuje archiwa dla żądanego SDK przez moduł React Native.',
    'Building upstream sources': 'Budowanie źródeł upstream',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[Przepis](/reference/config/crossbind-build/) może pobrać, zweryfikować i załatać archiwum źródeł. Przypnij wersję upstream za pomocą `nativeVersion`, a pobieranie za pomocą `sha256`.',
    'Native dependencies': 'Zależności natywne',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Zadeklaruj razem zależności rozszerzeń i ich pakiety npm. Rozwiązany graf zależności określa kolejność budowania i to, które archiwa linkuje projekt korzystający z biblioteki.',
    Licenses: 'Licencje',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Dostarcz licencję upstream, wskaż rewizję źródeł i dołącz informacje o licencjach dołączonego kodu. Przed publikacją [sprawdź licencje](/reference/cli/licenses/) w budowaniu projektu, który korzysta z pakietu.',
    'Rust crates': "Crate'y Rust",
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Pakiet, który dostarcza crate'a Rust, wymienia `rust({ crate: '.' })` w deskryptorze. Dołącz jego źródła i plik Cargo.toml, aby projekty korzystające z pakietu mogły generować bindingi.",
};
