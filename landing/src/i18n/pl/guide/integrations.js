// The Integrations page of the guide (src/guide/pages/integrations.js) in Polish, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Bundlery, frameworki mobilne i desktopowe, środowiska uruchomieniowe i rejestry pakietów, z którymi współpracuje crossbind; każda pozycja prowadzi do swojej konfiguracji.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Narzędzia, z którymi współpracuje crossbind, od bundlera w Twoim projekcie po rejestr, z którego pochodzi Twój kod natywny.',
    Bundlers: 'Bundlery',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Zapisanie pliku natywnego ponownie buduje moduł wasm i przeładowuje stronę',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'Funkcja crossbind() wśród wtyczek, dodająca regułę modułu ładującego i nagłówki serwera deweloperskiego',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Ta sama funkcja crossbind(), przez API narzędzia Rspack zgodne z API webpack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'Funkcja crossbind() we wtyczkach narzędzia Rsbuild, z middleware i nagłówkami jego serwera deweloperskiego',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build':
        'Funkcja crossbind() w zwykłym budowaniu narzędziem Rollup lub Rolldown',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'Funkcja crossbind() we wtyczkach narzędzia esbuild, z kodem sklejającym zapisywanym obok wyniku budowania',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'Ta sama funkcja crossbind() we wtyczkach Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'Funkcja crossbind(nextConfig) wokół jego konfiguracji, z narzędziem Turbopack lub webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Zamienia importy plików nagłówkowych, `.i` i `.rs` w moduły podczas pakowania przez narzędzie Metro',
    'No bundler': 'Bez bundlera',
    'The CLI builds a loader and its wasm for a classic script tag':
        'CLI buduje moduł ładujący i jego wasm dla klasycznego znacznika script',
    'Mobile and desktop': 'Urządzenia mobilne i komputery',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Twój kod C++ działa jako kod natywny w systemach iOS i Android, wywoływany przez JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Te same pakiety i wtyczka konfiguracji (config plugin) w kompilacji deweloperskiej (development build), ponieważ Expo Go nie może załadować kodu C++',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': 'Proces główny ładuje Twój kod C++ jako addon Node-API',
    Runtimes: 'Środowiska uruchomieniowe',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly albo addon Node-API dla natywnej pamięci i dostępu do systemu',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker importuje moduł ładujący i jego wasm, a Wrangler pakuje oba',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Uruchamia kod C i C++ zbudowany jako polecenie WASI i obsługuje komponent WASI HTTP',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'Obsługuje ten sam komponent WASI HTTP przez `spin up`',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'Obsługuje ten sam komponent WASI HTTP przez `wash dev`',
    'Package registries': 'Rejestry pakietów',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'Gotowe biblioteki: biblioteki C i C++ ({count}), zbudowane z przypiętych wersji projektów źródłowych',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        "Crate'y zadeklarowane w `cargo({ … })` i importowane przez `cargo:`",
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Pakiety zadeklarowane w `conan({ … })`, budowane ze źródeł dla każdego celu',
    'Coding agents': 'Agenci kodujący',
    'crossbind skill': 'Umiejętność crossbind',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Uczy agenta kodującego sprawdzać dopasowanie, wybierać integrację i weryfikować budowanie',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Bundler bez wtyczki na tej liście nadal może sterować budowaniem: sekcja [Inny bundler](/reference/extension-options/tools/#own-plugin) wymienia funkcje, które wywołuje wtyczka. W innych sprawach zapytaj w [dyskusjach projektu](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'Integracje',
};
