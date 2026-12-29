export default {
    slug: 'extension-api/host',
    title: 'The host\'s own extensions and the page side',
    description: 'The extensions the app host brings, and an extension\'s JavaScript on the page.',
    lede: 'The extensions every app has through its host, and the JavaScript an extension gives the page.',
    blocks: [
        { type: 'h2', id: 'the-host-s-own-extensions', text: 'The host\'s own extensions' },
        {
            type: 'p',
            text: 'Each is a package of the repository\'s `extensions/`, `@crossbind/extension-<name>`, among the dependencies of `@crossbind/extension-app`, as crossbind\'s stores and installers are: an app has them by having the host, and crossbind finds them through it, as `pnpm` shows them to the host alone. The host\'s `package.json` is the one list of them, with its `js/app.js` and `app.d.ts`, which put together what each gives the page. Each says the rest of itself in its own `crossbind.extension.js`: `holds`, the roles it holds where they are more than its name; `reads`, the options of the app it reads, by their paths in `app({ … })`, where it reads any; and `app:part.options`, which takes them, or its call\'s, and leaves out of an app one that has nothing to do there. An app sets one\'s options by installing its package and listing it with them, as `crossbind add @crossbind/extension-shell` lists `shell()`, whose call then takes `{ openPath: [\'logs\'] }`: the one listed takes the place of the host\'s, saying nothing, as it is the same.',
        },
        {
            type: 'p',
            text: 'The page calls them through `@crossbind/extension-app/page`, whose functions serve any extension that holds their role. An app\'s bundler plugin takes it from the host: the functions in `@crossbind/core-app-page`, with what each package\'s `page.js` gives. A TypeScript page reads its types with `/// <reference types="@crossbind/extension-app/app" />`, as it reads `vite/client`\'s.',
        },
        {
            type: 'p',
            text: '`without` leaves out those it names, of every kind, with their commands, stores and installers:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.config.js
export default { without: ['menu', 'power'] };`,
        },
        {
            type: 'p',
            text: 'A page that calls one of their functions then hears that the app has no such function. One whose option the app\'s config sets to something stops the build, as `without: [\'links\']` with `app({ urlSchemes })`, as nothing would honor it. An extension may still take a role of one it leaves out.',
        },
        {
            type: 'p',
            text: 'Each of the host\'s own extensions holds roles, which an app\'s extension takes with `roles`: `menu` holds `menu`, `tray` and `notification`, `page-navigation` holds `page-navigation` and `page-authentication`, and each other one the role of its own name. The extension that takes a role takes its calls and hooks, and answers them as the host\'s does: by the same names, with the options the page\'s `@crossbind/extension-app/page` sends, and with the results [The app\'s functions](/reference/js/app/#the-app-s-functions) gives. The host\'s extension leaves it the functions of that role, whose names start with the role\'s and a dot, and the hooks of the page\'s requests the role takes, and goes on with its other roles; one left with none is not built in. An app\'s `acme-tray` takes `tray.set` and `tray.remove`, and the host\'s `menu` goes on with the menus and the notifications:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `// crossbind.extension.js
export default function acmeTray() {
    return { name: 'acme-tray', contract: 13, root: import.meta.dirname, gives: { 'app:part': { roles: ['tray'], sources: ['tray.cpp'] } } };
}`,
        },
        {
            type: 'p',
            text: 'Windows shows a notification as a balloon of a tray icon, so where an app\'s extension takes `tray` alone, the host\'s `notification.show()` shows an icon of the app\'s of its own beside that extension\'s until the notification goes; one that takes both shows them from its own. Two extensions that take one role stop the build, and one that takes several takes each, as `[\'page-navigation\', \'page-downloads\']`. An extension in a role\'s place gets its own options alone, as its call takes them or its `app:part.options` gives them, and the host\'s `app:part.options` does not run, so that the app\'s options the host\'s read, as `app({ urlSchemes })` is `links`\', are its own to read, and it reads the app\'s id with `appId()`.',
        },
        {
            type: 'p',
            text: 'An extension named as one of the host\'s own takes its place with the roles it held, saying so at each build, as a later crossbind may add one of a name an app has already. One named as a role that another of the host\'s holds, as `tray`, stops the build.',
        },
        {
            type: 'ul',
            items: [
                '`back`: `back.take` with none, on Android alone, for pages of the role `app`: the call stays open while the page holds Back, sends the page `\'taken\'` once its callback on the activity\'s `OnBackInvokedDispatcher` holds Back, over the host\'s own and the keyboard\'s and under an overlay\'s, and `\'back\'` at each Back it takes but one while the keyboard shows in the activity\'s window, which takes the keyboard down and sends nothing; it lets go of Back as the call is cancelled, as the page lets go of it or goes.',
                '`dialog`: `dialog.open`, `dialog.save` and `dialog.message`, with the page\'s options; `dialog.message` for pages of the role `project` as well, as [Origins](/reference/extension-api/routes/#origins) tells.',
                '`language`, in an app of `app({ languages })`: `language.read` with none and `language.choose` with `{ language }`, a code or null. Each answers `{ languages, preferred, chosen }`; on Windows and Linux `languages` alone, and the page keeps the choice.',
                '`shell`: `shell.openExternal` with `{ url }`; `shell.openPath`, `shell.revealInFolder` and `shell.trash` with `{ path }`, in the places `shell({ openPath })` names.',
                '`menu`, holding `menu`, `tray` and `notification`: `menu.set` with `{ menus }`, `menu.popup` with `{ items, x, y }`, which answers the id clicked or null, `menu.setDock` with `{ items }`, `tray.set` with the page\'s options, `tray.remove` with none, and `notification.show` with the page\'s options; it sends the page the events of [Menus](/reference/js/app/#menus) and [Tray and notifications](/reference/js/app/#tray-and-notifications).',
                '`power`: it sends the page the events `suspend` and `resume` of [Events and callbacks](/reference/js/app/#events-and-callbacks).',
                '`links`: `onOpenUrl`, for the links of `app({ urlSchemes })` and a phone\'s `app({ links })`; it sends the page the held event `open-url`, `{ url }`, as [Links](/reference/app/links/#links) tells.',
                '`files`: `onOpenFiles`, for the files of `app({ fileTypes })` and of a type no extension owns; it sends the page the held event `open-files`, `{ paths }`, as [Files](/reference/app/links/#files) tells.',
                '`instance`: `onLaunch` and `onQuit`, with `launchedAgain()`, and the single instance `instance({ single })` asks for.',
                '`page-dialogs`, `page-permissions`, `page-files`: The hooks of [the page\'s requests](/reference/extension-api/page/#the-page-s-requests).',
                '`page-navigation`, holding `page-navigation` and `page-authentication`: The hooks of [Navigation](/reference/extension-api/page/#navigation), with `pageNavigation({ load })` as its options.',
                '`page-downloads`: The hook of [Downloads](/reference/extension-api/page/#downloads).',
                '`page-drops`: The hook of [Drops](/reference/extension-api/page/#drops); it sends the page the event `drop`, `{ paths, x, y }`.',
                '`page-feel`: `onWindow`, or on Android `onCreate`, where it has the page behave as [How the page behaves](/reference/app/page/#how-the-page-behaves) tells.',
                '`page-location`: `onWindow`, where it gives a macOS page its `navigator.geolocation`, and `askPagePermission()`.',
            ],
        },
        {
            type: 'p',
            text: 'crossbind\'s `activities`, `shortcuts` and `updater` are no host\'s: an app that uses one adds its package, as `crossbind add @crossbind/extension-updater`, and lists it with its options.',
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`activities`',
                    text: '`activities.set` with `{ type, userInfo, webpageUrl }`, or `{}` for none, with `activities({ types })` as its options, and `onUserActivity`, for the user activities of those types; it sends the page the held event `user-activity`, `{ type, userInfo, webpageUrl }`, as [User activities](/reference/app/links/#user-activities) tells.',
                },
                {
                    name: '`shortcuts`',
                    text: '`onShortcutItem`, for the taps of the quick actions of `shortcuts({ items })`; it sends the page the held event `shortcut-item`, `{ type }`, as [Quick actions](/reference/app/links/#quick-actions) tells.',
                },
                {
                    name: '`updater`',
                    text: '`updater.check`, `updater.install` with `{ restart }` and `updater.ready`, for the updates `updater({ url, pageUrl, publicKey })` names; it sends the page the held event `updater.taken-back`, `{ version }`, as [Page updates](/reference/app/updates/#page-updates) tells.',
                },
            ],
        },

        { type: 'h2', id: 'the-page-side', text: 'The page side' },
        {
            type: 'p',
            text: '`invoke(name, options)` from `@crossbind/extension-app/page` calls one of the app\'s functions by its name, with options of JSON values and bytes, and resolves with its result or rejects with why it failed. An extension\'s package wraps its functions in its own, which check their arguments as the page gives them, and types them:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { invoke } from '@crossbind/extension-app/page';

export const writeText = async (text) => {
    if (typeof text !== 'string') throw new TypeError('crossbind: clipboard.writeText takes a string.');
    return invoke('clipboard.writeText', { text });
};`,
        },
        { type: 'p', text: 'A third argument takes the call\'s messages and cancels it:' },
        {
            type: 'code',
            file: 'JavaScript',
            code: `const controller = new AbortController();
cancel.onclick = () => controller.abort();
const file = await invoke('reader.read', { path }, {
    onMessage: ({ part, of }) => { bar.value = part / of; },
    signal: controller.signal,
});`,
        },
        {
            type: 'p',
            text: '`routeUrl(extension, path)` names a URL an extension\'s route serves, as `routeUrl(\'media\', \'/clips/intro.mp4\')`, with the path as a URL holds it: escaped where it must be, with a query of its own after a `?`, and without a part `.` or `..`, which the URL would resolve to another extension\'s or the page\'s own. It needs no `initNative()`.',
        },
        { type: 'h2', id: 'native-jobs', text: 'Native jobs' },
        { type: 'p', text: 'All three limits must be positive integers. The job limit includes queued work, running jobs and pending replies. The byte budget covers native inputs.' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `app({ jobs: {
    workers: 2,
    maxOutstanding: 4, // >= workers
    bufferBudgetBytes: 32 * 1024 * 1024,
} })`,
        },
        { type: 'p', text: 'A batch runs in order as one job. Cancellation stops further work. Completed changes remain. A worker may keep its slot until it returns.' },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import {
    runNative, runNativeBatch, snapshotNativeInput,
    createNativeJobQueue, openNativeBuffer,
} from '@crossbind/extension-app/page';

const bytes = new Uint8Array([0, 8, 9]);
const input = snapshotNativeInput(bytes);
const { signal } = new AbortController();
await runNative('reader.count', input, { signal }); // 2
await runNativeBatch('reader.count', [input, bytes], { signal }); // [2, 2]`,
        },
        { type: 'p', text: 'The page queue limits simultaneous calls, waiting calls and waiting bytes. Host limits still apply. Dispose of unused native buffers.' },
        {
            type: 'code',
            file: 'JavaScript',
            code: `const queue = createNativeJobQueue({
    concurrency: 2,
    maxPending: 4, // QUEUE_FULL
    maxPendingBytes: 1024 * 1024, // MEMORY_LIMIT
});
await queue.run('reader.count', input);
await queue.runBatch('reader.count', [bytes, input]);

const buffer = await openNativeBuffer('reader.count', bytes);
try {
    const copy = await buffer.copy();
    await buffer.move({ signal });
} finally {
    await buffer.dispose();
}`,
        },
        { type: 'p', text: '[Process bytes on a worker](/guide/writing-an-extension/#buffer-job)' },
    ],
};
