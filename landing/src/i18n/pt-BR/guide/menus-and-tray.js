// The guide's "Menus and tray" page (src/guide/pages/menus-and-tray.js) in Brazilian Portuguese, keyed by its English.
export default {
    'Menus and tray': 'Menus e bandeja',
    "Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system's notifications, from its page.":
        'Dê a um app de desktop os menus, um menu de contexto, um menu no Dock, um ícone na bandeja e as notificações do sistema, a partir da página.',
    "A desktop app's page sets its window's menus, opens a menu where its user right-clicks, and puts the app's icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.":
        'A página de um app de desktop define os menus da janela, abre um menu onde quem usa o app clica com o botão direito e coloca o ícone do app na barra de menus ou na área de notificação, tudo por `@crossbind/extension-app/page`. Os cliques chegam à página como eventos.',
    "The window's menus": 'Os menus da janela',
    'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:':
        'Defina os menus com `menu.set`, os padrão pelo papel deles, e escute os cliques dos seus itens como o evento `menu`:',
    'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).':
        'Para mudar um item, defina os menus de novo: cada chamada substitui a anterior. No macOS, eles vêm depois do menu do app, que o app mantém; no Windows e no Linux, são uma barra na janela. Formatos de item, papéis, atalhos de teclado e o que cada plataforma mostra: [Menus](/reference/js/app/#menus).',
    'A context menu': 'Um menu de contexto',
    "`menu.popup` opens a menu where its user right-clicks, at the event's point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview's own menu away:":
        '`menu.popup` abre um menu onde quem usa o app clica com o botão direito, no ponto do evento, e responde com o id do item clicado, ou `null`. `preventDefault()` impede o menu próprio da webview:',
    'iOS and Android apps open no menu of this kind.': 'Apps de iOS e Android não abrem menus desse tipo.',
    "The Dock's menu": 'O menu do Dock',
    "On macOS, `menu.setDock` puts items in the menu of the app's Dock icon, above the system's own. Their clicks are the event `menu` too:":
        'No macOS, `menu.setDock` coloca itens no menu do ícone do app no Dock, acima dos itens do próprio sistema. Os cliques deles também são o evento `menu`:',
    'Tray and notifications': 'Bandeja e notificações',
    "`tray.set` puts the app's icon in the macOS menu bar, the Windows notification area or a Linux desktop's status tray, with a tooltip and a menu, and `notification.show` shows the system's notifications. Their clicks are events as well:":
        '`tray.set` coloca o ícone do app na barra de menus do macOS, na área de notificação do Windows ou na bandeja de status de um desktop Linux, com uma dica de ferramenta e um menu, e `notification.show` mostra as notificações do sistema. Os cliques deles também são eventos:',
    "The tray's icon is the app's, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).":
        'O ícone da bandeja é o do app, de `app({ icon })`. Onde o menu dele abre em cada plataforma, e como o macOS pergunta a quem usa o app antes da primeira notificação: [Bandeja e notificações](/reference/js/app/#tray-and-notifications).',
};
