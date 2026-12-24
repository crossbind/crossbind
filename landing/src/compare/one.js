import { documented, h2, inBoth, newReactApp, p, shell, versusPage } from './page.js';
import { CROSSBIND, ONE } from './screen.js';
import { DESKTOPS, FACTS_READ_AT, ONE_MAC, PHONES, SWIFT_KOTLIN, UPDATES, comparedApps, factsOf } from './tools.js';

export default versusPage('One', {
    headTitle: 'crossbind vs One: HTML and CSS apps on every platform',
    description: 'Both turn HTML, CSS and JavaScript into web, phone and desktop apps. One draws React natively. crossbind takes any web framework, and your C++ and Rust.',
    lede: 'One runs the same React, HTML and CSS on the web and as native apps, without a web view. crossbind shows your page in the system\'s web view, with any framework, and adds C++ and Rust.',
    is: 'is a React framework that runs on the web, and draws the same HTML and CSS with native views in apps.',
    table: comparedApps(['crossbind', 'One'], [
        'Programming language', 'UI', 'Web engine', 'Native UI', 'C++ and Rust', SWIFT_KOTLIN, PHONES, DESKTOPS, 'Web', 'Server', ONE_MAC, UPDATES, 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You use Vue, Svelte or plain JavaScript, or a React library that needs a browser.',
            'You want to release on Google Play or for Windows now.',
            'You have C++ or Rust code to call.',
        ],
        One: [
            'You want native views, and still write React with HTML and CSS.',
            'You want server code and API routes in the same framework.',
            'You want to update your iPhone app without a store review.',
        ],
    },
    code: [
        h2('code', 'The same screen in both'),
        p('A field for a name, and a greeting that follows it:'),
        inBoth('One', [
            ...CROSSBIND,
            p('Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:'),
            newReactApp,
        ], [
            ...ONE,
            p('To start a project and open it in the iOS Simulator:'),
            shell('one create my-app', 'cd my-app', 'one dev --target ios-simulator'),
        ]),
    ],
    source: documented({ ...factsOf('One'), note: 'One is in alpha, and crossbind is in beta.' }),
    updatedAt: FACTS_READ_AT,
});
