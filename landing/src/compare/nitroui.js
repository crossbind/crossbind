import { documented, h2, inBoth, newReactApp, p, shell, versusPage } from './page.js';
import { CROSSBIND, NITRO_UI } from './screen.js';
import { DESKTOPS, FACTS_READ_AT, NATIVE_PROJECTS, PHONES, SWIFT_KOTLIN, UPDATES, comparedApps, factsOf } from './tools.js';

export default versusPage('NitroUI', {
    headTitle: 'crossbind vs NitroUI: web or native UI for mobile apps',
    description: 'NitroUI builds iOS and Android apps from React and native views. crossbind builds them from HTML and CSS, together with desktop apps and the web version.',
    lede: 'NitroUI draws a React app with the phone\'s own native views. crossbind shows your HTML and CSS in the phone\'s web view, and builds the same app for desktops and the web.',
    is: 'renders React components as native iOS and Android views.',
    table: comparedApps(['crossbind', 'NitroUI'], [
        'Programming language', 'UI', 'Web engine', 'Native UI', 'C++ and Rust', SWIFT_KOTLIN, NATIVE_PROJECTS, PHONES, DESKTOPS, 'Web', UPDATES, 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You want to keep your HTML, CSS and web components.',
            'You want the same app on desktops and the web.',
            'You want to call C++ or Rust without writing a spec.',
        ],
        NitroUI: [
            'You build only for phones, and want every view to be native.',
            'You want to write the screens in React, and native code in Swift or Kotlin.',
            'You want native functions that answer at once, without a promise.',
        ],
    },
    code: [
        h2('code', 'The same screen in both'),
        p('A field for a name, and a greeting that follows it:'),
        inBoth('NitroUI', [
            ...CROSSBIND,
            p('Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:'),
            newReactApp,
        ], [
            ...NITRO_UI,
            p('To start a project and open it in the iOS Simulator:'),
            shell('bunx create-nitro-ui@latest MyApp', 'cd MyApp', 'bun run start # then press i'),
        ]),
    ],
    source: documented(factsOf('NitroUI')),
    updatedAt: FACTS_READ_AT,
});
