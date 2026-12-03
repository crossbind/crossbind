// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in German, keyed by its English.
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
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Browser](/guide/browser/) und [Apps](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Browser',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) und Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) und Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'um die Konfiguration: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/) und der Web-Build von Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'um die Konfiguration: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Browser, mit Turbopack oder webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Die erste Verwendung von `crossbind()` durch das Tool entscheidet, welche Integration antwortet: crossbind bringt die für Vite, Rollup, Webpack, Rsbuild, esbuild, Metro und Next.js mit, und [ein weiteres Tool](#own-plugin) kommt über eine Erweiterung dazu. Jede liest die Datei `crossbind.config.js` oder `crossbind.config.mjs` des Projekts aus dem Ordner, in dem das Tool läuft. Eine Seite ohne Bundler wird stattdessen mit der CLI gebaut: siehe [Ohne Bundler](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Es steht neben dem Plugin deines Frameworks; React, Vue und Svelte brauchen nichts weiter.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Wenn der Compiler es anwendet, fügt `crossbind()` die Regel hinzu, die Header-Dateien und `.rs`-Dateien zu Modulen macht, sowie die COOP/COEP-Header des Entwicklungsservers und die Middleware, die das kompilierte Modul ausliefert. Ein eigener `devServer`-Block bleibt, wie er ist: Die Header von crossbind kommen zu seinen `headers` hinzu, und seine Middleware steht vor deinen `setupMiddlewares`.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack nimmt dasselbe Plugin über seine Webpack-kompatible API an.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Es gehört in die eigenen `plugins` von Rsbuild, nicht in `tools.rspack`: Von dort baut es die Seite mit dem Rspack von Rsbuild, gibt dem Entwicklungs- und dem Vorschauserver COOP/COEP und dem Entwicklungsserver die Middleware, die das kompilierte Modul ausliefert.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Für einen einfachen Build mit Rollup oder Rolldown. Rollup hat keinen Entwicklungsserver: `rollup -c -w` baut die wasm-Datei neu, wenn sich eine native Datei ändert, und nichts lädt eine Seite neu.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'Der Bundle-Schritt schreibt `crossbind.js` und `crossbind.wasm` in das Ausgabeverzeichnis. Einfaches Rollup hat keinen Basispfad, daher lädt der generierte Code sie vom Stammverzeichnis der Website.',
    'esbuild and Bun': 'esbuild und Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:': 'Bun nimmt ab 1.2.22 dasselbe Plugin in `Bun.build` an:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Jeder Build schreibt `crossbind.js` und `crossbind.wasm` neben seine Ausgabe, und die Seite lädt sie von `publicPath` oder vom Stammverzeichnis der Website. Der eigene Server von esbuild sendet keine Header, daher braucht eine Seite mit mehreren Threads einen Server, der das tut.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro hat keine Plugin-Liste, daher umschließt `crossbind()` seine Konfiguration, als äußerster Wrapper. Es wird mit dem Rest einer React-Native-App eingerichtet: siehe [React Native](/guide/react-native/#metro) und [Expo](/guide/react-native/#expo) für den Web-Build, den es ebenfalls erzeugt.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Auch Next.js hat keine Plugin-Liste, daher umschließt `crossbind()` seine Konfiguration, ab Next 16, mit Turbopack oder webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'Das C++ läuft im Browser, daher rufe es aus einer Client-Komponente (Client Component) auf, `initNative()` in einem Effekt. `next build` legt das kompilierte Modul unter `/_next/static/crossbind/` ab, `next dev` liefert es aus, wenn die Seite danach fragt, und eine Seite mit mehreren Threads bekommt COOP/COEP auf jeder Route. Unter Turbopack findet `next dev` einen neuen `cargo:`-Import oder die Header-Datei eines Pakets nach einem Neustart.',
    'Another bundler': 'Ein anderer Bundler',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Ein Tool, das crossbind nicht kennt, kommt über eine Erweiterung dazu, die eine `integration` bereitstellt: Ihr `claims` sagt, welche erste Verwendung von `crossbind()` zu ihrem Tool gehört, und ihr `plugin(api)` erzeugt das Plugin des Tools aus der API, die crossbind ihr übergibt. Ein Tool ohne Plugin-Liste nimmt stattdessen `crossbind(config)` um seine Konfiguration herum an, über `wraps` und `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in der Referenz zu Erweiterungen beschreibt den Vertrag, und `extensions/rollup` im Repository ist die kleinste Vorlage zum Kopieren; trage deine in `extensions` der Datei `crossbind.config.js` ein.',
};
