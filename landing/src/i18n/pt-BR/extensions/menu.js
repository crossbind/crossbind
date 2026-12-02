// The menu extension's page, its README (extensions/menu/README.md), in Brazilian Portuguese, keyed by its English.
export default {
    menu: 'menu',
    "The app's menus and context menus, the tray icon and system notifications.":
        'Os menus e os menus de contexto do app, o ícone na bandeja e as notificações do sistema.',
    npm: 'npm',
    Source: 'Código-fonte',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Ela vem com `@crossbind/core-app-host`: não há nada para instalar nem listar.',
    Use: 'Uso',
    "A click of an item with an id is the event `menu`; `menu.popup` opens a context menu at the page's point.":
        'Um clique em um item com id é o evento `menu`; `menu.popup` abre um menu de contexto no ponto da página.',
    Platforms: 'Plataformas',
    "macOS, Linux and Windows; `menu.setDock` is macOS's alone. On a phone each call rejects. A Linux tray and its notifications go over D-Bus, and a Windows notification shows as a balloon of the tray's icon.":
        'macOS, Linux e Windows; `menu.setDock` é só do macOS. Em um celular, cada chamada rejeita. A bandeja do Linux e as notificações dela passam pelo D-Bus, e uma notificação do Windows aparece como um balão do ícone da bandeja.',
    'Replace or leave out': 'Substituir ou deixar de fora',
    "It holds the roles `menu`, `notification` and `tray`. An extension with `replaces: 'menu'` takes that role alone, and this one keeps the rest; `app: { without: ['menu'] }` in `crossbind.config.js` leaves it out. [The guide](/guide/extensions/#replace) shows how, and [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions) what a replacement answers.":
        "Ela ocupa os papéis `menu`, `notification` e `tray`. Uma extensão com `replaces: 'menu'` assume só esse papel, e esta mantém os outros; `app: { without: ['menu'] }` no `crossbind.config.js` a deixa de fora. [O guia](/guide/extensions/#replace) mostra como, e [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#the-hosts-own-extensions), o que uma substituta responde.",
    "[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) has the menus' items, and [Tray and notifications](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications) the rest.":
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#menus) tem os itens dos menus, e [Bandeja e notificações](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#tray-and-notifications), o resto.',
};
