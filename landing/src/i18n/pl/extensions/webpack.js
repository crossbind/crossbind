// The webpack extension's page, its README (extensions/webpack/README.md), in Polish, keyed by its English.
export default {
    webpack: 'webpack',
    "`crossbind()` in webpack's plugin list, and Rspack's, with the loader and the dev server's part it needs.":
        '`crossbind()` na liście wtyczek narzędzia webpack, a także Rspack, z potrzebnym loaderem i częścią serwera deweloperskiego.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "The plugin adds the rule for headers and `.rs` files, and gives the dev server the headers that isolate the page and the middleware that links and serves the glue the boot code asks for, under the public path. A production build puts `crossbind.js` and `crossbind.wasm` beside webpack's output, or where `crossbind.config.js` names.":
        'Wtyczka dodaje regułę dla plików nagłówkowych i plików `.rs` oraz daje serwerowi deweloperskiemu nagłówki, które izolują stronę, i middleware, które pod ścieżką publiczną linkuje i udostępnia kod sklejający, o który prosi kod startowy. Kompilacja produkcyjna umieszcza `crossbind.js` i `crossbind.wasm` obok wyniku narzędzia webpack albo tam, gdzie wskazuje `crossbind.config.js`.',
    Replace: 'Zastąpienie',
    'An extension named `webpack` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Rozszerzenie o nazwie `webpack` z własną integracją, wymienione w `crossbind.config.js`, zajmuje jego miejsce.',
};
