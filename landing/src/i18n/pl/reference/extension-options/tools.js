// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Polish, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Przeglądarka, aplikacje',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup i Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild i Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Przeglądarka, aplikacje przez `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'wokół konfiguracji: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) i kompilacja webowa frameworka Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'wokół konfiguracji: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Przeglądarka z narzędziem Turbopack lub webpack, aplikacje z jego eksportu statycznego',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Pierwsze użycie `crossbind()` w narzędziu decyduje, która integracja na nie odpowiada: crossbind dostarcza integracje dla narzędzi Vite, Rollup, Webpack, Rsbuild, esbuild, Metro i Next.js, a [inne narzędzie](#own-plugin) dołącza przez rozszerzenie. Każda z nich odczytuje plik `crossbind.config.js` lub `crossbind.config.mjs` projektu z folderu, w którym działa narzędzie, a strona każdego narzędzia w przewodniku opisuje jego konfigurację. Strona jest budowana dla [przeglądarki](/guide/browser/), a dla [aplikacji](/guide/apps/) wtedy, gdy narzędzie uruchamia `crossbind app` ([Narzędzie](/reference/cli/app/#tool)). Strona bez bundlera jest budowana zamiast tego przez CLI: zobacz [Bez bundlera](/guide/browser/#no-bundler).',
    'Another bundler': 'Inny bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Narzędzie, którego crossbind nie zna, dołącza przez rozszerzenie, które udostępnia `integration`: jego `claims` określa, które pierwsze użycie `crossbind()` należy do tego narzędzia, a `plugin(api)` tworzy wtyczkę narzędzia z api, które przekazuje mu crossbind. Narzędzie bez listy wtyczek przyjmuje zamiast tego `crossbind(config)` wokół swojej konfiguracji, przez `wraps` i `wrap`. Sekcja [Integracje](/reference/extension-api/languages/#integrations) dokumentacji referencyjnej rozszerzeń opisuje kontrakt, a `extensions/rollup` w repozytorium to najmniejsza integracja do skopiowania; wpisz swoją w `extensions` pliku `crossbind.config.js`.',
    Browser: 'Przeglądarka',
};
