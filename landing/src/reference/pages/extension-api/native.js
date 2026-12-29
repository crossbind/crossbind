export default {
    slug: 'extension-api/native',
    title: 'The native side',
    description: 'An app extension\'s native code: its functions, its lifecycle and what the host gives it.',
    lede: 'The native code of an app extension: the functions the page calls, what it does as the app launches and quits, and what the host gives it.',
    blocks: [
        {
            type: 'p',
            text: 'One of the sources defines the entry, which adds what the extension does and starts nothing: it runs on the main thread as the app starts, before the app\'s module, in every launch, one that another instance then takes as well. What the extension starts as the app runs, it starts in `onStart`, once the launch is the app\'s. The registry lives as long as the entry runs, so a function keeps a copy of what it needs of it, as of `registry.options()`. An entry that throws stops the app, saying why and naming the extension:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `#include "crossbind/extension.h"

#include <stdexcept>

void crossbind_extension_clipboard(crossbind::Registry &registry) {
    registry.function("clipboard.writeText", [](crossbind::Call call) {
        const crossbind::Value &text = call.options()["text"];
        if (!text.isString()) throw std::invalid_argument("crossbind: clipboard.writeText takes a string");
#if defined(__ANDROID__)
        // Android's clipboard is its Java's.
        crossbind::android::callJava("clipboard", "writeText", call);
#else
        crossbind::onMainThread([call, text = text.asString()] {
            // The platform's clipboard takes the text here.
            call.resolve();
        });
#endif
    });
}`,
        },
        { type: 'p', text: '`<crossbind/extension.h>` gives the native code all it uses of the host:' },
        {
            type: 'entries',
            items: [
                {
                    name: '`Value`',
                    text: 'A JSON value, or bytes, which never changes, so any thread may hold a copy: `isString()`, `asString()`, `asString(fallback)` and the rest; `value["key"]`, null for a member it lacks; `json()`. Its bytes, a `Value::Bytes`, a `std::vector<std::uint8_t>`, are what a typed array, a `DataView` or an `ArrayBuffer` of the page\'s holds, and reach the page as a `Uint8Array`: `isBytes()`, `asBytes()`, and `json()` throws on them.',
                },
                {
                    name: '`Call`',
                    text: 'A call of the page\'s: its `name()`, `options()` and `page()`. Its function answers it once, from any thread, with `resolve(value)` or `reject(message)`; a call that every copy lets go of unanswered fails, saying it gave no answer. `isFromPage()` is false for the calls of the app\'s native code, through `invoke()`, which reaches more than the page may. Before its answer, `send(value)` from any thread sends the page a message, which the `onMessage` the page passed gets, in the order they were sent, all of them before `invoke()` resolves; one after the answer goes nowhere, as does each of a call whose page passed no `onMessage`, or of one the app\'s native code made. `onCancel(fn)` runs `fn` once, on the module\'s thread, as the page cancels the call through its signal, or another page replaces it, as a reload does: the call answers nothing from then on. Each `fn` given runs, in the order given, and an answered call lets go of them.',
                },
                {
                    name: '`Page`, `Window`',
                    text: 'A page of the app\'s, from its start, as `onPage` tells, until the next replaces it: its `id()` within the run, never 0, the `windowId()` of the window it is in, and its `role()`: `"app"` for a page of the app\'s own origins, the role of an origin an extension serves for a page of it, and `""` for a page of any other origin; a call of the app\'s own code is of none, 0 for both and the role `""`, and an Android page of no window an extension reaches, 0. Its `label()` is what its dialogs are titled with: the label of the origin an extension serves, for a page of one that has one, and the app\'s name for any other. A window of the app\'s, for the main thread while it is open: its `id()` within the run, from 1, the platform\'s `native()` window, as `appWindow()` gives the oldest one\'s, its `webView()`, as `appWebView()` does, and from any thread the `page()` it shows now, which a reload replaces, of id 0 once it closed.',
                },
                {
                    name: '`Registry::function(name, fn)`',
                    text: 'Adds a function the page calls by that name, which starts with the extension\'s own and a dot, or with a role\'s it takes, as `tray.` for one that takes `tray`. The page\'s calls run it on the module\'s thread, which it must not hold up: it answers there, or hands the call on. A call of the app\'s native code runs it on the caller\'s thread, so it may run on several at once. What it throws fails the call. Pages of the role `app` alone call it; `Registry::function(name, roles, fn)` names the roles whose pages call it, as `{"app", "project"}`, and the host refuses a page of another role before the function runs, saying which roles call it. The app\'s own code calls either.',
                },
                {
                    name: '`Registry::route(fn)`',
                    text: 'Answers the page\'s requests for the extension\'s URLs, as [Routes](/reference/extension-api/routes/#routes) tells.',
                },
                {
                    name: '`Registry::options()`',
                    text: 'The extension\'s `options`, a `Value`: null without any.',
                },
                {
                    name: '`Registry::events()`',
                    text: 'What the extension sends the pages as its events, from any thread, each named after the extension, as an event `changed` of `clipboard`\'s reaches the pages\' listeners of `clipboard.changed`: `emit(name, value)` reaches every page of the role `app` that listens to the name, and `emit(name, value, page)` that page alone, whatever its role; `emitToFront(name, value)` reaches the page of the role `app` in front that listens, of the window its user used last, for what one page is to act on once, as a click; and `hold(name, value)` keeps each until a page of the role `app` asks with `events.held()`, as what came before it listened, then hands it to the page in front that asked. A value with bytes throws.',
                },
                {
                    name: '`Registry::onLaunch(fn)`',
                    text: 'Takes a desktop app\'s launches, as one extension alone does: `fn` gets the `Launch` of this process, its `args`, `cwd` and the `token` that lets a Linux window take the front, on the main thread before the module starts, and hands the app later ones with `launchedAgain()`. `false` ends the launch with exit status 0; what `fn` throws ends it with status 1 and says why, in a message box as well when the app\'s user opened it. iOS and Android keep an app to one instance themselves and never call it.',
                },
                {
                    name: '`Registry::onStart(fn)`',
                    text: 'Runs `fn` once on the main thread as the app starts, once every extension\'s entry ran and the launch is the app\'s, before its module starts and its first window opens: where the extension starts what it does as the app runs, and holds what the page is to hear of first, which the page gets once it asks. A launch that `onLaunch` ends never calls it, and Android\'s UI thread runs it as the activity first starts. What `fn` throws stops the app, as an entry\'s does, once every extension\'s `onQuit` ran.',
                },
                {
                    name: '`Registry::onWindow(fn)`, `onWindowClosed(fn)`',
                    text: 'Run `fn` on the main thread with the `Window` as each window of the app\'s opens, before its page loads, as the host\'s `power` starts hearing of the system\'s sleep from the first, and as it closes, while it is there. A desktop app opens its first window as it starts and another for each `windows.open()` of a page\'s, which close as their user closes them, and all as the app quits, before `onQuit`; an iOS app opens one for each scene that connects, which closes as its scene disconnects; an Android app has none an extension reaches and calls neither. An app that fails runs `onQuit` alone.',
                },
                {
                    name: '`Registry::files()`',
                    text: 'The folder of the files the extension carries, as `app:part.files` and its platform\'s `files` list them, each in the place it had in the extension\'s folder: read-only, within the app, a copy on disk on Android.',
                },
                {
                    name: '`Registry::onPage(fn)`',
                    text: 'Runs `fn` on the module\'s thread with the `Page` as each page of the app\'s starts, the first one and each that replaces the page before it, as a reload does: once the calls of the page before have reached their functions, before the new page\'s do. It is where the extension lets go of what it kept for the page before, whose calls get no answer from then on. A load may start more than one page, each of an id of its own.',
                },
                {
                    name: '`Registry::onClose(fn)`',
                    text: 'Asks `fn` on the main thread with the `Window` as a window of the app\'s closes on the desktop, as its user closes it, the page\'s `windows.close()` does, or on Windows and Linux another program, as `taskkill` without `/F` does: `false` keeps the window open, as an app that stays in its tray, which hides the window itself, and asks no other extension. The app quits as its last window closes. A window that closes with its parent goes without asking, as do all as `app.quit()` closes them; the menu\'s `quit` item and the system\'s own quit, as from the macOS Dock, ask `onQuitRequest` instead. A phone\'s app has no window its user closes, and iOS closes an iPad\'s without asking `fn`.',
                },
                {
                    name: '`Registry::onActive(fn)`',
                    text: 'Runs `fn` on the main thread with whether the app is before its user, once its first window has opened, and again as that changes: `true` as it becomes the active app on the desktop or comes to a phone\'s foreground, `false` as another app takes its place, or a phone\'s is interrupted, by a call, a system alert or another app\'s picker, or goes to the background. A Linux app is active while one of its windows has the focus, which a dialog of its own takes as well. The pages hear each change as the events `active` and `inactive`. `fn` returns at once: a modal loop in it lets the next change through first.',
                },
                {
                    name: '`Registry::onQuitRequest(fn)`',
                    text: 'Asks `fn` on the main thread as the app\'s user or its system asks the app to quit, other than by closing its window: macOS\'s Quit, as ⌘Q, the Dock\'s and logging out do, the end of a Windows session, but for the Restart Manager\'s, which closes the app to service the system, and the menu\'s `quit` item and `app.requestQuit()`, which `<crossbind/app.h>`\'s `requestQuit()` asks from native code. `false` keeps the app running, and asks no other extension. `fn` answers at once: one that asks its user returns `false`, asks, and on their answer quits with `quit()`, as `requestQuit()` would ask it again. `app.quit()`, a relaunch and an update quit without asking, and Linux\'s and a phone\'s system ask nothing.',
                },
                {
                    name: '`Registry::onReopen(fn)`',
                    text: 'Runs `fn` on the main thread as the app\'s user opens the app that runs again, on macOS: a click of its Dock icon, or `open` with no file or link. The host shows the app\'s windows first, as those an app in its tray hid, the one in front last.',
                },
                {
                    name: '`Registry::onQuit(fn)`',
                    text: 'Runs `fn` once as the app quits or fails, before its module stops: on the main thread as it quits, on the thread that fails it as it fails; never in a launch that `onLaunch` ends, nor in one whose extensions\' entries fail. A phone\'s system may end an app without either.',
                },
                {
                    name: '`Registry::onOpenUrl(fn)`',
                    text: 'Gets each link of the extension\'s `app:part.urlSchemes`, and on iOS and Android of its `app:part.links`, as an `OpenUrl` of its `url`, wherever the system hands it over: in a launch\'s arguments, as macOS\'s Apple Event, to the iOS scene or in the Android intent. The page hears of none of these links. A link is whatever the system hands the app, so `fn` takes it as it would any address from outside. An extension that declares schemes or links calls it, and one that calls it declares them, but for the holder of `links`, which gets the app\'s own.',
                },
                {
                    name: '`Registry::onOpenFiles(fn)`',
                    text: 'Gets the files of the extension\'s `app:part.fileTypes` the system opens the app with at once, as an `OpenFiles` of their absolute `paths` and the `mimeTypes` they came with, an Android file\'s and `""` elsewhere, wherever it hands them over: in a desktop launch\'s arguments, as [Files](/reference/app/links/#files) tells, as macOS\'s Apple Event, to the iOS scene, a document where it is, which the app may read and write as long as it runs, or in the Android intent, one file an opening, a copy in the app\'s cache of a `content:` address, which goes to the owner of the MIME type it came with before the owner of its name\'s extension. The page hears of none of these files. An extension that declares file types calls it, and one that calls it declares them, but for the holder of `files`, which gets the app\'s own and those no extension\'s type takes.',
                },
                {
                    name: '`Registry::onUserActivity(fn)`',
                    text: 'Gets each user activity of the extension\'s `app:part.activityTypes` the system continues an iOS or macOS app with, as Handoff from another of its user\'s devices hands it over, the launch\'s own among them: a `UserActivity` of its `type`, its `userInfo`, a property list\'s values as JSON values and bytes, a date as its ISO 8601 text, a URL and a UUID as theirs and a set as an array, and its `webpageUrl`, empty without one. `fn` returns whether it took it, as macOS tells its user of one it could not continue. A web page\'s, a site\'s link, goes to `onOpenUrl`. The page hears of none of these activities. An extension that declares types calls it on Apple\'s platforms, and one that calls it declares them, but for the holder of `activities`; another platform continues none.',
                },
                {
                    name: '`Registry::onShortcutItem(fn)`',
                    text: 'Gets each tap of a quick action of the extension\'s `app:part.shortcutItems` on an iOS or Android app\'s icon, the launch\'s own among them, as a `ShortcutItem` of its `type`: `fn` returns whether it took it, which iOS hears. The page hears of none of these taps. An extension that declares quick actions calls it on the phones, and one that calls it declares them, but for the holder of `shortcuts`; a desktop has none.',
                },
                {
                    name: '`Registry::onNotification(fn)`',
                    text: 'Gets each notification of an iOS or macOS app\'s, its own and pushes alike, as the system shows one while the app is in front and as its user answers one, the tap that launched the app among them: every extension\'s `fn` hears of each, in the extensions\' order, as [Notifications and push](/reference/extension-api/links/#notifications-and-push) tells. Another platform calls it with none.',
                },
                {
                    name: '`Registry::onPushToken(fn)`, `onPushTokenFailure(fn)`, `onPushMessage(fn)`',
                    text: 'Get the app\'s push token on iOS and macOS, a `PushToken`, once `registerForPush()` asked for it, or a `PushTokenFailure` of why the system gave none, and each silent push the app gets: every extension\'s `fn` hears of each, as [Notifications and push](/reference/extension-api/links/#notifications-and-push) tells. Another platform calls none of them.',
                },
                {
                    name: '`Registry::onPageDialog(fn)`, `onPagePermission(fn)`, `onFileInput(fn)`',
                    text: 'Take the page\'s dialogs, what it asks to use and its file inputs, as the holder of `page-dialogs`, `page-permissions` or `page-files` alone does: see [The page\'s requests](/reference/extension-api/page/#the-page-s-requests). Not on Android, where its Java takes them.',
                },
                {
                    name: '`Registry::onNavigation(fn)`, `onHttpAuthentication(fn)`, `onCertificateError(fn)`',
                    text: 'Take the page\'s navigations beyond the app\'s origins, as the holder of `page-navigation` alone does, and the HTTP authentications and certificate errors of its requests, as the holder of `page-authentication` alone does, on every platform: see [Navigation](/reference/extension-api/page/#navigation).',
                },
                {
                    name: '`Registry::onDownload(fn)`',
                    text: 'Takes the page\'s downloads, as the holder of `page-downloads` alone does, on every platform: see [Downloads](/reference/extension-api/page/#downloads).',
                },
                {
                    name: '`Registry::onDrop(fn)`',
                    text: 'Takes the files the app\'s user drops on the page, on the desktop, as the holder of `page-drops` alone does: see [Drops](/reference/extension-api/page/#drops).',
                },
                {
                    name: '`launchedAgain(launch)`',
                    text: 'On the desktop, hands the app a later launch that the extension\'s `onLaunch` took from another process, from any thread: on the main thread, in the order of the launches, the window in front comes to the front, the page in front that listens hears of the launch as the event `second-instance`, its links reach the owners of their schemes, and in an app that opens files its files the owners of their types.',
                },
                {
                    name: '`launchArgs()`',
                    text: 'The `Launch` the app started with, from any thread: its `args` without the links of the app\'s schemes and, in an app that opens files, its files, which reach their owners, as the page\'s `app.launchArgs()` gives them. A phone\'s app starts with none.',
                },
                {
                    name: '`inBackground(call, work)`',
                    text: 'Runs `work` on a thread of its own, which answers the call with what `work` returns, or with what it throws.',
                },
                {
                    name: '`invoke(name, options, done)`',
                    text: 'Calls one of the app\'s functions by its name, as the page does, from any thread once the app\'s extensions have all started: the function runs on the caller\'s thread, and its call is no page\'s. `done` gets why the call failed, or its result, once, on the thread that answers: the caller\'s, before `invoke` returns, for a call that fails at once or that its function answers there. A call of `windows` names its window by `id`, as no page\'s window is its own.',
                },
                {
                    name: '`onMainThread(fn)`',
                    text: 'Runs `fn` on the app\'s main thread, where the platform\'s UI is called, after what waits there already, also when the caller is on it. A modal loop `fn` runs, as a dialog\'s, holds the next until `fn` returns, but on Linux, where that loop runs them. What `fn` throws goes to the app\'s output, and a call `fn` held fails as it lets go of it. One given as the app quits, as in `onQuit`, may never run. Not on Android.',
                },
                {
                    name: '`appWindow()`',
                    text: 'The oldest of the app\'s open windows, on the main thread: an `NSWindow` on macOS, a `UIWindow` on iOS, a `GtkWindow` on Linux and an `HWND` on Windows; null while it has none. Not on Android.',
                },
                {
                    name: '`appWebView()`',
                    text: 'That window\'s webview, on the main thread: a `WKWebView` on macOS and iOS, an `ICoreWebView2Controller` on Windows, and on Linux a `WebKitWebView` in a vertical `GtkBox`, which puts the widgets an extension adds to it with `gtk_container_add` above the page at their own height: the window holds the page to its limits, with their height added. Null while the app has none. Not on Android.',
                },
                {
                    name: '`windowOf(id)`, `openWindows()`',
                    text: 'The open `Window` of an id, as a `Page`\'s `windowId()` names it, or none for one that closed, and every open window, the oldest first, on the main thread: what a page\'s request is shown over, as the host\'s `page-dialogs` shows a dialog over the page\'s own window. Not on Android.',
                },
                {
                    name: '`askPagePermission(kinds, origin, done)`',
                    text: 'Asks the holder of `page-permissions`, as the webview does, whether the page of `origin` may use these kinds, of the table in [the page\'s requests](/reference/extension-api/page/#the-page-s-requests): for an extension that gives the page what its webview lacks, as the host\'s `page-location` gives a macOS page its location. The request\'s `page()` is of the origin\'s role and label, `app` for the app\'s own and a served origin\'s own two, as a page of it would be, and names no page and no window, `0` for both, as an origin may show in several; one of another origin is denied before the holder hears of it. From any thread; `done` gets the answer once, on the main thread, false without a holder and for its `useDefault()`. Not on Android.',
                },
                {
                    name: '`appName()`, `appId()`',
                    text: 'The app\'s name, as its window and dialogs show it, and its id, as `app({ id })` gives it: its bundle identifier on Apple\'s platforms, its application id on Android.',
                },
                {
                    name: '`nativePart()`',
                    text: 'The id of the app\'s native part, 16 hex digits. It changes with the native code, the extensions and their options, not with the page or the app\'s version, name and icon, so a page built beside one id fits every app with the same one. Empty in a development build.',
                },
                {
                    name: '`usePage(folder)`',
                    text: 'Shows the page in `folder`, an absolute path with an `index.html`, in place of the app\'s own, from any thread. Called in the extension\'s entry, it is the first page the app shows; called later, each window loads its page again from the new folder. An empty `folder` brings the app\'s own page back. Keep the files as they are while they are in use, and call it at each start: the app always starts with its own page otherwise. It changes nothing while a dev server serves the page.',
                },
                {
                    name: '`registerForPush()`',
                    text: 'On iOS and macOS, asks the system for the app\'s push token, from any thread: each extension\'s `onPushToken` gets it, or its `onPushTokenFailure` why the system gave none, as to an app without the `aps-environment` entitlement.',
                },
                {
                    name: '`addNotificationCategories(categories)`',
                    text: 'On iOS and macOS, adds an `NSSet` of `UNNotificationCategory` to the categories the app\'s notifications take, from any thread: the system\'s own call would replace every other extension\'s with them, while here one of an identifier another gave takes that one\'s place alone.',
                },
                {
                    name: '`allowPath(path)`',
                    text: 'Lets the page reach a file or folder through `@crossbind/extension-app/page`\'s shell functions from now on, as what its user picked: a picker\'s answer, for one.',
                },
                { name: '`allowedPaths()`', text: 'What `allowPath()` was given so far, as it was given.' },
                {
                    name: '`android::callJava(extension, function, options, done)`',
                    text: 'On Android, calls a function of the extension\'s Java on the UI thread with the app\'s host; `done` gets why it failed, or its result, once. What `done` throws goes to the system\'s log, and a call `done` held fails as it lets go of it. `callJava(extension, function, call)` hands the Java a page\'s call whole: its options, the Java\'s messages, which reach the page, the page\'s cancel, which reaches the Java, and its answer.',
                },
                {
                    name: '`<crossbind/app.h>`',
                    text: 'The app\'s folders and quitting, as its native code calls them, and the events it sends the pages by the host\'s names, which have no dot: `emitEvent()` to every page that listens, or to one by its id, `emitEventToFront()` to the page in front that listens, and `holdEvent()` for those a page takes once it asks, as an extension in the place of one of the host\'s sends the host\'s events.',
                },
            ],
        },
        { type: 'p', text: 'What an extension throws:' },
        {
            type: 'ul',
            items: [
                '**The entry**: Stops the app, saying why and naming the extension, as an app that cannot start does (see [The window](/reference/app/window/#the-window)).',
                '`onStart`: Stops the app as the entry does, once every extension\'s `onQuit` ran.',
                '**A function**: Fails its call.',
                '`onLaunch`: Ends the launch with exit status 1, saying why.',
                '`onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onReopen`, `onQuit`, `onOpenUrl`, `onOpenFiles`, `onNotification`, `onPushToken`, `onPushTokenFailure`, `onDrop`, a download\'s `onProgress` and `onFinish`, a task of `onMainThread`: Goes to the app\'s output, and the app goes on.',
                '`onUserActivity`, `onShortcutItem`: Goes to the app\'s output, and the activity or the tap is not taken: macOS tells its user it could not continue the user activity.',
                '`onPushMessage`: Goes to the app\'s output, and its answer is `noData()`.',
                '`onClose`: Goes to the app\'s output, and the window closes, unless another extension keeps it.',
                '`onQuitRequest`: Goes to the app\'s output, and the app quits, unless another extension keeps it running.',
                '**The owner of a request of the page\'s**: Cancels the request.',
                '**A route**: Answers 500, with what it threw.',
                '**An `onCancel`**: Goes to the app\'s output.',
            ],
        },
        {
            type: 'p',
            text: 'The host\'s own extensions start first, in the order of their names, then those `extensions` lists, in its order; each kind of hook runs in that order. Each hook of what the system hands the app (a launch, a link, a file, a user activity, a quick action\'s tap, a notification and a push) runs on the main thread, Android\'s UI thread there, one at a time, in the order the system hands them over: the next waits for each to return. A function and a route run where their calls and requests come from, as their rows say. An extension sends the page its events through `registry.events()`. On Windows it takes the messages it posts the app\'s window from `RegisterWindowMessageW`, as the host\'s `menu` does, so that they are no other extension\'s.',
        },
        {
            type: 'p',
            text: 'A function checks every option the page gives, and a call it refuses rejects with why and what mends it, starting with `crossbind:`: it never does nothing. Only the app\'s own page reaches the functions, as the host admits no other origin, and a function that reaches beyond what the page could do itself, as one that opens files, takes the app\'s opt-in: the options of the extension\'s function in `crossbind.config.js`, which build its native code in only then.',
        },
    ],
};
