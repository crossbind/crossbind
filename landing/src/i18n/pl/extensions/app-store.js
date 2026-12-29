// The app-store extension's page, its README (extensions/app-store/README.md), in Polish, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'Przesyła aplikację iOS lub macOS do serwisu App Store Connect, dla usługi TestFlight i weryfikacji App Review.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'To polecenie instaluje je menedżerem pakietów aplikacji i wpisuje na listę w pliku `crossbind.config.js` aplikacji:',
    Use: 'Użycie',
    "`-p` names the platforms an upload sends: `ios`, `macos`, or `ios,macos` for both. Without `-p` go those `crossbind.config.js` names, where `host` on a Mac is macOS alone. `crossbind store` lists what only Apple's sites take, and `crossbind store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        '`-p` wskazuje platformy, które obejmuje przesyłanie: `ios`, `macos` lub `ios,macos` dla obu. Bez `-p` są to platformy podane w pliku `crossbind.config.js`, gdzie `host` na komputerze Mac oznacza tylko macOS. `crossbind store` wymienia to, co przyjmują tylko witryny Apple, a `crossbind store app-store --send` wysyła same informacje o aplikacji z `store/app-store`, bez budowania, do wersji o numerze z `package.json`, przy użyciu klucza API App Store Connect.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** przesyłanie buduje aplikację z kolejnym numerem kompilacji, archiwizuje ją i przesyła do serwisu App Store Connect, którego usługa TestFlight udostępnia ją testerom.',
    "**macOS:** the upload builds the app in the App Sandbox, with an updater for the page alone and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** przesyłanie buduje aplikację w środowisku App Sandbox, z modułem aktualizacji tylko dla strony i dla systemu macOS 13 lub nowszego, a Xcode eksportuje ją do rekordu aplikacji iOS jako zakup uniwersalny. Konto zalogowane w środowisku Xcode albo klucz z rolą Admin podpisuje aplikację i jej pakiet instalacyjny w chmurze, więc nie tworzysz ręcznie żadnego certyfikatu.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'Wydanie przekazuje wersję do weryfikacji App Review, bez budowania, z najnowszą kompilacją tej wersji, którą mają testerzy w usłudze TestFlight, i z informacjami o aplikacji z `store/app-store`: zrzuty ekranu `APP_DESKTOP` trafiają do wersji macOS, a pozostałe do wersji iOS. `--rollout` udostępnia etapowo przez 7 dni to, co zatwierdzi App Review.',
    Platforms: 'Platformy',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Aplikacja iOS, budowana na komputerze Mac w środowisku Xcode, i aplikacja macOS, budowana i przesyłana w systemie macOS.',
    '[The guide](/guide/app-store/#needs) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](/guide/app-store/#mac-app-store) section what the App Sandbox changes.':
        '[Przewodnik](/guide/app-store/#needs) opisuje, czego rozszerzenie potrzebuje przed budowaniem i jak pyta o to, czego brakuje, a sekcja [Mac App Store](/guide/app-store/#mac-app-store) – co zmienia App Sandbox.',
};
