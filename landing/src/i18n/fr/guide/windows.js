// The guide's "Windows" page (src/guide/pages/windows.js) in French, keyed by its English.
export default {
    'App windows': 'Fenêtres de l’app',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Dimensionnez la première fenêtre d’une app, ouvrez d’autres fenêtres de ses pages et dessinez une fenêtre sans cadre, depuis crossbind.config.js et la page.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Une app s’ouvre avec une fenêtre, que dimensionne `app({ window })`. Une page de bureau en ouvre d’autres, chacune avec l’une des pages propres à l’app, via `windows` de `@crossbind/extension-app/page`, et une fenêtre sans cadre dessine sa propre barre de titre.',
    'The first window': 'La première fenêtre',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` est le titre de la fenêtre, et `app({ window })` la dimensionne et colore ce qui s’affiche avant le rendu de la page\u00a0:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Chaque option se trouve dans [La fenêtre](/reference/app/window/#the-window)\u00a0: les limites, `titleBar: 'hidden'` pour votre propre barre d’outils sous une barre de titre macOS, et le plein écran, qu’une page demande avec `element.requestFullscreen()`, comme dans un navigateur.",
    'More windows': 'Plus de fenêtres',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Une page de bureau ouvre une fenêtre d’une autre page de l’app avec `windows.open`, et apprend sa fermeture par l’événement `window-closed`\u00a0:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Ouvrir à nouveau un `name` amène sa fenêtre au premier plan. `open()` se résout avec l’`id` de la fenêtre, que prennent `windows.set()`, `close()` et `focus()` pour la modifier, et avec `ignored`, les options dont sa plateforme s’est passée. La page de chaque fenêtre atteint l’unique module de l’app\u202f; les pages communiquent entre elles comme les pages d’une même origine. Chaque option et chaque fonction\u00a0: [Fenêtres](/reference/app/window/#windows).',
    'A window without a frame': 'Une fenêtre sans cadre',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` ouvre une fenêtre sans sa barre de titre ni ses boutons. Sa page dessine les siens, et l’on fait glisser la fenêtre par un élément doté de `data-crossbind-drag`, où un double-clic l’agrandit ou la restaure, comme sur une barre de titre\u00a0:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Un bouton, un lien ou un champ dans la barre reçoit ses propres appuis, et un élément doté de `data-crossbind-drag="false"` empêche sa partie de déplacer la fenêtre.',
    'On iPad, iPhone and Android': 'Sur iPad, iPhone et Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS dimensionne, place et ferme lui-même les fenêtres d’une app. Une page sur iPad ouvre d’autres fenêtres là où `app({ ios: { multipleWindows } })` le permet ([iOS](/reference/app/ios-and-android/#ios))\u202f; un iPhone affiche une seule fenêtre d’une app, et une app Android celle de son activité, si bien que `windows.open()` y est rejetée. Ce que fait chaque fonction sur iOS\u00a0: [Fenêtres](/reference/app/window/#windows).',
    Windows: 'Windows',
};
