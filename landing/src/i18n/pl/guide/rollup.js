// The guide's "Rollup" page (src/guide/pages/rollup.js) in Polish, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Zbuduj bibliotekę lub narzędzie za pomocą Rollup lub Rolldown i crossbind(): pliki nagłówkowe jako moduły, obserwowanie źródeł natywnych i kod sklejający obok bundla.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Dla biblioteki lub narzędzia, które bundlujesz bezpośrednio narzędziem Rollup lub Rolldown. Aplikacja potrzebuje raczej narzędzia [Vite](/guide/vite/), które uruchamia hooki wtyczek Rollup, w tym hooki crossbind, z serwerem deweloperskim i nagłówkami izolacji.',
    'Set up': 'Konfiguracja',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown przyjmuje to samo `crossbind()` w `rolldown.config.js`. Sam rozwiązuje pakiety, więc nie potrzebuje wtyczki node-resolve.',
    'What the plugin does': 'Co robi wtyczka',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Pomija w bundlu `/crossbind.js`, czyli kod sklejający, który bundle wczytuje podczas działania, i rozwiązuje importy `cargo:` i pliki nagłówkowe zależności do ich plików.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Zamienia każdy plik nagłówkowy i plik `.rs` w kod JavaScript jego bindingów.',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        'Buduje zależności i dodaje źródła natywne, `paths.native`, do plików obserwowanych przez Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Linkuje plik wasm i emituje `crossbind.js`, `crossbind.wasm` i `crossbind.data.txt` jako zasoby bundla.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Zwykły Rollup nie ma ścieżki bazowej, więc bundle wczytuje je z katalogu głównego witryny. Nie ma też serwera deweloperskiego: `rollup -c -w` buduje plik wasm ponownie, gdy zmieni się plik natywny, ale nic nie przeładowuje strony.',
    "As an app's page": 'Jako strona aplikacji',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` uruchamia `rollup -c` albo `rolldown -c` w projekcie z `rolldown.config.js` i tworzy ze strony aplikację desktopową lub mobilną ([Aplikacje](/guide/apps/)). `crossbind app dev` sam serwuje stronę, którą obserwowanie narzędzia buduje ponownie, i otwiera na niej aplikację: [Narzędzie](/reference/cli/app/#tool) opisuje opcje obserwowania i folder strony.',
    Threads: 'Wątki',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Biblioteka zbudowana z `target.runtime: 'mt'` potrzebuje nagłówków izolacji wszędzie, gdzie działa, a Rollup tylko zapisuje bundle: wysyła je aplikacja, która jej używa ([Wątki i workery](/guide/threads/#coop-coep)).",
    'Check it': 'Sprawdź',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` działa bez błędów, a `dist/` zawiera Twój bundle, `crossbind.js` i `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Z `-w` edycja pliku `.cpp` uruchamia ponowne budowanie.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Projekt, który używa biblioteki, wywołuje ją: `await initNative()`, a potem funkcję.',
    Pitfalls: 'Pułapki',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Źródła natywne w innym miejscu.** Obserwowanie obejmuje `paths.native`, domyślnie `src/native`: źródła przeniesione gdzie indziej wymagają ustawienia tej opcji, inaczej ich edycje niczego nie budują.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Biblioteka IIFE lub UMD dla Node.js.** Moduł ładujący oczekuje standardowych modułów: użyj `esm` lub `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Kod sklejający w bundlu biblioteki.** Wtyczka pomija `/crossbind.js`, więc projekt, który używa biblioteki, wczytuje zbudowany plik: nie dołączaj go do bundla.',
};
