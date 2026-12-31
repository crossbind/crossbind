export default {
    slug: 'extension-api/mobile',
    title: 'Android and iOS app extensions',
    description: 'What an extension adds to an Android app, and the iOS app extensions it can carry.',
    lede: 'What an extension adds to the Android app, and the iOS app extensions, as widgets and share extensions, it can carry.',
    blocks: [
        { type: 'h2', id: 'android', text: 'Android' },
        {
            type: 'p',
            text: 'The extension\'s Java answers what its native code asks through `android::callJava()`:',
        },
        {
            type: 'code',
            file: 'Java',
            code: `package dev.example.clipboard;

import dev.crossbind.app.Extension;
import dev.crossbind.app.ExtensionHost;

import org.json.JSONObject;

public final class ClipboardExtension implements Extension {
    @Override
    public void call(ExtensionHost host, String function, JSONObject options, Call call) {
        switch (function) {
            case "writeText" -> {
                // The platform's clipboard takes options.optString("text") here.
                call.resolve(null);
            }
            default -> call.reject("crossbind: the clipboard extension's Java has no function " + function);
        }
    }
}`,
        },
        { type: 'p', text: 'The activity calls each method on the UI thread with the `ExtensionHost`:' },
        {
            type: 'ul',
            items: [
                'its `activity()` and the page\'s `webView()`;',
                '`afterAsking(permissions, then)`, which asks the app\'s user for permissions;',
                '`startForResult(intent, (result, data) -> …)`, which starts an activity for its result, so the requests of the activity and of other extensions never meet the extension\'s own, and gives a `Runnable` that finishes that activity, on the UI thread, as `finishActivity()` does: the result it then gets is `RESULT_CANCELED`;',
                '`setOwnBackground(isOwn)`, which shows the page on the WebView\'s own background, white, which a page of a dark color-scheme the WebView draws dark over, as a browser\'s does, in place of `app({ window: { backgroundColor } })`, and with `false` on that color again; the host keeps it as the system switches between light and dark.',
            ],
        },
        {
            type: 'p',
            text: '`call` answers once, from any thread: with `resolve()`, which takes one of org.json\'s values or a `byte[]`, in an object or an array as well, which the page gets as a `Uint8Array`; or with `reject()`. What `call()` throws fails the call; a call it never answers never settles, as Java tells the host of no copy let go.',
        },
        {
            type: 'p',
            text: 'The extension\'s options reach its Java as its native code passes them in `callJava()`\'s, the page\'s bytes among them as a `byte[]`. A call its native code hands it whole, with `callJava(extension, function, call)`, sends the page messages before its answer with `send(value)`, from any thread (a value `resolve()` would not take fails as `resolve()` does), and hears of the page\'s cancel through `onCancel(fn)`, on the UI thread.',
        },
        {
            type: 'p',
            text: 'An extension hears of the activity\'s life through `onCreate`, `onNewIntent`, `onResume`, `onPause` and `onDestroy`, each a default of `Extension`\'s, in the order of the app\'s extensions, as the native hooks run; what one of them throws goes to the system\'s log, and the others still hear of it. `Extension.CONTRACT` is the version of the contract the host is built for.',
        },
        {
            type: 'p',
            text: 'The Java of the holder of `page-dialogs`, `page-permissions` or `page-files` gets the page\'s requests through `onPageDialog(host, dialog)`, `onPagePermission(host, request)` and `onFileInput(host, input)`, defaults of `Extension`\'s, on the UI thread, and answers each once, from any thread. `useDefault()` leaves a dialog or a file input to the WebView, which shows its own dialog or no picker, where the hook calls it before it returns, and else cancels it; for a permission it denies, as the WebView would. A `PageDialog` has the `label()` a native page\'s has, and `onCancel(fn)` runs `fn` on the UI thread as the native one\'s does, as its origin ends. A `FileInput`\'s `onCancel(fn)` does the same as its origin ends or another page starts in the WebView, but not at a move within the page\'s document, as its `pushState()`; the host\'s own `page-files` finishes the system\'s picker there with what `startForResult()` gave.',
        },
        {
            type: 'ul',
            items: [
                'One that is never answered keeps the page waiting, as Java tells the host of no copy let go.',
                'One the hook throws on is cancelled, and a frame of another origin, which Android lets the page hold, gets no dialog and nothing it asks to use.',
                '`FileInput`\'s `params()` is the WebView\'s account of the input, whose `createIntent()` opens the system\'s picker, and its `pick(uris)` keeps content URIs only.',
            ],
        },
        {
            type: 'p',
            text: 'These three stay with the Java, as Android\'s WebView asks for them in Java. The C++ of the holders of `page-navigation`, `page-authentication` and `page-downloads` takes the page\'s navigations, authentications and downloads on Android as everywhere, as the activity hands them over.',
        },
        {
            type: 'p',
            text: '`window` opens the app at that size, in dp, where the system shows apps in windows, as a headset does: `{ width: 1024, height: 640, minWidth: 360, minHeight: 500 }`, the last two optional. One extension of an app gives it. `prohibitedPermissions` lists the Android permissions the extension\'s store takes no app with: the build warns of each one that `app({ permissions })` or an extension asks for.',
        },
        {
            type: 'p',
            text: '`assets` is a folder of files that go into the APK\'s assets, as those of `resources` go into its resources. The app\'s own files are in `app/` there, so the folder holds no `app/`.',
        },

        { type: 'p', text: '`tv` is `{ banner: \'banner.png\' }` in the extension that has the app built for TVs, or `false` in one whose part a TV’s package leaves out, as a headset’s. The Java of an extension that takes Back uses `BackHolder.hold(activity, priority, then)`, and `release()` on what it returns: Android 12, which a TV may run, has no `OnBackInvokedDispatcher`.' },
        { type: 'p', text: 'The optional `android.window.hybrid` boolean keeps the window as the launcher when set to `true`. Exactly one OpenXR part must then provide `android.hybridManifests`, a nonempty list of distinct paths relative to the extension root. These files replace that part’s `android.manifest` in hybrid builds.' },

        { type: 'h2', id: 'ios-app-extensions', text: 'iOS app extensions' },
        {
            type: 'p',
            text: 'An extension adds Apple\'s app extensions to an iOS app with `ios.targets` on `app:part`: a widget, a share extension, a notification service or content extension, or one of iOS\'s other extension points. Each is a target of the app\'s Xcode project of its own, whose sources Xcode compiles alone, in Swift, Objective-C, Objective-C++, C and C++, with none of the host\'s: no page, no module and no `<crossbind/…>`, as iOS gives an extension little memory, 24 MB to a notification service. The app builds each first and carries it in its PlugIns.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `ios: {
    targets: [{
        name: 'clock',
        kind: 'widget',
        sources: ['ios/widget/ClockWidget.swift'],
        resources: ['ios/widget/Assets.xcassets'],
        appGroup: true,
        privacy: { userDefaults: ['1C8F.1'] },
    }],
},`,
        },
        {
            type: 'entries',
            items: [
                {
                    name: '`name`',
                    text: 'Its name, of lowercase letters and digits that dashes may join, which no other target of the app\'s has: its bundle is the app\'s id and its name, as `com.example.notes.clock`, its product `clock.appex`, and its Swift module `clock`, with underscores for dashes.',
                },
                {
                    name: '`kind`',
                    text: '`widget`, `share`, `notification-service`, `notification-content`, or `other` with its `extensionPoint`, as below.',
                },
                {
                    name: '`sources`',
                    text: 'Its own sources, of which it compiles one at least: Swift, Objective-C, Objective-C++, C and C++, with the headers, `.h` and `.hpp`, they import from beside them. One the extension\'s `ios` part lists as well compiles into both.',
                },
                {
                    name: '`resources`',
                    text: 'The files and folders the target carries, as an asset catalog, which Xcode compiles.',
                },
                {
                    name: '`displayName`',
                    text: 'The name iOS shows of it, as in the share sheet: the app\'s by default.',
                },
                {
                    name: '`plist`, `attributes`',
                    text: 'Keys of its Info.plist, and of its `NSExtension`\'s `NSExtensionAttributes`, but those crossbind writes: its bundle\'s keys, `CrossbindAppGroup`, its `NSExtension`, and the attributes its kind\'s options give, as a share target\'s activation rule. A content extension\'s `UNNotificationExtensionInitialContentSizeRatio` is 1 unless its attributes give another.',
                },
                {
                    name: '`entitlements`, `frameworks`, `privacy`',
                    text: 'Its own, as an extension\'s `ios` part gives the app\'s: its entitlements, the frameworks it links, and its reasons for Apple\'s required reason API, in a privacy manifest of its own, as App Store Connect asks of each bundle.',
                },
                {
                    name: '`appGroup`',
                    text: '`true` puts the app\'s App Group in its entitlements and the app\'s, as below.',
                },
                {
                    name: '`deploymentTarget`',
                    text: 'The iOS it needs, as `\'17.0\'`, from the app\'s 15.1, which it is by default: iOS shows it from that iOS on alone, and the app from 15.1 as ever.',
                },
            ],
        },
        { type: 'p', text: 'What each kind runs at and takes:' },
        {
            type: 'ul',
            items: [
                '`widget` (`com.apple.widgetkit-extension`): A Swift source among its sources, whose `@main` is its `Widget` or `WidgetBundle`, and whose view gives its background through `containerBackground`, as iOS 17 asks: the build warns of a widget whose Swift names none, which a debug build draws as "Please adopt containerBackground API".',
                '`share` (`com.apple.share-services`): `principalClass`, the class iOS makes, and `activation`, what of the share sheet\'s items it takes, as `{ images: 10, urls: 1, text: true }`: a count from 1 of `attachments`, `files`, `images`, `movies`, `urls` and `webPages`, and `text: true`. App Review refuses the predicate that takes everything.',
                '`notification-service` (`com.apple.usernotifications.service`): `principalClass`, a `UNNotificationServiceExtension`, which iOS hands each remote notification of `mutable-content` to change before it shows.',
                '`notification-content` (`com.apple.usernotifications.content-extension`): `principalClass`, its view controller, and `categories`, the ids of the notification categories it shows. It links UserNotifications and UserNotificationsUI of itself, as iOS starts it with their classes, which its code may name none of.',
                '`other` (Its `extensionPoint`, as `com.apple.keyboard-service`): `principalClass`, of a point that makes one, and the `attributes` the point reads.',
            ],
        },
        {
            type: 'p',
            text: 'The principal class of a target of Swift alone is its module\'s, as Xcode\'s templates name it, `$(PRODUCT_MODULE_NAME).ShareViewController`; one beside Objective-C goes by the name its runtime knows, so a Swift class there declares `@objc(ShareViewController)`.',
        },
        {
            type: 'p',
            text: 'An app whose targets ask for one shares an App Group with them: `group.` and the app\'s id, as `group.com.example.notes`, unless `app({ ios: { appGroup } })` names another. crossbind writes it into the entitlements of the app and of each target that asks for it, and into their Info.plists as `CrossbindAppGroup`. The app\'s native code finds its folder as `crossbind::app::paths().group`, and the page as `app.paths()`\' `group`.',
        },
        {
            type: 'p',
            text: 'A widget reads what the app wrote there, in files or in the `UserDefaults(suiteName:)` of that id, which each side\'s `privacy` gives the reason `1C8F.1` for, and the app has it reload through WidgetKit\'s `WidgetCenter`; a widget\'s link opens the app as a link of `app({ urlSchemes })` does. An App Group is registered with Apple before an App Store build is signed with it: Xcode registers one as it signs a build it develops, and the developer portal\'s Identifiers list them.',
        },
        {
            type: 'code',
            file: 'Swift',
            code: `// An extension's ios/Clock.swift, its clock target's source: the widget shows what the app wrote under "clock" in the
// App Group they share, on the background iOS 17 asks of its view.
import SwiftUI
import WidgetKit

struct ClockEntry: TimelineEntry {
    let date: Date
    let text: String
}

struct ClockProvider: TimelineProvider {
    func placeholder(in context: Context) -> ClockEntry { ClockEntry(date: Date(), text: "") }

    func getSnapshot(in context: Context, completion: @escaping (ClockEntry) -> Void) { completion(entry()) }

    func getTimeline(in context: Context, completion: @escaping (Timeline<ClockEntry>) -> Void) {
        completion(Timeline(entries: [entry()], policy: .never))
    }

    private func entry() -> ClockEntry {
        let group = Bundle.main.object(forInfoDictionaryKey: "CrossbindAppGroup") as? String
        return ClockEntry(date: Date(), text: group.flatMap { UserDefaults(suiteName: $0)?.string(forKey: "clock") } ?? "")
    }
}

@main
struct Clock: Widget {
    var body: some WidgetConfiguration {
        StaticConfiguration(kind: "clock", provider: ClockProvider()) { entry in
            if #available(iOSApplicationExtension 17.0, *) {
                Text(entry.text).containerBackground(.background, for: .widget)
            } else {
                Text(entry.text)
            }
        }
        .configurationDisplayName("Clock")
    }
}`,
        },
        {
            type: 'p',
            text: 'Each target is signed as the app is: Xcode signs a development build with the app\'s team, and `crossbind upload app-store -p ios` signs each target in the archive with its own entitlements before the app, checks its binary against its own privacy manifest, and uploads them together. Each takes an App ID of its own, of which a free team makes ten a week.',
        },
        {
            type: 'p',
            text: 'An Android app\'s widget and share target take nothing of this: an extension\'s `manifest` declares the `<receiver>` of its `AppWidgetProvider`, and an `<activity>` of its own with an `<intent-filter>` of `ACTION_SEND`, its `resources` the widget\'s layout and its `appwidget-provider` XML, and its `java` the classes, as [Android](/reference/extension-api/mobile/#android) says.',
        },
    ],
};
