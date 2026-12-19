// The guide's "Rollup" page (src/guide/pages/rollup.js) in Brazilian Portuguese, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Compile uma biblioteca ou uma ferramenta com o Rollup ou o Rolldown e crossbind(): arquivos de cabeçalho como módulos, observação dos arquivos-fonte nativos e o código de ligação ao lado do bundle.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Para uma biblioteca ou uma ferramenta que você empacota diretamente com o Rollup ou o Rolldown. Um app deve usar o [Vite](/guide/vite/), que roda os hooks de plugin do Rollup, entre eles os do crossbind, com um servidor de desenvolvimento e os cabeçalhos de isolamento.',
    'Set up': 'Configure',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'O Rolldown aceita o mesmo `crossbind()` em `rolldown.config.js`. Ele resolve os pacotes sozinho, então não precisa de nenhum plugin node-resolve.',
    'What the plugin does': 'O que o plugin faz',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Deixa `/crossbind.js`, o código de ligação, fora do bundle, que o carrega ao rodar, e resolve importações `cargo:` e os arquivos de cabeçalho das dependências para os arquivos correspondentes.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Transforma cada arquivo de cabeçalho e cada arquivo `.rs` no JavaScript dos bindings dele.',
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        'Compila as dependências e adiciona os arquivos-fonte nativos, `nativeDir`, à observação do Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Vincula o wasm e emite `crossbind.js`, `crossbind.wasm` e `crossbind.data.txt` como assets do bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'O Rollup puro não tem caminho base, então o bundle os carrega da raiz do site. Ele também não tem servidor de desenvolvimento: `rollup -c -w` compila o wasm de novo quando um arquivo nativo muda, e nada recarrega uma página.',
    "As an app's page": 'Como página de um app',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Para um [app](/guide/apps/), o `crossbind build` executa `rollup -c` ou `rolldown -c`. Inclua um arquivo de configuração do Rolldown para escolher o Rolldown. Se as duas configurações existirem, defina `page: 'rolldown'` ou `page: 'rollup'`. Veja [Ferramenta da página](/reference/cli/app/#tool) para os comandos que cada ferramenta executa.",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        'O `crossbind app dev` serve a página e executa de novo o comando de compilação quando um arquivo muda. Se a compilação falhar, o app continua mostrando a última página que funcionava.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "O app recebe a pasta `output.dir` inteira ou a pasta que contém `output.file`. Arquivos que sobraram de compilações anteriores também vão para o app. Use uma pasta limpa para a página e mantenha o app fora dela com `outDir: 'release'`.",
    Threads: 'Threads',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Uma biblioteca compilada com `threading: 'mt'` precisa dos cabeçalhos de isolamento onde quer que rode, e o Rollup só escreve o bundle: o app que a usa os envia ([Threads e workers](/guide/threads/#coop-coep)).",
    'Check it': 'Verifique',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` roda sem erros, e `dist/` contém o seu bundle, `crossbind.js` e `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Com `-w`, editar um arquivo `.cpp` compila de novo.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Um projeto que usa a biblioteca a chama: `await initNative()` e depois a função.',
    Pitfalls: 'Armadilhas comuns',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Arquivos-fonte nativos em outro lugar.** A observação usa `nativeDir`, `src/native` a menos que definido: arquivos-fonte movidos para outro lugar precisam dele definido, senão as edições neles não compilam nada.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Uma biblioteca IIFE ou UMD para o Node.** O carregador espera módulos padrão: use `esm` ou `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**O código de ligação empacotado na biblioteca.** O plugin deixa `/crossbind.js` de fora, então o projeto que usa a biblioteca carrega o compilado: não o inclua no bundle.',
};
