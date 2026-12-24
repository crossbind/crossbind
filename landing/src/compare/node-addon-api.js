import { fill } from '../i18n/index.js';
import { CROSSBIND, GREET_H, NODE_ADDON_API } from './greet.js';
import { h2, inBoth, measured, newProject, p, shell, versusPage } from './page.js';
import { LABELS, NODE } from './results.js';
import { comparedBindings, factsOf } from './tools.js';

const { versions } = NODE;
const MEASURED = ['addonSize', 'calls', 'build'];

export default versusPage('node-addon-api', {
    headTitle: 'crossbind vs node-addon-api: C++ for Node.js, web and mobile',
    description: 'With node-addon-api you write a Node.js addon by hand. crossbind reads your C++ header, and builds the same code for browsers, React Native and apps.',
    lede: 'node-addon-api helps you write Node.js addons by hand in C++. crossbind writes the binding for you, and takes the same C++ to browsers, React Native, and desktop and mobile apps.',
    is: 'is a set of C++ classes over Node-API, from the Node.js project. You write the binding with them.',
    table: comparedBindings(['crossbind', 'node-addon-api'], [
        'Languages', 'Bindings', 'TypeScript types', 'Node.js', 'Electron', 'Browser', 'React Native', 'Async functions', 'Ready-made libraries', ...MEASURED.map((key) => LABELS[key]), 'License',
    ], NODE.rows(['crossbind', 'node-addon-api'], MEASURED)),
    reasons: {
        crossbind: [
            'You want to import a C++ header without writing bindings.',
            'You want the same C++ in browsers, React Native or an app.',
            'You want libraries such as GDAL, SQLite and OpenSSL ready to install from npm.',
        ],
        'node-addon-api': [
            'You only need Node.js or Electron, and want the smallest addon.',
            'You want to decide yourself how each value passes between C++ and JavaScript.',
            'You want C++ functions that run in the background and return a promise.',
        ],
    },
    code: [
        h2('code', 'Call C++ from Node.js'),
        p('Both programs call the same function:'),
        GREET_H,
        inBoth('node-addon-api', [
            CROSSBIND.nodeCpp,
            p('To start a project:'),
            newProject('Backend Node.js Node-API'),
            p('To build and run it:'),
            shell('node --import crossbind/node/dev src/main.mjs'),
        ], [
            ...NODE_ADDON_API,
            p('To build and run it:'),
            shell('npm install node-addon-api', 'npx node-gyp rebuild', 'node main.js'),
        ]),
        p('The [node-addon-api documentation](https://github.com/nodejs/node-addon-api/blob/main/doc/README.md) explains these files. In an Electron app, crossbind [builds the addon](/guide/electron/) for you.'),
    ],
    source: measured({
        ...factsOf('node-addon-api'),
        what: 'the same addon',
        study: NODE,
        version: versions['node-addon-api'],
        note: fill('Both are release builds, and ran in Node.js {node}.', { node: versions.node }),
    }),
    updatedAt: NODE.measuredAt,
});
