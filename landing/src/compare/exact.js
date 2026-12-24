import { documented, h2, inBoth, newReactApp, p, shell, versusPage } from './page.js';
import { CROSSBIND, EXACT } from './screen.js';
import { DESKTOPS, FACTS_READ_AT, NATIVE_ON_WEB, ONE_MAC, PHONES, SWIFT_KOTLIN, UPDATES, comparedApps, factsOf } from './tools.js';

export default versusPage('Exact', {
    headTitle: 'crossbind vs Exact: one codebase for web, mobile and desktop',
    description: 'Both build one codebase for web, mobile and desktop. Exact has its own UI language and native views. crossbind takes your HTML and CSS, C++ and Rust.',
    lede: 'Exact builds web, phone and desktop apps from a UI language of its own. crossbind builds them from the HTML, CSS and JavaScript you already have.',
    is: 'builds the screens from Contract, a UI language of its own, with the logic in TypeScript or Rust.',
    table: comparedApps(['crossbind', 'Exact'], [
        'Programming language', 'UI', 'Web engine', 'Native UI', 'C++ and Rust', NATIVE_ON_WEB, SWIFT_KOTLIN, PHONES, DESKTOPS, 'Web', ONE_MAC, UPDATES, 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You want to use HTML, CSS and the npm packages you know.',
            'You want to build for every system on one Mac.',
            'You want to use C++ and Rust libraries on every platform, browsers included.',
        ],
        Exact: [
            'You want native views on phones and on macOS.',
            'You want a compiler that checks screens, state and data together.',
            'You want the same app in a terminal too.',
        ],
    },
    code: [
        h2('code', 'The same screen in both'),
        p('A field for a name, and a greeting that follows it:'),
        inBoth('Exact', [
            ...CROSSBIND,
            p('Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:'),
            newReactApp,
        ], [
            ...EXACT,
            p('Exact is built from source for now. To install it, start a project and open it in the iOS Simulator:'),
            shell(
                'git clone https://github.com/expo/exact.git',
                'cd exact',
                'bun install --frozen-lockfile',
                'cargo install --locked --path cli',
                'cp -R apps/hello ../my-app',
                'cd ../my-app',
                'exact dev ios',
            ),
        ]),
    ],
    source: documented({ ...factsOf('Exact'), note: 'Exact calls itself an early preview, and crossbind is in beta.' }),
    updatedAt: FACTS_READ_AT,
});
