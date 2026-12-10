// The guide's "Vite" page (src/guide/pages/vite.js) in Polish, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Dodaj crossbind do projektu Vite: crossbind() obok wtyczki Twojego frameworka, serwer deweloperski, który przebudowuje plik wasm, i kompilacja, która go dostarcza.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` we wtyczkach Vite zamienia każdy importowany plik nagłówkowy i plik `.rs` w moduł. `vite` przebudowuje plik wasm, gdy zmieni się plik natywny, i przeładowuje stronę, a `vite build` umieszcza go obok Twojego bundla. React, Vue, Svelte, Solid i Preact nie potrzebują niczego poza własną wtyczką.',
    'Set up': 'Konfiguracja',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Dodaj `crossbind()` do wtyczek obok wtyczki swojego frameworka:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Reszta projektu, jego `crossbind.config.js`, kod C++ w `src/native` i plik nagłówkowy importowany przez stronę, jest taka sama dla każdego bundlera: zobacz [Przeglądarka](/guide/browser/#setup).',
    'Develop and build': 'Tryb deweloperski i budowanie',
    'The plugin:': 'Wtyczka:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'wysyła `Cross-Origin-Opener-Policy` i `Cross-Origin-Embedder-Policy` z serwera deweloperskiego i z `vite preview`, więc kompilacja wielowątkowa działa bez Twojej konfiguracji serwera;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'obserwuje źródła natywne, `paths.native` (domyślnie `src/native`): zapisanie tam pliku `.cpp`, `.h` lub `.rs` przebudowuje plik wasm i przeładowuje stronę;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'serwuje `/crossbind.js`, `/crossbind.wasm` i `/crossbind.data.txt` z najnowszej kompilacji;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'wczytuje je z `base` narzędzia Vite, więc kompilacja z `--base /app/` działa z `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` i `crossbind app build` też uruchamiają Vite, aby utworzyć ze strony aplikację: zobacz [Aplikacje](/guide/apps/).',
    'Threads in production': 'Wątki w środowisku produkcyjnym',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Wtyczka wysyła nagłówki izolacji tylko z serwera deweloperskiego i z `vite preview`. Kompilacja wielowątkowa (`target.runtime: 'mt'`) działa w `vite preview`, ale nie działa na serwerze, który ich nie wysyła, a wynik budowania niczego o tym nie ostrzega: ustaw je na serwerze, jak pokazuje strona [Wątki i workery](/guide/threads/#coop-coep) dla każdego z nich. Kompilacja jednowątkowa nie potrzebuje żadnych.",
    'Check it': 'Sprawdź',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` się uruchamia, a karta „Network” nie pokazuje błędu 404 dla `/crossbind.js`, `/crossbind.wasm` ani `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Wywołanie kodu C++ zwraca wynik po `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` zapisuje `dist/` z bundlem, `crossbind.js` i `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` serwuje kompilację, a strona wielowątkowa ma w konsoli `crossOriginIsolated === true`.',
    Pitfalls: 'Pułapki',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Własne nagłówki izolacji.** Wtyczka już je wysyła podczas programowania i w podglądzie: kolejna warstwa tylko zmyli następną osobę czytającą konfigurację.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Ścieżki crossbind w konfiguracji Vite.** Wtyczka odczytuje je z `crossbind.config.js`: zmieniaj je tam.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Inna warstwa uruchomieniowa niż zamierzona.** Wątki nie działają, dopóki `crossbind.config.js` nie ustawi `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Błąd budowania, choć strona nadal się wczytuje.** Serwer deweloperski pokazuje błąd w swojej nakładce, a strona działa na ostatniej udanej kompilacji: jednorazowe `npx vite build` pokazuje błąd w całości.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Brak przebudowania po edycji kodu C++.** Serwer deweloperski obserwuje `paths.native`: jeśli źródła zostały przeniesione z `src/native`, wskaż je w tej opcji.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Kompletne projekty: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) i [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
