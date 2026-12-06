// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Polish, keyed by its English.
export default {
    Troubleshooting: 'Rozwiązywanie problemów',
    'The errors people actually hit, and the standard fix for each.':
        'Błędy, na które naprawdę się trafia, i standardowa poprawka dla każdego z nich.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'Większość niepowodzeń ma standardową poprawkę, która nie dotyka wygenerowanych plików. Przeczytaj błąd, znajdź jego warstwę (budowanie, linkowanie, binding, środowisko uruchomieniowe lub hosting) i zastosuj najmniejszą poprawkę, jaką ta warstwa oferuje.',
    'Build errors': 'Błędy budowania',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Zależność nie jest jeszcze zbudowana. Zbuduj cały graf (`npm install && npm run build`) albo najpierw tę zależność: filtrowane budowanie jednego pakietu pomija jego zależności.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Brakująca biblioteka.** Żadna biblioteka w `extensions` nie dostarcza symbolu albo jej pakiet dla tej platformy nie jest zainstalowany: dodaj ją przez `crossbind add`, z `-p` dla platformy, której projekt domyślnie nie buduje.',
    '**A symbol clash.** Two libraries export the same name (classically `iconv`). Rename one set with a `replaceList` entry in `crossbind.build.js`, or drop the duplicate archive with `targetSpecs[].specs.ignoreLibName`.':
        '**Konflikt symboli.** Dwie biblioteki eksportują tę samą nazwę (klasyczny przypadek to `iconv`). Zmień nazwy jednego zestawu wpisem `replaceList` w `crossbind.build.js` albo usuń zduplikowane archiwum przez `targetSpecs[].specs.ignoreLibName`.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'Zależność się zbudowała, ale utworzyła plik `.a` o innej nazwie niż oczekiwana. Sprawdź `export.libName` w tym pakiecie i upewnij się, że plik istnieje w jego `dist/.../lib/`.',
    'CPU intrinsics that will not compile': 'Funkcje wewnętrzne procesora, które się nie kompilują',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `replaceList` entry:':
        'Kod z projektu źródłowego, który używa `__asm__`, `CPL_CPUID` lub `<immintrin.h>`, nie ma odpowiednika w wasm. Otocz go warunkiem `#ifdef __wasm__` przez wpis `replaceList`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Linkowanie wielowątkowe dołączyło archiwum Rust zbudowane bez operacji atomowych, prawie zawsze starą gotową kompilację pakietu Rust. Zbuduj ponownie wynik wasm tego pakietu (po `rustup toolchain install nightly --component rust-src`) albo zaktualizuj go do wersji, której gotowa kompilacja `mt` je ma.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds podczas budowania',
    "Emscripten itself ran out of memory while linking. Raise it with `targetSpecs[].specs.binary.emccFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Samemu narzędziu Emscripten zabrakło pamięci podczas linkowania. Zwiększ ją przez `targetSpecs[].specs.binary.emccFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'Binding errors': 'Błędy bindingów',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/bindings/#rules) have the details:':
        'Funkcja jest udostępniana, ale jej sygnatura wymienia typ, którego most nie zna, więc wywołanie rzuca błąd. Szczegóły są w [zasadach bindingów](/guide/bindings/#rules):',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Instancjacja szablonu, taka jak `Buffer<int>`: umieść nad nią zwykłą klasę.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/bindings/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` lub `std::variant`: zwracaj strukturę albo jeden z udostępnianych [wektorów i map](/guide/bindings/#containers).',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Wektor obiektów klasy przechowywanych przez wartość: zwracaj `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Brakuje nazwy w obiekcie lub w module:',
    'A method of a second base class: a class binds with its first base only.':
        'Metoda drugiej klasy bazowej: klasa jest udostępniana tylko z pierwszą klasą bazową.',
    'A template, or a method inherited from one.': 'Szablon albo metoda odziedziczona po szablonie.',
    'A private member or an operator.': 'Prywatna składowa albo operator.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Funkcja lub klasa zadeklarowana tylko w pliku `.cpp` albo w anonimowej przestrzeni nazw: publiczny interfejs musi być w pliku nagłówkowym.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/bindings/#imports).':
        'Funkcja pliku nagłówkowego biblioteki, której aplikacja nie importuje po nazwie: zobacz [co udostępnia plik nagłówkowy biblioteki](/guide/bindings/#imports).',
    'An overload answers with an argument error': 'Przeciążenie odpowiada błędem argumentu',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Przeciążenia są rozróżniane po liczbie argumentów, więc z dwóch o tej samej liczbie udostępniane jest tylko pierwsze zadeklarowane, a wywołanie przeznaczone dla drugiego rzuca `TypeError`, na przykład `int takes a number, got "…"`. Budowanie wymienia każde pominięte przeciążenie: nadaj mu inną nazwę.',
    'Runtime errors': 'Błędy w czasie działania',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threading/#coop-coep).':
        'Kompilacja wielowątkowa na serwerze, który nie wysyła nagłówków izolacji. Dodaj COOP/COEP; zobacz [Wątki i workery](/guide/threading/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Montowanie `/opfs/...` w wątku strony. Użyj `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS jest wyłączony: domyślnie w kompilacjach `st` albo przez `fs: { opfs: false }`. Włącz go przez `fs: { opfs: true }` albo zapisuj w `/memfs/...`.',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'Sterta wasm osiągnęła swój limit. Zwiększ `-sINITIAL_MEMORY` lub `-sMAXIMUM_MEMORY` albo przetwarzaj dane wejściowe strumieniowo, zamiast trzymać je w całości. Pamięć domyślnie rośnie, więc zwykle oznacza to, że rozwiązanie trzyma w pamięci zbyt dużo naraz.',
    'A [binding rule](/guide/bindings/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Naruszona jest [zasada bindingów](/guide/bindings/#rules) albo wywołanie nastąpiło, zanim Promise zwrócony przez `initNative()` się rozwiązał. Najpierw sprawdź zasady, potem kolejność.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`.":
        "W trybie worker tworzenie obiektu zwróciło Promise. Pisz `const c = await new X(...)` i ustaw `dts: 'promise'`.",
    'Calls hang forever with useWorker: true': 'Wywołania zawieszają się na zawsze z useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Albo worker nigdy nie wystartował (sprawdź skrypt workera na karcie „Network”), albo kod C++ w nim utknął w pętli (karta „Sources” pokazuje workera).',
    'Cross-cutting symptoms': 'Objawy dotyczące wielu warstw',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Kompilacja strumieniowa się nie udaje.** `wasm streaming compile failed` oznacza, że serwer serwuje `.wasm` jako `application/octet-stream` zamiast `application/wasm` albo że pomieszano kompilacje `mt` i `st`: po przełączeniu wyczyść i zbuduj ponownie.',
    '**The build succeeds but produces nothing.** Look for `Skipping target: ...` in the log: a `functions.isEnabled` override or a `target.platform` filter is excluding everything.':
        '**Budowanie się udaje, ale nic nie tworzy.** Poszukaj w logu `Skipping target: ...`: nadpisanie `functions.isEnabled` albo filtr `target.platform` wyklucza wszystko.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `paths.native` points: the plugins watch exactly those files.':
        '**Przeładowywanie na gorąco (hot reload) ignoruje zmianę w kodzie C++.** Uruchom ponownie serwer deweloperski, a potem sprawdź, dokąd wskazuje `paths.native`: wtyczki obserwują dokładnie te pliki.',
    'When nothing above matches': 'Gdy nic z powyższych nie pasuje',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Sprawdź [wymagania wstępne](/guide/quick-start/#prerequisites): większość dziwnych błędów budowania to brakujące narzędzie.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Uruchom polecenie `crossbind` ponownie z `DEBUG=1`: niepowodzenie wypisuje pełny błąd, stos i łańcuch przyczyn, który zwykle wskazuje nieudany krok.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Ogranicz problem do najmniejszego przykładu, który go odtwarza: nowego projektu tylko z problematyczną zależnością.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Wyszukaj tekst błędu w źródłach – komunikaty błędów są na tyle unikatowe, że da się znaleźć miejsce, w którym są rzucane.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Utwórz zgłoszenie (issue), gdy błąd pochodzi z samego łańcucha narzędzi, a nie z Twojej konfiguracji lub biblioteki z projektu źródłowego.',
};
