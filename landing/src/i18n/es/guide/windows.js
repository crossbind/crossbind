// The guide's "Windows" page (src/guide/pages/windows.js) in Spanish, keyed by its English.
export default {
    'App windows': 'Ventanas de la app',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Define el tamaño de la primera ventana de una app, abre más ventanas de sus páginas y dibuja una ventana sin marco, desde crossbind.config.js y la página.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Una app se abre con una ventana, cuyo tamaño define `app({ window })`. Una página de escritorio abre más, cada una con una de las páginas propias de la app, mediante `windows` de `@crossbind/extension-app/page`, y una ventana sin marco dibuja su propia barra de título.',
    'The first window': 'La primera ventana',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` es el título de la ventana, y `app({ window })` define su tamaño y el color de lo que se muestra antes de que la página se pinte:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Todas las opciones están en [La ventana](/reference/app/window/#the-window): los límites, `titleBar: 'hidden'` para una barra de herramientas propia bajo una barra de título de macOS, y la pantalla completa, que una página pide con `element.requestFullscreen()`, como en un navegador.",
    'More windows': 'Más ventanas',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Una página de escritorio abre una ventana de otra de las páginas de la app con `windows.open`, y se entera de su cierre con el evento `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Volver a abrir un `name` trae su ventana al frente. `open()` se resuelve con el `id` de la ventana, que aceptan `windows.set()`, `close()` y `focus()` para cambiarla, y con `ignored`, las opciones que su plataforma no aplicó. La página de cada ventana llega al único módulo de la app; las páginas se comunican entre sí como lo hacen las páginas de un mismo origen. Todas las opciones y funciones: [Ventanas](/reference/app/window/#windows).',
    'A window without a frame': 'Una ventana sin marco',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` abre una ventana sin su barra de título ni sus botones. Su página dibuja los suyos, y quien la usa arrastra la ventana por un elemento con `data-crossbind-drag`, donde un doble clic la maximiza o la restaura, como en una barra de título:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Un botón, un enlace o un campo de la barra recibe sus propias pulsaciones, y un elemento con `data-crossbind-drag="false"` evita que su parte arrastre la ventana.',
    'On iPad, iPhone and Android': 'En iPad, iPhone y Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS define el tamaño, coloca y cierra por sí mismo las ventanas de una app. Una página de iPad abre más ventanas donde `app({ ios: { multipleWindows } })` lo permite ([iOS](/reference/app/ios-and-android/#ios)); un iPhone muestra una sola ventana de una app, y una app de Android la de su actividad, así que `windows.open()` se rechaza allí. Lo que hace cada función en iOS: [Ventanas](/reference/app/window/#windows).',
    Windows: 'Windows',
};
