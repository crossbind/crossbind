// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Runtime: 'Środowisko uruchomieniowe',
    'The cost of a call': 'Koszt wywołania',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Zmierzony koszt wywołania kodu natywnego i powód, dla którego jedno wywołanie jest lepsze niż wiele.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Wywołanie kodu natywnego kosztuje więcej niż wywołanie wewnątrz niego. Przekraczaj granicę raz z całym zadaniem, a nie raz dla każdego elementu.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Obie połowy `main.js` dodają liczby od 1 do 50\u00a0000. Pierwsza wywołuje `add` dla każdej liczby; druga przekazuje pętlę do kodu C++ jednym wywołaniem `sumTo`. Praca jest ta sama, a różnica między dwoma pomiarami czasu to koszt 50\u00a0000 przejść.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'W Web Workerze każde przejście jest też komunikatem do innego wątku, więc różnica rośnie wielokrotnie. A kod natywny nie jest szybszy z natury: przy małym zadaniu przejście może kosztować więcej, niż oszczędza, więc mierz, tak jak ten przykład.',
    'Try it': 'Wypróbuj',
    'Halve and double `count`, and watch how each timing follows.':
        'Zmniejsz `count` o połowę, a potem go podwój, i obserwuj, jak zmienia się każdy pomiar.',
    'Your project': 'Twój projekt',
    '`{create}` starts a project of your own. From there:': '`{create}` zakłada Twój własny projekt. Dalej:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Szybki start](/guide/quick-start/): crossbind w nowym lub istniejącym projekcie.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[Bindingi C++](/guide/cpp/): wszystkie typy, wskaźniki i bufory, stałe i pamięć.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        "[Rust](/guide/rust/) i [crates.io](/guide/crates-io/): pliki Rust i crate'y.",
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Biblioteki](/extensions/#libraries): gotowe biblioteki C i C++, od SQLite po GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Aplikacje](/guide/apps/): ta sama strona i ten sam kod natywny jako aplikacja na komputer i telefon.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Konfiguracja](/reference/config/crossbind-config/) i [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` i wiersz poleceń.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Piaskownica](/playground/): każdy przykład do dowolnej zmiany, z większą liczbą pakietów.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
