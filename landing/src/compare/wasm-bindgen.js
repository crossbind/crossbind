import { CROSSBIND, GREET_RS, WASM_BINDGEN } from './greet.js';
import { h2, inBoth, measured, newRustProject, p, shell, versusPage } from './page.js';
import { LABELS, WEB } from './results.js';
import { BROWSER_APIS, comparedBindings, factsOf } from './tools.js';
import { MEASURED, WEB_NOTE, aboutWorker } from './web.js';

export default versusPage('wasm-bindgen', {
    headTitle: 'crossbind vs wasm-bindgen: Rust for web, mobile and Node.js',
    description: 'wasm-bindgen connects Rust to JavaScript in WebAssembly. crossbind needs no attributes, and builds the same Rust for Node.js, React Native and apps.',
    lede: 'wasm-bindgen connects Rust to JavaScript in browsers. crossbind does that without attributes, and builds the same Rust natively for Node.js, React Native, desktop and mobile.',
    is: 'connects Rust functions marked with `#[wasm_bindgen]` to JavaScript, in WebAssembly.',
    table: comparedBindings(['crossbind', 'wasm-bindgen'], [
        'Languages', 'Bindings', 'TypeScript types', 'Browser', 'Node.js', 'React Native', 'Desktop and mobile apps', 'Web worker', 'Async Rust functions', BROWSER_APIS, ...MEASURED.map((key) => LABELS[key]), 'License',
    ], WEB.rows(['crossbind-rust', 'wasm-bindgen'], MEASURED)),
    reasons: {
        crossbind: [
            'You want to import a Rust file as it is, without attributes.',
            'You want the same Rust, built natively, in Node.js, React Native or an app.',
            'You have C++ code as well.',
        ],
        'wasm-bindgen': [
            'You only need the browser, and want the smallest bundle.',
            'Your Rust code uses the DOM, `fetch` or other browser APIs.',
            'You want async Rust functions that return a promise.',
        ],
    },
    code: [
        h2('code', 'Call Rust from the page'),
        p('Both pages call the same function:'),
        inBoth('wasm-bindgen', [
            GREET_RS,
            CROSSBIND.rust,
            p('The build generates the binding. To start a project:'),
            newRustProject('Web React Vite'),
        ], [
            ...WASM_BINDGEN,
            p('To start a project:'),
            shell('cargo new --lib greet'),
        ]),
        aboutWorker('crossbind-rust'),
        p('The [wasm-bindgen guide](https://wasm-bindgen.github.io/wasm-bindgen/examples/without-a-bundler.html) explains these files.'),
    ],
    source: measured({
        ...factsOf('wasm-bindgen'),
        what: 'the same page',
        study: WEB,
        version: WEB.versions['wasm-bindgen'],
        note: WEB_NOTE,
    }),
    updatedAt: WEB.measuredAt,
});
