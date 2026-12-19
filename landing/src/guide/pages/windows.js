export default {
    slug: 'windows',
    title: 'App windows',
    description: 'Size an app\'s first window, open more windows of its pages, and draw a window without a frame, from crossbind.config.js and the page.',
    lede: 'An app opens with one window, which `app({ window })` sizes. A desktop page opens more, each with one of the app\'s own pages, through `windows` in `@crossbind/extension-app/page`, and a window without a frame draws its own title bar.',
    blocks: [
        { type: 'h2', id: 'main', text: 'The first window' },
        {
            type: 'p',
            text: '`app({ name })` is the window\'s title, and `app({ window })` sizes it and colors what shows before the page paints:',
        },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `import app from '@crossbind/extension-app';

export default {
    name: 'notes',
    extensions: [
        app({
            name: 'Notes',
            window: { width: 1280, height: 800, minWidth: 800, minHeight: 600, backgroundColor: '#1e1e1e' },
        }),
    ],
    output: 'app',
    platforms: ['host'],
    outDir: 'release',
};`,
        },
        {
            type: 'p',
            text: 'Every option is in [The window](/reference/app/window/#the-window): the limits, `titleBar: \'hidden\'` for a toolbar of your own under a macOS title bar, and full screen, which a page asks for with `element.requestFullscreen()`, as in a browser.',
        },

        { type: 'h2', id: 'more', text: 'More windows' },
        {
            type: 'p',
            text: 'A desktop page opens a window of another of the app\'s pages with `windows.open`, and hears of it closing as the event `window-closed`:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { events, windows } from '@crossbind/extension-app/page';

const { id, ignored } = await windows.open({ path: '/settings.html', name: 'settings', title: 'Settings', width: 480, height: 360 });
events.on('window-closed', (closed) => {
    if (closed.id === id) settingsClosed();
});`,
        },
        {
            type: 'p',
            text: 'Opening a `name` again brings its window to the front. `open()` resolves with the window\'s `id`, which `windows.set()`, `close()` and `focus()` take to change it, and with `ignored`, the options its platform went without. Each window\'s page reaches the app\'s one module; the pages talk to each other as pages of one origin do. Every option and function: [Windows](/reference/app/window/#windows).',
        },

        { type: 'h2', id: 'frameless', text: 'A window without a frame' },
        {
            type: 'p',
            text: '`frame: false` opens a window without its title bar and buttons. Its page draws its own, and its user drags the window by an element of `data-crossbind-drag`, where a double click maximizes or restores it, as on a title bar:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { windows } from '@crossbind/extension-app/page';

await windows.open({ path: '/report.html', name: 'report', frame: false });`,
        },
        {
            type: 'code',
            file: 'report.html',
            code: `<header data-crossbind-drag>
    <span>Report.txt</span>
    <button id="minimize">–</button>
    <button id="close">×</button>
</header>`,
        },
        {
            type: 'code',
            file: 'src/report.js',
            code: `import { windows } from '@crossbind/extension-app/page';

document.querySelector('#minimize').addEventListener('click', () => windows.minimize());
document.querySelector('#close').addEventListener('click', () => windows.close());`,
        },
        {
            type: 'p',
            text: 'A button, a link or a field in the bar takes its own presses, and an element of `data-crossbind-drag="false"` keeps its part from dragging.',
        },

        { type: 'h2', id: 'mobile', text: 'On iPad, iPhone and Android' },
        {
            type: 'p',
            text: 'iOS sizes, places and closes an app\'s windows itself. An iPad page opens more windows where `app({ ios: { multipleWindows } })` lets it ([iOS](/reference/app/ios-and-android/#ios)); an iPhone shows one window of an app, and an Android app its activity\'s one, so `windows.open()` rejects there. What each function does on iOS: [Windows](/reference/app/window/#windows).',
        },
    ],
};
