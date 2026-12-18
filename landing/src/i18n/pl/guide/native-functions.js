// The guide's "Native functions and events" page (src/guide/pages/native-functions.js) in Polish, keyed by its English.
export default {
    'Native functions and events': 'Funkcje natywne i zdarzenia',
    "Call what an app's host does from its page through @crossbind/extension-app/page, add functions with extensions, and send progress and events from C++ back to the page.":
        'Wywołuj ze strony to, co robi host aplikacji, przez @crossbind/extension-app/page, dodawaj funkcje za pomocą rozszerzeń i wysyłaj postęp oraz zdarzenia z kodu C++ z powrotem do strony.',
    "An app's page calls what its host does for it, as its dialogs, its folders and its shell, through `@crossbind/extension-app/page`, and your C++ through the headers it imports, as a web page does. Native code answers through callbacks and events.":
        'Strona aplikacji wywołuje to, co robi dla niej host, na przykład okna dialogowe, foldery i powłokę, przez `@crossbind/extension-app/page`, a Twój kod C++ przez importowane pliki nagłówkowe, tak jak strona internetowa. Kod natywny odpowiada przez funkcje zwrotne (callback) i zdarzenia.',
    'Call the host': 'Wywołaj hosta',
    "Import the host's functions from `@crossbind/extension-app/page`. Each returns a promise once `initNative()` has run, and rejects on a platform that has not got it. A save dialog that hands its path to your C++, and the app's own folders:":
        'Zaimportuj funkcje hosta z `@crossbind/extension-app/page`. Po wykonaniu `initNative()` każda zwraca Promise, który jest odrzucany na platformie, która jej nie ma. Okno dialogowe zapisu, które przekazuje ścieżkę Twojemu kodowi C++, i własne foldery aplikacji:',
    "Your C++ reaches the same folders, and quitting, through `<crossbind/app.h>`, which an app's build finds, with `CROSSBIND_APP` defined:":
        'Twój kod C++ sięga tych samych folderów i zamykania aplikacji przez `<crossbind/app.h>`, który znajduje budowanie aplikacji, ze zdefiniowanym `CROSSBIND_APP`:',
    'A message dialog answers the index of the button its user clicks. Put the choice that changes nothing last, where each platform puts Cancel:':
        'Okno komunikatu zwraca indeks przycisku, który kliknie użytkownik. Umieść wybór, który niczego nie zmienia, na końcu, tam, gdzie każda platforma umieszcza przycisk Anuluj:',
    'Every function, its options and what each platform does: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).':
        'Każda funkcja, jej opcje i to, co robi każda platforma: [@crossbind/extension-app/page](/reference/js/app/#the-app-s-functions).',
    'More functions from extensions': 'Więcej funkcji z rozszerzeń',
    "An app takes more functions from extensions: `extensions` in `crossbind.config.js` lists them, and the app's host builds their native code in. `crossbind add <package>` installs one and lists it:":
        'Aplikacja dostaje więcej funkcji z rozszerzeń: wymienia je `extensions` w `crossbind.config.js`, a host aplikacji wkompilowuje ich kod natywny. `crossbind add <package>` instaluje rozszerzenie i wpisuje je na listę:',
    "[`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md), for one, reads and writes the clipboard's text on every platform. An extension's package calls its functions by name with `invoke` from `@crossbind/extension-app/page`, as `invoke('clipboard.readText')`, and the page imports the package's own functions:":
        "Na przykład [`@crossbind/extension-clipboard`](https://github.com/crossbind/crossbind/blob/main/extensions/clipboard/README.md) odczytuje i zapisuje tekst ze schowka na każdej platformie. Pakiet rozszerzenia wywołuje swoje funkcje po nazwie przez `invoke` z `@crossbind/extension-app/page`, na przykład `invoke('clipboard.readText')`, a strona importuje własne funkcje pakietu:",
    'Writing one: [Writing an extension](/guide/writing-an-extension/).':
        'Jak je napisać: [Pisanie rozszerzenia](/guide/writing-an-extension/).',
    'Progress through a callback': 'Postęp przez funkcję zwrotną',
    'Native code reaches the page in two ways, each one way. A function the page passes to the module, as a progress callback, runs in the page when native code calls it:':
        'Kod natywny dociera do strony na dwa sposoby, oba jednokierunkowe. Funkcja, którą strona przekazuje modułowi, na przykład funkcja zwrotna postępu, działa na stronie, gdy wywoła ją kod natywny:',
    "Native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. It calls it on the module's thread; from another thread, emit an event instead. The rules: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Kod natywny działa dalej od razu i jako odpowiedź dostaje `undefined`, więc przekazuj funkcję tam, gdzie kod natywny wywołuje funkcję, której odpowiedzi nie używa, na przykład jako `emscripten::val`, `JsFunction` języka Rust lub funkcję zwrotną `void`. Wywołuje ją w wątku modułu; z innego wątku wyemituj zamiast tego zdarzenie. Zasady: [Zdarzenia i funkcje zwrotne](/reference/js/app/#events-and-callbacks).',
    'Events from C++': 'Zdarzenia z kodu C++',
    "An event the app's C++ emits reaches every page's listeners of its name, with the value its JSON text holds. Any thread may emit one:":
        'Zdarzenie emitowane przez kod C++ aplikacji dociera do odbiorników jego nazwy na każdej stronie, z wartością zapisaną w jego tekście JSON. Może je wyemitować dowolny wątek:',
    '`events.on` returns at once the function that stops it.':
        '`events.on` od razu zwraca funkcję, która kończy nasłuchiwanie.',
    'Events a page must not miss': 'Zdarzenia, których strona nie może przegapić',
    'An event that may come before the page listens, as one of a launch, the C++ holds with `holdEvent`. The page listens first, then asks for the ones it missed with `events.held()`:':
        'Zdarzenie, które może nadejść, zanim strona zacznie nasłuchiwać, na przykład zdarzenie uruchomienia, kod C++ zatrzymuje przez `holdEvent`. Strona najpierw zaczyna nasłuchiwać, a potem prosi o te, które przegapiła, przez `events.held()`:',
    "Each held event reaches one page once. How long the host keeps them, and which page each of the host's own events reaches, as `suspend`, `resume`, `active`, `inactive` and `drop`: [Events and callbacks](/reference/js/app/#events-and-callbacks).":
        'Każde zatrzymane zdarzenie dociera do jednej strony raz. Jak długo host je przechowuje i do której strony dociera każde z własnych zdarzeń hosta, na przykład `suspend`, `resume`, `active`, `inactive` i `drop`: [Zdarzenia i funkcje zwrotne](/reference/js/app/#events-and-callbacks).',
};
