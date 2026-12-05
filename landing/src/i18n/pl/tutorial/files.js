// The tutorial's "Files" lesson (tooling/learn/src/tutorial.js) in Polish, keyed by its English.
export default {
    Runtime: 'Środowisko uruchomieniowe',
    Files: 'Pliki',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Lekcja {number} samouczka crossbind.',
    "Read and write files from C++ and from JavaScript in the module's file system.":
        'Odczytuj i zapisuj pliki z kodu C++ i z kodu JavaScript w systemie plików modułu.',
    "C++ reads and writes files with its own library. On the web they live in the module's file system, which JavaScript reaches too.":
        'Kod C++ odczytuje i zapisuje pliki własną biblioteką. W przeglądarce pliki znajdują się w systemie plików modułu, do którego ma dostęp także JavaScript.',
    '`m.FS` is that file system. `main.js` writes a file under `/memfs`, the folder kept in memory, and C++ then opens the same path with `std::ifstream` and `std::ofstream`, as it would on a disk.':
        '`m.FS` to ten system plików. `main.js` zapisuje plik w `/memfs`, folderze przechowywanym w pamięci, a kod C++ otwiera potem tę samą ścieżkę przez `std::ifstream` i `std::ofstream`, tak jak na dysku.',
    'A file under `/memfs` lasts as long as the page. A browser app that needs it after a reload writes under `/opfs`, which needs the Web Worker. On Node.js the same C++ opens real paths. [Files](/guide/filesystem/) has the details.':
        'Plik w `/memfs` istnieje tak długo jak strona. Aplikacja przeglądarkowa, która potrzebuje go po przeładowaniu, zapisuje w `/opfs`, co wymaga Web Workera. W środowisku Node.js ten sam kod C++ otwiera prawdziwe ścieżki. Strona [Pliki](/guide/filesystem/) opisuje szczegóły.',
    'Try it': 'Wypróbuj',
    'Append two more lines from JavaScript and count again.':
        'Dopisz z kodu JavaScript jeszcze dwa wiersze i policz ponownie.',
    'Tutorial: {title}': 'Samouczek: {title}',
};
