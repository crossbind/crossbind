// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Polish, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild i Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Dodaj crossbind do skryptu budowania korzystającego z JS API narzędzia esbuild lub z Bun.build: crossbind() we wtyczkach i kod sklejający zapisywany obok wyniku budowania.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'JS API narzędzia esbuild i `Bun.build` przyjmują `crossbind()` we wtyczkach. Importy plików nagłówkowych i plików `.rs` stają się modułami, import `cargo:` lub plik nagłówkowy zależności rozwiązuje się do swojego pliku, a każde budowanie zapisuje `crossbind.js` i `crossbind.wasm` obok swojego wyniku.',
    'Set up': 'Konfiguracja',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 lub nowszy przyjmuje ją przez swoje JS API (`esbuild.build`, `esbuild.context`), z `bundle: true`; sam wiersz poleceń nie przyjmuje wtyczek:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 lub nowszy, przez `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Strona wczytuje kod sklejający z `publicPath` budowania albo z katalogu głównego witryny: ustaw `publicPath`, gdy `outdir` jest serwowany z podfolderu. Reszta projektu jest taka sama dla każdego bundlera: [Przeglądarka](/guide/browser/#setup).',
    "As an app's page": 'Jako strona aplikacji',
    "Set `page: ['node', 'build.mjs']` or `page: ['bun', 'build.ts']` in crossbind.config.js. The app includes the whole page folder. Start with a clean folder dedicated to the page, as stale files can otherwise ship with it.":
        "Ustaw `page: ['node', 'build.mjs']` lub `page: ['bun', 'build.ts']` w pliku crossbind.config.js. Aplikacja zawiera cały folder strony. Zacznij od czystego folderu przeznaczonego tylko dla strony, bo inaczej mogą trafić do niej nieaktualne pliki.",
    Threads: 'Wątki',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        '`serve` narzędzia esbuild nie wysyła Twoich nagłówków, więc strona wielowątkowa potrzebuje podczas programowania innego serwera, dowolnego serwera statycznego, który wysyła oba nagłówki, na przykład `serve` z plikiem `serve.json`, a w środowisku produkcyjnym nagłówków serwera: [Wątki i workery](/guide/threads/#coop-coep).',
    'Check it': 'Sprawdź',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Budowanie kończy się kodem 0, a `dist/` zawiera bundle, `crossbind.js` i `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Po udostępnieniu z plikiem `index.html` strony wywołanie C++ zwraca wynik.',
    Pitfalls: 'Pułapki',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Brak bundlowania.** Z `bundle: false` esbuild zostawia import pliku nagłówkowego bez zmian, a przeglądarka nie potrafi wczytać pliku nagłówkowego.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun przed wersją 1.2.22.** Wtyczka linkuje w `onEnd`, które Bun dodał w wersji 1.2.22: starszy Bun zatrzymuje budowanie.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Tryb obserwowania.** `context.watch()` buduje ponownie i linkuje od nowa po edycji kodu C++; odśwież stronę, aby wczytać nowy plik wasm.',
};
