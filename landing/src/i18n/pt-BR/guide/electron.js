// The guide's "Electron" page (src/guide/pages/electron.js) in Brazilian Portuguese, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Carregue um addon de Node-API no processo principal do Electron, chame-o a partir da janela e empacote o app.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'O processo principal do Electron é Node.js, então ele carrega o mesmo addon de Node-API que o crossbind compila para o [Node.js](/guide/node/#addon). A janela não tem Node.js: um script de preload expõe as chamadas de que ela precisa, e o processo principal as responde por IPC.',
    Setup: 'Configuração',
    'Start from the template:': 'Comece pelo modelo:',
    'Or, in an existing app, add this config and build the addon:':
        'Ou, em um app existente, adicione esta configuração e compile o addon:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'O C++ fica em `src/native`. A compilação escreve os addons desta máquina, um por arquitetura, como `dist/my-app.<platform>-<arch>.node`, e o carregador `dist/my-app.native.cjs`, que escolhe um em tempo de execução. `-p darwin,linux,win32` compila as três plataformas de desktop.',
    'The addon in the main process': 'O addon no processo principal',
    'Load the addon in the main process and answer the window over IPC:':
        'Carregue o addon no processo principal e responda à janela por IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'A página chama `await window.native.sample()` e mantém o sandbox do Electron. Uma biblioteca pré-compilada funciona do mesmo jeito: instale o pacote `-standalone-napi` dela e importe-o no processo principal, como no [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Nada é recompilado por versão do Electron: a Node-API tem ABI estável, então o mesmo addon carrega no Node.js e no Electron, inclusive no Windows, e o `electron-rebuild` não é necessário.',
    Packaging: 'Empacotamento',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Mantenha a saída do crossbind fora do arquivo asar: o código nativo de uma biblioteca lê os dados dela, como o `proj.db`, com APIs de arquivo que não conseguem abrir um arquivo dentro do asar. Com o electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` tira a saída do electron-builder de `dist`, onde o crossbind escreve, e `dist/prebuilt` (as bibliotecas estáticas a partir das quais o addon foi vinculado) fica fora do app. Empacote cada plataforma com os addons dela em `dist`; o carregador escolhe o da máquina.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "O pacote `-standalone-napi` de uma biblioteca guarda os dados no próprio `dist/data`, então desempacote também `node_modules/@crossbind/**`. O Electron Forge aceita `packagerConfig.asar.unpackDir: 'dist'` e, com o pnpm, também pede `node-linker=hoisted`.",
    Limits: 'Limites',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Addons de macOS só são compilados em um Mac**, com as ferramentas de linha de comando do Xcode. Addons de Linux e Windows são compilados no Docker em qualquer máquina, inclusive um Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Um ambiente Node por processo.** O addon não pode ser carregado de novo em um worker `worker_threads` do processo principal; ali, `initNative()` rejeita com um erro.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) é um app completo com empacotamento pelo electron-builder e um teste que a CI roda no macOS, no Linux e no Windows.',
};
