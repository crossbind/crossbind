// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Polish, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack i Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Dodaj crossbind do projektu Webpack lub Rspack: crossbind() we wtyczkach, z regułą modułu ładującego oraz nagłówkami i middleware serwera deweloperskiego.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack i Rspack przyjmują to samo `crossbind()` we wtyczkach: każde z nich najpierw wywołuje `apply(compiler)` wtyczki, a integracja crossbind z narzędziem webpack obsługuje oba. Zamienia pliki nagłówkowe i pliki `.rs` w moduły, serwuje skompilowany moduł z serwera deweloperskiego z nagłówkami izolacji i zapisuje go obok kompilacji.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Jeśli konfigurację mają zarówno narzędzie webpack, jak i Rspack, ustaw `page` na wybrane narzędzie. Gdy wybierasz `rspack`, dołącz konfigurację Rspack.',
    'Set up': 'Konfiguracja',
    'Add `crossbind()` to the plugins. In Rspack:': 'Dodaj `crossbind()` do wtyczek. W Rspack:',
    'In Webpack, the same:': 'W Webpack tak samo:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Reszta projektu, jego `crossbind.config.js`, kod C++ w `src/native` i plik nagłówkowy importowany przez stronę, jest taka sama dla każdego bundlera: zobacz [Przeglądarka](/guide/browser/#setup).',
    'What crossbind() adds': 'Co dodaje crossbind()',
    'As the compiler applies it, `crossbind()` adds:': 'Gdy kompilator ją zastosuje, `crossbind()` dodaje:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        "regułę, której moduł ładujący zamienia pliki nagłówkowe i pliki `.rs` w moduły oraz rozwiązuje importy crate'ów `cargo:`, importy plików nagłówkowych `conan:` i importy pakietów Rust bez prefiksu;",
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'nagłówki izolacji serwera deweloperskiego oraz, przed Twoim własnym middleware, middleware, które linkuje i serwuje `/crossbind.js`, `/crossbind.wasm` i `/crossbind.data.txt` i przeładowuje stronę po zmianie w `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'Warstwa uruchomieniowa wczytuje się z `output.publicPath` w postaci rozwiązanej przez webpack, łącznie z `auto`, więc aplikacja serwowana z `/app/` znajduje ją tam. Kompilacja produkcyjna zapisuje `crossbind.js`, `crossbind.wasm`, a z [plikami danych](/guide/data-files/) także `crossbind.data.txt`, obok wyniku narzędzia webpack.',
    'Your own devServer': 'Własny devServer',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Twój własny blok `devServer` pozostaje bez zmian: crossbind dodaje swoje nagłówki do Twoich i umieszcza swoje middleware przed tymi, które daje Twoje `setupMiddlewares`.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Twój nagłówek o nazwie `Cross-Origin-Opener-Policy` lub `Cross-Origin-Embedder-Policy` zastępuje nagłówek crossbind, a kompilacja wielowątkowa wymaga wartości `same-origin` i `require-corp`. W środowisku produkcyjnym wysyła je serwer: [Wątki i workery](/guide/threads/#coop-coep).',
    'Check it': 'Sprawdź',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Serwer deweloperski się uruchamia, a strona wczytuje się bez błędu 404 dla `/crossbind.js` ani `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Zapisanie pliku `.cpp` lub `.h` w `src/native` przebudowuje i przeładowuje stronę.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Kompilacja produkcyjna zapisuje `dist/` z `crossbind.js` i `crossbind.wasm` oraz `crossbind.data.txt`, gdy pliki danych są wstępnie wczytywane.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Wywołanie kodu C++ zwraca wynik po `await initNative()`, a strona wielowątkowa ma `crossOriginIsolated === true`.',
    Pitfalls: 'Pułapki',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Własna reguła dla plików nagłówkowych.** `crossbind()` dodaje regułę dla plików `.h`; inna przekazałaby je do Babel lub SWC, które nie potrafią parsować języka C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Inne nagłówki izolacji.** Wartości inne niż `same-origin` i `require-corp` w `devServer.headers` zatrzymują kompilację wielowątkową.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Jego konfigurację otacza `crossbind(nextConfig)`, a nie wtyczka: zobacz [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Kompletny projekt: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
