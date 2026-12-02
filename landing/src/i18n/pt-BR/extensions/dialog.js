// The dialog extension's page, its README (extensions/dialog/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    dialog: 'dialog',
    'Open and message dialogs everywhere, save dialogs on the desktop.':
        'Diálogos de abrir e de mensagem em todo lugar, diálogos de salvar no desktop.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "`dialog.open` and `dialog.save` resolve with what the user picked, or `null` when they cancel; `dialog.message` with the index of the button clicked. A file a dialog picked is one the page's `shell` functions may reach during this run. One dialog shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.":
        '`dialog.open` e `dialog.save` resolvem com o que quem usa o app escolheu, ou com `null` quando a pessoa cancela; `dialog.message`, com o índice do botão clicado. Um arquivo que um diálogo escolheu é um que as funções `shell` da página podem alcançar durante esta execução. Um diálogo aparece por vez, e outro rejeita enquanto ele está aberto, mas um pedido enquanto um diálogo de mensagem cuja chamada foi cancelada ainda está fechando espera por ele e depois aparece.',
    Platforms: 'Plataformas',
    '`dialog.open` and `dialog.message` on macOS, Linux, Windows, iOS and Android; `dialog.save` on macOS, Linux and Windows.':
        '`dialog.open` e `dialog.message` no macOS, no Linux, no Windows, no iOS e no Android; `dialog.save` no macOS, no Linux e no Windows.',
    "On a phone, `dialog.open` shows the system's document picker, without a title, and gives copies of the picked files in a temporary folder the system may empty. With `directory: true` an iOS app gets the folder itself, which it reaches while it runs; Android picks files only. Android filters by type where it knows an extension's type, and offers any file otherwise. A phone saves the page's files as downloads: the export sheet on iOS, the save picker on Android.":
        'Em um celular, `dialog.open` mostra o seletor de documentos do sistema, sem título, e entrega cópias dos arquivos escolhidos em uma pasta temporária que o sistema pode esvaziar. Com `directory: true`, um app de iOS recebe a própria pasta, que ele alcança enquanto roda; o Android só escolhe arquivos. O Android filtra por tipo quando conhece o tipo de uma extensão de arquivo e, caso contrário, oferece qualquer arquivo. Um celular salva os arquivos da página como downloads: o painel de exportação no iOS, o seletor de salvamento no Android.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the role `dialog`. An extension with `replaces: 'dialog'` takes it; `app: { without: ['dialog'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa o papel `dialog`. Uma extensão com `replaces: 'dialog'` o assume; `app: { without: ['dialog'] }` no `crossbind.config.js` a deixa de fora. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) has every option.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#the-apps-functions) tem todas as opções.',
};
