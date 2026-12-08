// The guide's "CLI" page (src/guide/pages/cli.js) in Polish, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Wszystkie polecenia crossbind i ich opcje.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'Polecenie `crossbind` buduje kod natywny, buduje i otwiera aplikacje oraz zarządza rozszerzeniami, licencjami, kontenerami budowania i ustawieniami. Wtyczki bundlerów i React Native uruchamiają `crossbind build` za Ciebie.',
    'Commands at a glance': 'Polecenia w skrócie',
    Command: 'Polecenie',
    Does: 'Działanie',
    'compiles the project': 'kompiluje projekt',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'buduje aplikację, otwiera ją na serwerze deweloperskim albo tworzy parę kluczy do jej aktualizacji',
    'installs an extension and adds it to `crossbind.config.js`':
        'instaluje rozszerzenie i dodaje je do `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'wymienia licencje zależności natywnych',
    'deletes the dependencies built from source': 'usuwa zależności zbudowane ze źródeł',
    'manages the toolchain containers': 'zarządza kontenerami łańcucha narzędzi',
    'starts, removes or scaffolds build runners': 'uruchamia, usuwa lub generuje runnery budowania',
    'checks this machine and the project for what a build needs':
        'sprawdza, czy ten komputer i projekt mają to, czego potrzebuje budowanie',
    'your crossbind cloud account': 'Twoje konto w usłudze crossbind cloud',
    'the machine settings in `~/.crossbind/config.json`': 'ustawienia maszyny w `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Uruchamiaj je ze skryptu pakietu albo przez `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` i `--version` (`-V`) działają wszędzie; pozostałe polecenia wymagają projektu w bieżącym folderze. `--help` po poleceniu wymienia jego opcje. Ustaw `DEBUG=1`, aby zobaczyć cały błąd w przypadku niepowodzenia.',
    build: 'build',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` lub `host` dla platformy desktopowej tej maszyny.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` i `ios`; platformy desktopowe są budowane tylko wtedy, gdy zostaną wskazane',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` lub `x64`.',
    'every arch but `wasm64`': 'każda architektura oprócz `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (jednowątkowy) lub `mt` (wielowątkowy).',
    both: 'oba',
    '`release` or `debug`.': '`release` lub `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Pliki binarne do utworzenia: `browser`, `edge`, `node`, `native`, `wasi`, `http` lub `app`. Zobacz niżej.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` z `crossbind.config.js`; bez niego tylko archiwa',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Buduje ze źródeł do `.crossbind/deps/` wszystkie zależności (`all`) albo tylko wskazane (rozdzielone przecinkami). `CROSSBIND_REBUILD_DEPS` robi to samo.',
    'the prebuilt dependencies': 'gotowe zależności',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Udostępnia też w kodzie JavaScript to, co importuje kod JavaScript aplikacji, w module `browser` i zapisuje `browser/imports.json`, dla strony, która sama rozwiązuje swoje importy, tak jak playground. Z bundlerem robi to wtyczka.',
    'a `browser` module binds only the headers in `paths.native`':
        'moduł `browser` tworzy bindingi tylko do plików nagłówkowych z `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Opcja z listą przyjmuje przecinki lub powtórzenia: `-p darwin,linux` lub `-p darwin -p linux`. Nie każda kombinacja istnieje: `android`, `ios` i platformy desktopowe są budowane tylko w wariancie `mt`, `wasi` i `edge` są jednowątkowe, a `ios` i `darwin` są budowane tylko na komputerze Mac (gdzie indziej są pomijane).',
    'What `-e` makes on each platform:': 'Co tworzy `-e` na każdej platformie:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Na `wasm`: `browser`, `edge` i `node` tworzą każdy swój moduł i jego moduł ładujący.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Na platformie desktopowej: `node` tworzy natywny addon Node-API, a `native` plik wykonywalny.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Na `wasi`: `wasi` tworzy polecenie, a `http` komponent wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Na każdej platformie aplikacji: `app` tworzy aplikację bez strony, którą dodaje `app build`. Na `darwin`, `linux` i `win32` to sama aplikacja, a na `ios` i `android` projekt Xcode lub Gradle.',
    'Android and iOS take no other value: React Native links their archives.':
        'Systemy Android i iOS nie przyjmują innej wartości: ich archiwa linkuje React Native.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Więcej na stronach [Przeglądarka](/guide/browser/), [Node.js](/guide/node/) i [Programy](/guide/executables/).',
    '**What it touches:**': '**Na co wpływa:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Każdy krok działa w kontenerze przypiętego obrazu łańcucha narzędzi albo tam, gdzie wysyła go [zdalne budowanie](/guide/remote-builds/). `ios` i `darwin` kompilują się w środowisku Xcode na komputerze Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Zapisuje pamięć podręczną w `.crossbind/`, folder wynikowy (`paths.output`, domyślnie `.crossbind/build`) i wspólne pamięci podręczne w `~/.crossbind/cache/`, które można usunąć, gdy nie działa żadne budowanie; kontener `DOCKER_EXEC` jest potem tworzony ponownie.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        "Projekt z pakietami Conan lub crate'ami dostaje `conan.lock` i `crossbind.cargo.lock` obok swojej konfiguracji.",
    'It downloads the crates, Conan packages and sources a build needs.':
        "Pobiera crate'y, pakiety Conan i źródła potrzebne do budowania.",
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Otwiera aplikację na serwerze deweloperskim. Edycja strony ją przeładowuje; edycja kodu natywnego buduje ponownie host i jeszcze raz otwiera aplikację.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Otwiera aplikację iOS na podłączonym urządzeniu iPhone lub iPad albo na wskazanym urządzeniu zamiast w symulatorze.',
    'Builds the page and the host and writes the app to `dist/`.':
        'Buduje stronę i host oraz zapisuje aplikację w `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Pokazuje, które klucze podpisują aplikację i gdzie każdy z nich jest przechowywany. `app key upload` tworzy klucz przesyłania tej maszyny dla sklepu Google Play; `app key updater` wypisuje nową parę kluczy do aktualizacji aplikacji desktopowej: klucz publiczny do `updater({ publicKey })`, a klucz prywatny do `CROSSBIND_UPDATER_PRIVATE_KEY` tam, gdzie budowana jest aplikacja.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` uruchamia narzędzie projektu z `crossbind()` w jego konfiguracji: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup lub Rolldown, albo polecenie wskazane przez `app({ build })` w `crossbind.config.js`, na przykład skrypt esbuild lub Bun. `-p` to `macos`, `linux`, `windows`, `ios` lub `android`; bez tej opcji crossbind bierze `CROSSBIND_APP_PLATFORM`, a w przeciwnym razie platformę desktopową tej maszyny. Własne opcje narzędzia, takie jak `--port` czy `--mode`, są do niego przekazywane.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Co zapisuje budowanie każdej platformy, wymienia strona [Aplikacje](/guide/apps/#develop). `app build -p android` podpisuje kluczem debugowania tej maszyny albo kluczem przesyłania wskazanym przez `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` i `CROSSBIND_ANDROID_KEYSTORE_PASSWORD`, a wtedy zapisuje też `dist/<name>-android.aab`, pakiet przyjmowany przez Google Play.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Na co wpływa:** aplikacje dla systemów Linux, Windows i Android są budowane w przypiętych obrazach Docker, więc wymagają `RUNNER=DOCKER_RUN` lub `DOCKER_EXEC`. Pamięci podręczne Gradle dla systemu Android zostają w `~/.crossbind/cache/android/`, a jego klucz debugowania w `~/.crossbind/android/`. Aplikacja Android otwiera się przez `adb` tej maszyny, którego crossbind nie instaluje. Z `--device` Xcode podpisuje aplikację dla jej zespołu kontem zalogowanym w tym środowisku i rejestruje urządzenie w tym zespole.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Instaluje pakiet rozszerzenia (nazwę, `name@version` lub ścieżkę) menedżerem pakietów projektu i dodaje go do `extensions` w pliku `crossbind.config.js`. Biblioteka przychodzi ze swoimi pakietami dla platform, które buduje projekt, albo tych, które wymienia `-p`. Ponowne uruchomienie dla tego samego pakietu niczego nie zmienia. W systemie Windows nazwa ani ścieżka nie mogą zawierać spacji, cudzysłowów ani innych znaków interpretowanych przez powłokę.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'Wypisuje każdą dołączoną zależność natywną z jej licencją SPDX, wersją natywną i adresem URL źródła oraz oznacza zależności z licencją copyleft znakiem `!`. Zapisuje plik tylko wtedy, gdy wymaga tego opcja.',
    'Writes a third-party notices file in Markdown.':
        'Zapisuje plik z informacjami o licencjach oprogramowania innych firm w formacie Markdown.',
    'Writes a CycloneDX SBOM.': 'Zapisuje SBOM w formacie CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json` albo ścieżka z `crossbind.provenance.sbom` pakietu',
    'Writes the list with each license text.': 'Zapisuje listę z tekstem każdej licencji.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Kończy się kodem niezerowym, gdy brakuje pola licencji lub nie jest ono prawidłowym identyfikatorem SPDX. Z `-e` także wtedy, gdy w pliku binarnym brakuje informacji, której wymaga licencja dołączonej warstwy uruchomieniowej.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Dodaje to, co plik binarny tej platformy linkuje statycznie poza grafem pakietów: dołączone kopie źródeł (vendored) i biblioteki uruchomieniowe łańcucha narzędzi.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Dodaje warstwę uruchomieniową crossbind, którą wkompilowuje addon dla `--platform`; bez `--platform` tę, którą dołącza jego moduł ładujący.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Dodaje to, co aplikacja zawiera oprócz swoich pakietów: warstwę uruchomieniową crossbind, silnik Hermes, plik `jsi.cpp` z JSI i bibliotekę webview/webview, dla aplikacji wskazanej przez `--platform`.',
    "Adds musl's libc, which a static musl executable links.":
        'Dodaje bibliotekę libc z projektu musl, którą linkuje statyczny plik wykonywalny musl.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Z `-e node`: zapisuje `LICENSE` i `sbom.cdx.json` pakietu Node-API oraz pole licencji w jego `package.json`.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` usuwa zależności zbudowane ze źródeł przez `--rebuild-deps` (`.crossbind/deps/`) albo tylko wskazane. Następne budowanie znów używa ich gotowych archiwów.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Jeden kontener na obraz łańcucha narzędzi i projekt. `[image]` to `web` (domyślnie), `android`, `android-app`, `linux` lub `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'tworzy długo działający kontener, w którym `RUNNER=DOCKER_EXEC` uruchamia kroki',
    'starts it': 'uruchamia go',
    'stops it': 'zatrzymuje go',
    'removes it': 'usuwa go',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'uruchamia jeden program w obrazie web tak, jak zrobiłby to krok budowania, w `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Domyślny `RUNNER=DOCKER_RUN` nie wymaga żadnego z nich: dla każdego kroku uruchamia nowy kontener przypiętego obrazu.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Uruchamia `crossbind-local-runner-<role>` w lokalnym środowisku Docker i wypisuje polecenia, które kierują do niego budowania.',
    'Stops and removes that container.': 'Zatrzymuje i usuwa ten kontener.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Zapisuje folder wdrożenia dla `fly`, `cloudflare`, `cloudrun` lub `azure` i wypisuje jego kroki z nowym tokenem. Niczego nie uruchamia.',
    'Their options:': 'Ich opcje:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Łańcuch narzędzi runnera: `web`, `android`, `linux` lub `windows`. Przyjmuje tę opcję każde polecenie runnera.',
    '`start`: the port it listens on.': '`start`: port, na którym nasłuchuje.',
    '8787 to 8790, by role': 'od 8787 do 8790, według roli',
    '`start`: the address it listens on.': '`start`: adres, na którym nasłuchuje.',
    '`start`: the token builds send to it.': '`start`: token, który wysyłają do niego budowania.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, a w przeciwnym razie nowy',
    '`init`: the folder to write.': '`init`: folder do zapisania.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` tylko dla `cloudflare`: od 1 do 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Jak budowanie używa runnera: [Zdalne budowanie](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Sprawdza, czy ten komputer i projekt w bieżącym folderze mają to, czego potrzebują budowania crossbind: Node; Docker albo runnery z `RUNNER=REMOTE`; na Macu Xcode, CMake i `@crossbind/bridge-tools`; czy konfiguracja i rozszerzenia projektu się wczytują; a w przypadku aplikacji jej narzędzie, `adb` i to, czego potrzebuje każdy instalator. Rozszerzenie może dodać własne kontrole, tak jak `@crossbind/extension-conan` sprawdza `conan` w `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Każda kontrola wypisuje wiersz: `✓`, gdy kończy się powodzeniem, `!` dla ostrzeżenia, które zatrzymuje niektóre budowania, albo `✗` dla problemu, który zatrzymuje budowanie, razem z tym, co zrobić. Gdy znajdzie problem, kończy działanie z kodem zakończenia 1. O nic nie pyta i niczego nie zmienia, więc może działać też w CI; poza projektem sprawdza tylko komputer. Sklepy i klucze, którymi podpisywana jest aplikacja, sprawdzisz poleceniami `crossbind app store` i `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Loguje do usługi crossbind cloud: wpisz wypisany kod na stronie crossbind.dev/device, po zalogowaniu się tam kontem Apple, Google lub GitHub, a potem wpisz liczbę pokazaną przez stronę, więc polecenie wymaga terminala. Token jest przechowywany w `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Zapomina i unieważnia token tej maszyny. `--all` unieważnia tokeny wszystkich maszyn zalogowanych na to konto.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Czas budowania w chmurze w tym miesiącu według obrazów i to, ile zostało, oraz liczba kompilacji w Piaskownicy pozostała na dziś.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Usuwa konto i wylogowuje wszystkie maszyny. Bez `--yes` niczego nie usuwa.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Komunikują się z `CLOUD_URL`: `https://api.crossbind.dev`, chyba że `~/.crossbind/config.json` lub `CROSSBIND_CLOUD_URL` wskazuje inny adres. Limity i to, co przechowuje chmura: [Zdalne budowanie](/guide/remote-builds/#cloud).',
    config: 'config',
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
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Lokalny wasi-sdk w wersji 34 lub nowszej, do kompilacji WASI z `RUNNER=LOCAL`. Zmienna środowiskowa: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Prefiks rejestru, z którego pobierane są przypięte obrazy; skrót (digest) wydania pozostaje. Zmienna środowiskowa: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Obraz używany zamiast przypiętego. Bez skrótu wydania budowania przestają być odtwarzalne. Zmienne środowiskowe: `CROSSBIND_IMAGE_WEB` i podobne.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Tokeny runnerów nie są kluczami: `CROSSBIND_TOKEN` i `CROSSBIND_TOKEN_<IMAGE>` pochodzą tylko ze środowiska.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Osobny pakiet, `create-crossbind`, tworzy szkielet projektu z szablonu. Pyta o nazwę, folder i szablon, a argumenty odpowiadają na pytania po kolei: `<dir> <group> <framework|variant> [<variant>]`. Grupy to Web, Mobile, Desktop, Backend, Cloud, Native, Library i Extension; `-- --help` wymienia każdy szablon. Zapisuje folder i wypisuje kolejne kroki; niczego nie instaluje.',
};
