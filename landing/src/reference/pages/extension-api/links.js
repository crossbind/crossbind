export default {
    slug: 'extension-api/links',
    title: 'Links and notifications',
    description: 'How an extension takes the links, notifications and pushes that open the app.',
    lede: 'How an app extension takes what the system opens the app with: a link, a notification or a push.',
    blocks: [
        { type: 'h2', id: 'launches-and-links', text: 'Launches and links' },
        {
            type: 'p',
            text: 'The host\'s `instance` keeps a desktop app to one instance through `onLaunch`, `onQuit` and `launchedAgain()`, where `instance({ single })` asks for it (see [One instance](/reference/app/links/#one-instance)). An app lists `instance({ single: false })` for an extension of its own to take the launches instead, with the same hooks, or lists one that takes the role `instance`, in the host\'s place.',
        },
        {
            type: 'p',
            text: 'An extension gets the links of a scheme of its own, as a sign-in\'s redirect, without the page:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `void crossbind_extension_signin(crossbind::Registry &registry) {
    // Set urlSchemes: ['com.example.app.signin'] inside gives['app:part'].
    registry.onOpenUrl([](const crossbind::OpenUrl &open) {
        // The sign-in's code is in open.url; the call that started the sign-in resolves here.
    });
}`,
        },
        {
            type: 'p',
            text: 'The host hands each link to the owner of its scheme, wherever it comes from: the holder of `links` owns those of `app({ urlSchemes })`, which the host\'s holds for the page as the event `open-url`. A link reaches `onOpenUrl` once the app\'s module has started, and a later launch\'s arguments, which `second-instance` carries, leave every link out.',
        },
        {
            type: 'p',
            text: 'An extension that hands the page what came before it listened, as `links` does, holds it with `registry.events()`\'s `hold()`, which the page takes with `events.held(name)` from `@crossbind/extension-app/page` (see [Events and callbacks](/reference/js/app/#events-and-callbacks)). One that takes the role `links` gets the links of `app({ urlSchemes })` through `onOpenUrl`, which it calls, and hands each it lets through to the page as the host\'s does, with `<crossbind/app.h>`\'s `holdEvent("open-url", {"url": …})`, which `app.launchUrls()` and the event `open-url` give.',
        },
        {
            type: 'p',
            text: 'The files of a type of its own reach an extension as the links of a scheme do, through `onOpenFiles`, and the host\'s `files` holds those of `app({ fileTypes })` for the page as the event `open-files`, with those no extension\'s type takes. On iOS and Android the https links of an extension\'s `app:part.links` reach its `onOpenUrl` beside its schemes\'.',
        },
        {
            type: 'p',
            text: 'A user activity of a type of its own reaches an extension on iOS and macOS through `onUserActivity`, as the links of a scheme do, and `activities` holds those of `activities({ types })` for the page as the event `user-activity`. The taps of a quick action of its own reach it on iOS and Android through `onShortcutItem`, and `shortcuts` holds those of `shortcuts({ items })` for the page as the event `shortcut-item`.',
        },

        { type: 'h2', id: 'notifications-and-push', text: 'Notifications and push' },
        {
            type: 'p',
            text: 'On iOS and macOS the host owns the system\'s notification center: it takes it as the app launches, before the tap that launched the app comes, which reaches the extensions after their entries ran. An extension leaves the center\'s delegate as it is, and hears of each notification through `onNotification`, beside the others:',
        },
        {
            type: 'code',
            file: 'C++',
            code: `void crossbind_extension_chat(crossbind::Registry &registry) {
    registry.onNotification([events = registry.events()](const crossbind::Notification &notification) {
        if (!notification.payload()["chat"].isString()) return;
        // A message that comes while the app is in front shows in the list alone.
        if (!notification.isAnswered()) notification.present({false, true, false, false});
        // A tap that launched the app comes before the page listens, which the host holds as the event chat.opened.
        else if (notification.isTap()) events.hold("opened", notification.payload());
    });
}`,
        },
        {
            type: 'p',
            text: 'A `Notification` is one the system shows while the app is in front, or one its user answered. It has `id()`, `title()`, `body()` and `payload()`, its userInfo, as a user activity\'s is ([User activities](/reference/app/links/#user-activities)); `isRemote()` for a push; `isAnswered()`; `isTap()` for the tap that opens the app; `isDismissed()` for one its user dismissed, which a category with a dismiss action tells; and `action()`, the identifier of another action of its category, or empty.',
        },
        {
            type: 'p',
            text: 'How the system shows one while the app is in front is the first hook\'s that calls `present({ banner, list, sound, badge })`, while the hooks run; without one, as a banner, in the list and with its sound. The host\'s `menu` hears of the taps of its own `notification.show()` this way, and hands them to the page as the event `notification` while the app runs. An extension adds the categories of its notifications, with their actions, through `addNotificationCategories()`, beside every other extension\'s.',
        },
        {
            type: 'p',
            text: 'An extension asks for the app\'s push token with `registerForPush()`, and gets it through `onPushToken`, its `token`, or why the system gave none through `onPushTokenFailure`; every extension that listens hears of both. The token is text the extension hands its push provider as it is: on Apple\'s platforms, the APNs device token in lowercase hex.',
        },
        {
            type: 'ul',
            items: [
                'The app needs the `aps-environment` entitlement on iOS and `com.apple.developer.aps-environment` on macOS, which the extension\'s `entitlements` give with the environment of its pushes.',
                'A silent push reaches every `onPushMessage` with its payload and a `PushDone`, which answers once, from any thread: `newData()`, `noData()` or `failed()`, and `noData()` when let go of unanswered. iOS hears the answers as one once each has answered, or 25 s after the push came, of the 30 it gives: `newData` where one gave it, else `failed` where one gave that, else `noData`. macOS takes none.',
                'A silent push needs `UIBackgroundModes` with `remote-notification` on iOS, which the extension\'s `plist` gives.',
            ],
        },
        {
            type: 'p',
            text: 'The page hears of none of this unless an extension tells it, through `registry.events()`.',
        },
    ],
};
