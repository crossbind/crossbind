// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Quick start': 'Início rápido',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Pré-requisitos, um projeto novo ou um existente, e a sua primeira chamada ao C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Gere um projeto novo ou adicione o crossbind a um app que você já tem. De qualquer forma, você termina com `crossbind()` na configuração do seu bundler, um `crossbind.config.js` e um arquivo de cabeçalho que você importa no JavaScript.',
    'Rather try it first?': 'Prefere experimentar primeiro?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        'O [tutorial](/tutorial/) roda no seu navegador sem nada para instalar: passos curtos, de uma primeira função até Rust e pacotes.',
    Prerequisites: 'Pré-requisitos',
    'The toolchains come as Docker images, so you need little on your machine:':
        'As toolchains vêm como imagens Docker, então você precisa de pouca coisa na sua máquina:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**, para as toolchains de WebAssembly, WASI e Android. A primeira compilação baixa as imagens. Sem Docker, as [Compilações remotas](/guide/remote-builds/) rodam essas toolchains em outra máquina.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, só para celular.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** e **CocoaPods**, só para iOS, em um Mac. O Xcode precisa encontrar o Node.js; veja [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Uma toolchain do Rust** (`cargo` e os alvos da plataforma), só para Rust no iOS ou no macOS, ou com `RUNNER=LOCAL`. As outras compilações rodam o cargo na imagem. Veja [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, só para rodar a saída WASI e as ferramentas pré-compiladas `-standalone-wasi`.',
    'Set it up with a coding agent': 'Configure com um agente de programação',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Usa um agente de programação como Claude Code, Codex, Cursor ou Copilot? Cole esta linha nele. O agente instala a skill do crossbind, adiciona o crossbind ao projeto e verifica uma chamada a partir do JavaScript, seguindo [estas instruções](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Prefere fazer por conta própria? Continue.',
    'A new project': 'Um projeto novo',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'O gerador configura o bundler com `crossbind()` e um `crossbind.config.js` inicial. Responda às perguntas; se estiver em dúvida, escolha Web, React e Vite. Para um app de desktop ou de celular, escolha Desktop e App e depois siga [Apps](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Argumentos respondem às perguntas em ordem, para CI e scripts:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Depois instale, inicie o servidor de desenvolvimento e pule para [a sua primeira chamada](#first-call).',
    'An existing project': 'Um projeto existente',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Instale o crossbind e adicione `crossbind()` aos plugins do seu bundler. O Vite aparece aqui; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun e Next.js estão em [Plugins de bundlers](/reference/extension-options/tools/), e o Metro em [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Versões nesta página',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Os comandos de instalação aqui seguem a tag `{tag}` do npm. Quando esta página foi gerada, isso significava `{brand}@{release}` ([notas de versão]({changelog})) e `create-crossbind@{creator}`. Para configurar as mesmas versões depois, fixe-as:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` lê o `crossbind.config.js` da raiz do seu projeto. O mínimo define `paths.config`, a partir do qual todos os outros caminhos são resolvidos:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Tudo o mais que ele aceita: [Configuração](/reference/config/crossbind-config/).',
    'Your first call': 'A sua primeira chamada',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'O C++ fica em `src/native`. Declare a classe em um arquivo de cabeçalho: o gerador de bindings lê só arquivos de cabeçalho.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Importe o arquivo de cabeçalho no seu app e chame. O módulo do arquivo de cabeçalho exporta `initNative()`; uma chamada inicia todos os módulos nativos que você importou. No navegador, o módulo roda em um Web Worker por padrão, então cada chamada retorna uma promise.',
    'First build': 'Primeira compilação',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'O primeiro `npm run dev` compila no Docker e demora um pouco. As compilações seguintes reutilizam o cache, e editar o arquivo de cabeçalho recarrega a página.',
    'Build for production': 'Compilação para produção',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'A compilação do seu bundler gera uma compilação de produção por meio do `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Vai compilar para outra plataforma? Cada uma tem a sua página: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) e [Executáveis](/guide/executables/).',
    'Where to next': 'Próximos passos',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): o que é exposto e os tipos de C++ e JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Bibliotecas pré-compiladas](/guide/prebuilt-libraries/): use uma biblioteca pré-compilada em vez de compilar uma.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[Arquivos](/guide/files/): onde os arquivos ficam no navegador, no Node.js e no edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Solução de problemas](/guide/troubleshooting/): quando a primeira compilação falha.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Os comandos de instalação aqui seguem a tag padrão do npm. Quando esta página foi gerada, isso significava `{brand}@{release}` ([notas de versão]({changelog})) e `create-crossbind@{creator}`. Para configurar as mesmas versões depois, fixe-as:',
};
