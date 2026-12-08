// The Integrations page of the guide (src/guide/pages/integrations.js) in Italian, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Integrazioni',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'I bundler, i framework mobile e desktop, gli ambienti di esecuzione e i registri di pacchetti con cui funziona crossbind, ognuno con la sua configurazione.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Gli strumenti con cui funziona crossbind, dal bundler del tuo progetto al registro da cui viene il tuo codice nativo.',
    Bundlers: 'Bundler',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Salvare un file nativo ricompila il wasm e ricarica la pagina',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() tra i suoi plugin, che aggiunge la regola del loader e le intestazioni del server di sviluppo',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Lo stesso crossbind(), tramite l’API di Rspack compatibile con Webpack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() tra i plugin di Rsbuild, con il middleware e le intestazioni del suo server di sviluppo',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() in una semplice build Rollup o Rolldown',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() tra i plugin di esbuild, con il codice di raccordo scritto accanto alla build',
    "The same crossbind() in Bun.build's plugins": 'Lo stesso crossbind() tra i plugin di Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) attorno alla sua configurazione, con Turbopack o webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Trasforma in moduli gli import di file di intestazione, `.i` e `.rs` mentre Metro crea il bundle',
    'The CLI builds a loader and its wasm for a classic script tag':
        'La CLI compila un loader e il suo wasm per un classico tag script',
    'Mobile and desktop': 'Mobile e desktop',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Il tuo C++ gira come codice nativo su iOS e Android, chiamato tramite JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Gli stessi pacchetti e un config plugin, in una development build, perché Expo Go non può caricare C++',
    'The main process loads your C++ as a Node-API addon':
        'Il processo principale carica il tuo C++ come addon Node-API',
    Runtimes: 'Ambienti di esecuzione',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly o un addon Node-API per la memoria nativa e l’accesso al sistema',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Il Worker importa il loader e il suo wasm, e Wrangler li include entrambi nel bundle',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Esegue C e C++ compilati come comando WASI e serve un componente HTTP WASI',
    'Serves the same WASI HTTP component with `spin up`': 'Serve lo stesso componente HTTP WASI con `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'Serve lo stesso componente HTTP WASI con `wash dev`',
    'Package registries': 'Registri di pacchetti',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'I port di crossbind: {count} librerie C e C++, precompilate da sorgenti upstream con versione fissata',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crate dichiarati in `cargo({ … })` e importati con `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Pacchetti dichiarati in `conan({ … })`, compilati dai sorgenti per ogni target',
    'Coding agents': 'Agenti di programmazione',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Insegna a un agente di programmazione a valutare l’adeguatezza, scegliere l’integrazione e verificare la build',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'Senza bundler',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'Skill di crossbind',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Anche un bundler senza plugin qui può guidare la build: [Un altro bundler](/guide/bundler-plugins/#own-plugin) elenca le funzioni che un plugin chiama. Per tutto il resto, chiedi nelle [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
