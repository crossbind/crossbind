import { CREATE_COMMAND } from '../../../data.js';
import { CATEGORY_GROUPS } from '../../../extensions/categories.js';
import { fill } from '../../../i18n/index.js';

export default {
    slug: 'extension-api/packaging',
    title: 'Packaging and testing',
    description: 'What an extension\'s package holds, and how to test it.',
    lede: 'What an extension\'s package holds, and how it is tested.',
    blocks: [
        { type: 'h2', id: 'the-package', text: 'The package' },
        { type: 'p', text: 'An extension\'s `package.json`:' },
        {
            type: 'ul',
            items: [
                'names it `@<scope>/extension-<name>`, or `crossbind-extension-<name>` without a scope;',
                'exports the descriptor at the package root and the page functions through `./page`;',
                'lists the native sources in `files`;',
                'names the crossbind versions it works with as a peer dependency of `crossbind`;',
                'has the keyword `crossbind-extension`, by which npm finds extensions;',
                'has the license of the code it carries, its own and any it wraps, as an SPDX expression.',
            ],
        },
        {
            type: 'p',
            text: 'Install a packed copy in a clean project to check that the package root exposes the descriptor and the page entry has its types.',
        },
        {
            type: 'p',
            text: 'Its `crossbind.extension.js` gives the extension\'s `contract`, as [Versions](/reference/extension-api/descriptor/#versions) says. The native code an extension builds from is in the package, pinned with it; a build downloads none.',
        },
        {
            type: 'p',
            text: fill('`{create} -- <name> Extension` scaffolds one, `crossbind-extension-<name>`, from `examples/app-extension`.', { create: CREATE_COMMAND }),
        },

        { type: 'h2', id: 'categories', text: 'Extension categories' },
        {
            type: 'p',
            text: 'Choose one `crossbind.category` ID for the feature your extension exposes. The catalog derives the group from that ID. Community packages with a missing or unknown ID appear under Other. Add search terms to npm `keywords`.',
        },
        {
            type: 'code', file: 'package.json',
            code: `{
    "crossbind": { "category": "payments" },
    "keywords": ["crossbind-extension", "payments", "checkout"]
}`,
        },
        {
            type: 'table',
            head: ['Group', 'Categories'],
            rows: CATEGORY_GROUPS.map(({ label, categories }) => [label, categories.map(({ id }) => '`' + id + '`').join(', ')]),
        },

        { type: 'h2', id: 'testing', text: 'Testing' },
        {
            type: 'p',
            text: 'Native code has its checks in an app: the page calls the extension\'s functions and checks what they answer, on each platform the extension takes. crossbind\'s own run in `e2e/desktop-app`, whose page checks the clipboard on macOS, Linux, Windows, the iOS Simulator and the Android emulator, and the page\'s requests through extensions of its own that take the roles `page-dialogs`, `page-permissions`, `page-downloads` and `page-navigation`, with functions of the roles\' names: a download saved and one cancelled, without a dialog, and navigations of the top frame and a frame refused, each of the page that made it. Its probe extension takes every part an extension adds to an app, as its page checks: C beside C++, with folders and macros of its own, an Apple app\'s Info.plist key, an iOS app\'s privacy reasons, an Android app\'s permission, manifest elements and resources, `invoke()`, `onStart` before the window, `onWindow`\'s window, the app\'s, `appId()`, `onPage` with the page each call comes from, a hook of a role it does not hold, which the host refuses, the window\'s `onClose`, `onActive`, `onQuitRequest`, macOS\'s `onReopen`, the files of its type and the https links of its site, which reach it as the app\'s own reach the page, its route, a body and a file in its ranges, with the page that asks, calls with messages, cancels and bytes, of its C++ and on Android of its Java, the files it carries, the Dock\'s menu, the user activities and quick action taps it hands the app\'s delegates, as the system does, the host\'s notification center, as a notification is shown and answered, the push token and a silent push, and its events through `registry.events()`, for every page, for the page in front, for one page and held, as a desktop page opens a second window and the probe sees each close. It serves origins of the role `project` too, whose proxy fetches the built page from the run\'s endpoint, as from a dev server, and the page opens one in its window: what the page gets there, the roles of its calls, the tokens, frames and navigations of each origin, the origin\'s end and its storage when served again, the host\'s `fetch()` and the proxy. `e2e/app-page-requests` keeps the host\'s own, whose dialogs its run answers as the app\'s user would, on Linux and Windows. The JavaScript is unit-tested as any package\'s.',
        },
    ],
};
