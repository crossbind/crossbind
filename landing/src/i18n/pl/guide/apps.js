// The guide's "Apps" page (src/guide/pages/apps.js) in Polish, keyed by its English.
export default {
    Overview: 'Przegląd',
    'Build a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code, and with no Node.js and no browser engine inside.':
        'Zbuduj stronę jako aplikację dla systemów macOS, Linux, Windows, iOS i Android, z kodem natywnym lub bez niego, bez środowiska Node.js i bez silnika przeglądarki w środku.',
    "crossbind builds a page into an app for macOS, Linux, Windows, iOS and Android, with or without native code. The page runs in the system webview; any C++ or Rust it imports runs natively in the app's own process, with no Node.js and no browser engine of its own.":
        'crossbind buduje stronę jako aplikację dla systemów macOS, Linux, Windows, iOS i Android, z kodem natywnym lub bez niego. Strona działa w systemowym komponencie WebView; importowany przez nią kod C++ lub Rust działa natywnie we własnym procesie aplikacji, bez środowiska Node.js i bez własnego silnika przeglądarki.',
    Setup: 'Konfiguracja',
    'Start from the template:': 'Zacznij od szablonu:',
    'Or, in an existing project, install the app host, list it as `app()` in `extensions` and set the runtime environment to `app`:':
        'Albo, w istniejącym projekcie, zainstaluj host aplikacji, wymień go jako `app()` w `extensions` i ustaw środowisko uruchomieniowe na `app`:',
    "Keep `crossbind()` in the tool’s config. A direct `vite build` builds the website. `crossbind build` first asks the tool for the page, then builds the app. Put a custom command in `page`, for example `page: ['node', 'build.mjs']`. Use separate page and app folders. Your script controls any cleanup before it starts the bundler.":
        "Zostaw `crossbind()` w konfiguracji narzędzia. Bezpośrednie `vite build` buduje witrynę. `crossbind build` najpierw prosi narzędzie o stronę, a potem buduje aplikację. Własne polecenie umieść w `page`, na przykład `page: ['node', 'build.mjs']`. Używaj osobnych folderów dla strony i aplikacji. Twój skrypt sam przeprowadza sprzątanie, zanim uruchomi bundler.",
    "Every call, `new` and property read returns a promise, as in a browser [worker](/guide/threads/). An object lives in the app's process while the page holds its handle, and an error keeps its own fields, such as `code`.":
        'Każde wywołanie, `new` i odczyt właściwości zwraca Promise, tak jak w [workerze](/guide/threads/) przeglądarki. Obiekt żyje w procesie aplikacji, dopóki strona trzyma jego uchwyt, a błąd zachowuje własne pola, takie jak `code`.',
    'Develop and build': 'Tryb deweloperski i budowanie',
    "Opens this machine's app on the tool's dev server, or on crossbind's own for Rollup, Rolldown and a custom `page` command, which have none. Editing the page reloads it; editing native code rebuilds the app and opens it again. The page's console shows in the terminal.":
        'Otwiera aplikację tej maszyny na serwerze deweloperskim narzędzia albo na własnym serwerze crossbind dla narzędzi Rollup i Rolldown oraz własnego polecenia `page`, które go nie mają. Edycja strony ją przeładowuje; edycja kodu natywnego buduje aplikację ponownie i otwiera ją jeszcze raz. Konsola strony jest widoczna w terminalu.',
    'Writes the app and what installs it: `release/<name>.app` for both Apple silicon and Intel by default, signed ad hoc or with a [Developer ID](/reference/app/installers/#signing-a-macos-app), and its `.dmg` on macOS; a folder, its `.tar.gz` and its `.deb` on Linux.':
        'Zapisuje aplikację i to, co ją instaluje: `release/<name>.app`, domyślnie dla procesorów Apple i Intel, podpisaną doraźnie (ad hoc) lub certyfikatem [Developer ID](/reference/app/installers/#signing-a-macos-app), i jej `.dmg` w systemie macOS; folder, jego `.tar.gz` i jego `.deb` w systemie Linux.',
    'The Linux app for x64 and arm64, from a Mac too.':
        'Aplikacja dla systemu Linux na x64 i arm64, także z komputera Mac.',
    'The Windows app for x64 and arm64, each with its `.zip` and `-setup.exe`, from a Mac or Linux too.':
        'Aplikacja dla systemu Windows na x64 i arm64, każda z plikiem `.zip` i `-setup.exe`, także z komputera Mac lub z systemu Linux.',
    'Opens the app in the iOS Simulator on the dev server: the one booted, else an iPhone of the newest iOS.':
        'Otwiera aplikację w symulatorze iOS na serwerze deweloperskim: w uruchomionym symulatorze, a jeśli go nie ma, na urządzeniu iPhone z najnowszym systemem iOS.',
    "Opens the app on the connected iPhone or iPad, signed by Xcode for the app's team (a free Personal Team works). With several connected, `--device <name>` picks one by its name or UDID. The phone reaches the dev server through its cable, or over the local network when it is paired that way.":
        'Otwiera aplikację na podłączonym urządzeniu iPhone lub iPad, podpisaną przez środowisko Xcode dla zespołu aplikacji (wystarczy bezpłatny zespół Personal Team). Gdy podłączonych jest kilka urządzeń, opcja `--device <name>` wybiera jedno po nazwie lub UDID. Telefon łączy się z serwerem deweloperskim przez kabel albo przez sieć lokalną, jeśli został w ten sposób sparowany.',
    "Writes the app's Xcode project, `release/<name>-ios/`.":
        'Zapisuje projekt Xcode aplikacji, `release/<name>-ios/`.',
    'Installs the app on the attached Android device or emulator and opens it on the dev server. crossbind starts no emulator: start one, or connect a phone with USB debugging on; with several attached, set `ANDROID_SERIAL`. On an Apple silicon Mac its amd64 build image runs emulated, so the app takes a while to reopen after an edit to native code.':
        'Instaluje aplikację na podłączonym urządzeniu z systemem Android lub w emulatorze i otwiera ją na serwerze deweloperskim. crossbind nie uruchamia emulatora: uruchom go lub podłącz telefon z włączonym debugowaniem USB; gdy podłączonych jest kilka urządzeń, ustaw `ANDROID_SERIAL`. Na komputerze Mac z czipem Apple obraz budowania amd64 działa w emulacji, więc po zmianie kodu natywnego aplikacja otwiera się ponownie dopiero po chwili.',
    "Writes the app's Gradle project and its release `.apk`, for arm64-v8a and x86_64, and an `.aab` with an upload key.":
        'Zapisuje projekt Gradle aplikacji i jej plik `.apk` w wersji release, dla arm64-v8a i x86_64, a z kluczem przesyłania także `.aab`.',
    "Writes the app's package for Android TV, once `androidTV({ banner })` of [the Android TV extension](/reference/config/crossbind-config/#android-tv) is among the extensions.":
        'Zapisuje pakiet aplikacji dla Android TV, o ile wśród rozszerzeń jest `androidTV({ banner })` z [rozszerzenia Android TV](/reference/config/crossbind-config/#android-tv).',
    "Builds the project that `crossbind build -p ios` or `-p android` wrote and opens the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page's console shows in the terminal.":
        'Buduje projekt zapisany przez `crossbind build -p ios` lub `-p android` i otwiera aplikację w symulatorze iOS, na urządzeniu iPhone lub iPad z opcją `-a device` albo na podłączonym urządzeniu z systemem Android, z jej własną stroną i bez serwera deweloperskiego. Konsola strony jest widoczna w terminalu.',
    "The template has an npm script for each: `npm run dev`, `npm run build:windows`, `npm run dev:android` and so on. macOS apps build with Xcode's command line tools, iOS apps with Xcode. Linux, Windows and Android apps build in crossbind's Docker images on this machine, under the default runner or `RUNNER=docker-exec`; a [remote](/guide/remote-builds/) or local runner cannot build them.":
        'Szablon ma skrypt npm dla każdego z nich: `npm run dev`, `npm run build:windows`, `npm run dev:android` i tak dalej. Aplikacje dla systemu macOS są budowane przy użyciu narzędzi wiersza poleceń Xcode, a aplikacje iOS przy użyciu środowiska Xcode. Aplikacje dla systemów Linux, Windows i Android są budowane w obrazach Docker platformy crossbind na tej maszynie, z domyślnym runnerem lub `RUNNER=docker-exec`; [zdalny](/guide/remote-builds/) ani lokalny runner nie może ich zbudować.',
    "An Android app reaches the device through this machine's `adb`, which crossbind does not install: `brew install --cask android-platform-tools` on macOS, `sudo apt install adb` on Debian and Ubuntu, or Android Studio's. An app the device already has under another key, such as the one Google Play installed, cannot be updated: crossbind names the `adb uninstall` that removes it, with its data, and leaves running it to you.":
        'Aplikacja Android trafia na urządzenie przez narzędzie `adb` tej maszyny, którego crossbind nie instaluje: `brew install --cask android-platform-tools` w systemie macOS, `sudo apt install adb` w systemach Debian i Ubuntu albo to ze środowiska Android Studio. Aplikacji, którą urządzenie ma już pod innym kluczem, na przykład zainstalowanej ze sklepu Google Play, nie można zaktualizować: crossbind podaje polecenie `adb uninstall`, które ją usuwa razem z danymi, a jego uruchomienie zostawia Tobie.',
    'To ship a website too, use the same entry point with the bundler. Use `vite` to serve the website, `vite build` to build it, and `crossbind app dev` for the native app. Pass tool arguments after `--`, as in `crossbind build -- --mode staging`.':
        'Aby opublikować też witrynę, użyj tego samego punktu wejścia z bundlerem. Użyj `vite`, aby serwować witrynę, `vite build`, aby ją zbudować, i `crossbind app dev` dla aplikacji natywnej. Argumenty narzędzia podawaj po `--`, jak w `crossbind build -- --mode staging`.',
    'What the app does for the page': 'Co aplikacja robi dla strony',
    "The page imports the app's own functions from `@crossbind/extension-app/page`, and the app's C++ reaches them by name with `invoke()` from `<crossbind/extension.h>`:":
        'Strona importuje własne funkcje aplikacji z `@crossbind/extension-app/page`, a kod C++ aplikacji sięga do nich po nazwie przez `invoke()` z `<crossbind/extension.h>`:',
    "**Files:** open and message dialogs everywhere, save dialogs on the desktop, the paths of the files dropped on a desktop window, as the event `drop`, and the app's own data, cache and log folders.":
        '**Pliki:** okna dialogowe otwierania i komunikatów wszędzie, okna dialogowe zapisywania na komputerach, ścieżki plików upuszczonych na okno aplikacji na komputerze, przez zdarzenie `drop`, oraz własne foldery danych, pamięci podręcznej i logów aplikacji.',
    "**Where it runs:** `device` tells the page its platform, arch, whether the device is a phone, a tablet, a TV or a desktop (`device.formFactor`), and the system's version, as the page starts.":
        '**Gdzie działa:** przy starcie strony `device` podaje jej platformę, architekturę, to, czy urządzenie jest telefonem, tabletem, telewizorem czy komputerem (`device.formFactor`), oraz wersję systemu.',
    '**The shell:** open a link in the default browser, open a file in its default app where `shell({ openPath })` allows it, show a file in its folder, move one to the trash.':
        '**Powłoka:** otwieranie linku w domyślnej przeglądarce, otwieranie pliku w jego domyślnej aplikacji tam, gdzie pozwala na to `shell({ openPath })`, pokazywanie pliku w jego folderze, przenoszenie pliku do kosza.',
    "**Menus, a tray icon and notifications** on the desktop. Their clicks reach the page as events, and so do the events the app's C++ emits.":
        '**Menu, ikona w zasobniku systemowym i powiadomienia** na komputerach. Ich kliknięcia docierają do strony jako zdarzenia, podobnie jak zdarzenia emitowane przez kod C++ aplikacji.',
    '**Links and one instance:** `app({ urlSchemes })` opens the app from its own links, and `instance({ single: true })` hands a second launch to the app that runs.':
        '**Linki i jedna instancja:** `app({ urlSchemes })` otwiera aplikację z jej własnych linków, a `instance({ single: true })` przekazuje drugie uruchomienie do działającej aplikacji.',
    "**Devices:** the camera, the microphone and the location reach the page through the web's own APIs, once `app({ permissions })` gives the reason for each.":
        '**Urządzenia:** aparat, mikrofon i lokalizacja docierają do strony przez własne API sieci web, gdy `app({ permissions })` poda uzasadnienie dla każdego z nich.',
    'The [reference](/reference/js/app/#the-app-s-functions) lists which platform has which.':
        '[Dokumentacja referencyjna](/reference/js/app/#the-app-s-functions) wymienia, która platforma ma które funkcje.',
    "An extension is a package that gives the page more of the app's functions. `crossbind add <package>` installs one and lists it in `crossbind.config.js`; the app's host builds its native code in.":
        'Rozszerzenie to pakiet, który daje stronie więcej funkcji aplikacji. `crossbind add <package>` instaluje je i wpisuje w `crossbind.config.js`; host aplikacji wkompilowuje jego kod natywny.',
    "Every extension carries the npm keyword [crossbind-extension]({search}), crossbind's own as well, and crossbind has not reviewed the ones others publish. `{create} -- my-extension Extension` starts one of your own. [Extensions](/guide/using-extensions/) shows how to use and write one, and [the catalog]({catalog}) lists crossbind's own.":
        'Każde rozszerzenie, również własne rozszerzenia platformy crossbind, ma słowo kluczowe npm [crossbind-extension]({search}), a rozszerzenia publikowane przez innych nie są weryfikowane przez projekt crossbind. `{create} -- my-extension Extension` tworzy szkielet własnego. Strona [Rozszerzenia](/guide/using-extensions/) pokazuje, jak ich używać i jak je pisać, a [katalog]({catalog}) wymienia rozszerzenia platformy crossbind.',
    Configuration: 'Konfiguracja',
    'The options of `app()` in `crossbind.config.js` describe the app. Every one is optional:':
        'Opcje `app()` w `crossbind.config.js` opisują aplikację. Każda jest opcjonalna:',
    "The name the app shows: its window's title, its menus, the label under its icon.":
        'Nazwa wyświetlana przez aplikację: tytuł okna, menu, etykieta pod ikoną.',
    'The bundle id on Apple platforms, the application id on Android.':
        'Bundle ID na platformach Apple, identyfikator aplikacji w systemie Android.',
    "A square PNG, best at 1024 × 1024, made into each platform's icon.":
        'Kwadratowy plik PNG, najlepiej 1024 × 1024, z którego powstaje ikona każdej platformy.',
    "The first desktop window's size and limits, `resizable`, `fullscreen` and `titleBar` (which lays a macOS page under the title bar's buttons), and every window's `backgroundColor`.":
        'Rozmiar i ograniczenia pierwszego okna na komputerze, `resizable`, `fullscreen` i `titleBar` (który w systemie macOS umieszcza stronę pod przyciskami paska tytułu) oraz `backgroundColor` każdego okna.',
    'The category macOS and Linux menus list the app under, and the line its About panel shows.':
        'Kategoria, w której menu systemów macOS i Linux pokazują aplikację, oraz wiersz w jej panelu informacji o aplikacji.',
    'The schemes whose links open the app.': 'Schematy, których linki otwierają aplikację.',
    'The reason the app gives for the camera, the microphone and the location.':
        'Uzasadnienie, które aplikacja podaje dla aparatu, mikrofonu i lokalizacji.',
    'The Apple team that signs an iOS app.': 'Zespół Apple, który podpisuje aplikację iOS.',
    "An extension's options go in its call in `extensions`: `instance({ single: true })` keeps a desktop app to one instance, `shell({ openPath: ['data', 'picked'] })` says where the page's `shell.openPath` may open files, and `updater({ url, publicKey })` where a desktop app finds its updates.":
        "Opcje rozszerzenia trafiają do jego wywołania w `extensions`: `instance({ single: true })` ogranicza aplikację desktopową do jednej instancji, `shell({ openPath: ['data', 'picked'] })` określa, gdzie `shell.openPath` strony może otwierać pliki, a `updater({ url, publicKey })` – gdzie aplikacja desktopowa znajduje swoje aktualizacje.",
    Distribute: 'Dystrybucja',
    "`crossbind build` writes what installs a desktop app beside it, and `crossbind upload <store>` builds the app and sends it to a store's testers: `app-store` to App Store Connect and TestFlight, `google-play` to a Google Play testing track, and `github` a desktop app's installers and update to a draft GitHub release; `crossbind release <store>` then puts it out to everyone. `crossbind add @crossbind/extension-<store>` adds a store to the app. Each has its page:":
        '`crossbind build` zapisuje obok aplikacji desktopowej to, co ją instaluje, a `crossbind upload <store>` buduje aplikację i wysyła ją do testerów sklepu: `app-store` do App Store Connect i TestFlight, `google-play` do ścieżki testów w Google Play, a `github` instalatory i aktualizację aplikacji desktopowej do szkicu wydania w GitHub Releases; potem `crossbind release <store>` udostępnia ją wszystkim. `crossbind add @crossbind/extension-<store>` dodaje sklep do aplikacji. Każdy ma swoją stronę:',
    '[Installers and signing](/guide/installers/): the disk image, Debian package and setup program, and the keys that sign a macOS or Windows app.':
        '[Instalatory i podpisywanie](/guide/installers/): obraz dysku, pakiet systemu Debian i program instalacyjny oraz klucze, które podpisują aplikację dla systemu macOS lub Windows.',
    '[Updates](/guide/updates/): a desktop app that updates itself and a store app that updates its page, with updates only your key signs.':
        '[Aktualizacje](/guide/updates/): aplikacja desktopowa, która sama się aktualizuje, i aplikacja ze sklepu, która aktualizuje swoją stronę, z aktualizacjami podpisanymi tylko Twoim kluczem.',
    '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) and [GitHub Releases](/guide/github-releases/): one command each, from your machine or from CI.':
        '[App Store](/guide/app-store/), [Google Play](/guide/google-play/) i [GitHub Releases](/guide/github-releases/): po jednym poleceniu, z Twojej maszyny lub z CI.',
    '[Snap Store](/guide/snap-store/): a Linux app, to its testers and then to everyone.':
        '[Snap Store](/guide/snap-store/): aplikacja dla systemu Linux, najpierw dla testerów, a potem dla wszystkich.',
    "[Meta Horizon Store](/guide/meta-horizon-store/): a Quest app, to a private testing channel and then to Meta's review.":
        '[Meta Horizon Store](/guide/meta-horizon-store/): aplikacja na Questa, najpierw na prywatny kanał testowy, potem do weryfikacji przez Meta.',
    '[winget and Microsoft Store](/guide/winget-microsoft-store/): both take the Windows setup from a GitHub release.':
        '[winget i Microsoft Store](/guide/winget-microsoft-store/): oba biorą instalator Windows z wydania w serwisie GitHub.',
    "Each store is a publisher that an [extension](/guide/using-extensions/) adds; an extension of yours with the same name replaces crossbind's.":
        'Każdy sklep to wydawca dodawany przez [rozszerzenie](/guide/using-extensions/); Twoje rozszerzenie o tej samej nazwie zastępuje rozszerzenie platformy crossbind.',
    Size: 'Rozmiar',
    "No browser engine ships inside, so an app stays small: see [the sample app's sizes](/guide/performance/#size).":
        'W środku nie ma silnika przeglądarki, więc aplikacja pozostaje mała: zobacz [rozmiary przykładowej aplikacji](/guide/performance/#size).',
    Limits: 'Ograniczenia',
    "**A page from a build tool:** Vite, Rsbuild, Rspack, webpack, Next.js's static export, Rollup, Rolldown, esbuild or Bun. The app carries its page and runs no server, so a page rendered at each request, as Next.js's dynamic routes, cannot be it: make it client-rendered, with its data from an API. To show a deployed site as it is, add `@crossbind/extension-page-navigation`, list the site's origin in `pageNavigation({ load })` and open it with `location.href`; it reaches none of the app's functions, and a store may turn down an app that only shows a website ([Security](/reference/app/security/)).":
        '**Strona z narzędzia do budowania:** Vite, Rsbuild, Rspack, webpack, eksport statyczny frameworka Next.js, Rollup, Rolldown, esbuild lub Bun. Aplikacja zawiera swoją stronę i nie uruchamia serwera, więc nie może nią być strona renderowana przy każdym żądaniu, jak dynamiczne trasy frameworka Next.js: renderuj ją po stronie klienta, z danymi z API. Aby pokazać wdrożoną witrynę bez zmian, dodaj pakiet `@crossbind/extension-page-navigation`, wpisz źródło witryny w `pageNavigation({ load })` i otwórz ją przez `location.href`; nie sięga ona żadnej z funkcji aplikacji, a sklep może odrzucić aplikację, która tylko pokazuje witrynę ([Bezpieczeństwo](/reference/app/security/)).',
    '**macOS 11, iOS 15.1 and Android 13** or later: iOS on arm64 alone, Android on arm64-v8a and x86_64 with Android System WebView 116 or later. An Android TV app runs from Android 12 on, on 32-bit armeabi-v7a too.':
        '**macOS 11, iOS 15.1 i Android 13** lub nowsze: iOS tylko na arm64, Android na arm64-v8a i x86_64 z aplikacją Android System WebView w wersji 116 lub nowszej. Aplikacja Android TV działa od wersji Android 12, także na 32-bitowym armeabi-v7a.',
    '**Linux** needs a glibc system with WebKitGTK 4.1, release 2.40 or later. **Windows** needs the WebView2 Runtime, which Windows 11 includes.':
        '**Linux** wymaga systemu z biblioteką glibc i WebKitGTK 4.1 w wersji 2.40 lub nowszej. **Windows** wymaga środowiska WebView2 Runtime, które zawiera Windows 11.',
    '**Not everything is checked everywhere yet:** signing with a real Developer ID and notarizing, Windows signing with a cloud key service, building on a Windows machine, and several desktop functions on Linux and Windows. The [reference](/reference/app/limits/) lists what is still unchecked on each platform.':
        '**Jeszcze nie wszystko jest wszędzie sprawdzone:** podpisywanie prawdziwym Developer ID i poświadczanie, podpisywanie w systemie Windows za pomocą usługi kluczy w chmurze, budowanie na maszynie z systemem Windows oraz kilka funkcji desktopowych w systemach Linux i Windows. [Dokumentacja referencyjna](/reference/app/limits/) wymienia, co jest jeszcze niesprawdzone na każdej platformie.',
    '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) is the template: a page, C++ and a prebuilt library, with a script for every platform. Full reference: [Identity and window](/reference/app/window/) and the pages after it.':
        '[examples/desktop-app](https://github.com/crossbind/crossbind/tree/main/examples/desktop-app) to szablon: strona, kod C++ i gotowa biblioteka, ze skryptem dla każdej platformy. Pełna dokumentacja: [Tożsamość i okno](/reference/app/window/) i kolejne strony.',
    Apps: 'Aplikacje',
    Extensions: 'Rozszerzenia',
    '[{name}](https://www.npmjs.com/package/{name}): {summary}':
        '[{name}](https://www.npmjs.com/package/{name}): {summary}',
};
