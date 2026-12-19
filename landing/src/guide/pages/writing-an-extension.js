import { CREATE_COMMAND } from '../../data.js';
import { fill } from '../../i18n/index.js';

export default {
    slug: 'writing-an-extension',
    title: 'Writing an extension',
    description: 'Give an app a native function its host lacks, as a package any crossbind app lists: its shape, its steps and its checks.',
    lede: 'An extension adds functions to an app\'s host, which its page calls by name on every platform the extension takes. Write one when an app needs something of the device, as the clipboard, a sensor or a system dialog, that the web\'s own API cannot do in the system webview, or does worse.',
    blocks: [
        { type: 'h2', id: 'when', text: 'What it is, and when' },
        { type: 'p', text: 'An extension is a package that:' },
        {
            type: 'ul',
            items: [
                'adds functions to an app\'s host, which its page calls by name, on every platform it takes;',
                'builds from sources it carries, with no download;',
                'checks every option the page gives, and rejects what it refuses with what mends it;',
                'has page-side checks that pass in an app on each of its platforms.',
            ],
        },
        {
            type: 'p',
            text: 'For C or C++ the page calls as a library, with no host of its own, publish the library instead ([Publishing a library](/guide/publishing-a-library/)). For code of one app alone, keep the extension in the app\'s repository and list it in its `crossbind.config.js` with `root` its folder, as a package would give. For the packages of another package manager, which a project declares and imports as it does Conan\'s, write a package source, which needs no app ([Package sources](/reference/extension-api/libraries/#package-sources)).',
        },

        { type: 'h2', id: 'shape', text: 'The package' },
        {
            type: 'p',
            text: fill('`{create} -- <name> Extension` makes a start: `crossbind-extension-<name>`, with one function every platform compiles from `native/<name>.cpp`, the page\'s module and types, and a README, named after the project.', { create: CREATE_COMMAND }),
        },
        {
            type: 'p',
            text: 'Compare it with crossbind\'s [clipboard extension](https://github.com/crossbind/crossbind/tree/main/extensions/clipboard):',
        },
        {
            type: 'code',
            file: '<name>/',
            code: `<name>/
├── package.json              # @<scope>/extension-<name>, exports, the crossbind-extension keyword
├── crossbind.extension.js    # default export: (options) => ({ name, contract: 13, root, gives })
├── index.js                  # the page's functions, each through invoke('<name>.<function>')
├── index.d.ts
├── README.md                 # install, use, and what each platform does
└── native/
    ├── <name>.h              # the functions each platform defines
    ├── <name>.cpp            # crossbind_extension_<name>(Registry &): checks options, calls the platform
    ├── darwin.mm             # macOS
    ├── ios.mm                # iOS
    ├── linux.cpp             # GTK and GLib
    ├── windows.cpp           # Win32
    ├── android.cpp           # android::callJava() to the extension's Java
    └── android/dev/<...>/<Name>Extension.java`,
        },
        {
            type: 'p',
            text: "Put shared sources in `gives['app:part'].sources` and platform code under the platform name, for example `macos: { sources: ['native/darwin.mm'] }`. On platforms where the part has no sources, the host omits it and calls from the page reject. List the supported platforms in the README.",
        },

        { type: 'h2', id: 'steps', text: 'Steps' },
        {
            type: 'p',
            text: 'The [Extension API](/reference/extension-api/descriptor/) is the contract in full; the steps are the order of the work:',
        },
        {
            type: 'ol',
            items: [
                '**Name it.** Lowercase letters and digits, from a letter, dashes between. Look on npm for the keyword `crossbind-extension` first, so two extensions do not take one name, which stops an app that lists both: crossbind keeps `app`, `events`, `windows`, `crossbind` and those that start with `page-`, one named as a role of the host\'s stops the build, and one named as an extension of the host\'s takes its place. Give it `contract: 13`, the version of the contract it is written for, and `roles` for each role of the host\'s it takes.',
                '**Write the shared C++.** The entry registers each function as `<name>.<function>`, which the app checks as it starts, checks the options, and hands the call to the platform\'s code. A function that waits, as one that reads a file, goes `inBackground()`; one that calls the platform\'s UI goes `onMainThread()`, which runs it after what waits there, or through the Java on Android. What the extension starts as the app runs it starts in `onStart`, and what it keeps for a page it lets go of in `onPage`.',
                '**Write each platform.** Each answers the call once, from any thread. A failure rejects with `crossbind: ` and what happened; a function never does nothing.',
                "**Declare platform requirements.** In `crossbind.extension.js`, put include folders, defines and platform settings in `gives['app:part']`. Under `ios`, declare frameworks, entitlements, usage descriptions, privacy reasons and any separate targets such as widgets. Under `android`, list permissions, manifest entries and resources. The build generates the native projects from these settings.",
                '**Write the page\'s module and types.** Each function checks its arguments before it calls `invoke`, so a wrong type fails at once, with the extension\'s name.',
                '**Try it in an app.** Run `npm pack` in the extension folder. From the app, run `crossbind add ./crossbind-extension-greeter-0.1.0.tgz -p macos` with the path to your tarball, then `crossbind build -o app -p macos`. Repeat for each platform you support. If you link the extension during development, keep both packages in the same workspace.',
                '**Check it.** The app\'s page calls each function and checks its answer, on each platform: on the desktop with `crossbind app dev`, on iOS in the Simulator and on Android in the emulator. crossbind\'s own extensions have their checks in `e2e/desktop-app/src/main.js`, as `checkClipboard`. How crossbind checks its own: [Testing](/reference/extension-api/packaging/#testing).',
                '**Publish.** `npm publish` with the package\'s license as its SPDX expression, the keyword `crossbind-extension`, `crossbind` as a peer dependency of the versions it was checked with, and `crossbind.category` naming the heading crossbind.dev\'s Extensions page lists it under: `geo`, `image`, `database`, `crypto`, `network`, `text`, `compression`, `system`, `links`, `webview`, `publishing`, `installers`, `integrations`, `languages` or `sources`. Publish from CI with `npm publish --provenance`, or through a trusted publisher, for the page\'s Provenance mark.',
            ],
        },

        { type: 'h2', id: 'buffer-job', text: 'Process bytes on a worker' },
        { type: 'p', text: 'Set the shared limits in the app config, then rebuild. The extension checks for cancellation between blocks.' },
        {
            type: 'code',
            file: 'crossbind.config.js',
            code: `app({ jobs: { workers: 2, maxOutstanding: 4, bufferBudgetBytes: 33554432 } })`,
        },
        {
            type: 'code',
            file: 'C++',
            code: `#include "crossbind/jobs.h"

void crossbind_extension_reader(crossbind::Registry &registry) {
    crossbind::registerBufferJob(registry, "reader.count",
        [](crossbind::NativeBuffer input, const std::atomic<bool> &stop) -> crossbind::Value {
            double count = 0;
            auto bytes = input.bytes();
            for (std::size_t i = 0; i < bytes.size(); ++i) {
                if (i % 4096 == 0 && stop.load()) return {};
                if (bytes[i]) ++count;
            }
            return count;
        });
}`,
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { runNative } from '@crossbind/extension-app/page';

const count = await runNative('reader.count', new Uint8Array([0, 8, 9]));
console.log(count); // 2`,
        },
        {
            type: 'p',
            text: '[Native jobs](/reference/extension-api/host/#native-jobs)',
        },

        { type: 'h2', id: 'beyond', text: 'Beyond functions' },
        {
            type: 'p',
            text: 'An extension takes more than calls, through the same registry, each with its section in the Extension API:',
        },
        {
            type: 'ul',
            items: [
                'URLs the page loads, as `<img>` and `<video>` do: `registry.route()`, [Routes](/reference/extension-api/routes/#routes).',
                'Progress before an answer, and the page\'s cancel: `call.send()`, `call.onCancel()`, [Messages, cancels and bytes](/reference/extension-api/messages/).',
                'What it starts as the app runs, the app\'s windows, pages, state before its user, quit and reopening: `onStart`, `onWindow`, `onWindowClosed`, `onPage`, `onActive`, `onClose`, `onQuitRequest`, `onQuit`, `onReopen`, [The native side](/reference/extension-api/native/).',
                'Events the page listens for: `registry.events()`, [The native side](/reference/extension-api/native/).',
                'Launches, and the links, files, user activities and quick actions the system opens the app with: `onLaunch`, `onOpenUrl`, `onOpenFiles`, `onUserActivity`, `onShortcutItem`, with what the descriptor declares, [Launches and links](/reference/extension-api/links/#launches-and-links).',
                'Notifications and push on iOS and macOS: `onNotification`, `addNotificationCategories()`, `registerForPush()`, `onPushToken`, `onPushTokenFailure`, `onPushMessage`, [Notifications and push](/reference/extension-api/links/#notifications-and-push).',
                'The page\'s navigations, downloads, drops, dialogs, permissions and file inputs: the hooks of the role of each, which an extension takes from the host\'s with `roles`, [The page\'s requests](/reference/extension-api/page/#the-page-s-requests).',
                'What one of the host\'s own does, as its tray: `roles`, [The host\'s own extensions](/reference/extension-api/host/#the-host-s-own-extensions).',
                'Files the app carries for it, as models: `app:part.files`, `registry.files()`, [What an extension is](/reference/extension-api/descriptor/#what-an-extension-is).',
                'A store the app is published to, or what installs a desktop app: `publisher`, `installer`, [Publishers](/reference/extension-api/publishers/#publishers), [Installers](/reference/extension-api/publishers/#installers).',
                'A command of `crossbind app`: `commands`, [Commands](/reference/extension-api/publishers/#commands).',
                'A widget, a share extension or a notification service of an iOS app, and the App Group it shares with the app: `ios.targets`, [iOS app extensions](/reference/extension-api/mobile/#ios-app-extensions).',
            ],
        },
        {
            type: 'p',
            text: 'What the system hands an app at launch reaches the owner the descriptor names: a scheme, a file type, a site, a user activity\'s type or a quick action has one owner, the app or one extension, and an extension that declares one calls its hook. What the host keeps for itself, [What the host keeps](/reference/extension-api/limits/#what-the-host-keeps) lists.',
        },

        { type: 'h2', id: 'checklist', text: 'Before you publish' },
        {
            type: 'ul',
            items: [
                'Every option the page gives is checked in C++, and in the page\'s module.',
                'Each call is answered once on every path, a failure as well.',
                'Nothing holds up the module\'s thread.',
                'Nothing reaches beyond what the page could do itself without the app\'s opt-in in the extension\'s options.',
                'Each platform the README names has passed its page-side checks.',
                'The package carries its sources. The `bundled` field of `app:part` lists third-party code shipped with the part.',
                'The extension gives the `contract` it is written for, and `roles` for each role of the host\'s it takes.',
                'Each hook does its work on the thread its section names, and hands what the page should hear of on through `registry.events()`, with `hold()` where it may come before the page listens, as a launch\'s does.',
                'Each scheme, file type, site, user activity type and quick action the extension owns is in its descriptor, and the hook that gets them is called on each platform the system hands them over on.',
                'The files it carries are its own, inside its folder, with no link.',
            ],
        },
    ],
};
