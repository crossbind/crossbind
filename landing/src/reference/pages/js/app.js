export default {
    slug: 'js/app',
    title: '@crossbind/extension-app/page',
    description: 'The functions, events, menus, tray and notifications an app\'s page calls through crossbind/app.',
    lede: 'What an app\'s page imports from `@crossbind/extension-app/page`: the app\'s functions, its events and callbacks, its menus, its tray and notifications.',
    blocks: [
        { type: 'h2', id: 'the-app-s-functions', text: 'The app\'s functions' },
        {
            type: 'p',
            text: 'The page imports what the app\'s host and crossbind\'s own extensions do for it from `@crossbind/extension-app/page`, which an app\'s bundler plugin takes from `@crossbind/extension-app`; a TypeScript page reads its types with `/// <reference types="@crossbind/extension-app/app" />`. `without` leaves out those of the extensions an app does not want, as [The host\'s own extensions](/reference/extension-api/host/#the-host-s-own-extensions) says, and the functions of an extension an app adds, as the updater\'s, come from its package\'s `page`. The app\'s C++ reaches the app\'s folders and quitting through `<crossbind/app.h>`, which an app\'s own code finds as it builds, with `CROSSBIND_APP` defined, and an extension\'s functions by their names, with `<crossbind/extension.h>`\'s `invoke()`, where they reach any path ([Native functions and events](/guide/native-functions/#call) calls both). The host\'s functions:',
        },
        {
            type: 'ul',
            items: [
                '`dialog.open({ title, defaultPath, filters, directory, multiple })` (every platform): The paths of the files or folders its user picks, or `null`; on a phone copies of the files, and on iOS a folder where it is.',
                '`dialog.save({ title, defaultPath, defaultName, filters })` (desktop): The path its user chooses to save to, or `null`.',
                '`dialog.message({ message, detail, kind, buttons })` (every platform): The index of the button its user clicks; a page of an origin an extension serves of the role `project` calls it too ([Origins](/reference/extension-api/routes/#origins)), whose dialog is titled with the origin\'s label where a window shows a title, holds that page\'s window alone, as a sheet of it on macOS, and closes as the page goes. The app\'s own pages\' dialog holds the app, as a macOS app\'s panels do.',
                '`shell.openExternal(url)` (desktop, iOS): An http, https or mailto address in the default browser or mail app; a page of an origin an extension serves of the role `project` calls it too.',
                '`shell.openPath(path)` (desktop): A file in the app the system opens its kind with.',
                '`shell.revealInFolder(path)` (desktop): A file, selected, in the system\'s file manager, or on Linux without one its folder.',
                '`shell.trash(path)` (desktop): Moves a file or folder to the system\'s trash, and nothing where it has none.',
                '`app.paths()` (every platform): `{ data, cache, logs, resources, group }`, the app\'s own folders, made if missing, the read-only one of the files `app({ files })` lists, and an iOS app\'s App Group\'s, which the targets of its extensions\' share, or `\'\'`.',
                '`app.quit()` (desktop): Ends the app as closing its last window does, without asking the extensions that may keep a window open.',
                '`app.requestQuit()` (desktop): Asks the extensions, as its user\'s Quit does, then ends the app as `app.quit()` does, unless one keeps it running.',
                '`app.relaunch()` (desktop): Ends the app as `app.quit()` does, then opens it anew with no link.',
                '`app.launchUrls()` (every platform): The links of `app({ urlSchemes })` that opened the app and have not reached the page yet; the page alone.',
                '`app.launchFiles()` (every platform): The files the system opened the app with that have not reached the page yet, as [Files](/reference/app/links/#files) tells; the page alone.',
                '`app.launchArgs()` (every platform): `{ args, cwd }`, the launch that started the app, as [One instance](/reference/app/links/#one-instance) tells, empty on a phone; the page alone.',
                '`menu.set(menus)` (desktop): Sets the menus of the page\'s window, whose clicks are the event `menu` its page hears; the page alone.',
                '`menu.popup(items, { x, y })` (desktop): Opens a menu at the page\'s point, as a right click\'s: the id of the item clicked, or `null`; the page alone.',
                '`menu.setDock(items)` (macOS): The menu of a macOS app\'s Dock icon, whose clicks are the event `menu`; macOS and the page alone.',
                '`tray.set({ tooltip, menu })` (desktop): The app\'s icon in the menu bar, notification area or status tray, whose clicks are the events `tray` and `menu`; the page alone.',
                '`tray.remove()` (desktop): Takes the tray\'s icon away; the page alone.',
                '`notification.show({ title, body })` (desktop): A notification of the system\'s, a click on which is the event `notification`; the page alone.',
                '`events.on(name, listener)` (every platform): Calls `listener` with each event of this name the app\'s C++ emits; returns what stops it.',
                '`events.held(name)` (every platform): The values of the events of this name the app\'s C++ held for the page, which came before it asked since it loaded; the page alone.',
                '`back.take(listener)` (Android): Takes Android\'s Back for the page, once the app holds it, with the function that lets go of it: each Back then calls the newest taker\'s `listener` with nothing, and does nothing else, the page\'s history and the app staying where they are, but one while the keyboard shows, which takes the keyboard down and calls no listener; once that taker lets go, the one before it hears the next, and a page that goes lets go of all it took. Elsewhere it resolves with a function that does nothing, and never calls `listener`; the page alone.',
            ],
        },
        { type: 'p', text: 'The extensions an app adds give their own, from their packages\' `page`:' },
        {
            type: 'ul',
            items: [
                '`app.setUserActivity({ type, userInfo, webpageUrl })` (macOS, iOS), from `@crossbind/extension-activities/page`: Makes a user activity of `activities({ types })` the app\'s current one, which its user\'s other devices continue, as [User activities](/reference/app/links/#user-activities) tells, or none with `null`; iOS, macOS and the page alone.',
                '`updater.check()` (every platform), from `@crossbind/extension-updater/page`: `{ version }`, the newer version `updater()`\'s `url` or `pageUrl` offers, or `null`.',
                '`updater.install({ restart })` (every platform), from `@crossbind/extension-updater/page`: Installs that version once its signature holds, in place of the desktop app, which quits and opens the new one, or of its page, as [Updates](/reference/app/updates/) tells.',
                '`updater.ready()` (every platform), from `@crossbind/extension-updater/page`: Says that the page works, which keeps an [update of the page](/reference/app/updates/#page-updates).',
            ],
        },
        {
            type: 'p',
            text: 'In the page each returns a promise once `initNative()` has run, as what it loads carries the calls to the host, but `events.on`, which returns at once what stops it and throws where it cannot listen. A function a platform has not got rejects, saying so, and in a web or Node.js build every one fails. `app.relaunch()` opens the app anew as a fresh launch: on macOS and Linux once it has ended, on Windows as it ends, where an app `instance({ single })` keeps to one instance hands the new one its place once it has. A Linux app opens with the command that started it. A development session refuses it, as its dev server opened the app. A filter\'s extensions go with or without their dot, `"*"` for any file, paths are absolute, and an option the page misspells fails before the host sees it. The dialogs are modal: to the app on macOS, to its window elsewhere; one shows at a time, and another rejects while it does, but one asked while a message dialog whose call was cancelled is still closing waits for it, then shows.',
        },
        {
            type: 'p',
            text: 'A message dialog shows `message`, `detail` in smaller text under it, and one to three `buttons`, or OK without them, and answers the index of the button its user clicks, as [Native functions and events](/guide/native-functions/#call) shows.',
        },
        {
            type: 'p',
            text: 'Return clicks the first button, the default. Escape, closing the dialog, Android\'s Back and a tap outside it give the last, which iOS and Android place where their apps put Cancel: the choice that changes nothing goes last. macOS takes Escape for two buttons or more. Windows shows the buttons in their order, the other platforms as their own dialogs place them, and Android shows the message and the detail as one text. `kind` is `info`, the default, `warning` or `error`: Windows shows its icon for each, and macOS a caution sign for `error`; Linux, iOS and Android show none.',
        },
        {
            type: 'p',
            text: 'The page\'s shell functions reach the app\'s folders and what a dialog picked during this run alone:',
        },
        {
            type: 'ul',
            items: [
                '`shell.openPath` opens files only where `shell({ openPath })` in `crossbind.config.js` lets it, and nowhere without it: in `data`, `cache` or `logs`, the app\'s folders, and in `picked`, what a dialog picked during this run, a picked folder with what is in it. Opening a program runs it, and a script that found its way into the page could name any path: list no folder the module writes a file to that the page names or fills.',
                '`shell.revealInFolder` shows the app\'s folders and what a dialog picked during this run.',
                '`shell.trash` moves what is in the app\'s folders, but none of the folders themselves, and what a dialog picked during this run.',
            ],
        },
        {
            type: 'p',
            text: 'Each checks a path both as it is written and where the links of the folders above it lead. A path the page names holds no `.` or `..`, as the system follows a link before a `..`, which then leads elsewhere than the path reads. Where the system has no trash, as on a network share, the file stays and the call rejects: Windows would delete it for good, and crossbind stops it. The app\'s C++ reaches any path, calling these functions by their names with `invoke()` once the app\'s extensions have all started.',
        },
        {
            type: 'p',
            text: 'On the desktop the folders take the name of `app({ id })`: under `~/Library` on macOS, under `$XDG_DATA_HOME`, `$XDG_CACHE_HOME` and `$XDG_STATE_HOME` on Linux, and under `%APPDATA%` and `%LOCALAPPDATA%` on Windows. An iOS app\'s are its own `Library/Application Support`, `Library/Caches` and `Library/Logs`, and an Android app\'s its `files`, `cache` and `files/logs`. `resources` is the folder of the files `app({ files })` in `crossbind.config.js` lists, each in the place it had in the project, read-only, among the app\'s own files: `Contents/Resources/files` of a macOS bundle, the iOS bundle\'s, `resources/files` beside a Linux or Windows app\'s executable, and on Android a copy on disk the app makes as it first starts after each install. A Windows page\'s own storage and cache, WebView2\'s profile, are in `%LOCALAPPDATA%\\<app({ id })>\\WebView2`; those of an app an earlier crossbind built, under `%APPDATA%\\<name>.exe`, move there when it first opens, or stay in use where they are when they cannot move, as from a roaming folder on another drive.',
        },

        { type: 'h2', id: 'language', text: 'Language' },
        { type: 'p', text: 'An app of `app({ languages })` has its language on every platform ([App languages](/guide/app-languages/)); without that setting both calls reject, naming it. Each answers the same object:' },
        {
            type: 'ul',
            items: [
                '`language.read()`: `{ current, chosen, languages }`: the language to show, the one its user chose for this app or `null`, and those of `app({ languages })`.',
                '`language.choose(code)`: Keeps one of `languages` for this app, or with `null` follows the system again.',
            ],
        },
        { type: 'p', text: '`current` is the user\'s choice, else the first of the system\'s preferred languages the app has, a language\'s other region included, as `pt-BR` for a system in European Portuguese, else the app\'s default. Traditional and Simplified Chinese never stand for each other.' },
        { type: 'p', text: 'The choice is kept in the system\'s own setting for the app: System Settings on macOS, Settings on iOS and Android 13 or later. Changed there while the app runs, the next `language.read()` answers it. On Android 12 the app keeps it, and on Windows and Linux it is in the page\'s `localStorage`.' },

        { type: 'h2', id: 'events-and-callbacks', text: 'Events and callbacks' },
        {
            type: 'p',
            text: 'A function the page passes to the module, as a progress callback, runs in the page when native code calls it ([Native functions and events](/guide/native-functions/#callbacks)), and the call reaches the page later: native code goes on at once and gets `undefined` for an answer, so pass a function where native code calls one whose answer it does not use, such as an `emscripten::val`, a Rust `JsFunction` or a `void` callback. Native code calls it on the module\'s thread, as any JavaScript value; another thread emits an event instead. The calls run in the order native code made them, perhaps after the call that passed the function returns, and an error one throws reaches the page as an uncaught one. Their arguments arrive as results do, numbers, strings and arrays as copies; a pointer, such as the one a C callback gets for its buffer, may point at nothing by the time the page reads it. Native code may keep the function and call it again, and the page lets go of it once native code has.',
        },
        {
            type: 'p',
            text: 'An event the app\'s C++ emits with `emitEvent` reaches every page\'s listeners of its name, with the value its JSON text holds ([Native functions and events](/guide/native-functions/#events)). `emitEvent` waits for nothing, so any thread may call it, and events of the module\'s thread keep their order among the calls of the page\'s functions. A page gets the events of a name emitted once its `events.on` of the name has reached the host: a call of the module it makes after it comes later. Text that is no JSON reaches no page, and the app\'s output says why. Both travel with the page\'s other messages, on every platform an app runs on.',
        },
        {
            type: 'p',
            text: 'An event a page must not miss, as what came before it listened, the app\'s C++ holds with `holdEvent`: the host keeps each until a page asks for the events of its name with `events.held()` since it loaded, then pushes the later ones to the page in front that asked, of the window its user used last, while it listens. Each reaches one page once, and one a reload cut off waits for the next ask; the host keeps 1,000 of a name at most. `events.held()` is no queue to poll: once a page has asked, the later events go to its listeners of the name, so listening first, then asking, misses none. One held before the module starts, as from an extension\'s entry, reaches no page. [Native functions and events](/guide/native-functions/#held) holds one and asks for it.',
        },
        {
            type: 'p',
            text: 'With several windows, each of the host\'s events reaches the pages as what it tells says: a click of a window\'s menus reaches the page that window shows; a click of the tray or of the Dock\'s menu, a notification\'s tap, `second-instance` and the held `open-url`, `open-files`, `user-activity` and `shortcut-item` reach the page in front that listens, so that one page acts on each once; `drop` reaches the page the files were dropped on; and the rest reach every page that listens. `emitEvent` reaches every page that listens, as an extension\'s `emit()` does, which reaches one page as well, and `emitEventToFront` the page in front.',
        },
        {
            type: 'p',
            text: 'A desktop page hears of the system going to sleep as the event `suspend`, and of its waking as `resume`, both without a value, through the host\'s `power` extension: macOS tells the app through NSWorkspace, Linux through logind on the system bus, and Windows through its window. The system sleeps without waiting for the page, which may not run before it does; a Windows machine with Modern Standby may tell neither, and a Linux system without logind none.',
        },
        { type: 'code', file: 'JavaScript', code: 'events.on(\'resume\', () => reconnect());' },
        {
            type: 'p',
            text: 'The page hears of the app becoming the active one, as its user switches to it or a phone brings it to the foreground, as the event `active`, and of another app taking its place, or a phone\'s being interrupted, by a call, a system alert or another app\'s picker, or going to the background, as `inactive`, both without a value. A Linux app is active while one of its windows has the focus, which a dialog of its own takes as well. An extension hears the same through `onActive`, as [The native side](/reference/extension-api/native/) tells.',
        },
        {
            type: 'p',
            text: 'A desktop page hears of the files its user drops on it as the event `drop`, of `{ paths, x, y }`: their absolute paths, which the page may then reach through `shell`\'s functions, as what its user picked, and the point they were dropped at, in CSS pixels from its top left. The page\'s own `drop` event goes on, with its `File`s. The host\'s extension `page-drops` tells it, whose role an extension may take ([Drops](/reference/extension-api/page/#drops)).',
        },
        { type: 'code', file: 'JavaScript', code: 'events.on(\'drop\', ({ paths }) => open(paths[0]));' },

        { type: 'h2', id: 'menus', text: 'Menus' },
        {
            type: 'p',
            text: 'The page sets its window\'s menus while it runs, and hears of their clicks as the event `menu`, as [Menus and tray](/guide/menus-and-tray/#menus) shows.',
        },
        {
            type: 'p',
            text: 'A menu is `{ label, items }`, or a standard one by its role, `editMenu` or `windowMenu`, which a label may rename. An item is one of:',
        },
        {
            type: 'ul',
            items: [
                '`{ label, id, accelerator, enabled, checked }`;',
                'a submenu, `{ label, items }`;',
                '`{ type: \'separator\' }`;',
                'a standard menu;',
                'a standard item by its role, which a label may rename: `undo`, `redo`, `cut`, `copy`, `paste` and `selectAll`, which keep the platform\'s keys, and `minimize`, `close` and `quit`, whose accelerator the page may change.',
            ],
        },
        {
            type: 'p',
            text: 'A click of an item with an id is the event `menu` of `{ id }`, or of `{ id, checked }` for an item with `checked`, which the click turns over first, and reaches the page of the window whose menus they are. A standard item does what its role says, and the page hears nothing of it: `close` closes its window as its user does, which an extension may keep open, and `quit` asks to end the app as `app.requestQuit()` does, which an extension may refuse.',
        },
        {
            type: 'p',
            text: 'An accelerator is a key with `CmdOrCtrl`, `Ctrl` or `Alt`, and maybe `Shift`, joined by `+`, as `CmdOrCtrl+Shift+O` is, or one of `F1` to `F12`, alone or with any of them. The key is a capital letter, a digit, a function key or one of `Enter`, `Escape`, `Tab`, `Space`, `Backspace`, `Delete`, `Up`, `Down`, `Left`, `Right`, `Home`, `End`, `PageUp`, `PageDown`, `Plus`, `Minus`, `Comma` and `Period`. `CmdOrCtrl` is ⌘ on macOS and Ctrl elsewhere. A menu the page gets wrong fails before the host sees it, naming the item.',
        },
        {
            type: 'p',
            text: 'Each call replaces the menus the window\'s page set last, so the page changes an item by setting them all again, and a reload keeps them.',
        },
        {
            type: 'ul',
            items: [
                'On macOS the menu bar shows the menus of the window in front after the app menu, which the app keeps with its ⌘H, ⌥⌘H and ⌘Q, in place of the Edit, View and Window menus it opens with, which a window whose page set none shows. ⌘C, ⌘V, ⌘Z and ⌘A reach the page only through `editMenu` or the editing items, and ⌘M and ⌘W through `windowMenu` or `minimize` and `close`.',
                'On Windows and Linux the menus are a bar in their window, above the page, which keeps its size, as the window grows by the bar\'s height unless it fills the screen. There `editMenu` and `windowMenu` are the standard items of that platform\'s apps, and a window whose page set none has no bar, as `menu.set([])` takes it away.',
                'iOS and Android apps have no menu bar, and `menu.set` rejects there.',
            ],
        },
        {
            type: 'p',
            text: 'The event `menu` is the menus\' and the [tray\'s](/reference/js/app/#tray-and-notifications) alone: the app\'s C++ sets neither, and the events it emits, on one of which the page may set them, go by other names.',
        },
        {
            type: 'p',
            text: 'A desktop page opens a menu of its own where its user right clicks, of the items a menu takes, and gets the id of the item clicked, or `null` when the menu closes without one, as [A context menu](/guide/menus-and-tray/#context) shows.',
        },
        {
            type: 'p',
            text: 'The point is the page\'s, in CSS pixels from its top left, as a `contextmenu` event\'s `clientX` and `clientY` are, and the menu opens there at the page\'s zoom. A standard item does what its role says, and the event `menu` hears nothing of a popup\'s clicks. `preventDefault()` keeps the webview\'s own menu away. iOS and Android apps open none, and `menu.popup` rejects there.',
        },
        {
            type: 'p',
            text: 'A macOS page sets the menu its Dock icon shows above the system\'s own items, of the tray\'s items, `{ label, id, enabled, checked }`, submenus and separators, whose clicks are the event `menu` as well, for the page in front that listens, as [The Dock\'s menu](/guide/menus-and-tray/#dock) shows.',
        },
        { type: 'p', text: 'An empty list takes it away, and another platform\'s `menu.setDock` rejects.' },

        { type: 'h2', id: 'tray-and-notifications', text: 'Tray and notifications' },
        {
            type: 'p',
            text: 'A desktop page puts the app\'s icon in the macOS menu bar, the Windows notification area or a Linux desktop\'s status tray, with a tooltip and a menu, and shows the system\'s notifications, as [Tray and notifications](/guide/menus-and-tray/#tray) shows.',
        },
        {
            type: 'p',
            text: 'The tray\'s menu takes the items of `menu.set` but for roles and accelerators: `{ label, id, enabled, checked }`, a submenu `{ label, items }` and `{ type: \'separator\' }`. A click of an item with an id is the event `menu`, as one in the menus is, and turns an item with `checked` over first; it and the event `tray` reach the page in front that listens, of the window its user used last.',
        },
        {
            type: 'ul',
            items: [
                'The icon is the app\'s, from `app({ icon })`, or the system\'s for an app without one.',
                'The menu opens on a click on macOS, on a right click on Windows, and on Linux on the click its desktop opens menus on. A left or right click that opens none, as a left click does on Windows, is the event `tray`.',
                '`tray.set` again changes the tooltip and the menu of the same icon, `tray.remove()` takes the icon away, and the app takes it along as it quits.',
                'A Linux tray is a StatusNotifierItem, which the trays of KDE, Xfce, LXQt and others show, and GNOME\'s with its AppIndicator extension, which Ubuntu\'s comes with; on a desktop without one `tray.set` rejects, saying so.',
            ],
        },
        {
            type: 'p',
            text: '`notification.show` answers once the system has taken the notification, and a click on it while the app runs is the event `notification`, without a value, for the page in front that listens. macOS asks the app\'s user first, and the call rejects when they refuse, as it does in an executable run outside its bundle. On Windows it is a balloon of the tray\'s icon, which Windows 10 and later show as one of their notifications: without the page\'s tray, or after `tray.remove()`, an icon of the app\'s shows in the notification area until the notification goes, and its clicks tell the page nothing. A Linux app gives it to the desktop\'s notification server, with the body escaped for one that reads markup in it. iOS and Android apps have neither a tray nor these notifications yet, and both calls reject there.',
        },
        {
            type: 'p',
            text: 'On iOS and macOS the host owns the system\'s notification center, whose notifications, pushes among them, reach the app\'s extensions, as [Notifications and push](/reference/extension-api/links/#notifications-and-push) tells: one that comes while the app is in front shows as a banner, in the list and with its sound, unless an extension shows it otherwise.',
        },
    ],
};
