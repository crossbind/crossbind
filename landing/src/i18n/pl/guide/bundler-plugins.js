// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Polish, keyed by its English.
export default {
    'Bundler plugins': 'Wtyczki bundlerów',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Jedna wtyczka dla każdego narzędzia, crossbind(): na listach wtyczek narzędzi Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild i Bun, wokół konfiguracji Metro i Next.js oraz jak dołącza inne narzędzie.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Jedna wtyczka obsługuje każde narzędzie: `crossbind()`. Zamienia każdy importowany plik nagłówkowy i plik `.rs` w moduł JavaScript. Dla przeglądarki kompiluje też wasm w trakcie pracy i dołącza go do bundla; w aplikacji React Native kod natywny kompilują Xcode i Gradle podczas budowania tej aplikacji.',
    'What each tool takes': 'Co przyjmuje każde narzędzie',
    Tool: 'Narzędzie',
    'Where `crossbind()` goes': 'Gdzie trafia `crossbind()`',
    'Builds for': 'Buduje dla',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)':
        '[Przeglądarka](/guide/browser/) i [Aplikacje](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Przeglądarka',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) i Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) i Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'wokół konfiguracji: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) i kompilacja webowa frameworka Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'wokół konfiguracji: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Przeglądarka, z narzędziem Turbopack lub webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Pierwsze użycie `crossbind()` w narzędziu decyduje, która integracja na nie odpowiada: crossbind dostarcza integracje dla narzędzi Vite, Rollup, Webpack, Rsbuild, esbuild, Metro i Next.js, a [inne narzędzie](#own-plugin) dołącza przez rozszerzenie. Każda z nich odczytuje plik `crossbind.config.js` lub `crossbind.config.mjs` projektu z folderu, w którym działa narzędzie. Strona bez bundlera jest budowana zamiast tego przez CLI: zobacz [Bez bundlera](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Umieść ją obok wtyczki swojego frameworka; React, Vue i Svelte nie potrzebują niczego więcej.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Gdy kompilator ją stosuje, `crossbind()` dodaje regułę, która zamienia pliki nagłówkowe i pliki `.rs` w moduły, a także nagłówki COOP/COEP serwera deweloperskiego i middleware, które serwuje skompilowany moduł. Twój własny blok `devServer` pozostaje bez zmian: nagłówki crossbind dołączają do jego `headers`, a middleware crossbind trafia przed Twoje `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack przyjmuje tę samą wtyczkę przez swoje API zgodne z narzędziem Webpack.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Trafia do własnych `plugins` narzędzia Rsbuild, a nie do `tools.rspack`: stamtąd buduje stronę za pomocą narzędzia Rspack, którego używa Rsbuild, daje serwerom deweloperskiemu i podglądu nagłówki COOP/COEP, a serwerowi deweloperskiemu middleware, które serwuje skompilowany moduł.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Dla zwykłego budowania Rollup lub Rolldown. Rollup nie ma serwera deweloperskiego: `rollup -c -w` buduje wasm ponownie, gdy zmieni się plik natywny, ale nic nie przeładowuje strony.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'Krok tworzenia bundla zapisuje `crossbind.js` i `crossbind.wasm` w katalogu wynikowym. Zwykły Rollup nie ma ścieżki bazowej, więc wygenerowany kod ładuje je z katalogu głównego witryny.',
    'esbuild and Bun': 'esbuild i Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:':
        'Bun od wersji 1.2.22 przyjmuje tę samą wtyczkę w `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Każde budowanie zapisuje `crossbind.js` i `crossbind.wasm` obok swojego wyniku, a strona ładuje je z `publicPath` albo z katalogu głównego witryny. Wbudowany serwer narzędzia esbuild nie wysyła nagłówków, więc strona wielowątkowa potrzebuje serwera, który to robi.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro nie ma listy wtyczek, więc `crossbind()` opakowuje jego konfigurację jako najbardziej zewnętrzne opakowanie. Konfiguruje się ją razem z resztą aplikacji React Native: zobacz [React Native](/guide/react-native/#metro) oraz [Expo](/guide/react-native/#expo) w sprawie kompilacji webowej, którą Metro też tworzy.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js też nie ma listy wtyczek, więc `crossbind()` opakowuje jego konfigurację; działa to od wersji Next 16, z narzędziem Turbopack lub webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'Kod C++ działa w przeglądarce, więc wywołuj go z komponentu klienckiego, a `initNative()` w efekcie. `next build` umieszcza skompilowany moduł w `/_next/static/crossbind/`, `next dev` serwuje go, gdy strona o niego poprosi, a strona wielowątkowa dostaje COOP/COEP na każdej trasie. Z narzędziem Turbopack `next dev` znajduje nowy import `cargo:` lub plik nagłówkowy pakietu dopiero po ponownym uruchomieniu.',
    'Another bundler': 'Inny bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Narzędzie, którego crossbind nie zna, dołącza przez rozszerzenie, które udostępnia `integration`: jego `claims` określa, które pierwsze użycie `crossbind()` należy do tego narzędzia, a `plugin(api)` tworzy wtyczkę narzędzia z API, które przekazuje mu crossbind. Narzędzie bez listy wtyczek przyjmuje zamiast tego `crossbind(config)` wokół swojej konfiguracji, przez `wraps` i `wrap`. Sekcja [Integracje](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) dokumentacji rozszerzeń opisuje kontrakt, a `extensions/rollup` w repozytorium to najmniejsza integracja do skopiowania; wpisz swoją w `extensions` pliku `crossbind.config.js`.',
};
