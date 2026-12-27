// The guide's "Files" page (src/guide/pages/files.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Where files live per runtime (OPFS, memory, the host disk) and how to open the files a user picks.':
        'Onde os arquivos ficam em cada ambiente de execução (OPFS, memória, o disco da máquina) e como abrir os arquivos escolhidos por quem usa o app.',
    "C++ wants paths. What a path means depends on where the module runs: the real disk in Node.js, an origin-private store or memory in the browser, and the isolate's memory on the edge.":
        'O C++ quer caminhos. O que um caminho significa depende de onde o módulo roda: o disco real no Node.js, um armazenamento privado da origem ou a memória no navegador, e a memória do isolate no edge.',
    'The two browser roots': 'As duas raízes do navegador',
    'The Origin Private File System: files survive a reload. It needs `fs.opfs` on (the default in `mt` builds), the module in a worker, and a browser that supports it. An `st` build also needs [`-sJSPI`](/reference/bindings/cpp/#jspi).':
        'O Origin Private File System: os arquivos sobrevivem a um recarregamento. Ele precisa de `fs.opfs` ativado (o padrão nas compilações `mt`), do módulo em um worker e de um navegador que o suporte. Uma compilação `st` também precisa de [`-sJSPI`](/reference/bindings/cpp/#jspi).',
    "Memory: files last for the tab's session. Always there.":
        'Memória: os arquivos duram a sessão da aba. Sempre disponível.',
    '`<app>` is `name` from `crossbind.config.js`. Browsers give OPFS its synchronous file access only in workers, so:':
        '`<app>` é o `name` do `crossbind.config.js`. Os navegadores só dão ao OPFS acesso síncrono a arquivos em workers, então:',
    'OPFS requires useWorker: true': 'O OPFS exige useWorker: true',
    'Mounting `/opfs/...` on the page thread throws. Where the browser has no OPFS, blocks it, or lacks the JSPI an `st` build needs, the path falls back to `/memfs/` and the reason is logged: writes keep working but no longer persist.':
        'Montar `/opfs/...` na thread da página lança um erro. Onde o navegador não tem OPFS, o bloqueia ou não tem o JSPI de que uma compilação `st` precisa, o caminho recai em `/memfs/` e o motivo vai para o log: as gravações continuam funcionando, mas deixam de persistir.',
    'Module helpers': 'Funções auxiliares do módulo',
    'The virtual filesystem: `mkdirTree`, `writeFile`, `readFile` and the rest.':
        'O sistema de arquivos virtual: `mkdirTree`, `writeFile`, `readFile` e o resto.',
    'Returns `/opfs` or `/memfs`, for the current configuration.':
        'Retorna `/opfs` ou `/memfs`, conforme a configuração atual.',
    'Checks a path, falling back when OPFS is unavailable.':
        'Verifica um caminho e recai na alternativa quando o OPFS não está disponível.',
    'Creates `<start>/<app>/automounted/<random>` and returns it.':
        'Cria `<start>/<app>/automounted/<random>` e o retorna.',
    'Streams `File[]` into the filesystem and returns their paths.':
        'Copia `File[]` por streams para o sistema de arquivos e retorna os caminhos deles.',
    "A file's contents as a `Uint8Array`.": 'O conteúdo de um arquivo como um `Uint8Array`.',
    'A recursive listing as `[{ path, size }]`.': 'Uma listagem recursiva como `[{ path, size }]`.',
    'm.FS exists only after init': 'm.FS só existe depois da inicialização',
    'Use it after `initNative()` resolves, or in `onRuntimeInitialized`.':
        'Use-o depois que `initNative()` resolver, ou em `onRuntimeInitialized`.',
    'Files the user picked': 'Arquivos escolhidos por quem usa o app',
    'A `File` from an `<input type=file>` has no path your C++ can open. `autoMountFiles` streams it in and returns paths that work, with no size limit beyond storage.':
        'Um `File` de um `<input type=file>` não tem um caminho que o seu C++ consiga abrir. `autoMountFiles` o copia por streams e retorna caminhos que funcionam, sem limite de tamanho além do armazenamento.',
    "Pass a second argument to mount into a known folder instead of a random one: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.":
        "Passe um segundo argumento para montar em uma pasta conhecida em vez de uma aleatória: `await m.autoMountFiles(files, '/opfs/myapp/uploads')`.",
    'Getting results back to JavaScript': 'Devolvendo os resultados ao JavaScript',
    'C++ writes to a path; JavaScript reads the bytes back:':
        'O C++ escreve em um caminho; o JavaScript lê os bytes de volta:',
    'Per-runtime cheat sheet': 'Resumo por ambiente de execução',
    "`/opfs` throws; `/memfs` lasts for the tab's session.": '`/opfs` lança um erro; `/memfs` dura a sessão da aba.',
    "`/opfs` persists in `mt` builds and in `st` ones with `-sJSPI`, or falls back to `/memfs`; `/memfs` lasts for the tab's session.":
        '`/opfs` persiste nas compilações `mt` e nas `st` com `-sJSPI`, ou recai em `/memfs`; `/memfs` dura a sessão da aba.',
    '`m.FS` reads and writes the real disk; `/memfs` is a folder in memory. `fsync` on a file of the disk returns once the system has the data, without forcing it to disk.':
        '`m.FS` lê e escreve no disco real; `/memfs` é uma pasta na memória. `fsync` em um arquivo do disco retorna assim que o sistema tem os dados, sem forçar a gravação no disco.',
    '`m.FS` lives in memory and is gone with the isolate; there is no `/opfs`.':
        '`m.FS` fica na memória e some com o isolate; não há `/opfs`.',
    "C++ opens real files in the app's sandbox; there is no `m.FS`.":
        'O C++ abre arquivos reais no sandbox do app; não há `m.FS`.',
    Pitfalls: 'Armadilhas comuns',
    '**No worker, no OPFS.** Mounting `/opfs` on the page thread throws: keep the worker on (the browser default), or write under `/memfs/`.':
        '**Sem worker, sem OPFS.** Montar `/opfs` na thread da página lança um erro: mantenha o worker ativado (o padrão no navegador) ou escreva em `/memfs/`.',
    '**OPFS off.** An `/opfs/...` path throws too while OPFS is off, the default in `st` builds or with `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`':
        '**OPFS desativado.** Um caminho `/opfs/...` também lança um erro enquanto o OPFS está desativado, o padrão nas compilações `st` ou com `fs: { opfs: false }`: `OPFS is disabled. Enable fs.opfs in config to mount under /opfs/.`',
    '**A path outside the app folder.** Writes to `/memfs/foo` work but sit outside `/memfs/<app>/`, which is cleaned up on terminate.':
        '**Um caminho fora da pasta do app.** As gravações em `/memfs/foo` funcionam, mas ficam fora de `/memfs/<app>/`, que é limpa ao encerrar.',
    '**Expecting OPFS to cross origins.** It does not: files written by one origin are invisible to another.':
        '**Esperar que o OPFS atravesse origens.** Ele não atravessa: arquivos escritos por uma origem são invisíveis para outra.',
    Files: 'Arquivos',
};
