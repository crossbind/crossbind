// The reference's "Publishers, installers, commands and keys" page (src/reference/pages/extension-api/publishers.js) in Polish, keyed by its English.
export default {
    'Publishers, packagers and commands': 'Wydawcy, moduły pakujące i polecenia',
    'A publisher declares the files it accepts.': 'Wydawca deklaruje pliki, które przyjmuje.',
    'A publisher declares the files it accepts. Crossbind finds the path from each output through any packagers that can make the requested form.':
        'Wydawca deklaruje pliki, które przyjmuje. crossbind znajduje drogę od każdego wyniku przez moduły pakujące, które potrafią utworzyć żądaną postać.',
    'What a store takes': 'Co przyjmuje sklep',
    'Use platform names for one call per platform, `any` for a single call across platforms or `project` to receive the project itself.':
        'Użyj nazw platform dla jednego wywołania na platformę, `any` dla jednego wywołania dla wszystkich platform lub `project`, aby otrzymać sam projekt.',
    'Request a form from one output. If two outputs qualify, use `-o` to select one. Omit the form to receive all matching files.':
        'Zażądaj postaci od jednego wyniku. Jeśli pasują dwa wyniki, wybierz jeden za pomocą `-o`. Pomiń postać, aby otrzymać wszystkie pasujące pliki.',
    'Declare options for the upload command.': 'Zadeklaruj opcje polecenia przesyłania.',
    'Validate the request before building. A returned session is available to the upload.':
        'Zweryfikuj żądanie przed budowaniem. Zwrócona sesja jest dostępna dla przesyłania.',
    'Send the selected files or the project.': 'Wyślij wybrane pliki lub projekt.',
    'A project upload': 'Przesyłanie projektu',
    'A call groups one version. Crossbind rejects different versions and conflicting filenames before sending files.':
        'Jedno wywołanie grupuje jedną wersję. crossbind odrzuca różne wersje i kolidujące nazwy plików, zanim wyśle pliki.',
    '`files` contains each file’s path, form, architecture and product. `product` at the call level contains the facts shared by the whole group.':
        '`files` zawiera ścieżkę, postać, architekturę i produkt każdego pliku. `product` na poziomie wywołania zawiera informacje wspólne dla całej grupy.',
    'A packager': 'Moduł pakujący',
    'Declare `packager.from` as a map of platforms to input forms. `makes` names the resulting form. The `make` callback receives the file, platform, architecture, product and work directory and returns the files it produced. An installer is one use of a packager.':
        'Zadeklaruj `packager.from` jako mapę platform na postacie wejściowe. `makes` wskazuje postać wynikową. Wywołanie zwrotne `make` otrzymuje plik, platformę, architekturę, produkt i katalog roboczy, a zwraca utworzone pliki. Instalator to jedno z zastosowań modułu pakującego.',
    'Extension commands': 'Polecenia rozszerzeń',
    'An extension named `notes` exposes that command as `crossbind notes open todo.md --theme dark`. Missing arguments, extra words and unknown options stop the command.':
        'Rozszerzenie o nazwie `notes` udostępnia to polecenie jako `crossbind notes open todo.md --theme dark`. Brakujące argumenty, nadmiarowe słowa i nieznane opcje zatrzymują polecenie.',
    "With `platform: true` the command works for one platform, which `-p` names. `run` also gets `output(name)`, a release of one of the project’s outputs: `await output('app')` gives its `product`, the facts a publisher gets, and `page()`, which builds its page and resolves to the folder.":
        "Z `platform: true` polecenie działa dla jednej platformy, którą wskazuje `-p`. `run` dostaje też `output(name)`, kompilację wydania jednego z wyników projektu: `await output('app')` daje jego `product`, czyli informacje, które dostaje wydawca, oraz `page()`, które buduje jego stronę i zwraca folder.",
    'Settings and keys': 'Ustawienia i klucze',
    'A setting declares `help` and may supply a default or mark a path or secret. Use `keys` to describe how to create or import a key. The core saves declared settings and puts secrets in the system keychain when available. See [crossbind config](/reference/cli/config/).':
        'Ustawienie deklaruje `help` i może podać wartość domyślną albo oznaczyć ścieżkę lub sekret. Użyj `keys`, aby opisać, jak utworzyć lub zaimportować klucz. Rdzeń zapisuje zadeklarowane ustawienia, a sekrety umieszcza w systemowym magazynie poświadczeń, gdy jest dostępny. Zobacz [crossbind config](/reference/cli/config/).',
    Installers: 'Instalatory',
};
