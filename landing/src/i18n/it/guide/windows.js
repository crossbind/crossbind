// The guide's "Windows" page (src/guide/pages/windows.js) in Italian, keyed by its English.
export default {
    'App windows': 'Finestre dell’app',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Dimensiona la prima finestra di un’app, apri altre finestre delle sue pagine e disegna una finestra senza cornice, da crossbind.config.js e dalla pagina.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Un’app si apre con una finestra, dimensionata da `app({ window })`. Una pagina desktop ne apre altre, ognuna con una delle pagine dell’app stessa, tramite `windows` in `@crossbind/extension-app/page`, e una finestra senza cornice disegna la propria barra del titolo.',
    'The first window': 'La prima finestra',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` è il titolo della finestra, e `app({ window })` la dimensiona e colora ciò che si vede prima che la pagina venga disegnata:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Ogni opzione è in [La finestra](/reference/app/window/#the-window): i limiti, `titleBar: 'hidden'` per una barra degli strumenti tua sotto una barra del titolo macOS, e lo schermo intero, che una pagina richiede con `element.requestFullscreen()`, come in un browser.",
    'More windows': 'Altre finestre',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Una pagina desktop apre una finestra di un’altra pagina dell’app con `windows.open`, e viene a sapere della sua chiusura tramite l’evento `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Aprire di nuovo un `name` porta in primo piano la sua finestra. `open()` si risolve con il campo `id` della finestra, che `windows.set()`, `close()` e `focus()` accettano per modificarla, e con `ignored`, le opzioni di cui la sua piattaforma ha fatto a meno. La pagina di ogni finestra raggiunge l’unico modulo dell’app; le pagine comunicano tra loro come fanno le pagine di una stessa origine. Ogni opzione e funzione: [Finestre](/reference/app/window/#windows).',
    'A window without a frame': 'Una finestra senza cornice',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` apre una finestra senza la sua barra del titolo e i suoi pulsanti. La sua pagina disegna i propri, e chi la usa trascina la finestra tramite un elemento con `data-crossbind-drag`, dove un doppio clic la ingrandisce o la ripristina, come su una barra del titolo:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Un pulsante, un link o un campo nella barra riceve i propri clic, e un elemento con `data-crossbind-drag="false"` impedisce che la sua parte trascini la finestra.',
    'On iPad, iPhone and Android': 'Su iPad, iPhone e Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS dimensiona, posiziona e chiude da sé le finestre di un’app. Una pagina iPad apre altre finestre dove `app({ ios: { multipleWindows } })` lo consente ([iOS](/reference/app/ios-and-android/#ios)); un iPhone mostra una sola finestra di un’app, e un’app Android quella della sua activity, quindi lì `windows.open()` viene rifiutata. Cosa fa ogni funzione su iOS: [Finestre](/reference/app/window/#windows).',
    Windows: 'Windows',
};
