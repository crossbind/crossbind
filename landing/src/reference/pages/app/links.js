export default {
    slug: 'app/links',
    title: 'Links, files and shortcuts',
    description: 'One instance, links, user activities, quick actions and files an app opens.',
    lede: 'The settings of `app()` for what opens the app: a second launch, a link, a user activity, a quick action or a file.',
    blocks: [
        { type: 'h2', id: 'one-instance', text: 'One instance' },
        {
            type: 'p',
            text: '`instance({ single: true })` keeps a desktop app to one instance for each user, from the host\'s `instance`, which `crossbind add @crossbind/extension-instance` installs and lists to set:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import instance from '@crossbind/extension-instance';

export default {
    extensions: [instance({ single: true })],
};`,
        },
        {
            type: 'p',
            text: 'A later launch, as when its user opens the app again, hands its arguments and the folder it was launched in to the instance that runs, and leaves with exit status 0 before it opens a window or starts the module; static initializers of the app\'s code, and its extensions\' entries, run in it all the same. The instance brings its window in front to the front, restored if it was minimized, as far as the system lets it, and its page in front that listens hears of the launch as the event `second-instance`:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { events } from '@crossbind/extension-app/page';

events.on('second-instance', ({ args, cwd }) => {
    if (args.length > 0) runCommandLine(args, cwd);
});`,
        },
        {
            type: 'p',
            text: '`args` leaves out the program\'s own path, and the launch\'s links, which reach the owners of their schemes, those of `app({ urlSchemes })` the page as `open-url`, and in an app that opens files the files, as [Files](/reference/app/links/#files) tells; a relative one resolves against `cwd`. They are whatever the launch was given, so the page takes them as it would any command line. The page asks for the first launch\'s own, which leave out the same, with `app.launchArgs()`, and for its links of `app({ urlSchemes })` as [Links](/reference/app/links/#links) tells. A launch that arrives before the page listens still brings the window to the front, and its event reaches no page. The event `second-instance` is the host\'s alone: the app\'s C++ emits others.',
        },
        {
            type: 'p',
            text: 'On macOS and Linux only a launch by the same user reaches the instance, and on Windows any launch in the same signed-in session.',
        },
        {
            type: 'ul',
            items: [
                'A launch that comes while the instance quits waits for it to end, ten seconds at most, and becomes the next instance. One the instance does not take in that time, as when it has stopped answering, leaves with exit status 1 and says why, in a message box as well when its user opened it. Where the app cannot make its lock, it runs as one more instance and says so.',
                'On Linux, Wayland and some window managers bring the window forward only for a launch that carries an activation token or a startup id, as a desktop\'s launcher gives it; a terminal\'s launch carries none.',
                'On macOS, Finder, the Dock and `open` bring the app that runs to the front themselves, so only a launch that starts the program anew, as a terminal or `open -n` does, reaches it.',
            ],
        },
        {
            type: 'p',
            text: 'A development session keeps one instance of its own, apart from the built app. iOS and Android keep every app to one instance themselves.',
        },
        {
            type: 'p',
            text: 'The host\'s `instance` extension does this, in an app that `instance({ single })` keeps to one instance alone. With `instance({ single: false })`, an extension of the app\'s own may take the launches instead, as [Launches and links](/reference/extension-api/links/#launches-and-links) tells.',
        },

        { type: 'h2', id: 'links', text: 'Links' },
        {
            type: 'p',
            text: '`app({ urlSchemes })` names the schemes whose links open the app, as `myapp://open?id=7` does. A scheme is a lowercase letter, then lowercase letters, digits, `+`, `-` and `.`, and none the web or the system owns, such as `http` or `file`:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    urlSchemes: ['myapp'],
}),`,
        },
        {
            type: 'p',
            text: 'The page asks for the links that opened the app, the one it was launched with among them, with `app.launchUrls()`, and from then on hears of each as the event `open-url` while it listens:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { app, events } from '@crossbind/extension-app/page';

events.on('open-url', ({ url }) => show(new URL(url)));
for (const url of await app.launchUrls()) show(new URL(url));`,
        },
        {
            type: 'p',
            text: 'Each link reaches the page once. The host\'s `links` extension holds it as the event `open-url`, as [Events and callbacks](/reference/js/app/#events-and-callbacks) tells, until the page has asked since it loaded, and `app.launchUrls()` hands over what it kept, so listening first, then asking, misses none. A link that comes while the page does not listen, or whose event a reload cut off, waits for the page\'s next `app.launchUrls()`. The host keeps 1,000 links at most, and drops a link longer than 64 KiB, saying so in the app\'s output. A link is whatever the system hands the app, so the page takes it as it would any address from outside; macOS hands characters beyond ASCII over percent-encoded, Windows and Linux as the link that opened the app has them. The event `open-url` is the host\'s alone: the app\'s C++ emits others.',
        },
        {
            type: 'p',
            text: 'An extension declares schemes of its own in its `app:part.urlSchemes`, whose links reach its native code alone, as [Launches and links](/reference/extension-api/links/#launches-and-links) tells: neither `app.launchUrls()` nor `open-url` carries them. One scheme has one owner, the app or one extension; two stop the build.',
        },
        { type: 'p', text: 'The app as built tells each system its schemes, its extensions\' as well:' },
        {
            type: 'ul',
            items: [
                'macOS: its Info.plist. A development session\'s app claims none, so the built app, of the same id, keeps them.',
                'iOS: its Info.plist. iOS can ask its user before a link from outside opens the app, as it does for `xcrun simctl openurl`.',
                'Android: its activity\'s intent filter. The activity is its task\'s one, so a link that comes while the app runs reaches its page.',
                'Windows: the setup program registers each scheme for its user, under `HKEY_CURRENT_USER\\Software\\Classes\\<scheme>`. An update removes a scheme of the app that the new release no longer lists, and the uninstaller every one the app still owns. A name Windows gives a file type or another class that is no scheme keeps what it opens, as the setup program says. The zip registers none.',
                'Linux: the Debian package\'s desktop entry, with `x-scheme-handler/<scheme>` among its MIME types, which the system\'s MIME tools take in as the package installs. The tar.gz registers none.',
            ],
        },
        {
            type: 'p',
            text: 'A link starts a Windows or Linux app again, with the link as its argument, so a scheme of the app\'s or of an extension\'s keeps a Windows or Linux app to one instance unless `instance({ single: false })` lets each run: the launch reaches the app that runs as [One instance](/reference/app/links/#one-instance) tells, its link as `open-url` and the event `second-instance` without it. macOS hands a link to the app that runs, and brings its window to the front.',
        },
        { type: 'h3', id: 'the-app-s-sites', text: 'The app\'s sites' },
        {
            type: 'p',
            text: 'On iOS and Android, `app({ links })` names the https links of the app\'s sites that open it in place of the browser, as `https://example.com/invite/42` does: a domain, lowercase, maybe with `*.` for its subdomains, then maybe the path its links start with.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    links: ['example.com/invite', 'www.example.com'],
}),`,
        },
        {
            type: 'p',
            text: 'They reach the page as the links of `app({ urlSchemes })` do, through `app.launchUrls()` and the event `open-url`, and an extension\'s own, in its `app:part.links`, reach its `onOpenUrl` alone: a link reaches the owner of the entry whose domain is the link\'s and whose path the link\'s decoded path starts with, as Android\'s `pathPrefix` does: of those, the one of the longest path, then a domain before a `*.` of it, then the longest domain. One entry has one owner, and two stop the build. An entry\'s path holds no `%` escape. Each site names the app, which the system checks before a link of it opens the app:',
        },
        {
            type: 'ul',
            items: [
                'iOS: the app\'s entitlements claim each domain, as `applinks:example.com`, which its App ID takes once its Associated Domains capability is on, as Xcode\'s automatic signing turns it on; the site serves `/.well-known/apple-app-site-association`, which names the app by its team and bundle id and the paths that open it.',
                'Android: each entry is an intent filter Android verifies, its path the filter\'s `pathPrefix`; the site serves `/.well-known/assetlinks.json`, which names the app by its id and the SHA-256 of the certificate it is signed with.',
            ],
        },
        { type: 'p', text: 'macOS, Windows and Linux hand no app an https link.' },

        { type: 'h2', id: 'user-activities', text: 'User activities' },
        {
            type: 'p',
            text: 'On iOS and macOS, `@crossbind/extension-activities`, which `crossbind add @crossbind/extension-activities` installs and lists, names in its call the types of the user activities the app continues, as Handoff does when its user picks up on one device what they did on another, in an app of the same team: a reverse-DNS name, as `com.example.notes.edit` is, or an intent\'s class, a letter or a digit, then letters, digits, `.`, `_` and `-`. A web page\'s, `NSUserActivityTypeBrowsingWeb`, is a site\'s link, which `app({ links })` takes.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import activities from '@crossbind/extension-activities';

export default {
    extensions: [activities({ types: ['com.example.notes.edit'] })],
};`,
        },
        {
            type: 'p',
            text: 'The page makes one of them the app\'s current activity, which its user\'s other devices offer to continue, with `app.setUserActivity()`: its `type`, what the page keeps in its `userInfo`, JSON values, and the http or https `webpageUrl` a device without the app opens instead. `null` makes none current. A type `activities({ types })` does not list rejects, as every other platform does.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { events } from '@crossbind/extension-app/page';
import { app } from '@crossbind/extension-activities/page';

await app.setUserActivity({
    type: 'com.example.notes.edit', userInfo: { note: 7 }, webpageUrl: 'https://example.com/notes/7',
});`,
        },
        {
            type: 'p',
            text: 'An activity the system continues the app with, the launch\'s own among them, reaches the page as the event `user-activity`, `{ type, userInfo, webpageUrl }`, which the `activities` extension holds, as [Events and callbacks](/reference/js/app/#events-and-callbacks) tells, until the page asks with `events.held(\'user-activity\')`:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `events.on('user-activity', open);
for (const activity of await events.held('user-activity')) open(activity);`,
        },
        {
            type: 'p',
            text: 'Its `userInfo` holds what the app that made it kept, a property list\'s values: a date as its ISO 8601 text, a URL and a UUID as theirs, and a set as an array. JSON has no bytes, so one that holds bytes reaches no page, and the app\'s output says why. An extension declares types of its own in its `app:part.activityTypes`, whose activities reach its native code alone, as [Launches and links](/reference/extension-api/links/#launches-and-links) tells. One type has one owner, `activities` or another extension; two stop the build. The app\'s Info.plist lists them all as `NSUserActivityTypes`, in the order the config lists their extensions, which a macOS development session\'s leaves out, as it does the schemes.',
        },

        { type: 'h2', id: 'quick-actions', text: 'Quick actions' },
        {
            type: 'p',
            text: 'On iOS and Android, `@crossbind/extension-shortcuts`, which `crossbind add @crossbind/extension-shortcuts` installs and lists, names in its call the quick actions a long press of the app\'s icon shows: each by its `type`, a letter or a digit, then letters, digits, `.`, `_` and `-`, with its `title`, and on iOS a `subtitle` and an `icon`, one of iOS\'s own by `UIApplicationShortcutIconType`\'s name without its prefix, as `compose`, `add` and `search` are. Android shows the app\'s icon beside each, with `app({ icon })`, and most launchers show four at most.',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import shortcuts from '@crossbind/extension-shortcuts';

export default {
    extensions: [shortcuts({ items: [{ type: 'new-note', title: 'New note', icon: 'compose' }] })],
};`,
        },
        {
            type: 'p',
            text: 'A tap reaches the page as the event `shortcut-item`, `{ type }`, the launch\'s own among them, which the `shortcuts` extension holds, as [Events and callbacks](/reference/js/app/#events-and-callbacks) tells, until the page asks with `events.held(\'shortcut-item\')`:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { events } from '@crossbind/extension-app/page';

events.on('shortcut-item', ({ type }) => run(type));
for (const { type } of await events.held('shortcut-item')) run(type);`,
        },
        {
            type: 'p',
            text: 'The app as built lists them in an iOS app\'s Info.plist as `UIApplicationShortcutItems`, and as an Android app\'s static shortcuts, whose labels are its resources. Android starts a static shortcut\'s tap in a task it empties first, which would end the page; the host\'s trampoline activity hands the tap to the activity that runs instead, which keeps it. An extension declares quick actions of its own in its `app:part.shortcutItems`, whose taps reach its native code alone, as [Launches and links](/reference/extension-api/links/#launches-and-links) tells. One type has one owner, `shortcuts` or another extension; two stop the build. The list, in the order the config lists their extensions, is fixed as the app is built, and a desktop has none.',
        },

        { type: 'h2', id: 'files', text: 'Files' },
        {
            type: 'p',
            text: '`app({ fileTypes })` names the types of files the app opens, as a double-click on `map.geojson` in Finder or Explorer, a file manager\'s Open with and a phone\'s Files app open it:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `app({
    fileTypes: [{ name: 'GeoJSON', extensions: ['geojson'], mimeTypes: ['application/geo+json'] }],
}),`,
        },
        {
            type: 'p',
            text: 'A type has the name the system shows its files\' kind by, on one line, the extensions of its files, lowercase and without the dot, and maybe the MIME types Android and Linux match them by, its `role`, `\'editor\'` by default or `\'viewer\'`, and the `contentTypes` Apple\'s platforms know a type by that they have of their own, as `public.comma-separated-values-text` is CSV\'s. The page asks for the files that opened the app, the launch\'s own among them, with `app.launchFiles()`, and from then on hears of each opening as the event `open-files`, of `{ paths }`, while it listens:',
        },
        {
            type: 'code',
            file: 'JavaScript',
            code: `import { app, events } from '@crossbind/extension-app/page';

events.on('open-files', ({ paths }) => paths.forEach(open));
for (const path of await app.launchFiles()) open(path);`,
        },
        {
            type: 'p',
            text: 'Each path is absolute. The host\'s `files` extension holds them for the page as it holds links, so listening first, then asking, misses none, and hands the page as well the files of a type no extension owns. An extension declares types of its own in its `app:part.fileTypes`, whose files reach its native code alone, through `onOpenFiles`, as [The native side](/reference/extension-api/native/) tells. One extension of a file has one owner, the app or an extension, and two stop the build.',
        },
        {
            type: 'p',
            text: 'In an app that opens files, a desktop launch\'s arguments are its files: each argument but an empty one, one that starts with `-` and a URL other than a `file:` one, which stands for its decoded path without its query, is a file, whether it is there or not, absolute against the folder the app was launched in. A `file:` URL of a host other than `localhost`, as a Windows share\'s, or whose path holds a NUL stays an argument. `myapp --verbose map.geojson notes.txt` opens both files and leaves `app.launchArgs()` and `second-instance` with `--verbose`, so such an app takes its options as `--profile=work`. An app that declares no type keeps every argument.',
        },
        { type: 'p', text: 'The app as built tells each system its types, its extensions\' as well:' },
        {
            type: 'ul',
            items: [
                'macOS: its Info.plist\'s document types, by their extensions or their content types. Finder, the Dock and `open -a` hand the app that runs its files, and a development session\'s app claims none.',
                'iOS: its Info.plist\'s document types, by their content types, else by a type the app declares from the type\'s extensions and MIME types, named after its bundle id. A document opens where it is, which the app may read and write as long as it runs.',
                'Android: its activity\'s intent filters, by the type\'s MIME types, else by its extensions, which a provider\'s path shows or not. Other apps hand it a file as a `content:` address alone: the app takes no `file:` one, nor a file of a provider of its own that other apps cannot read, which it would read for whichever app opened it. The host copies each file into the app\'s cache, of the name it had, cut to 255 bytes before its extension, in a folder of its own, and hands the copy\'s path, which native code opens: what changes the copy does not reach the file. A file reaches the owner of the MIME type it came with, where one owner\'s types alone list it, before the owner of its name\'s extension. The app\'s next process empties the folder as it starts.',
                'Windows: the setup program registers each extension for its user under `HKEY_CURRENT_USER\\Software\\Classes`, so that Open with lists the app, and makes the app the extension\'s default, keeping the default before beside it, which the uninstaller restores; a default its user chose in Windows\' settings stays theirs. An update registers its release\'s types anew. The zip registers none.',
                'Linux: the Debian package\'s desktop entry lists the types\' MIME types, and its MIME package, `/usr/share/mime/packages/<name>.xml`, their extensions, under one of the app\'s for a type that gives none. The tar.gz registers none.',
            ],
        },
        {
            type: 'p',
            text: 'A file starts a Windows or Linux app again, with its path as its argument, so a type of the app\'s or of an extension\'s keeps a Windows or Linux app to one instance unless `instance({ single: false })` lets each run, as a scheme does.',
        },
    ],
};
