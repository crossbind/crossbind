export default {
    slug: 'menus-and-tray',
    title: 'Menus and tray',
    description: 'Give a desktop app its menus, a context menu, a Dock menu, an icon in the tray and the system\'s notifications, from its page.',
    lede: 'A desktop app\'s page sets its window\'s menus, opens a menu where its user right-clicks, and puts the app\'s icon in the menu bar or the notification area, all through `@crossbind/extension-app/page`. Their clicks reach the page as events.',
    blocks: [
        { type: 'h2', id: 'menus', text: 'The window\'s menus' },
        {
            type: 'p',
            text: 'Set the menus with `menu.set`, the standard ones by their role, and listen for the clicks of your items as the event `menu`:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { events, menu } from '@crossbind/extension-app/page';

await menu.set([
    { label: 'File', items: [
        { label: 'Open…', id: 'open', accelerator: 'CmdOrCtrl+O' },
        { type: 'separator' },
        { role: 'quit' },
    ] },
    { role: 'editMenu' },
    { label: 'View', items: [{ label: 'Sidebar', id: 'sidebar', checked: true, accelerator: 'F9' }] },
    { role: 'windowMenu' },
]);
events.on('menu', ({ id, checked }) => {
    if (id === 'open') openFile();
    if (id === 'sidebar') sidebar.hidden = !checked;
});`,
        },
        {
            type: 'p',
            text: 'To change an item, set the menus again: each call replaces the last. On macOS they follow the app menu, which the app keeps; on Windows and Linux they are a bar in the window. Item shapes, roles, accelerators and what each platform shows: [Menus](/reference/js/app/#menus).',
        },

        { type: 'h2', id: 'context', text: 'A context menu' },
        {
            type: 'p',
            text: '`menu.popup` opens a menu where its user right-clicks, at the event\'s point, and answers the id of the item clicked, or `null`. `preventDefault()` keeps the webview\'s own menu away:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `addEventListener('contextmenu', async (event) => {
    event.preventDefault();
    const id = await menu.popup([{ label: 'Rename', id: 'rename' }, { type: 'separator' }, { role: 'copy' }], { x: event.clientX, y: event.clientY });
    if (id === 'rename') rename();
});`,
        },
        { type: 'p', text: 'iOS and Android apps open no menu of this kind.' },

        { type: 'h2', id: 'dock', text: 'The Dock\'s menu' },
        {
            type: 'p',
            text: 'On macOS, `menu.setDock` puts items in the menu of the app\'s Dock icon, above the system\'s own. Their clicks are the event `menu` too:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: 'await menu.setDock([{ label: \'New window\', id: \'new-window\' }]);',
        },

        { type: 'h2', id: 'tray', text: 'Tray and notifications' },
        {
            type: 'p',
            text: '`tray.set` puts the app\'s icon in the macOS menu bar, the Windows notification area or a Linux desktop\'s status tray, with a tooltip and a menu, and `notification.show` shows the system\'s notifications. Their clicks are events as well:',
        },
        {
            type: 'code',
            file: 'src/main.js',
            code: `import { app, events, notification, tray } from '@crossbind/extension-app/page';

await tray.set({
    tooltip: 'Sync',
    menu: [
        { label: 'Sync now', id: 'sync' },
        { label: 'Paused', id: 'pause', checked: false },
        { type: 'separator' },
        { label: 'Quit', id: 'quit' },
    ],
});
events.on('menu', ({ id, checked }) => {
    if (id === 'sync') sync();
    if (id === 'pause') paused = checked;
    if (id === 'quit') app.quit();
});
events.on('tray', () => sync());

await notification.show({ title: 'Synced', body: '12 files are up to date.' });
events.on('notification', () => showReport());`,
        },
        {
            type: 'p',
            text: 'The tray\'s icon is the app\'s, from `app({ icon })`. Where its menu opens on each platform, and how macOS asks its user before the first notification: [Tray and notifications](/reference/js/app/#tray-and-notifications).',
        },
    ],
};
