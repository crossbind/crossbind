// The rsbuild extension's page, its README (extensions/rsbuild/README.md), in Polish, keyed by its English.
export default {
    rsbuild: 'rsbuild',
    "`crossbind()` in Rsbuild's plugin list.": '`crossbind()` na liście wtyczek narzędzia Rsbuild.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "Rsbuild builds with Rspack, on which crossbind's webpack extension builds the page: it adds the rule for headers and `.rs` files and puts `crossbind.js` and `crossbind.wasm` beside the production build. Rsbuild's dev and preview servers send the headers that isolate the page, and the dev server gets the middleware that links and serves the glue the boot code asks for, and reloads the page after a native source changes.":
        'Rsbuild buduje narzędziem Rspack, w którym stronę buduje rozszerzenie crossbind dla narzędzia webpack: dodaje ono regułę dla plików nagłówkowych i plików `.rs` oraz umieszcza `crossbind.js` i `crossbind.wasm` obok kompilacji produkcyjnej. Serwer deweloperski i serwer podglądu narzędzia Rsbuild wysyłają nagłówki, które izolują stronę, a serwer deweloperski dostaje middleware, które linkuje i udostępnia kod sklejający, o który prosi kod startowy, oraz przeładowuje stronę po zmianie źródła natywnego.',
    Replace: 'Zastąpienie',
    'An extension named `rsbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Rozszerzenie o nazwie `rsbuild` z własną integracją, wymienione w `crossbind.config.js`, zajmuje jego miejsce.',
};
