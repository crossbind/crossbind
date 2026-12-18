export default {
    slug: 'extension-api/page',
    title: 'The page\'s requests, navigation, downloads and drops',
    description: 'What an extension decides as the page asks for permissions, navigates, downloads and takes drops.',
    lede: 'What an app extension decides as the page asks for what it uses, navigates, downloads a file or takes a drop.',
    blocks: [
        { type: 'h2', id: 'the-page-s-requests', text: 'The page\'s requests' },
        {
            type: 'p',
            text: 'The page\'s `alert()`, `confirm()` and `prompt()`, what it asks to use, as the camera through `getUserMedia()`, and the files its user picks through a file input reach the holder of each one\'s role, `page-dialogs`, `page-permissions` or `page-files`: the host\'s own extension of that name, or the one `extensions` lists in its place. Its entry calls the hook once:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `// An app's acme-dialogs, whose crossbind.extension.js gives the role 'page-dialogs' and this source to each platform
// but Android, whose Java takes the dialogs: every dialog answers OK, and a prompt() with its text unchanged.
void crossbind_extension_acme_dialogs(crossbind::Registry &registry) {
    registry.onPageDialog([](const crossbind::PageDialog &dialog) { dialog.accept(dialog.defaultText()); });
}`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`PageDialog`',
                    text: '`kind()`, `alert`, `confirm` or `prompt`; its `message()` and a prompt\'s `defaultText()`. `accept(text)` is OK, with a prompt\'s text, and `cancel()` Cancel. `onCancel(fn)` runs `fn` once, on the module\'s thread, as the page goes before its answer: as the origin it is of ends, another page replaces it or its window closes. The dialog has answered as cancelled then, and `fn` closes what its holder shows of it, as no page waits for it any more; for one answered, `fn` never runs.',
                },
                {
                    name: '`PagePermission`',
                    text: '`kinds()`, what it asks for together, as `camera` and `microphone`; the `origin()` of the frame that asks, as `crossbind://app`, on Linux the page\'s, as WebKitGTK names no frame; and `isListed()`, whether `app({ permissions })` lists each of them, false for a kind that is no device. `allow()` or `deny()` answers it.',
                },
                {
                    name: '`FileInput`',
                    text: '`allowsMultiple()`, `allowsFolders()` and the types its `accept()` names, where the webview tells them: macOS\'s tells no types, and WebKitGTK no folders. `pick(paths)` answers with the files picked, and `cancel()` with none. `onCancel(fn)` runs `fn` as a dialog\'s does, as the page whose input it is goes before its answer: the input has answered as cancelled then, and `fn` closes its holder\'s picker, as nothing picked in it reaches a page any more.',
                },
            ],
        },
        {
            type: 'p',
            text: 'Each also gets the `page()` that asks, and `useDefault()`, which leaves the request to the webview where it takes one:',
        },
        {
            type: 'ul',
            items: [
                'WebKitGTK on Linux shows its own dialog and file picker where the owner calls it before its hook returns, and denies a permission;',
                'WebKit on Apple\'s platforms and WebView2 on Windows ask their user for a permission;',
                'anywhere else a dialog and a file input are cancelled.',
            ],
        },
        {
            type: 'p',
            text: '`fn` runs on the main thread, where it may show a modal dialog of the platform\'s, during which it may be asked again, and the request is answered once, from any thread, as the page waits. One that every copy lets go of unanswered, or whose `fn` throws, is cancelled: an alert closes, a confirm gives false and a prompt null, a permission is denied and a file input gets no files. A page of another origin, which `page-navigation` may load, gets no dialog and nothing it asks to use, as each would show under the app\'s name: the host cancels them before any extension hears of them. The kinds, each by the name crossbind gives it:',
        },
        {
            type: 'ul',
            items: [
                '`camera`, `microphone`, `location`: Every platform.',
                '`clipboard`: Linux and Windows, as a read on its user\'s gesture.',
                '`motion`: iOS.',
                '`screen`, `notifications`, `device-info`, `media-keys`, `pointer-lock`, `website-data`, `media-plugins`: Linux.',
                '`notifications`, `files`, `fonts`, `midi`, `window-management`, `downloads`, of several files at once: Windows.',
                '`media-keys`, `midi`: Android.',
                '`unknown`: Any request crossbind names none of, as a later webview\'s.',
            ],
        },
        { type: 'p', text: 'What each role hears on each platform:' },
        {
            type: 'table',
            head: ['Platform', '`page-dialogs`', '`page-permissions`', '`page-files`'],
            rows: [
                [
                    'macOS',
                    'Every dialog.',
                    'The camera, the microphone, and the location `page-location` gives the page, which asks about it once for each page.',
                    'Every file input.',
                ],
                [
                    'iOS',
                    'Every dialog.',
                    'The camera, the microphone, the location and the device\'s motion.',
                    'None: WKWebView shows its own picker.',
                ],
                ['Linux', 'Every dialog.', 'Every request of WebKitGTK\'s.', 'Every file input.'],
                [
                    'Windows',
                    'Every dialog.',
                    'Every request of WebView2\'s but autoplay and the sensors, which it gives as it would. A clipboard read without its user\'s gesture is denied first.',
                    'None: WebView2 shows its own picker.',
                ],
                [
                    'Android',
                    'Through the Java, from a frame of the app\'s origins alone.',
                    'Through the Java, from a frame of the app\'s origins alone.',
                    'Through the Java.',
                ],
            ],
        },
        {
            type: 'p',
            text: 'The host\'s own `page-dialogs` shows the system\'s dialog, titled with its page\'s `label()`, the app\'s name but for a page of an origin served with a label, and closes it as the page goes before its answer; `page-permissions` allows what `app({ permissions })` lists, which the system may then ask its user for, and a clipboard read, and denies the rest; and `page-files` shows macOS\'s open panel and Android\'s picker, and closes it as its page goes before its answer. Where the holder of the role has no native code, as one an app lists for macOS alone, the webview does as it would without crossbind:',
        },
        {
            type: 'ul',
            items: [
                'WKWebView answers a dialog at once, as an alert\'s OK and a confirm\'s and a prompt\'s Cancel, and asks its own question for a permission, but for a macOS page\'s location, which `page-location` then denies;',
                'WebKitGTK and WebView2 show their own dialogs; WebKitGTK denies a permission and WebView2 asks;',
                'an Android app\'s WebView shows its own dialogs and denies a permission.',
            ],
        },
        {
            type: 'p',
            text: 'A page\'s `beforeunload` asks nothing where `page-dialogs` takes the dialogs, as it never does on Apple\'s platforms and Android: the page leaves at once.',
        },
        {
            type: 'p',
            text: 'WKWebView gives a macOS page no location of its own. A macOS app whose `app({ permissions })` lists the location has the host\'s `page-location`, which answers the top frame\'s `navigator.geolocation` from CoreLocation, with that reason, once `page-permissions` allows the page the location: it asks through `askPagePermission()`, as an extension does that gives the page what its webview lacks. An extension that takes the role `page-location` takes its place.',
        },

        { type: 'h2', id: 'navigation', text: 'Navigation' },
        {
            type: 'p',
            text: 'The app\'s own origins, `crossbind://app` and during development the dev server\'s, load in any frame without asking, and a window the page asks for at one of them opens nowhere, as the app\'s windows open through `windows.open()`. Every other URL the page goes to, in its top frame, in one of its frames or in a window it asks for, reaches the holder of `page-navigation`: the host\'s own extension of that name, or the one `extensions` lists in its place. The HTTP authentications and certificate errors of the page\'s requests reach the holder of `page-authentication`, the host\'s `page-navigation` as well, unless an app\'s extension takes that role. Its entry calls the hooks once:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `// An app's acme-navigation, whose crossbind.extension.js gives the role 'page-navigation': its docs load in the app,
// and any other link its user follows opens in the browser.
void crossbind_extension_acme_navigation(crossbind::Registry &registry) {
    registry.onNavigation([](const crossbind::Navigation &navigation) {
        if (navigation.url().rfind("https://docs.example.com/", 0) == 0) return crossbind::NavigationAnswer::load;
        return navigation.isUserInitiated() ? crossbind::NavigationAnswer::openOutside : crossbind::NavigationAnswer::refuse;
    });
}`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`Navigation`',
                    text: 'Its `url()`; `isMainFrame()`, whether it loads the top frame, always on Linux, as WebKitGTK names no frame; `isUserInitiated()`, as a click on a link is; `isNewWindow()`, as `window.open()` and a link of `target="_blank"` ask for, never on Android, whose WebView loads those in the page\'s place itself; and the `page()` that navigates. `fn` returns its answer: `load` loads it in the app, a window\'s in the page\'s place, as the app opens no window of the page\'s; `openOutside` opens an http, https or mailto URL in the system\'s browser or mail app, and refuses any other; `refuse` and `useDefault` refuse it, as without an owner.',
                },
                {
                    name: '`HttpAuthentication`',
                    text: 'A server\'s ask for a name and password, as HTTP\'s Basic, Digest and NTLM authentication and a proxy\'s are: its `host()`, with its port as an origin names it, which Android\'s WebView leaves out; its `realm()`; `isProxy()`, whether a proxy asks, never on Windows and Android, whose webviews do not tell; and the `page()` whose request it is. `answer(user, password)`, `cancel()` or `useDefault()`, a cancel, answers it: a cancel goes on without them, so the page gets what the server answers to that.',
                },
                {
                    name: '`CertificateError`',
                    text: 'A request to a server whose certificate the system does not trust: its `url()`, on Apple\'s platforms its origin alone; its `host()`; its `reason()`, a sentence, the system\'s own on Apple\'s platforms; and its `page()`. `trust()` lets it go on, and the host\'s later requests with that certificate, as long as the app runs, and `refuse()` or `useDefault()` fails it. On macOS and iOS App Transport Security fails it all the same, but in an app whose Info.plist exempts its webviews: an extension that trusts certificates gives `plist: { NSAppTransportSecurity: { NSAllowsArbitraryLoadsInWebContent: true } }` on `macos` and `ios`, and a `trust()` in an app without it says so in the app\'s output. WebKitGTK asks of a top frame\'s alone: a frame\'s fails without asking, but with a certificate `trust()` took before. Android\'s WebView refuses each without asking, as Android asks of an app.',
                },
            ],
        },
        {
            type: 'p',
            text: 'A navigation\'s `fn` runs on the main thread and answers as it returns, as the webview waits for it: one it throws on is refused. Android\'s WebView asks about no frame\'s first load, which goes on without `page-navigation`, as a frame\'s later navigations do not. An authentication and a certificate error are answered once, from any thread: one that every copy lets go of unanswered, or whose `fn` throws, is cancelled or refused. Their `fn` runs on the main thread as well, where it may show a modal dialog, which on Windows runs once WebView2\'s event has returned.',
        },
        {
            type: 'p',
            text: 'A page of the role `app` loads the origins extensions serve, in any frame. A page of a served origin loads its own, and the host refuses it the app\'s own origins and every other served origin before any holder hears of them, as such a URL means nothing outside the app: a link, a URL with a user\'s name, which is no part of an origin, and a form\'s POST, which Android\'s host answers with 204, so the page stays. Android\'s WebView loads a frame without asking: the app\'s own documents show in a frame of the app\'s own origins alone, the dev server\'s page during development among them (`Content-Security-Policy: frame-ancestors` names them), and a frame of another served origin gets nothing of the app\'s. Every other URL reaches `page-navigation` with the page, whose `role()` tells them apart, a form\'s POST too. A page that is a `blob:` document is of the origin inside its URL, the page\'s that made it, and of that origin\'s role. On Android the host hears of a page only once its first scripts may have asked, so the rule and `page-navigation` take the page that asks from the WebView as each decides, from its two accounts of it: the page it shows, which names the page that is coming while a load the host began is on its way, and its history\'s current page, which names where a Back goes while one is. Of one origin, they are the page that asks; of two, the request is refused, but the top frame\'s redirect of that load, which asks as the page that is coming; a frame\'s redirect is its frame\'s, and asks as any other request. One the host has yet to hear of is a `page()` of id 0, of its origin\'s role. Android\'s WebView asks no one of a top frame\'s POST, so the host does before its request, on the main thread, while the WebView\'s thread of requests waits 5 s at most: toward the app\'s origins or a served one, the POST loads only where the rule loads it by itself, and a page of another origin\'s gets 204, so that page stays; toward any other origin, `page-navigation` decides it as a link: `load` sends it, `openOutside` opens it outside, and any other answer, or none in time, leaves the page where it is.',
        },
        {
            type: 'p',
            text: 'The host\'s own `page-navigation` loads the origins `pageNavigation({ load })` lists, opens any other link its user follows outside and refuses the rest. As the holder of `page-authentication` it takes neither authentications nor certificate errors, which the app then cancels and refuses. A page of another origin that loads gets no token, so it reaches none of the app\'s functions, nor reads any of its files.',
        },

        { type: 'h2', id: 'downloads', text: 'Downloads' },
        {
            type: 'p',
            text: 'What the page downloads, as a link with a `download` attribute does, or a response the webview cannot show, reaches the holder of `page-downloads` before any of it is saved: the host\'s own extension of that name, or the one `extensions` lists in its place. Its entry calls the hook once:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `#include "crossbind/app.h"
#include "crossbind/extension.h"

// An app's acme-downloads, whose crossbind.extension.js gives the role 'page-downloads': each download goes to the
// app's data folder, and the page hears of it as the event acme-downloads.saved or acme-downloads.failed.
void crossbind_extension_acme_downloads(crossbind::Registry &registry) {
    registry.onDownload([events = registry.events()](const crossbind::Download &download) {
        download.onFinish([events](const crossbind::DownloadEnd &end) { events.emit(end.path.empty() ? "failed" : "saved"); });
        download.saveTo(crossbind::app::paths().data + "/" + download.suggestedName());
    });
}`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`url()`, `suggestedName()`, `mimeType()`, `size()`, `page()`',
                    text: 'Its address; the file\'s name, as the page\'s link or the server names it, or as the URL ends, a name alone with no folder in it; its MIME type, `""` where the webview tells none; its size in bytes, -1 where the server tells none; and the page that starts it.',
                },
                {
                    name: '`saveTo(path)`',
                    text: 'Saves it at this absolute path, which it replaces once all of it has arrived: it arrives in a file beside the path first, so one that fails leaves the file there as it was. A path that is not absolute, or a folder\'s, throws.',
                },
                {
                    name: '`ask()`',
                    text: 'Saves it as the host does without `page-downloads`: where the app\'s user picks, in macOS\'s save panel, iOS\'s export sheet and Android\'s save picker; in the user\'s Downloads folder on Linux; and through WebView2\'s own downloads on Windows. A failure there tells the app\'s user, as each did before.',
                },
                { name: '`cancel()`', text: 'Refuses it before an answer, and stops it after one.' },
                { name: '`useDefault()`', text: 'Saves it as without an owner, as `ask()` does.' },
                {
                    name: '`onProgress(fn)`',
                    text: '`fn` gets the bytes that have arrived and its size, -1 where the server tells none, on the main thread as they arrive, at most every 100 ms. Android\'s page hands a download over whole, so `fn` hears nothing there.',
                },
                {
                    name: '`onFinish(fn)`',
                    text: '`fn` gets, once on the main thread as the download ends, a `DownloadEnd`: the `path` it was saved at, on Android after `ask()` the `content:` URI of the picker\'s; or `isCancelled`, as it was cancelled before an answer or after one; or the `failure`, why it was not saved, as the system tells it.',
                },
            ],
        },
        {
            type: 'p',
            text: '`fn` runs on the main thread, and the download is answered once, from any thread: one that every copy lets go of unanswered, or whose `fn` throws before an answer, is cancelled. `onProgress` and `onFinish`, set before the answer, hear of it from then on. Without an owner, as where the holder of `page-downloads` has no native code, each download saves as `ask()` does.',
        },
        {
            type: 'p',
            text: 'The host\'s own `page-downloads` saves each download as `ask()` does. On Android, the page hands each download over, its name and bytes, before `page-downloads` hears of it: a page that cannot, as one of another origin, saves nothing, and the app\'s user is told.',
        },

        { type: 'h2', id: 'drops', text: 'Drops' },
        {
            type: 'p',
            text: 'The files the app\'s user drops on a page of the app\'s origins, on the desktop, reach the holder of `page-drops` as the page\'s own `drop` event goes on: the host\'s own extension of that name, or the one `extensions` lists in its place. The page needs no `dragover` of its own, as the host takes every drag of files on the app\'s own pages. `fn` gets a `Drop`, of their absolute `paths`, the page\'s point they were dropped at, `x` and `y` in CSS pixels from its top left, and the `page`, on the main thread:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `#include "crossbind/extension.h"

// An app's acme-drops, whose crossbind.extension.js gives the role 'page-drops': the page reaches the PNG images
// dropped on it alone, and hears of them as the event acme-drops.images.
void crossbind_extension_acme_drops(crossbind::Registry &registry) {
    registry.onDrop([events = registry.events()](const crossbind::Drop &drop) {
        crossbind::Value::Array images;
        for (const auto &path : drop.paths) {
            if (path.size() <= 4 || path.compare(path.size() - 4, 4, ".png") != 0) continue;
            crossbind::allowPath(path);
            images.emplace_back(path);
        }
        if (!images.empty()) events.emit("images", std::move(images));
    });
}`,
        },
        {
            type: 'p',
            text: 'The host\'s own tells the page, as the event `drop` of `{ paths, x, y }`, and lets it reach each path through `@crossbind/extension-app/page`\'s shell functions, as one its user picked. The page\'s own `drop` event goes on as in a browser, with its `File`s. On Windows the host\'s script in the page lets it take files dragged over it, as WebView2 tells the files\' paths to the page alone, and a drop the page takes none of opens nothing, as `page-navigation` refuses the file. iOS and Android take no drops of files.',
        },
    ],
};
