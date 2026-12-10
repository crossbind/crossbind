// The Integrations page of the guide (src/guide/pages/integrations.js) in German, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Die Bundler, Mobil- und Desktop-Frameworks, Laufzeitumgebungen und Paket-Registrys, mit denen crossbind arbeitet, jeweils mit dem Weg zu ihrer Einrichtung.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Die Tools, mit denen crossbind arbeitet, vom Bundler in deinem Projekt bis zur Registry, aus der dein nativer Code kommt.',
    Bundlers: 'Bundler',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Speichern einer nativen Datei baut die wasm-Datei neu und lädt die Seite neu',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() in seinen Plugins fügt die Regel des Loaders und die Header des Entwicklungsservers hinzu',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Dasselbe crossbind(), über die Webpack-kompatible API von Rspack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() in den Plugins von Rsbuild, mit der Middleware und den Headern seines Entwicklungsservers',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() in einem einfachen Build mit Rollup oder Rolldown',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() in den Plugins von esbuild; der Glue-Code wird neben die Build-Ausgabe geschrieben',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'Dasselbe crossbind() in den Plugins von Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) um seine Konfiguration, mit Turbopack oder webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Macht aus Importen von Header-Dateien, `.i`- und `.rs`-Dateien Module, während Metro bündelt',
    'No bundler': 'Ohne Bundler',
    'The CLI builds a loader and its wasm for a classic script tag':
        'Die CLI baut einen Loader und seine wasm-Datei für ein klassisches Script-Tag',
    'Mobile and desktop': 'Mobilgeräte und Desktop',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Dein C++ läuft als nativer Code auf iOS und Android, aufgerufen über JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Dieselben Pakete und ein Config-Plugin, in einem Entwicklungs-Build, da Expo Go kein C++ laden kann',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': 'Der Hauptprozess lädt dein C++ als Node-API-Add-on',
    Runtimes: 'Laufzeitumgebungen',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly oder ein Node-API-Add-on für nativen Speicher und Systemzugriff',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Der Worker importiert den Loader und seine wasm-Datei, und Wrangler bündelt beide',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Führt C und C++ als WASI-Befehl gebaut aus und stellt eine WASI-HTTP-Komponente bereit',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'Stellt dieselbe WASI-HTTP-Komponente mit `spin up` bereit',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'Stellt dieselbe WASI-HTTP-Komponente mit `wash dev` bereit',
    'Package registries': 'Paket-Registrys',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'Vorkompilierte Bibliotheken: {count} C- und C++-Bibliotheken, gebaut aus festgelegten Upstream-Quellen',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crates, deklariert in `cargo({ … })` und importiert mit `cargo:`',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Pakete, deklariert in `conan({ … })`, für jedes Ziel aus dem Quellcode gebaut',
    'Coding agents': 'Coding-Agenten',
    'crossbind skill': 'crossbind-Skill',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Bringt einem Coding-Agenten bei, die Eignung zu prüfen, die Integration auszuwählen und den Build zu verifizieren',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Ein Bundler, der hier kein Plugin hat, kann den Build trotzdem steuern: [Ein anderer Bundler](/reference/extension-options/tools/#own-plugin) listet die Funktionen auf, die ein Plugin aufruft. Für alles andere frag in den [Discussions](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'Integrationen',
};
