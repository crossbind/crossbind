// The guide's "Writing an extension" page (src/guide/pages/writing-an-extension.js) in Polish, keyed by its English.
export default {
    'Process bytes on a worker':
        'Przetwarzanie bajtów w wątku roboczym',
    'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.':
        'Ustaw wspólne limity w konfiguracji i ponownie zbuduj aplikację. Między blokami rozszerzenie sprawdza żądania anulowania.',
    '[Native jobs](/reference/extension-api/host/#native-jobs)':
        '[Zadania natywne](/reference/extension-api/host/#native-jobs)',
    'Writing an extension': 'Pisanie rozszerzenia',
    'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.':
        'Daj aplikacji funkcję natywną, której brakuje jej hostowi, jako pakiet, który może wpisać na listę każda aplikacja crossbind: jego struktura, kroki i kontrole.',
    "An extension adds functions to an app's host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web's own API cannot do in the system webview, or does worse.":
        'Rozszerzenie dodaje funkcje do hosta aplikacji, które jej strona wywołuje po nazwie na każdej platformie obsługiwanej przez rozszerzenie. Napisz je, gdy aplikacja potrzebuje czegoś od urządzenia, na przykład schowka, czujnika lub systemowego okna dialogowego, czego własne API platformy webowej nie potrafi zrobić w systemowym komponencie WebView albo robi gorzej.',
    'What it is, and when': 'Czym jest i kiedy je pisać',
    'An extension is a package that:': 'Rozszerzenie to pakiet, który:',
    "adds functions to an app's host, which its page calls by name, on every platform it takes;":
        'dodaje funkcje do hosta aplikacji, które jej strona wywołuje po nazwie, na każdej obsługiwanej platformie;',
    'builds from sources it carries, with no download;': 'buduje się z dołączonych do siebie źródeł, bez pobierania;',
    'checks every option the page gives, and rejects what it refuses with what mends it;':
        'sprawdza każdą opcję podaną przez stronę i odrzuca to, czego nie przyjmuje, z informacją, jak to naprawić;',
    'has page-side checks that pass in an app on each of its platforms.':
        'ma testy strony, które przechodzą w aplikacji na każdej z jego platform.',
    "For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app's repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan's, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).":
        'Dla kodu C lub C++, który strona wywołuje jako bibliotekę, bez własnego hosta, opublikuj zamiast tego bibliotekę ([Publikowanie pakietów](/guide/publishing-a-library/)). Dla kodu tylko jednej aplikacji trzymaj rozszerzenie w repozytorium aplikacji i wpisz je w jej `crossbind.config.js` z `root` wskazującym jego folder, tak jak dałby to pakiet. Dla pakietów innego menedżera pakietów, które projekt deklaruje i importuje tak jak pakiety Conan, napisz źródło pakietów, które nie potrzebuje aplikacji ([Źródła pakietów](/reference/extension-api/libraries/#package-sources)).',
    'The package': 'Pakiet',
    "`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page's module and types, and a README, named after the project.":
        '`{create} -- <name> Extension` tworzy punkt wyjścia: `crossbind-extension-<name>` z jedną funkcją, którą każda platforma kompiluje z `native/<name>.cpp`, modułem i typami strony oraz plikiem README, nazwanymi od projektu.',
    "Compare it with crossbind's [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):":
        'Porównaj je z [rozszerzeniem clipboard](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard) platformy crossbind:',
    "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.":
        "Wspólne źródła umieść w `gives['app:part'].sources`, a kod platformy pod nazwą platformy, na przykład `macos: { sources: ['native/darwin.mm'] }`. Na platformach, na których część nie ma źródeł, host ją pomija, a wywołania ze strony są odrzucane. Wymień obsługiwane platformy w pliku README.",
    Steps: 'Kroki',
    'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:':
        '[API rozszerzeń](/reference/extension-api/descriptor/) to pełny kontrakt; kroki to kolejność pracy:',
    "**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host's stops the build, and one named as an extension of the host's takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host's it takes.":
        '**Nadaj nazwę.** Małe litery i cyfry, zaczynając od litery, z łącznikami pomiędzy. Najpierw poszukaj w rejestrze npm słowa kluczowego `crossbind-extension`, aby dwa rozszerzenia nie miały tej samej nazwy, co zatrzymuje aplikację, która wymienia oba: crossbind rezerwuje `app`, `events`, `windows`, `crossbind` i nazwy zaczynające się od `page-`, rozszerzenie nazwane jak rola hosta zatrzymuje budowanie, a nazwane jak rozszerzenie hosta zajmuje jego miejsce. Daj mu `contract: 13`, wersję kontraktu, dla której jest napisane, i `roles` dla każdej przejmowanej roli hosta.',
    "**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform's code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform's UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.":
        '**Napisz wspólny kod C++.** Punkt wejścia rejestruje każdą funkcję jako `<name>.<function>`, co aplikacja sprawdza przy starcie, sprawdza opcje i przekazuje wywołanie do kodu platformy. Funkcja, która czeka, na przykład czytająca plik, trafia do `inBackground()`; funkcja wywołująca interfejs platformy trafia do `onMainThread()`, które uruchamia ją po tym, co tam czeka, albo przez kod Java w systemie Android. To, co rozszerzenie uruchamia podczas działania aplikacji, uruchamia w `onStart`, a to, co przechowuje dla strony, zwalnia w `onPage`.',
    '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.':
        '**Napisz kod każdej platformy.** Każda odpowiada na wywołanie raz, z dowolnego wątku. Błąd odrzuca wywołanie z `crossbind: ` i opisem tego, co się stało; funkcja nigdy nie kończy się bez żadnego efektu.',
    "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.":
        "**Zadeklaruj wymagania platform.** W `crossbind.extension.js` umieść foldery dołączanych plików, definicje i ustawienia platform w `gives['app:part']`. W `ios` zadeklaruj frameworki, uprawnienia (entitlements), opisy użycia, powody związane z prywatnością i osobne cele, takie jak widżety. W `android` wymień uprawnienia, wpisy manifestu i zasoby. Budowanie generuje natywne projekty z tych ustawień.",
    "**Write the page's module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension's name.":
        '**Napisz moduł i typy strony.** Każda funkcja sprawdza swoje argumenty, zanim wywoła `invoke`, więc błędny typ od razu kończy się błędem z nazwą rozszerzenia.',
    '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.':
        '**Wypróbuj je w aplikacji.** Uruchom `npm pack` w folderze rozszerzenia. W aplikacji uruchom `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` ze ścieżką do swojego archiwum tar, a potem `crossbind build -o app -p macos`. Powtórz to dla każdej obsługiwanej platformy. Jeśli podczas tworzenia linkujesz rozszerzenie, trzymaj oba pakiety w tym samym obszarze roboczym.',
    "**Check it.** The app's page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind's own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).":
        '**Sprawdź.** Strona aplikacji wywołuje każdą funkcję i sprawdza jej odpowiedź na każdej platformie: w aplikacji desktopowej z `crossbind app dev`, w systemie iOS w symulatorze, a w systemie Android w emulatorze. Własne rozszerzenia crossbind mają swoje kontrole w pliku `e2e/desktop-app/src/main.js`, na przykład `checkClipboard`. Jak crossbind sprawdza własne rozszerzenia: [Testowanie](/reference/extension-api/packaging/#testing).',
    "**Publish.** `npm publish` with the package's license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev's Extensions page lists it under ([Extension categories](/reference/extension-api/packaging/#categories)). Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page's Provenance mark.":
        '**Opublikuj.** `npm publish` z licencją pakietu jako wyrażeniem SPDX, słowem kluczowym `crossbind-extension`, `crossbind` jako zależnością peer w wersjach, z którymi je sprawdzono, i `crossbind.category` z nagłówkiem, pod którym wymienia je strona Rozszerzenia serwisu crossbind.dev ([Kategorie rozszerzeń](/reference/extension-api/packaging/#categories)). Publikuj z CI przez `npm publish --provenance` albo przez zaufanego wydawcę npm (trusted publisher), aby strona rozszerzenia pokazała oznaczenie Pochodzenie.',
    'Beyond functions': 'Więcej niż funkcje',
    'An extension takes more than calls, through the same registry, each with its section in the Extension API:':
        'Przez ten sam rejestr rozszerzenie obsługuje nie tylko wywołania; każda z poniższych rzeczy ma swoją sekcję w API rozszerzeń:',
    'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).':
        'Adresy URL, które wczytuje strona, tak jak robią to `<img>` i `<video>`: `registry.route()`, [Trasy](/reference/extension-api/routes/#routes).',
    "Progress before an answer, and the page's cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).":
        'Postęp przed odpowiedzią i anulowanie przez stronę: `call.send()`, `call.onCancel()`, [Komunikaty, anulowanie i bajty](/reference/extension-api/messages/).',
    "What it starts as the app runs, the app's windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).":
        'To, co rozszerzenie uruchamia podczas działania aplikacji, okna i strony aplikacji, to, czy jest aktywna dla użytkownika, jej zakończenie i ponowne otwarcie: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [Część natywna](/reference/extension-api/native/).',
    'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).':
        'Zdarzenia, których nasłuchuje strona: `registry.events()`, [Część natywna](/reference/extension-api/native/).',
    'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).':
        'Uruchomienia oraz linki, pliki, aktywności użytkownika i szybkie czynności, z którymi system otwiera aplikację: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, razem z tym, co deklaruje deskryptor, [Uruchomienia i linki](/reference/extension-api/links/#launches-and-links).',
    'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).':
        'Powiadomienia i wiadomości push w systemach iOS i macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Powiadomienia i wiadomości push](/reference/extension-api/links/#notifications-and-push).',
    "The page's navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host's with `roles`, [The page's requests](/reference/extension-api/page/#the-page-s-requests).":
        'Nawigacje, pobrania, upuszczenia, okna dialogowe, uprawnienia i pola wyboru plików strony: hooki roli każdego z nich, którą rozszerzenie przejmuje od hosta przez `roles`, [Żądania strony](/reference/extension-api/page/#the-page-s-requests).',
    "What one of the host's own does, as its tray: `roles`, [The host's own extensions](/reference/extension-api/host/#the-host-s-own-extensions).":
        'To, co robi jedno z własnych rozszerzeń hosta, na przykład jego zasobnik systemowy: `roles`, [Własne rozszerzenia hosta](/reference/extension-api/host/#the-host-s-own-extensions).',
    'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).':
        'Pliki, które aplikacja dostarcza dla rozszerzenia, na przykład modele: `app:part.files`, `registry.files()`, [Czym jest rozszerzenie](/reference/extension-api/descriptor/#what-an-extension-is).',
    'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).':
        'Sklep, w którym aplikacja jest publikowana, albo to, co instaluje aplikację desktopową: `publisher`, `installer`, [Wydawcy](/reference/extension-api/publishers/#publishers), [Instalatory](/reference/extension-api/publishers/#installers).',
    'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).':
        'Polecenie `crossbind app`: `commands`, [Polecenia](/reference/extension-api/publishers/#commands).',
    'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).':
        'Widżet, rozszerzenie udostępniania lub usługa powiadomień aplikacji iOS oraz grupa aplikacji (App Group), którą dzieli z aplikacją: `ios.targets`, [Rozszerzenia aplikacji iOS](/reference/extension-api/mobile/#ios-app-extensions).',
    "What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity's type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.":
        'To, co system przekazuje aplikacji przy uruchomieniu, trafia do właściciela wskazanego w deskryptorze: schemat, typ pliku, witryna, typ aktywności użytkownika lub szybka czynność ma jednego właściciela, aplikację albo jedno rozszerzenie, a rozszerzenie, które je deklaruje, wywołuje swój hook. To, co host zachowuje dla siebie, wymienia sekcja [Co zachowuje host](/reference/extension-api/limits/#what-the-host-keeps).',
    'Before you publish': 'Przed publikacją',
    "Every option the page gives is checked in C++, and in the page's module.":
        'Każda opcja podana przez stronę jest sprawdzana w C++ i w module strony.',
    'Each call is answered once on every path, a failure as well.':
        'Każde wywołanie dostaje odpowiedź dokładnie raz na każdej ścieżce, także w razie błędu.',
    "Nothing holds up the module's thread.": 'Nic nie blokuje wątku modułu.',
    "Nothing reaches beyond what the page could do itself without the app's opt-in in the extension's options.":
        'Nic nie wykracza poza to, co strona mogłaby zrobić sama, bez zgody aplikacji wyrażonej w opcjach rozszerzenia.',
    'Each platform the README names has passed its page-side checks.':
        'Każda platforma wymieniona w pliku README przeszła kontrole wykonywane przez stronę.',
    'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.':
        'Pakiet zawiera swoje źródła. Pole `bundled` w `app:part` wymienia kod zewnętrzny dostarczany z tą częścią.',
    "The extension gives the `contract` it is written for, and `roles` for each role of the host's it takes.":
        'Rozszerzenie podaje `contract`, dla którego jest napisane, i `roles` dla każdej przejmowanej roli hosta.',
    "Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch's does.":
        'Każdy hook wykonuje swoją pracę na wątku wskazanym w jego sekcji i przekazuje dalej przez `registry.events()` to, o czym strona powinna się dowiedzieć, z `hold()` tam, gdzie może to nastąpić, zanim strona zacznie nasłuchiwać, jak w przypadku uruchomienia.',
    'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.':
        'Każdy schemat, typ pliku, witryna, typ aktywności użytkownika i szybka czynność, których właścicielem jest rozszerzenie, są w jego deskryptorze, a hook, który je otrzymuje, jest wywoływany na każdej platformie, na której system je przekazuje.',
    'The files it carries are its own, inside its folder, with no link.':
        'Pliki, które dostarcza, są jego własne, znajdują się w jego folderze i nie są dowiązaniami.',
};
