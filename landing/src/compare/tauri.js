import { CROSSBIND, GREET_RS, TAURI } from './greet.js';
import { h2, inBoth, measured, newRustProject, p, versusPage } from './page.js';
import { DESKTOP, LABELS } from './results.js';
import { DESKTOPS, NATIVE_ON_WEB, NODE_APIS, ONE_MAC, PHONES, comparedApps, factsOf } from './tools.js';

// Both apps hold the same Rust function, so crossbind's numbers here are its Rust app's.
const MEASURED = ['appSize', 'memory', 'startup', 'build'];
const MEASURED_APPS = ['crossbind-rust', 'tauri'];

export default versusPage('Tauri', {
    headTitle: 'crossbind vs Tauri: apps, web and server from one codebase',
    description: 'Tauri builds desktop and mobile apps around a Rust core. crossbind starts from your JavaScript project and also builds for web, server, CLI and React Native.',
    lede: 'Tauri builds desktop and mobile apps. crossbind builds them too, and takes the same code to the web, the server and the command line.',
    is: 'has a Rust core, which the page calls through commands and plugins.',
    table: comparedApps(['crossbind', 'Tauri'], [
        'Programming language', 'C++', 'Rust', NATIVE_ON_WEB, 'Web engine', 'Native UI', NODE_APIS, DESKTOPS, PHONES, ...MEASURED.map((key) => LABELS[key]),
        ONE_MAC, 'Installers', 'Auto-update', 'App stores', 'Store upload', 'License',
    ], DESKTOP.rows(MEASURED_APPS, MEASURED)),
    reasons: {
        crossbind: [
            'You want to write the whole app in JavaScript, with no Rust project to maintain.',
            'You have C++ code to call from the page.',
            'You want to use the same C++ or Rust code in browsers, Node.js or React Native too.',
        ],
        Tauri: [
            'You want to write the core of the app in Rust.',
            'You need global shortcuts or start at login. Tauri has a plugin for each, and crossbind does not have them yet.',
            'You ship to Linux as an AppImage, Snap, Flatpak or rpm package.',
        ],
    },
    code: [
        h2('code', 'Call Rust from the page'),
        p('You only need this if your app uses native code. Both pages call the same function:'),
        inBoth('Tauri', [
            GREET_RS,
            CROSSBIND.rust,
            p('The build generates the binding. To start a project:'),
            newRustProject('Desktop App'),
        ], TAURI),
        p('crossbind imports a C++ header the same way. In Tauri, Rust calls the C++ code, for example through the [cxx](https://cxx.rs/) crate.'),
    ],
    source: measured({
        ...factsOf('Tauri'),
        what: 'the same small app',
        study: DESKTOP,
        version: DESKTOP.versions.tauri,
        note: 'App size is the macOS disk image, and memory counts every process.',
    }),
    updatedAt: DESKTOP.measuredAt,
});
