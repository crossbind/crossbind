// The guide's "Files" page (src/guide/pages/files.js) in Polish, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Gdzie są pliki w każdym środowisku uruchomieniowym (OPFS, pamięć, dysk hosta) i jak otworzyć pliki wybrane przez użytkownika.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'Kod C++ potrzebuje ścieżek. Znaczenie ścieżki zależy od tego, gdzie działa moduł: w środowisku Node.js to prawdziwy dysk, w przeglądarce magazyn prywatny dla źródła lub pamięć, a na brzegu sieci pamięć izolowanej instancji (isolate).',
    'The two browser roots': 'Dwa katalogi główne w przeglądarce',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'Origin Private File System: pliki przetrwają przeładowanie strony. Wymaga włączonej opcji `fs.opfs` (domyślnie w kompilacjach `mt`), modułu w workerze i przeglądarki, która go obsługuje. Kompilacja `st` wymaga też [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Pamięć: pliki istnieją do końca sesji karty. Dostępna zawsze.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` to `name` z `crossbind.config.js`. Przeglądarki dają OPFS synchroniczny dostęp do plików tylko w workerach, dlatego:',
    'OPFS requires useWorker: true': 'OPFS wymaga useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Montowanie `/opfs/...` w wątku strony rzuca błąd. Gdy przeglądarka nie ma OPFS, blokuje go albo nie ma JSPI, którego potrzebuje kompilacja `st`, ścieżka przechodzi na `/memfs/`, a przyczyna trafia do logów: zapisy nadal działają, ale nie są już trwałe.',
    'Module helpers': 'Funkcje pomocnicze modułu',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'Wirtualny system plików: `mkdirTree`, `writeFile`, `readFile` i pozostałe.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Zwraca `/opfs` albo `/memfs` dla bieżącej konfiguracji.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Sprawdza ścieżkę, a gdy OPFS jest niedostępny, zwraca zapasową.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Tworzy `<start>/<app>/automounted/<random>` i zwraca tę ścieżkę.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Przesyła strumieniowo `File[]` do systemu plików i zwraca ich ścieżki.',
    "A file's contents as a `Uint8Array`.": 'Zawartość pliku jako `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Rekurencyjna lista w postaci `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS istnieje dopiero po inicjalizacji',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Używaj go po rozwiązaniu obiektu Promise zwróconego przez `initNative()` albo w `onRuntimeInitialized`.',
    'Files the user picked': 'Pliki wybrane przez użytkownika',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        '`File` z `<input type=file>` nie ma ścieżki, którą Twój kod C++ mógłby otworzyć. `autoMountFiles` przesyła go strumieniowo i zwraca działające ścieżki, bez limitu rozmiaru innego niż dostępne miejsce.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Przekaż drugi argument, aby zamontować pliki w znanym folderze zamiast w losowym: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Przekazywanie wyników do kodu JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'Kod C++ zapisuje do ścieżki, a kod JavaScript odczytuje z niej bajty:',
    'Per-runtime cheat sheet': 'Ściągawka dla poszczególnych środowisk',
    "`/opfs` throws; `/memfs` lasts for the tab's session.":
        '`/opfs` rzuca błąd; `/memfs` istnieje do końca sesji karty.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` jest trwały w kompilacjach `mt` i w kompilacjach `st` z `-sJSPI` albo przechodzi na `/memfs`; `/memfs` istnieje do końca sesji karty.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` odczytuje i zapisuje prawdziwy dysk; `/memfs` to folder w pamięci. `fsync` na pliku z dysku wraca, gdy system ma dane, bez wymuszania ich zapisu na dysk.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` jest w pamięci i znika razem z izolowaną instancją; nie ma `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'Kod C++ otwiera prawdziwe pliki w izolowanym środowisku (sandbox) aplikacji; nie ma `m.FS`.',
    Pitfalls: 'Pułapki',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Bez workera nie ma OPFS.** Montowanie `/opfs` w wątku strony rzuca błąd: zostaw workera włączonego (domyślnie w przeglądarce) albo zapisuj w `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS wyłączony.** Ścieżka `/opfs/...` też zgłasza wyjątek, gdy OPFS jest wyłączony, co jest domyślne w kompilacjach `st`, albo z `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Ścieżka poza folderem aplikacji.** Zapisy do `/memfs/foo` działają, ale trafiają poza `/memfs/<app>/`, który jest czyszczony przy zakończeniu działania modułu.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Oczekiwanie, że OPFS działa między źródłami.** Nie działa: pliki zapisane przez jedno źródło są niewidoczne dla innego.',
    Files: 'Pliki',
};
