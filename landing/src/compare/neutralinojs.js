import { CROSSBIND, GREET_H, NEUTRALINO } from './greet.js';
import { h2, inBoth, measured, newProject, p, shell, versusPage } from './page.js';
import { APP_ROWS, DESKTOP, LABELS } from './results.js';
import { DESKTOPS, NATIVE_ON_WEB, NODE_APIS, ONE_MAC, PHONES, comparedApps, factsOf } from './tools.js';

export default versusPage('Neutralinojs', {
    headTitle: 'crossbind vs Neutralinojs: web, desktop and mobile apps',
    description: 'Neutralinojs turns a web page into a desktop app without compiling anything. crossbind also builds for phones, and calls your C++ and Rust from JavaScript.',
    lede: 'Neutralinojs turns a web page into a desktop app without a compiler. crossbind also builds it for phones, and lets the page call C++ and Rust.',
    is: 'opens a web page as a desktop app, with a ready-made JavaScript API for files, commands and windows.',
    table: comparedApps(['crossbind', 'Neutralinojs'], [
        'Programming language', 'C++ and Rust', NATIVE_ON_WEB, 'Web engine', 'Native UI', NODE_APIS, DESKTOPS, PHONES, 'Web', 'Server', ...APP_ROWS.map((key) => LABELS[key]), ONE_MAC, 'Installers', 'Auto-update', 'App stores', 'Store upload', 'License',
    ], DESKTOP.rows(['crossbind', 'neutralinojs'], APP_ROWS)),
    reasons: {
        crossbind: [
            'You want the same app on phones too.',
            'You want to call C++ or Rust functions straight from the page.',
            'You want installers and store uploads from the same tool.',
        ],
        Neutralinojs: [
            'You do not want to install a compiler, an SDK or Docker.',
            'You want to read files and run commands from JavaScript, without native code.',
            'Your native code is a program of its own, in any language.',
        ],
    },
    code: [
        h2('code', 'Call C++ from the page'),
        p('You only need this if your app uses C++. Both pages use the same function:'),
        GREET_H,
        inBoth('Neutralinojs', [
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Desktop App'),
        ], [
            ...NEUTRALINO,
            p('To start a project:'),
            shell('npx @neutralinojs/neu create my-app'),
        ]),
        p('In Neutralinojs, C++ is a program of its own: the page runs it and reads what it prints. An [extension](https://neutralino.js.org/docs/how-to/extensions-overview) keeps such a program running, and talks to it through a WebSocket.'),
    ],
    source: measured({
        ...factsOf('Neutralinojs'),
        what: 'the same small app',
        study: DESKTOP,
        version: DESKTOP.versions.neutralinojs,
        note: 'App size is the macOS disk image, which we made ourselves for Neutralinojs, and memory counts every process.',
    }),
    updatedAt: DESKTOP.measuredAt,
});
