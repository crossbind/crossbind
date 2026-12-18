// The guide's "Extensions" page (src/guide/pages/using-extensions.js) in Polish, keyed by its English.
export default {
    'What an extension of a crossbind app is, how to add, replace, leave out or write one, what it reaches and what the contract promises.':
        'Czym jest rozszerzenie aplikacji crossbind, jak je dodać, zastąpić, pominąć lub napisać, do czego sięga i co obiecuje kontrakt.',
    "Almost everything a crossbind app does beyond running your page and native code comes from npm packages: the dialogs, the menus, the updater, the installers, the store uploads. Yours use the same contract, so you can add to an app, replace a part or take one out. [The catalog](/extensions/) lists crossbind's own.":
        'Prawie wszystko, co aplikacja crossbind robi poza uruchamianiem Twojej strony i kodu natywnego, pochodzi z pakietów npm: okna dialogowe, menu, moduł aktualizacji, instalatory, przesyłanie do sklepów. Twoje rozszerzenia korzystają z tego samego kontraktu, więc możesz coś do aplikacji dodać, zastąpić jej część albo ją usunąć. [Katalog](/extensions/) wymienia rozszerzenia platformy crossbind.',
    'What an extension is': 'Czym jest rozszerzenie',
    "A package with three parts: a descriptor the build reads, native code the app's host compiles in, and functions your page imports. Below is a whole one, from `examples/app-extension`.":
        'Pakiet z trzech części: deskryptor, który czyta budowanie, kod natywny, który host aplikacji wkompilowuje, i funkcje importowane przez Twoją stronę. Poniżej całe rozszerzenie z `examples/app-extension`.',
    'The build reads the descriptor with your config and compiles the sources into the app. A call from the page goes by name, `starter.greet`, to the function the extension registered, with JSON values and bytes either way.':
        'Budowanie czyta deskryptor razem z Twoją konfiguracją i kompiluje źródła do aplikacji. Wywołanie ze strony trafia po nazwie, `starter.greet`, do funkcji zarejestrowanej przez rozszerzenie, z wartościami JSON i bajtami w obie strony.',
    'Code that is the same everywhere goes in `app:part.sources`. What one platform needs goes under `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` or `app:part.android`, in Objective-C, Swift, Java or Kotlin where that is what the platform speaks.':
        'Kod, który jest wszędzie taki sam, trafia do `app:part.sources`. To, czego potrzebuje jedna platforma, trafia do `app:part.macos`, `app:part.ios`, `app:part.linux`, `app:part.windows` lub `app:part.android`, w języku Objective-C, Swift, Java lub Kotlin, jeśli to język danej platformy.',
    Descriptor: 'Deskryptor',
    'Native code': 'Kod natywny',
    'Page functions': 'Funkcje strony',
    'Your config': 'Twoja konfiguracja',
    'Your page': 'Twoja strona',
    'Add one': 'Dodawanie',
    '`crossbind add` installs the package with your package manager and lists it in your config. The next build compiles it in.':
        '`crossbind add` instaluje pakiet Twoim menedżerem pakietów i wpisuje go w konfiguracji. Następne budowanie go wkompiluje.',
    "Only the extensions `extensions` lists are built in, with those they bring and the host's own; nothing loads at run time. An extension's options are its call's, as `shell({ openPath: ['logs'] })` gives the host's `shell` one.":
        "Wkompilowywane są tylko rozszerzenia wymienione w `extensions`, razem z tymi, które one przynoszą, i własnymi rozszerzeniami hosta; nic nie jest wczytywane w czasie działania. Opcje rozszerzenia to argumenty jego wywołania, tak jak `shell({ openPath: ['logs'] })` daje jedną rozszerzeniu `shell` hosta.",
    "A build checks each extension as the config loads, before anything compiles, and what they give together, as their Info.plist keys and Android manifests, as it writes each platform's project. In Docker it sees the project's workspace root, and a package linked in from outside it, as a sibling folder's, read-only.":
        'Budowanie sprawdza każde rozszerzenie przy wczytywaniu konfiguracji, zanim cokolwiek się skompiluje, a to, co dają razem, na przykład klucze Info.plist i manifesty Androida, przy zapisywaniu projektu każdej platformy. W kontenerze Docker widzi katalog główny obszaru roboczego projektu oraz, tylko do odczytu, pakiet podlinkowany spoza niego, na przykład z sąsiedniego folderu.',
    'Replace one': 'Zastępowanie',
    "Each default holds roles. Take a role with `roles` and the default gives up that role alone: here `menu` keeps the menus and notifications while this extension answers `tray.set` and `tray.remove`, and the page's code stays as it is. The `page-*` extensions are roles too: a browser-like app takes `page-navigation` to decide where its pages go.":
        'Każde domyślne rozszerzenie pełni role. Przejmij rolę przez `roles`, a domyślne rozszerzenie odda tylko tę rolę: tutaj `menu` zachowuje menu i powiadomienia, a to rozszerzenie odpowiada na `tray.set` i `tray.remove`, i kod strony pozostaje bez zmian. Rozszerzenia `page-*` też są rolami: aplikacja podobna do przeglądarki przejmuje `page-navigation`, aby decydować, dokąd trafiają jej strony.',
    "Or give an extension the name of a default other than a `page-*` one: it takes that default's whole place, with a warning. This is how to replace a store or an installer, with an extension named `google-play`, `dmg` and so on.":
        'Możesz też nadać rozszerzeniu nazwę domyślnego rozszerzenia innego niż `page-*`: zajmie wtedy całe jego miejsce, z ostrzeżeniem. Tak zastępuje się sklep lub instalator, rozszerzeniem o nazwie `google-play`, `dmg` i tak dalej.',
    'Leave one out': 'Pomijanie',
    "Its native code, commands, stores and installers go with it. A setting that nothing would honor stops the build: `without: ['links']` beside `app({ urlSchemes })` is an error. Name unwanted packagers in `without` as well.":
        "Razem z nim znikają jego kod natywny, polecenia, sklepy i instalatory. Ustawienie, którego nic by nie obsłużyło, zatrzymuje budowanie: `without: ['links']` obok `app({ urlSchemes })` to błąd. Niechciane moduły pakujące także wymień w `without`.",
    'Write one': 'Pisanie',
    'The template is the extension above, ready to rename; [Writing an extension](/guide/writing-an-extension/) takes it from a name to a publish. Publish it with the npm keyword `crossbind-extension` so others can [find it](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).':
        'Szablonem jest powyższe rozszerzenie, gotowe do zmiany nazwy; [Pisanie rozszerzenia](/guide/writing-an-extension/) prowadzi od nazwy do publikacji. Opublikuj je ze słowem kluczowym npm `crossbind-extension`, aby inni mogli [je znaleźć](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension).',
    'On the Extensions page': 'Na stronie Rozszerzenia',
    'The [Extensions page](/extensions/) lists every package npm finds by the keyword `crossbind-extension` whose latest version takes `crossbind` as a peer dependency, as npm serves it when the site is built: its name, its description and its repository, none of its README and none of its code. Deprecating it on npm takes it off the page.':
        '[Strona Rozszerzenia](/extensions/) wymienia każdy pakiet, który npm znajduje po słowie kluczowym `crossbind-extension` i którego najnowsza wersja ma `crossbind` jako zależność peer, w takiej postaci, w jakiej npm go udostępnia podczas budowania strony: jego nazwę, opis i repozytorium, nic z README i nic z kodu. Oznaczenie go w npm jako przestarzałego (deprecate) usuwa go ze strony.',
    'Name the heading it goes under in its `package.json`, as `crossbind.category`: `geo`, `image`, `database`, `crypto`, `network`, `text` or `compression` for a library, `system`, `links` or `webview` for what an app does, `publishing` or `installers` for how it ships, `integrations`, `languages` or `sources` for a tool. Any other goes under Other.':
        'Podaj w jego `package.json`, jako `crossbind.category`, nagłówek, pod którym ma się znaleźć: `geo`, `image`, `database`, `crypto`, `network`, `text` lub `compression` dla biblioteki, `system`, `links` lub `webview` dla tego, co robi aplikacja, `publishing` lub `installers` dla sposobu jej dystrybucji, `integrations`, `languages` lub `sources` dla narzędzia. Każda inna wartość trafia do Inne.',
    '**Community** marks every package crossbind did not publish, which crossbind does not review.':
        '**Społeczność** oznacza każdy pakiet, którego nie opublikował projekt crossbind i którego nie weryfikuje.',
    '**Provenance** marks one npm holds a provenance attestation for: a CI workflow built it from its public repository. Publishing from CI with `npm publish --provenance`, or through a trusted publisher, gives it one.':
        '**Pochodzenie** oznacza pakiet, dla którego npm ma zapis pochodzenia (provenance): zbudował go przepływ pracy CI z publicznego repozytorium. Publikowanie z CI przez `npm publish --provenance` albo przez zaufanego wydawcę (trusted publisher) daje mu taki zapis.',
    "**Outdated** marks one whose `crossbind` range takes neither the site's version nor the stable release it leads to.":
        '**Nieaktualny** oznacza pakiet, którego zakres `crossbind` nie obejmuje ani wersji strony, ani stabilnego wydania, do którego ona prowadzi.',
    'What it reaches': 'Do czego sięga',
    'An extension reaches what the defaults do, through the same calls. The [Extension API](/reference/extension-api/descriptor/) describes each in full.':
        'Rozszerzenie sięga do tego samego co rozszerzenia domyślne, przez te same wywołania. [API rozszerzeń](/reference/extension-api/descriptor/) opisuje każde z nich w całości.',
    '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, each with what it declares, as `app:part.urlSchemes`':
        '`onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, każde z tym, co deklaruje, jak `app:part.urlSchemes`',
    '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, each with `roles` under `app:part`':
        '`onNavigation`, `onHttpAuthentication`, `onDownload`, `onDrop`, `onPageDialog`, `onPagePermission`, `onFileInput`, każde z `roles` w `app:part`',
    "`packager`, `publisher`, `commands`, each with an `api` in place of crossbind's own modules":
        '`packager`, `publisher`, `commands`, każde z `api` w miejsce własnych modułów platformy crossbind',
    'The contract': 'Kontrakt',
    "An extension names the contract version it is written for, `contract: 13`, and a build stops on one it does not take: [Versions](/reference/extension-api/descriptor/#versions) lists what each one added. The contract is the [Extension API](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` and Android's `dev.crossbind.app.Extension` and `ExtensionHost`; nothing else of crossbind's is part of it.":
        'Rozszerzenie podaje wersję kontraktu, dla której zostało napisane, `contract: 13`, a budowanie zatrzymuje się na rozszerzeniu, którego wersji nie obsługuje: [Wersje](/reference/extension-api/descriptor/#versions) wymieniają, co dodała każda z nich. Kontrakt to [API rozszerzeń](/reference/extension-api/descriptor/), `<crossbind/extension.h>`, `<crossbind/app.h>` oraz `dev.crossbind.app.Extension` i `ExtensionHost` w systemie Android; nic innego z platformy crossbind do niego nie należy.',
    'Additions raise the newest version, and extensions written for older ones keep building. A breaking change raises the oldest version too: until crossbind 2.0.0 it may come in any release, marked as breaking in the notes; from 2.0.0 only in a major version.':
        'Dodatki podnoszą najnowszą wersję, a rozszerzenia napisane dla starszych nadal się budują. Zmiana powodująca niezgodność podnosi też najstarszą wersję: do wersji crossbind 2.0.0 może się pojawić w dowolnym wydaniu, oznaczona w informacjach o wersji jako zmiana powodująca niezgodność; od wersji 2.0.0 tylko w wersji głównej.',
    'Good to know': 'Dobrze wiedzieć',
    '**Some enter only where asked.** Those that open the app, as `links` and `files`, stay out of a build unless the config asks for them, and the updater, the stores, quick actions and Handoff only once you add them.':
        '**Niektóre wchodzą tylko na żądanie.** Te, które otwierają aplikację, jak `links` i `files`, pozostają poza budowaniem, dopóki konfiguracja o nie nie poprosi, a moduł aktualizacji, sklepy, szybkie czynności i Handoff dopiero wtedy, gdy je dodasz.',
    "**What stays in the host.** The windows, the app's folders, quitting, events, calls by name and handing links and files to their owners: a page imports these from `@crossbind/extension-app/page`. Extensions can use the underlying functions from `@crossbind/core-app-page`.":
        '**Co zostaje w hoście.** Okna, foldery aplikacji, zamykanie, zdarzenia, wywołania według nazwy oraz przekazywanie linków i plików ich właścicielom: strona importuje je z `@crossbind/extension-app/page`. Rozszerzenia mogą korzystać z funkcji bazowych z `@crossbind/core-app-page`.',
    '**Compiled in, not loaded.** Adding or removing one takes a rebuild, and nothing loads at run time, so what an app ships is what its config listed.':
        '**Wkompilowane, nie ładowane.** Dodanie lub usunięcie rozszerzenia wymaga ponownego budowania, a w czasie działania nic się nie ładuje, więc aplikacja dostarcza dokładnie to, co wymieniła jej konfiguracja.',
    "**Yours to vet.** An extension's native code runs in your app's process with your app's rights. crossbind has not reviewed the ones others publish under [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension): read one as you would any native dependency.":
        '**Sprawdzenie należy do Ciebie.** Kod natywny rozszerzenia działa w procesie Twojej aplikacji z jej uprawnieniami. Rozszerzenia publikowane przez innych pod słowem kluczowym [crossbind-extension](https://www.npmjs.com/search?q=keywords%3Acrossbind-extension) nie są weryfikowane przez projekt crossbind: czytaj je tak jak każdą zależność natywną.',
    '**Leave one out for what an app exposes, not for size:** the defaults add little ([measured](/guide/performance/#size)).':
        '**Pomijaj rozszerzenia ze względu na to, co aplikacja udostępnia, a nie na rozmiar:** domyślne niewiele dodają ([pomiary](/guide/performance/#size)).',
    '**A TypeScript page** reads the defaults\' types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s, because a bundler plugin puts `@crossbind/extension-app/page` together.':
        '**Strona w języku TypeScript** odczytuje typy rozszerzeń domyślnych przez `/// <reference types="@crossbind/extension-app/app" />`, tak jak odczytuje typy `vite/client`, ponieważ `@crossbind/extension-app/page` składa wtyczka bundlera.',
    Extensions: 'Rozszerzenia',
};
