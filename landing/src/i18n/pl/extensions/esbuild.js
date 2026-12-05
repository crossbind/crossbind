// The esbuild extension's page, its README (extensions/esbuild/README.md), in Polish, keyed by its English.
export default {
    esbuild: 'esbuild',
    "`crossbind()` in esbuild's plugin list, and Bun's.":
        '`crossbind()` na liście wtyczek narzędzia esbuild, a także Bun.',
    npm: 'npm',
    Source: 'Kod źródłowy',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind ma je jako zależność: nie trzeba niczego instalować ani dodawać do listy.',
    Use: 'Użycie',
    "The plugin turns header and `.rs` imports into modules and a `cargo:` import or a dependency's header into its file. After each build it puts `crossbind.js` and `crossbind.wasm` beside the build's output, or where `crossbind.config.js` names, and the page loads them from `publicPath`, or from the root. esbuild's own server sends no headers, so a multithreaded page needs a server that isolates it.":
        'Wtyczka zamienia importy plików nagłówkowych i `.rs` w moduły, a import `cargo:` lub plik nagłówkowy zależności w jego plik. Po każdym budowaniu umieszcza `crossbind.js` i `crossbind.wasm` obok wyniku budowania albo tam, gdzie wskazuje `crossbind.config.js`, a strona ładuje je z `publicPath` albo z katalogu głównego. Własny serwer narzędzia esbuild nie wysyła nagłówków, więc strona wielowątkowa wymaga serwera, który ją izoluje.',
    Replace: 'Zastąpienie',
    'An extension named `esbuild` that `crossbind.config.js` lists, with an integration of its own, takes its place.':
        'Rozszerzenie o nazwie `esbuild` z własną integracją, wymienione w `crossbind.config.js`, zajmuje jego miejsce.',
};
