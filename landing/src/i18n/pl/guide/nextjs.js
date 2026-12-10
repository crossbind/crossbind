// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Polish, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Dodaj crossbind do aplikacji Next.js: crossbind(nextConfig) wokół jej konfiguracji, z narzędziem Turbopack lub webpack, z kodem C++ wywoływanym z komponentu klienckiego.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js nie ma listy wtyczek, więc `crossbind()` opakowuje jego konfigurację, od wersji Next 16, z domyślnym narzędziem Turbopack lub z narzędziem webpack (`--webpack`). Kod C++ działa w przeglądarce, więc wywołuje go komponent kliencki (client component).',
    'Set up': 'Konfiguracja',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Konfiguracja CommonJS przyjmuje ją tak samo, `module.exports = crossbind(nextConfig)`, a konfiguracja, która jest funkcją, nadal nią pozostaje: `crossbind((phase) => ({ ... }))`. App Router i Pages Router przyjmują ją jednakowo.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Wywołaj kod C++ z komponentu klienckiego, z `initNative()` w efekcie:',
    'What the wrapper adds': 'Co dodaje opakowanie',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` umieszcza `crossbind.js` i `crossbind.wasm` w `/_next/static/crossbind/`, które serwuje `next start`.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` serwuje kod sklejający w wersji debug pod `/_crossbind/`, linkowany ponownie po zmianie kodu C++, gdy strona o niego poprosi: odśwież stronę.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Strona wielowątkowa, z `target.runtime: 'mt'`, dostaje nagłówki izolacji na każdej trasie od `next dev` i `next start`. Eksport statyczny (`output: 'export'`) nie ma serwera, więc wysyła je serwer, na którym go umieszczono: [Wątki i workery](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Oprócz Twoich własnych kluczy opakowanie dodaje `rules` i `resolveAlias` narzędzia Turbopack, hook `webpack`, w `next dev` wpis `rewrites` dla `/_crossbind/:file`, nagłówki izolacji `headers` dla kompilacji `mt` oraz `compiler.runAfterProductionCompile`, który działa po Twoim.',
    'C++ on the server, and apps': 'Kod C++ na serwerze i aplikacje',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'Opakowanie buduje plik wasm dla przeglądarki. Procedura obsługi trasy (route handler) lub komponent serwerowy, który potrzebuje kodu C++ na serwerze, używa kompilacji dla Node.js: zobacz [Node.js](/guide/node/). `crossbind app build` tworzy aplikację desktopową lub mobilną z eksportu statycznego witryny, a jej kod C++ działa w aplikacji natywnie: zobacz [Aplikacje](/guide/apps/) oraz [Narzędzie](/reference/cli/app/#tool), aby dowiedzieć się, jak uruchamia Next.',
    'Check it': 'Sprawdź',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: wywołanie C++ zwraca wynik, a kod sklejający odpowiada kodem 200 pod `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` zawiera `crossbind.js` i `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: ta sama strona działa.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Oba ponownie z `--webpack`, jeśli projekt buduje z narzędziem webpack.',
    Pitfalls: 'Pułapki',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Komponent serwerowy wywołujący kod C++.** Wywołuj go z komponentu klienckiego, z `initNative()` w efekcie.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Nowy import z narzędziem Turbopack.** Turbopack przyjmuje importy `cargo:` i pliki nagłówkowe zależności podczas wczytywania konfiguracji: po dodaniu takiego importu uruchom ponownie `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Inna nazwa hosta.** Next nie wydaje swoich plików `/_next/*`, gdy serwer deweloperski otwarto pod inną nazwą hosta niż jego własna, na przykład `127.0.0.1` zamiast `localhost`: otwórz host, który wypisuje, albo ustaw `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 lub starszy.** `crossbind(nextConfig)` wymaga wersji Next 16: jej hooka budowania i jej folderu wyjściowego trybu deweloperskiego.',
};
