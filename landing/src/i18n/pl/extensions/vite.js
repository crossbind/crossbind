// The vite extension's page, its README (extensions/vite/README.md), in Polish, keyed by its English.
export default {
    vite: 'vite',
    "`crossbind()` in Vite's plugin list: a web build's page, an app's page and a preview's.":
        '`crossbind()` na liście wtyczek narzędzia Vite: strona kompilacji webowej, strona aplikacji i strona podglądu.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "A page imports a header as a module, as `import { initNative, Native } from './native/native.h'` does. `vite` serves the glue the page's boot code asks for, linked again after the native code changes, and `vite build` puts `crossbind.js` and `crossbind.wasm` beside the page.":
        "Strona importuje plik nagłówkowy jako moduł, tak jak `import { initNative, Native } from './native/native.h'`. `vite` udostępnia kod sklejający, o który prosi kod startowy strony, linkowany ponownie po zmianie kodu natywnego, a `vite build` umieszcza `crossbind.js` i `crossbind.wasm` obok strony.",
    Builds: 'Kompilacje',
    'A web build: wasm for a browser, multithreaded where `crossbind.config.js` asks for it, which the dev server and `vite preview` serve with the headers that isolate the page.':
        'Kompilacja webowa: wasm dla przeglądarki, wielowątkowy tam, gdzie prosi o to `crossbind.config.js`, który serwer deweloperski i `vite preview` udostępniają z nagłówkami izolującymi stronę.',
    "An app's build, as `crossbind app build` and `crossbind app dev` run Vite: the app's host, and the session that opens the app and opens it again after a native change.":
        'Kompilacja aplikacji, gdy `crossbind app build` i `crossbind app dev` uruchamiają narzędzie Vite: host aplikacji oraz sesja, która otwiera aplikację i otwiera ją ponownie po zmianie kodu natywnego.',
    'A preview, which `crossbind app preview` runs.': 'Podgląd uruchamiany przez `crossbind app preview`.',
    Replace: 'Zastąpienie',
    'An extension named `vite` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Rozszerzenie o nazwie `vite` z własną integracją, wymienione w `crossbind.config.js`, zajmuje jego miejsce.',
};
