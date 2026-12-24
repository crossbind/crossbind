import { fill } from '../i18n/index.js';
import { CROSSBIND, ELECTRON, GREET_H } from './greet.js';
import { h2, inBoth, measured, newProject, p, versusPage } from './page.js';
import { DESKTOP, LABELS } from './results.js';
import { DESKTOPS, NATIVE_ON_WEB, NODE_APIS, ONE_MAC, PHONES, comparedApps, factsOf } from './tools.js';

const MEASURED = ['appSize', 'memory', 'startup', 'build'];
const [ourSize, theirSize] = ['crossbind', 'electron'].map((tool) => DESKTOP.valueOf(tool, 'appSize'));

export default versusPage('Electron', {
    headTitle: 'crossbind vs Electron: apps for desktop, mobile and web',
    description: fill('Electron builds desktop apps with Chromium inside. crossbind builds one codebase for desktop, mobile, web and server, and the same app is {ourSize}, not {theirSize}.', { ourSize, theirSize }, ['ourSize', 'theirSize']),
    lede: 'Electron builds desktop apps. crossbind builds them too, and takes the same code to phones, the web and the server.',
    is: 'puts Chromium and Node.js inside every app.',
    table: comparedApps(['crossbind', 'Electron'], [
        'Programming language', 'C++ and Rust', NATIVE_ON_WEB, 'Web engine', 'Native UI', NODE_APIS, DESKTOPS, PHONES, ...MEASURED.map((key) => LABELS[key]),
        ONE_MAC, 'Installers', 'Auto-update', 'App stores', 'Store upload', 'License',
    ], DESKTOP.rows(['crossbind', 'electron'], MEASURED)),
    reasons: {
        crossbind: [
            'You want the same app on desktops and phones.',
            fill('You want a small app: {ourSize} instead of {theirSize}.', { ourSize, theirSize }, ['ourSize', 'theirSize']),
            'You have C++ or Rust code to call from the page.',
        ],
        Electron: [
            'Your app needs Node.js, or npm packages that use it.',
            'Every user should get the same browser engine.',
            'You need global shortcuts, start at login, or an AppImage, Snap, Flatpak or rpm package. crossbind does not have these yet.',
        ],
    },
    code: [
        h2('code', 'Call C++ from the page'),
        p('You only need this if your app uses C++. Both pages call the same function:'),
        GREET_H,
        inBoth('Electron', [
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Desktop App'),
        ], ELECTRON),
        p('[Electron\'s guide](https://www.electronjs.org/docs/latest/tutorial/native-code-and-electron) explains these files. If you stay with Electron, crossbind can [build the addon](/guide/electron/) for you.'),
    ],
    source: measured({
        ...factsOf('Electron'),
        what: 'the same small app',
        study: DESKTOP,
        version: DESKTOP.versions.electron,
        note: 'App size is the macOS disk image, and memory counts every process.',
    }),
    updatedAt: DESKTOP.measuredAt,
});
