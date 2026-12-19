// The guide's "Windows" page (src/guide/pages/windows.js) in German, keyed by its English.
export default {
    'App windows': 'App-Fenster',
    "Size an app's first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.":
        'Lege die Größe des ersten Fensters einer App fest, öffne weitere Fenster ihrer Seiten und zeichne ein Fenster ohne Rahmen, aus crossbind.config.js und der Seite.',
    "An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app's own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.":
        'Eine App öffnet sich mit einem Fenster, dessen Größe `app({ window })` festlegt. Eine Desktop-Seite öffnet weitere, jedes mit einer der eigenen Seiten der App, über `windows` in `@crossbind/extension-app/page`, und ein Fenster ohne Rahmen zeichnet seine eigene Titelleiste.',
    'The first window': 'Das erste Fenster',
    "`app({ name })` is the window's title, and `app({ window })` sizes it and colors what shows before the page paints:":
        '`app({ name })` ist der Titel des Fensters, und `app({ window })` legt seine Größe fest und färbt, was erscheint, bevor die Seite gezeichnet wird:',
    "Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: 'hidden'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.":
        "Jede Option steht in [Das Fenster](/reference/app/window/#the-window): die Grenzen, `titleBar: 'hidden'` für eine eigene Werkzeugleiste unter einer macOS-Titelleiste und der Vollbildmodus, den eine Seite wie in einem Browser mit `element.requestFullscreen()` anfordert.",
    'More windows': 'Weitere Fenster',
    "A desktop page opens a window of another of the app's pages with `windows.open`, and hears of it closing as the event `window-closed`:":
        'Eine Desktop-Seite öffnet mit `windows.open` ein Fenster mit einer anderen Seite der App und erfährt von seinem Schließen durch das Ereignis `window-closed`:',
    "Opening a `name` again brings its window to the front. `open()` resolves with the window's `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window's page reaches the app's one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).":
        'Wird ein `name` erneut geöffnet, kommt sein Fenster nach vorn. `open()` wird mit der `id` des Fensters erfüllt, die `windows.set()`, `close()` und `focus()` annehmen, um es zu ändern, und mit `ignored`, den Optionen, auf die seine Plattform verzichtet hat. Die Seite jedes Fensters erreicht das eine Modul der App; die Seiten kommunizieren miteinander wie Seiten eines Ursprungs. Jede Option und Funktion: [Weitere Fenster](/reference/app/window/#windows).',
    'A window without a frame': 'Ein Fenster ohne Rahmen',
    '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:':
        '`frame: false` öffnet ein Fenster ohne Titelleiste und Schaltflächen. Seine Seite zeichnet eigene, und das Fenster wird an einem Element mit `data-crossbind-drag` gezogen, wo ein Doppelklick es maximiert oder wiederherstellt, wie auf einer Titelleiste:',
    'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.':
        'Eine Schaltfläche, ein Link oder ein Feld in der Leiste verarbeitet eigene Klicks, und ein Element mit `data-crossbind-drag="false"` nimmt seinen Bereich vom Ziehen aus.',
    'On iPad, iPhone and Android': 'Auf iPad, iPhone und Android',
    "iOS sizes, places and closes an app's windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity's one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).":
        'iOS legt Größe und Position der Fenster einer App selbst fest und schließt sie selbst. Eine iPad-Seite öffnet weitere Fenster, wo `app({ ios: { multipleWindows } })` es erlaubt ([iOS](/reference/app/ios-and-android/#ios)); ein iPhone zeigt ein Fenster einer App und eine Android-App das ihrer Aktivität, daher lehnt `windows.open()` dort ab. Was jede Funktion unter iOS tut: [Weitere Fenster](/reference/app/window/#windows).',
    Windows: 'Windows',
};
