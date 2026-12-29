// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Polish, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Podgląd VR w crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "W wersjach hybrydowych opcja **Otwórz w oknie** blokuje wywołania `openxr.*`. Opcja **Otwórz z VR** zezwala na nie tylko zweryfikowanemu projektowi, dopóki jego podgląd jest otwarty. Po `session.end()` projekt może rozpocząć kolejną sesję. Po naciśnięciu przycisku Wstecz w VR otwórz projekt ponownie w Lab, aby znów przyznać mu dostęp.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Zastąp wykrywanie w Lab trybem `window`, `vr` lub `hybrid`.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Dodaj tę opcję do `app preview --web --snapshot <id>`, aby uzyskać prywatny link. Odbiorca potrzebuje własnego klucza projektu z uprawnieniem `snapshots:read`. Przeglądarka wyświetla wersję internetową działającą offline w odizolowanym środowisku. Aby użyć lokalnego symulatora, pomiń `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Użyj `crossbind app preview --web` lub `crossbind app dev --web`, aby symulować natywne kontrolki w przeglądarce bez logowania. Polecenie udostępnia wersję internetową pod adresem 127.0.0.1 i nie obsługuje opcji `--cloud` ani `--remove`. Wygląd i funkcje systemowe sprawdź za pomocą `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Za pomocą `app preview --web` otwórz zaufaną kompilację z listy `crossbind cloud previews`. Potrzebujesz uprawnienia `snapshots:read`. Kompilacja musi działać offline i zawierać `index.html` w katalogu głównym. CLI udostępnia ją z pamięci na nowym porcie lokalnym. Pomiń `--host` i `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Dla `--snapshot` podaj oba identyfikatory lub ustaw `CROSSBIND_WORKSPACE` i `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Wyślij katalog zapisany przez `--stage-package` bez ponownej kompilacji. Podaj jeden sklep i jedną platformę.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Jeśli ostatnia testowana kompilacja ma inny numer, `release` zatrzymuje się. Zmiany opisu w Google Play wyślij osobno przez `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Użyj `store`, aby sprawdzić stan tej kompilacji na ścieżce produkcyjnej Google Play lub podczas weryfikacji w App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.': 'Uruchom aplikację podczas tworzenia lub udostępnij podgląd.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Uruchom aplikację podczas tworzenia lub udostępnij podgląd. Zainstaluj [rozszerzenie aplikacji](/guide/apps/) i wybierz `output: 'app'`. Budowanie dla systemów Linux, Windows i Android domyślnie korzysta z kontenera Docker. Aplikację do dystrybucji zbudujesz poleceniem [crossbind build](/reference/cli/build/).",
    Commands: 'Polecenia',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Serwuje stronę, otwiera aplikację i obserwuje zmiany. Nieudana przebudowa zostawia otwartą ostatnią działającą wersję.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Buduje projekt zapisany przez `crossbind build -p ios` lub `-p android` i otwiera aplikację w symulatorze iOS, na urządzeniu iPhone lub iPad z opcją `-a device` albo na podłączonym urządzeniu z systemem Android, z jej własną stroną i bez serwera deweloperskiego. Konsola strony jest widoczna w terminalu, a polecenie kończy się wraz z aplikacją.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Uruchom `crossbind app preview`, aby otworzyć podgląd w aplikacji crossbind. Użyj `--cloud` dla podglądu w chmurze.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Wyświetla typy kluczy. Użyj `crossbind key create <name>`, aby wygenerować klucz.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Buduje, pakuje i wysyła pliki do wybranych sklepów. Nazwy sklepów rozdziel przecinkami. Sklep otrzymuje każdą grupę plików w jednym wywołaniu z jedną wersją.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Wydaje oczekującą wersję w wybranych sklepach. Sklep musi udostępniać akcję wydania. `crossbind release app-store` wysyła najnowszą kompilację TestFlight do weryfikacji App Review. `crossbind release microsoft-store` wysyła zgłoszenie do certyfikacji.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Buduje i podpisuje aktualizację strony aplikacji dla jednej platformy. Zainstalowane aplikacje pobierają ją z `pageUrl` w `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Przesyła aktualizacje utworzone przez `updater build` do bucketu, który wskazuje `uploadTo` w `updater()`.',
    'Prepare a store page. Use `--send` to submit it.': 'Przygotowuje stronę w sklepie. Użyj `--send`, aby ją zgłosić.',
    Options: 'Opcje',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Wybierz platformy rozdzielone przecinkami. `host` wybiera tę maszynę.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Wybierz jeden lub kilka wyników. Użyj `-o app`, aby wybrać aplikację, gdy inny wynik tworzy tę samą postać.',
    'Choose architectures, such as `arm64` or `x64`.': 'Wybierz architektury, na przykład `arm64` lub `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Wybierz `st` dla kodu jednowątkowego lub `mt` dla kodu wielowątkowego, gdy wynik obsługuje oba warianty.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Wybierz podłączone urządzenie iPhone lub iPad według nazwy, gdy podłączonych jest kilka. Użyj `-a device` dla fizycznego urządzenia z systemem iOS.',
    'Choose the host for the development or preview server.':
        'Wybierz host serwera deweloperskiego lub serwera podglądu.',
    'Choose its port.': 'Wybierz jego port.',
    'Remove a preview.': 'Usuń podgląd.',
    'Use crossbind cloud for a preview.': 'Użyj usługi crossbind cloud dla podglądu.',
    'Select the Google Play track on upload, for example `internal`.':
        'Wybierz ścieżkę Google Play przy przesyłaniu, na przykład `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Wybierz kanał testowy przy przesyłaniu: `edge`, `beta` lub `candidate` w Snap Store, `alpha`, `beta`, `rc` lub własny w Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Ogranicz wydanie tam, gdzie sklep obsługuje wdrażanie etapowe. Na przykład `--rollout 10%` żąda dziesięciu procent.',
    'Send the store page.': 'Zgłoś stronę w sklepie.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Otwórz aplikację zbudowaną wcześniej przez `app open` bez ponownego budowania.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Wymagaj tego identyfikatora aplikacji. Jeśli aplikacja ma inny, nic nie zostanie zainstalowane ani usunięte.',
    'Remove the app and its data before installing it.':
        'Usuń aplikację razem z jej danymi przed instalacją.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Zapisz identyfikator aplikacji, urządzenie i ścieżkę aplikacji w tym pliku, gdy aplikacja się otworzy.',
    'Page tool': 'Narzędzie strony',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind wybiera narzędzie strony na podstawie plików konfiguracyjnych w katalogu głównym projektu. Jeśli znajdzie więcej niż jeden, ustaw `page` na nazwę narzędzia, na przykład `page: 'webpack'`. Aby wybrać narzędzie Rspack lub Rolldown, dołącz jego plik konfiguracyjny.",
    Tool: 'Narzędzie',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Dla własnego skryptu ustaw `page` na polecenie i jego argumenty, na przykład `page: ['node', 'build.mjs']` dla narzędzia esbuild lub `page: ['bun', 'build.ts']` dla środowiska Bun. Dla skryptów oraz narzędzi Rollup i Rolldown crossbind sam serwuje stronę i ponownie uruchamia polecenie po każdej zmianie.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Argumenty strony podawaj po `--`. Jeśli foldery strony i aplikacji się nakładają, ustaw `outDir: 'release'` w pliku crossbind.config.js i trzymaj stronę w `dist`.",
};
