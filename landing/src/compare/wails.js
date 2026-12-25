import { CROSSBIND, GREET_H, WAILS } from './greet.js';
import { h2, inBoth, measured, newProject, p, shell, versusPage } from './page.js';
import { APP_ROWS, DESKTOP, LABELS } from './results.js';
import { DESKTOPS, NATIVE_ON_WEB, NODE_APIS, ONE_MAC, PHONES, comparedApps, factsOf } from './tools.js';

export default versusPage('Wails', {
    headTitle: 'crossbind vs Wails: write your app in JavaScript or in Go',
    description: 'Wails pairs a web page with a Go program, on desktops and phones. crossbind needs no Go: write the app in JavaScript, and import C++ or Rust when you need it.',
    lede: 'Wails builds desktop and mobile apps with Go behind a web page. With crossbind you write the whole app in JavaScript, and call C++ or Rust only where you need it.',
    is: 'pairs a web page with a Go program, whose methods the page calls.',
    table: comparedApps(['crossbind', 'Wails'], [
        'Programming language', 'C++ and Rust', NATIVE_ON_WEB, 'Web engine', 'Native UI', NODE_APIS, DESKTOPS, PHONES, 'Web', 'Server', ...APP_ROWS.map((key) => LABELS[key]), ONE_MAC, 'Installers', 'Auto-update', 'App stores', 'Store upload', 'License',
    ], DESKTOP.rows(['crossbind', 'wails'], APP_ROWS)),
    reasons: {
        crossbind: [
            'You want to write the whole app in JavaScript or TypeScript.',
            'You have C++ or Rust code to call from the page.',
            'You want the same native code in browsers, Node.js or React Native.',
        ],
        Wails: [
            'You write Go, or have a Go program that needs a window.',
            'You need global shortcuts or start at login. crossbind does not have these yet.',
            'You ship to Linux as an AppImage, rpm or Arch package.',
        ],
    },
    code: [
        h2('code', 'Call C++ from the page'),
        p('You only need this if your app uses C++. Both pages call the same function:'),
        GREET_H,
        inBoth('Wails', [
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Desktop App'),
        ], [
            ...WAILS,
            p('To start a project:'),
            shell('wails3 init -n my-app -t vanilla-js'),
        ]),
        p('In Wails the page calls Go, and Go calls the C++ code through [cgo](https://pkg.go.dev/cmd/cgo). Code that is already in Go needs only the Go file. `changeme` is what a new project calls its Go module.'),
    ],
    source: measured({
        ...factsOf('Wails'),
        what: 'the same small app',
        study: DESKTOP,
        version: DESKTOP.versions.wails,
        note: 'App size is the macOS disk image, and memory counts every process.',
    }),
    updatedAt: DESKTOP.measuredAt,
});
