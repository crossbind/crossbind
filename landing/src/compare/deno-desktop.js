import { fill } from '../i18n/index.js';
import { CROSSBIND, DENO, GREET_H } from './greet.js';
import { h2, inBoth, measured, newProject, p, shell, versusPage } from './page.js';
import { APP_ROWS, DESKTOP, LABELS } from './results.js';
import { DESKTOPS, NATIVE_ON_WEB, NODE_APIS, ONE_MAC, PHONES, comparedApps, factsOf } from './tools.js';

const [ourSize, theirSize] = ['crossbind', 'deno'].map((tool) => DESKTOP.valueOf(tool, 'appSize'));

export default versusPage('Deno desktop', {
    headTitle: 'crossbind vs Deno desktop: apps for desktop, mobile and web',
    description: 'Deno desktop turns a Deno program into a desktop app. crossbind also builds for phones, and runs your C++ and Rust in browsers, Node.js and React Native.',
    lede: 'Deno desktop turns a Deno program into a desktop app. crossbind builds desktop apps too, and the same code also becomes an iOS and Android app.',
    is: 'turns a Deno program into a desktop app that shows a web page.',
    table: comparedApps(['crossbind', 'Deno desktop'], [
        'Programming language', 'C++ and Rust', NATIVE_ON_WEB, 'Web engine', 'Native UI', NODE_APIS, DESKTOPS, PHONES, 'Web', 'Server', 'CLI', ...APP_ROWS.map((key) => LABELS[key]), ONE_MAC, 'Installers', 'Auto-update', 'App stores', 'Store upload', 'License',
    ], DESKTOP.rows(['crossbind', 'deno'], APP_ROWS)),
    reasons: {
        crossbind: [
            'You want the same app on phones too.',
            'You want to import a C++ header or a Rust file, without describing each function for FFI.',
            fill('You want a small app: {ourSize} instead of {theirSize}.', { ourSize, theirSize }, ['ourSize', 'theirSize']),
        ],
        'Deno desktop': [
            'Your app needs Node.js APIs, or npm packages that use them.',
            'You already use Deno for your server or your scripts.',
            'You want to build for every desktop from any computer, without Docker.',
        ],
    },
    code: [
        h2('code', 'Call C++ from the page'),
        p('You only need this if your app uses C++. Both pages call the same function:'),
        GREET_H,
        inBoth('Deno desktop', [
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Desktop App'),
        ], [
            ...DENO,
            p('To build the app:'),
            shell('deno desktop --allow-ffi \\\n  --include libgreet.dylib main.ts'),
        ]),
        p('In Deno, `main.ts` also serves the page, with `Deno.serve`. [Deno\'s guide](https://docs.deno.com/runtime/desktop/bindings/) explains how the page calls it.'),
    ],
    source: measured({
        ...factsOf('Deno desktop'),
        what: 'the same small app',
        study: DESKTOP,
        version: DESKTOP.versions.deno,
        measuredTool: 'Deno',
        note: 'App size is the macOS disk image, and memory counts every process.',
    }),
    updatedAt: DESKTOP.measuredAt,
});
