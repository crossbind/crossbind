// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Polish, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Dodaj crossbind do projektu Rsbuild: crossbind() we wtyczkach Rsbuild, budowane na jego narzędziu Rspack, z nagłówkami serwerów deweloperskiego i podglądu.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` we wtyczkach Rsbuild buduje stronę na narzędziu Rspack z Rsbuild, w każdym środowisku webowym, i daje serwerom deweloperskiemu i podglądu Rsbuild to, czego potrzebuje strona. Wymaga Rsbuild 2, z dowolną z jego wtyczek frameworków.',
    'Set up': 'Konfiguracja',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Umieszcza się ją we własnych `plugins` Rsbuild, nie w `tools.rspack`. Rspack bez Rsbuild przyjmuje ją tak jak Webpack: zobacz [Webpack i Rspack](/guide/webpack-rspack/). Reszta projektu jest taka sama dla każdego bundlera: [Przeglądarka](/guide/browser/#setup).',
    'What crossbind() adds': 'Co dodaje crossbind()',
    'Header and `.rs` imports become modules in every web environment.':
        'Importy plików nagłówkowych i plików `.rs` stają się modułami w każdym środowisku webowym.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` umieszcza `crossbind.js` i `crossbind.wasm` obok kompilacji.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` serwuje kod sklejający, linkuje go ponownie i przeładowuje stronę po zmianie kodu C++ oraz wysyła nagłówki izolacji; `rsbuild preview` też je wysyła. W środowisku produkcyjnym wysyła je serwer: [Wątki i workery](/guide/threads/#coop-coep).',
    'Check it': 'Sprawdź',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: wywołanie C++ na stronie zwraca wynik, bez błędu 404 dla `/crossbind.js` ani `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` zawiera `crossbind.js` i `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: ta sama strona działa z kompilacji.',
    Pitfalls: 'Pułapki',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Wtyczka wśród narzędzi Rspack.** W `tools.rspack.plugins` buduje, tak jak integracja z narzędziem Webpack, ale serwery Rsbuild nie dostają ani middleware kodu sklejającego, ani nagłówków: umieść ją w `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Środowisko serwerowe.** crossbind dodaje swoją część tylko do środowisk webowych: kod C++ działa w przeglądarce.',
};
