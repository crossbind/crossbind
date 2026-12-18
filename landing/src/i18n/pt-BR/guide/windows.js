// The guide's "Windows" page (src/guide/pages/windows.js) in Brazilian Portuguese, keyed by its English.
export default {
    'App windows': 'Janelas do app',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Dimensione a primeira janela de um app, abra mais janelas com as páginas dele e desenhe uma janela sem moldura, a partir do crossbind.config.js e da página.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Um app abre com uma janela, que `app({ window })` dimensiona. Uma página de desktop abre outras, cada uma com uma das páginas do próprio app, por `windows` em `@crossbind/extension-app/page`, e uma janela sem moldura desenha a própria barra de título.',
    'The first window': 'A primeira janela',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` é o título da janela, e `app({ window })` a dimensiona e define a cor do que aparece antes de a página ser pintada:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Todas as opções estão em [A janela](/reference/app/window/#the-window): os limites, `titleBar: 'hidden'` para uma barra de ferramentas sua sob uma barra de título do macOS, e a tela cheia, que uma página pede com `element.requestFullscreen()`, como em um navegador.",
    'More windows': 'Mais janelas',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Uma página de desktop abre uma janela com outra das páginas do app com `windows.open`, e fica sabendo do fechamento dela pelo evento `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Abrir um `name` de novo traz a janela dele para a frente. `open()` resolve com o `id` da janela, que `windows.set()`, `close()` e `focus()` recebem para alterá-la, e com `ignored`, as opções sem as quais a plataforma dela ficou. A página de cada janela alcança o único módulo do app; as páginas conversam entre si como fazem as páginas de uma mesma origem. Todas as opções e funções: [Windows](/reference/app/window/#windows).',
    'A window without a frame': 'Uma janela sem moldura',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` abre uma janela sem a barra de título e os botões dela. A página desenha os próprios, e quem usa o app arrasta a janela por um elemento com `data-crossbind-drag`, onde um clique duplo a maximiza ou a restaura, como em uma barra de título:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Um botão, um link ou um campo na barra recebe os próprios cliques, e um elemento com `data-crossbind-drag="false"` impede que a parte dele arraste a janela.',
    'On iPad, iPhone and Android': 'No iPad, no iPhone e no Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'O iOS dimensiona, posiciona e fecha as janelas de um app sozinho. Uma página de iPad abre mais janelas onde `app({ ios: { multipleWindows } })` permite ([iOS](/reference/app/ios-and-android/#ios)); um iPhone mostra uma janela de um app, e um app Android, a da activity dele, então `windows.open()` é rejeitado lá. O que cada função faz no iOS: [Windows](/reference/app/window/#windows).',
    Windows: 'Windows',
};
