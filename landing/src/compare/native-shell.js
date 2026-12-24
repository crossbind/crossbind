import { documented, h2, inBoth, newReactApp, p, shell, versusPage } from './page.js';
import { CROSSBIND, NATIVE_SHELL } from './screen.js';
import { DESKTOPS, FACTS_READ_AT, NATIVE_ON_WEB, ONE_MAC, PHONES, UPDATES, comparedApps, factsOf } from './tools.js';

export default versusPage('Native Shell', {
    headTitle: 'crossbind vs Native Shell: web or native UI for your app',
    description: 'Native Shell builds apps from native views, in TSX or Rust. crossbind builds them from HTML and CSS, so one codebase runs on the web, phones and desktops.',
    lede: 'Native Shell builds apps from native views for phones, desktops, the web and the terminal. crossbind builds apps for phones, desktops and the web from your HTML and CSS, and adds C++.',
    is: 'builds apps from native views, written in TSX or entirely in Rust.',
    table: comparedApps(['crossbind', 'Native Shell'], [
        'Programming language', 'UI', 'Web engine', 'Native UI', 'C++ and Rust', NATIVE_ON_WEB, PHONES, DESKTOPS, 'Web', 'CLI', ONE_MAC, UPDATES, 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You have a web app, and want to keep its HTML, CSS and npm packages.',
            'You have C++ code to call.',
            'You want to build for every system on one Mac.',
        ],
        'Native Shell': [
            'You want native views on phones and on desktops.',
            'You want to write the whole app in Rust.',
            'You want to update the app without a store review.',
        ],
    },
    code: [
        h2('code', 'The same screen in both'),
        p('A field for a name, and a greeting that follows it:'),
        inBoth('Native Shell', [
            ...CROSSBIND,
            p('Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:'),
            newReactApp,
        ], [
            ...NATIVE_SHELL,
            p('To start a project and open it in the iOS Simulator:'),
            shell('nsh init my-app --template ts', 'cd my-app', 'nsh run --target ios-simulator'),
        ]),
    ],
    source: documented(factsOf('Native Shell')),
    updatedAt: FACTS_READ_AT,
});
