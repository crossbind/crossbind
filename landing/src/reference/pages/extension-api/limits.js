export default {
    slug: 'extension-api/limits',
    title: 'What the host keeps, and limits',
    description: 'What the app host keeps for itself, and what an extension cannot do.',
    lede: 'What the app host keeps for itself, and what an extension cannot do today.',
    blocks: [
        { type: 'h2', id: 'what-the-host-keeps', text: 'What the host keeps' },
        {
            type: 'p',
            text: 'The host\'s core does what every extension stands on, and no extension takes its place:',
        },
        {
            type: 'ul',
            items: [
                'the app\'s windows and their webviews, the first at `app({ window })`\'s size, and their pages, whose own origins load without asking and alone reach the app\'s functions, and which open windows through `windows.open()` alone; the origins extensions serve, the token of each page by window and origin, and the role each page calls with;',
                'the channel between the page and the native code: `@crossbind/extension-app/page`\'s calls by name, their messages, cancels and answers, and the events, with those held for the page; and the app\'s own URLs, under which each extension\'s route serves its own;',
                'the module, the app\'s own code in Hermes on a thread of its own, and `app.paths()`, `app.quit()`, `app.requestQuit()`, `app.relaunch()` and `app.launchArgs()`;',
                'a launch\'s entry points, its arguments, macOS\'s Apple Events and app delegate, the iOS scene and app delegate and the Android intent, from which it hands each link, file, user activity and quick action to the owner of its scheme, site, type or kind, and each push to every extension;',
                'the system\'s notification center on iOS and macOS, whose delegate it is from before the app finishes launching, and whose notifications it hands every extension;',
                'of the page\'s requests, a clipboard read without its user\'s gesture, which Windows denies before any extension hears of it, a page\'s `beforeunload`, which asks nothing, and iOS\'s and Windows\' file inputs, for which their webview shows its own picker;',
                'the app, Edit, View and Window menus every Mac app has.',
            ],
        },

        { type: 'h2', id: 'limits', text: 'Limits' },
        {
            type: 'ul',
            items: [
                '**Not in the contract yet**, to come with designs of their own: an iOS app\'s App Intents extensions, which ExtensionKit puts in the app\'s Extensions, a macOS app\'s own app extensions, the programs an extension would carry to run, and quick actions that change as the app runs. An Android extension takes its own pushes, as Firebase\'s, through its Java, manifest and Maven libraries.',
                '**iOS app extensions** have been measured in the iOS Simulator, of an iPhone and of an iPad, as the app carries them, of their kinds, ids and versions, as iOS registers each, and with the App Group the app writes into. By hand, in the Simulator and on an iPhone from TestFlight, after an upload of an app with a target of each kind, which signed each: a widget\'s drawing, a share sheet\'s extension, a notification content extension\'s view and a keyboard, and on the iPhone a notification service\'s change of a real push, which the Simulator\'s `simctl push` hands no service. And on an iPhone signed for development, through `crossbind app dev -p ios -a device` over Wi-Fi: each target signed with a development profile of its own, the App Group the page wrote and the widget drew, and a push of APNs\' sandbox the service changed.',
                '**Package sources** give static libraries alone, as `lib<name>.a`, for every target but WASI, and a package\'s header binds as far as a prebuilt library\'s does ([C++ types](/reference/bindings/cpp/)). Web and React Native builds link a package\'s own archives only: the system libraries and Apple frameworks it asks for are not added there.',
                '**Origins** take GET and HEAD alone, as routes do; `fetch()` sends a body of 1 MiB at most, with `POST` and `DELETE` alone, and reads no answer in parts. On Windows a served origin is `http://<name>.localhost`, which WebView2 gives OPFS, while the app\'s own `crossbind://app` has none; on Linux no page has it, as WebKitGTK keeps it off ([known issues](https://github.com/crossbind/crossbind/blob/main/docs/known-issues.md)). On Android and Windows every `http://<label>.localhost/` on port 80 is the host\'s, in every app, served or not, which keeps an ended origin\'s requests from the machine\'s port 80: a page that asks a local server of such a name gets the host\'s 404, and one of another port, as `http://<label>.localhost:5173/`, goes to the network. On Windows a service worker\'s check for an update of its script is the exception, which WebView2 does not hand the host ([known issues](https://github.com/crossbind/crossbind/blob/main/docs/known-issues.md)).',
                '**Routes** answer whole, with a body or a file, as WebView2 reads a response only once all of it is there, and take GET and HEAD alone, as Android\'s WebView gives no request\'s body: a stream goes as a call\'s messages, and what the page sends as a call\'s options.',
                '**Android:** Java and Kotlin, which build offline against the Maven cache of crossbind\'s android-app image, but for an app whose extensions name `maven` libraries, which builds online, checked.',
                '**Apple:** C, C++, Objective-C, Objective-C++ and Swift, for the app\'s deployment targets, macOS 11 and iOS 15.1: Swift that calls a later system\'s API guards it with `#available`.',
                '**Windows:** Win32, and WinRT through mingw-w64\'s ABI headers in C++, as `windows.ui.notifications.h` and `windows.security.credentials.ui.h`, linking `runtimeobject`: crossbind defines `IReference<boolean>` away, which those headers define twice in C++. The toolchain has no C++/WinRT projection, nor the Store\'s headers.',
                '**Linux:** GTK 3 and WebKitGTK 4.1, the libraries of crossbind\'s sysroot, 28 pinned Ubuntu 22.04 packages per architecture, and those of an extension\'s `packages`, which its `depends` asks its users\' systems for. The tar.gz depends on nothing, so a library beyond WebKitGTK\'s and GTK\'s has to be on its users\' machines.',
            ],
        },
    ],
};
