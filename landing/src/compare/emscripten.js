import { CROSSBIND, EMSCRIPTEN, GREET_H } from './greet.js';
import { h2, inBoth, measured, newProject, p, versusPage } from './page.js';
import { LABELS, WEB } from './results.js';
import { comparedBindings, factsOf } from './tools.js';
import { MEASURED, WEB_NOTE, aboutWorker } from './web.js';

export default versusPage('Emscripten', {
    headTitle: 'crossbind vs Emscripten: C++ for web, mobile and desktop',
    description: 'Emscripten compiles C++ to WebAssembly. crossbind runs it for you, writes the bindings, and builds the same C++ for Node.js, React Native, desktop and mobile.',
    lede: 'Emscripten compiles C++ to WebAssembly. crossbind runs Emscripten for you, and also builds the same C++ natively for Node.js, React Native, desktop and mobile.',
    is: 'is the compiler itself. You write the bindings with embind and run `em++`.',
    table: comparedBindings(['crossbind', 'Emscripten'], [
        'Languages', 'Bindings', 'TypeScript types', 'Browser', 'Node.js', 'React Native', 'Desktop and mobile apps', 'Web worker', 'Ready-made libraries', ...MEASURED.map((key) => LABELS[key]), 'License',
    ], WEB.rows(['crossbind', 'emscripten'], MEASURED)),
    reasons: {
        crossbind: [
            'You want to import a C++ header without writing bindings.',
            'You want the same C++ in Node.js, in React Native or in an app too.',
            'You want libraries such as GDAL, SQLite and OpenSSL ready to install from npm.',
        ],
        Emscripten: [
            'You only need the browser, and want the smallest bundle.',
            'You want to choose every compiler option yourself.',
            'You are porting a whole C or C++ program, such as a game with SDL and OpenGL.',
        ],
    },
    code: [
        h2('code', 'Call C++ from the page'),
        p('Both pages call the same function:'),
        GREET_H,
        inBoth('Emscripten', [
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Web React Vite'),
        ], EMSCRIPTEN),
        aboutWorker('crossbind'),
        p('[Emscripten\'s guide](https://emscripten.org/docs/porting/connecting_cpp_and_javascript/embind.html) explains embind.'),
    ],
    source: measured({
        ...factsOf('Emscripten'),
        what: 'the same page',
        study: WEB,
        version: WEB.versions.emscripten,
        note: WEB_NOTE,
    }),
    updatedAt: WEB.measuredAt,
});
