import { CROSSBIND, ELECTROBUN, GREET_H } from './greet.js';
import { documented, h2, inBoth, newProject, p, shell, versusPage } from './page.js';
import { DESKTOPS, FACTS_READ_AT, NATIVE_ON_WEB, NODE_APIS, ONE_MAC, PHONES, comparedApps, factsOf } from './tools.js';

export default versusPage('Electrobun', {
    headTitle: 'crossbind vs Electrobun: desktop, mobile and web apps',
    description: 'Electrobun builds desktop apps in TypeScript on Bun. crossbind builds one codebase for desktop, mobile, web and server, and imports C++ and Rust directly.',
    lede: 'Electrobun builds desktop apps in TypeScript. crossbind builds them too, and takes the same code to phones, the web and the server.',
    is: 'opens your web page in a desktop window, with a main process in TypeScript that runs on Bun.',
    table: comparedApps(['crossbind', 'Electrobun'], [
        'Programming language', 'C++ and Rust', NATIVE_ON_WEB, 'Web engine', 'Native UI', NODE_APIS, DESKTOPS, PHONES, ONE_MAC, 'Installers', 'Auto-update', 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You want the same app on desktops and phones.',
            'You want to call C++ or Rust from the page, with the binding written for you.',
            'You want to build for macOS, Windows and Linux on one Mac.',
        ],
        Electrobun: [
            'You want the main process in TypeScript, with Bun\'s APIs and npm packages.',
            'You want updates that download only what changed.',
            'You want to bundle Chromium, so every user gets the same browser engine.',
        ],
    },
    code: [
        h2('code', 'Call C++ from the page'),
        p('You only need this if your app uses C++. Both pages call the same function:'),
        GREET_H,
        inBoth('Electrobun', [
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Desktop App'),
        ], [
            ...ELECTROBUN,
            p('To start a project:'),
            shell('npx electrobun init'),
        ]),
        p('In Electrobun, the page asks the main process, which calls the library through Bun\'s [foreign function interface](https://bun.com/docs/runtime/ffi). Bun calls that interface experimental. `build.copy` in `electrobun.config.ts` puts the library inside the app, and `index.html` must load the page\'s script, `index.js`.'),
    ],
    source: documented(factsOf('Electrobun')),
    updatedAt: FACTS_READ_AT,
});
