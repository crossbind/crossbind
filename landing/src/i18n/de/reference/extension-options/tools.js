// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in German, keyed by its English.
export default {
    'Bundler plugins': 'Bundler-Plugins',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Ein Plugin für jedes Tool, crossbind(): in den Plugin-Listen von Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild und Bun, um die Konfigurationen von Metro und Next.js herum, und wie ein weiteres Tool dazukommt.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Ein Plugin bedient jedes Tool: `crossbind()`. Es macht aus jeder Header-Datei und `.rs`-Datei, die du importierst, ein JavaScript-Modul. Für das Web kompiliert es außerdem die wasm-Datei, während du entwickelst, und gibt sie mit deinem Bundle aus; in einer React-Native-App kompilieren die Xcode- und Gradle-Builds der App den nativen Code.',
    'What each tool takes': 'Was jedes Tool annimmt',
    Tool: 'Tool',
    'Where `crossbind()` goes': 'Wohin `crossbind()` gehört',
    'Builds for': 'Baut für',
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Browser, Apps',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup und Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild und Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Browser, Apps über `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'um die Konfiguration: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) und der Web-Build von Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'um die Konfiguration: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Browser unter Turbopack oder webpack, Apps aus seinem statischen Export',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Die erste Verwendung von `crossbind()` im Tool entscheidet, welche Integration es beantwortet: crossbind bringt die von Vite, Rollup, Webpack, Rsbuild, esbuild, Metro und Next.js mit, und [ein anderes Tool](#own-plugin) kommt über eine Erweiterung dazu. Jede liest die `crossbind.config.js` oder `crossbind.config.mjs` des Projekts aus dem Ordner, in dem das Tool läuft, und die Seite jedes Tools im Leitfaden richtet sie ein. Eine Seite wird für den [Browser](/guide/browser/) gebaut und für eine [App](/guide/apps/), wenn `crossbind app` das Tool ausführt ([Das Tool](/reference/cli/app/#tool)). Eine Seite ohne Bundler wird stattdessen mit der CLI gebaut: siehe [Ohne Bundler](/guide/browser/#no-bundler).',
    'Another bundler': 'Ein anderer Bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Ein Tool, das crossbind nicht kennt, kommt über eine Erweiterung dazu, die eine `integration` bereitstellt: Ihr `claims` sagt, welche erste Verwendung von `crossbind()` zu ihrem Tool gehört, und ihr `plugin(api)` erzeugt das Plugin des Tools aus der API, die crossbind ihr übergibt. Ein Tool ohne Plugin-Liste nimmt stattdessen `crossbind(config)` um seine Konfiguration herum an, über `wraps` und `wrap`. [Integrationen](/reference/extension-api/languages/#integrations) in der Referenz zu Erweiterungen beschreibt den Vertrag, und `extensions/rollup` im Repository ist die kleinste Vorlage zum Kopieren; trage deine in `extensions` der Datei `crossbind.config.js` ein.',
    Browser: 'Browser',
};
