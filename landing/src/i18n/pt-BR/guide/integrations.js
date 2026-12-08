// The Integrations page of the guide (src/guide/pages/integrations.js) in Brazilian Portuguese, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Integrações',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Os bundlers, os frameworks para celular e desktop, os ambientes de execução e os registros de pacotes com que o crossbind funciona, cada um levando à sua configuração.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'As ferramentas com que o crossbind funciona, do bundler do seu projeto ao registro de onde vem o seu código nativo.',
    Bundlers: 'Bundlers',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Salvar um arquivo nativo recompila o wasm e recarrega a página',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() nos plugins, que adiciona a regra do carregador e os cabeçalhos do servidor de desenvolvimento',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'O mesmo crossbind(), pela API do Rspack compatível com o Webpack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() nos plugins do Rsbuild, com o middleware e os cabeçalhos do servidor de desenvolvimento',
    'crossbind() in a plain Rollup or Rolldown build': 'crossbind() em uma compilação simples do Rollup ou do Rolldown',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() nos plugins do esbuild, com o código de ligação escrito ao lado da compilação',
    "The same crossbind() in Bun.build's plugins": 'O mesmo crossbind() nos plugins do Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) em volta da configuração, com Turbopack ou webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Transforma importações de arquivos de cabeçalho, `.i` e `.rs` em módulos durante o bundle do Metro',
    'The CLI builds a loader and its wasm for a classic script tag':
        'A CLI compila um carregador e o wasm dele para uma tag script clássica',
    'Mobile and desktop': 'Celular e desktop',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'Seu C++ roda como código nativo no iOS e no Android, chamado via JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Os mesmos pacotes e um config plugin, em uma development build, já que o Expo Go não carrega C++',
    'The main process loads your C++ as a Node-API addon':
        'O processo principal carrega seu C++ como um addon de Node-API',
    Runtimes: 'Ambientes de execução',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, ou um addon de Node-API para memória nativa e acesso ao sistema',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'O Worker importa o carregador e o wasm dele, e o Wrangler faz o bundle dos dois',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Roda C e C++ compilados como um comando WASI e serve um componente WASI HTTP',
    'Serves the same WASI HTTP component with `spin up`': 'Serve o mesmo componente WASI HTTP com `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'Serve o mesmo componente WASI HTTP com `wash dev`',
    'Package registries': 'Registros de pacotes',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'Os ports do crossbind: {count} bibliotecas C e C++, pré-compiladas a partir de fontes upstream fixadas',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crates declarados em `cargo({ … })` e importados com `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Pacotes declarados em `conan({ … })`, compilados a partir do código-fonte para cada alvo',
    'Coding agents': 'Agentes de programação',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Ensina um agente de programação a avaliar se o crossbind é adequado, escolher a integração e verificar a compilação',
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
    'No bundler': 'Sem bundler',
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
    'crossbind skill': 'crossbind skill',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Um bundler sem plugin aqui ainda pode conduzir a compilação: [Outro bundler](/guide/bundler-plugins/#own-plugin) lista as funções que um plugin chama. Para qualquer outra coisa, pergunte nas [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
