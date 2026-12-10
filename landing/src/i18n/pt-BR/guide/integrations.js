// The Integrations page of the guide (src/guide/pages/integrations.js) in Brazilian Portuguese, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Os bundlers, os frameworks para celular e desktop, os ambientes de execução e os registros de pacotes com que o crossbind funciona, cada um levando à sua configuração.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'As ferramentas com que o crossbind funciona, do bundler do seu projeto ao registro de onde vem o seu código nativo.',
    Bundlers: 'Bundlers',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Salvar um arquivo nativo recompila o wasm e recarrega a página',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() nos plugins, que adiciona a regra do carregador e os cabeçalhos do servidor de desenvolvimento',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'O mesmo crossbind(), pela API do Rspack compatível com o Webpack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() nos plugins do Rsbuild, com o middleware e os cabeçalhos do servidor de desenvolvimento',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() em uma compilação simples do Rollup ou do Rolldown',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() nos plugins do esbuild, com o código de ligação escrito ao lado da compilação',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'O mesmo crossbind() nos plugins do Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) em volta da configuração, com Turbopack ou webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Transforma importações de arquivos de cabeçalho, `.i` e `.rs` em módulos durante o bundle do Metro',
    'No bundler': 'Sem bundler',
    'The CLI builds a loader and its wasm for a classic script tag':
        'A CLI compila um carregador e o wasm dele para uma tag script clássica',
    'Mobile and desktop': 'Celular e desktop',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Seu C++ roda como código nativo no iOS e no Android, chamado via JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Os mesmos pacotes e um config plugin, em uma development build, já que o Expo Go não carrega C++',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon':
        'O processo principal carrega seu C++ como um addon de Node-API',
    Runtimes: 'Ambientes de execução',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, ou um addon de Node-API para memória nativa e acesso ao sistema',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'O Worker importa o carregador e o wasm dele, e o Wrangler faz o bundle dos dois',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Roda C e C++ compilados como um comando WASI e serve um componente WASI HTTP',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'Serve o mesmo componente WASI HTTP com `spin up`',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'Serve o mesmo componente WASI HTTP com `wash dev`',
    'Package registries': 'Registros de pacotes',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'Bibliotecas pré-compiladas: {count} bibliotecas C e C++, compiladas a partir de fontes upstream fixadas',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crates declarados em `cargo({ … })` e importados com `cargo:`',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Pacotes declarados em `conan({ … })`, compilados a partir do código-fonte para cada alvo',
    'Coding agents': 'Agentes de programação',
    'crossbind skill': 'crossbind skill',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Ensina um agente de programação a avaliar se o crossbind é adequado, escolher a integração e verificar a compilação',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Um bundler sem plugin aqui ainda pode conduzir a compilação: [Outro bundler](/reference/extension-options/tools/#own-plugin) lista as funções que um plugin chama. Para qualquer outra coisa, pergunte nas [Discussions](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'Integrações',
};
