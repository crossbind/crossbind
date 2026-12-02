// The shell extension's page, its README (extensions/shell/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    shell: 'shell',
    'Opens addresses and files outside the app, shows them in the file manager, moves them to the trash.':
        'Abre endereços e arquivos fora do app, mostra-os no gerenciador de arquivos e os move para a lixeira.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    Options: 'Opções',
    "`app.openPath` lists where `shell.openPath` may open files: `data`, `cache`, `logs` and `picked`. Without it, nowhere, since opening a program runs it. `shell.revealInFolder` and `shell.trash` reach the app's own folders and what a dialog picked during this run. The app's native code, calling these by name with `invoke()`, reaches any path. A page of the role `project`, of an origin an extension serves, reaches `shell.openExternal` alone, for an http, https or mailto address as any page.":
        '`app.openPath` lista onde `shell.openPath` pode abrir arquivos: `data`, `cache`, `logs` e `picked`. Sem ele, em lugar nenhum, já que abrir um programa o executa. `shell.revealInFolder` e `shell.trash` alcançam as próprias pastas do app e o que um diálogo escolheu durante esta execução. O código nativo do app, chamando essas funções pelo nome com `invoke()`, alcança qualquer caminho. Uma página do papel `project`, de uma origem que uma extensão serve, só alcança `shell.openExternal`, para um endereço http, https ou mailto, como qualquer página.',
    Platforms: 'Plataformas',
    '`shell.openExternal` on macOS, Linux, Windows and iOS; the others on the desktop alone.':
        '`shell.openExternal` no macOS, no Linux, no Windows e no iOS; as outras, só no desktop.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `shell`. An extension with `replaces: 'shell'` takes it; `app: { without: ['shell'] }` in `crossbind.config.js` leaves it out. Leaving it out while `app.openPath` lists a place stops the build. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `shell`. Uma extensão com `replaces: 'shell'` o assume; `app: { without: ['shell'] }` no `crossbind.config.js` a deixa de fora. Deixá-la de fora enquanto `app.openPath` lista um lugar interrompe a compilação. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has each function.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) tem cada função.',
};
