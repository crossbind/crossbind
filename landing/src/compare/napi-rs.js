import { fill } from '../i18n/index.js';
import { CROSSBIND, GREET_RS, NAPI_RS } from './greet.js';
import { h2, inBoth, measured, newRustProject, p, shell, versusPage } from './page.js';
import { LABELS, NODE } from './results.js';
import { comparedBindings, factsOf } from './tools.js';

const { versions } = NODE;
const MEASURED = ['addonSize', 'calls', 'build'];

export default versusPage('napi-rs', {
    headTitle: 'crossbind vs napi-rs: Rust for Node.js, web and mobile',
    description: 'napi-rs builds Node.js addons from Rust. crossbind takes one Rust or C++ library to Node.js, browsers, React Native, and desktop and mobile apps.',
    lede: 'napi-rs builds Node.js addons from Rust. crossbind builds them from Rust and C++, and takes the same code to browsers, React Native, and desktop and mobile apps.',
    is: 'builds a Node.js addon from Rust code that you mark with `#[napi]`.',
    table: comparedBindings(['crossbind', 'napi-rs'], [
        'Languages', 'Bindings', 'TypeScript types', 'Node.js', 'Electron', 'Browser', 'React Native', 'Async Rust functions', ...MEASURED.map((key) => LABELS[key]), 'License',
    ], NODE.rows(['crossbind-rust', 'napi-rs'], MEASURED)),
    reasons: {
        crossbind: [
            'You want to import a Rust file as it is, without attributes.',
            'You want the same code in React Native or in an app too.',
            'You have C++ code as well.',
        ],
        'napi-rs': [
            'You only need Node.js, and want the smallest addon and the fastest calls.',
            'You want async Rust functions that return a promise.',
            'You publish the addon on npm, and want a template that builds and publishes a package for each platform.',
        ],
    },
    code: [
        h2('code', 'Call Rust from Node.js'),
        p('Both programs call the same function:'),
        inBoth('napi-rs', [
            GREET_RS,
            CROSSBIND.nodeRust,
            p('To start a project:'),
            newRustProject('Backend Node.js Node-API'),
            p('To build and run it:'),
            shell('node --import crossbind/node/dev src/main.mjs'),
        ], [
            ...NAPI_RS,
            p('To start a project:'),
            shell('npx -p @napi-rs/cli napi new my-addon'),
            p('To build and run it:'),
            shell('npm run build', 'node main.mjs'),
        ]),
    ],
    source: measured({
        ...factsOf('napi-rs'),
        what: 'the same addon',
        study: NODE,
        version: versions.napi,
        note: fill('Both are release builds, and ran in Node.js {node}.', { node: versions.node }),
    }),
    updatedAt: NODE.measuredAt,
});
