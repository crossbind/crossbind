import { CROSSBIND, GREET_H, NITRO } from './greet.js';
import { h2, inBoth, measured, newProject, p, versusPage } from './page.js';
import { LABELS, PHONES } from './results.js';
import { comparedBindings, factsOf } from './tools.js';

const MEASURED = ['ios', 'android'];

export default versusPage('Nitro Modules', {
    headTitle: 'crossbind vs Nitro Modules: C++ for mobile, web and Node.js',
    description: 'Nitro Modules connects C++, Swift and Kotlin to React Native. crossbind takes one C++ or Rust library to React Native, browsers, Node.js and desktop apps.',
    lede: 'Nitro Modules connects C++, Swift and Kotlin to React Native. crossbind connects C++ and Rust, and the same code also runs in browsers, Node.js and desktop apps.',
    is: 'generates bindings for C++, Swift and Kotlin from a TypeScript spec that you write.',
    table: comparedBindings(['crossbind', 'Nitro Modules'], [
        'Languages', 'Bindings', 'TypeScript types', 'React Native', 'Browser', 'Node.js', 'Apps without React Native', 'Async functions', 'Native views', ...MEASURED.map((key) => LABELS[key]), 'License',
    ], PHONES.rows(['crossbind', 'nitro'], MEASURED)),
    reasons: {
        crossbind: [
            'You want to import a C++ header or a Rust file without writing a spec.',
            'You want the same code on the web or in Node.js too.',
            'You want libraries such as GDAL, SQLite and OpenSSL ready to install from npm.',
        ],
        'Nitro Modules': [
            'You want to use the phone\'s own APIs from Swift or Kotlin.',
            'You want your own native views in React Native.',
            'You want native functions in React Native that run in the background and return a promise.',
        ],
    },
    code: [
        h2('code', 'Call C++ from React Native'),
        p('Both apps call the same function:'),
        GREET_H,
        inBoth('Nitro Modules', [
            CROSSBIND.phoneCpp,
            p('The build generates the binding. To start a project:'),
            newProject('Mobile "React Native" "Native CLI"'),
        ], NITRO),
        p('[Nitro\'s guide](https://nitro.margelo.com/docs/getting-started/how-to-build-a-nitro-module) explains these files. React Native\'s own [C++ Turbo Modules](https://reactnative.dev/docs/the-new-architecture/pure-cxx-modules) also start from a TypeScript spec and a C++ class, which you then register for iOS and for Android.'),
    ],
    source: measured({
        ...factsOf('Nitro Modules'),
        what: 'the same React Native app',
        study: PHONES,
        version: PHONES.versions['react-native-nitro-modules'],
        note: 'The calls ran in the iOS Simulator and in the Android emulator, in release builds.',
    }),
    updatedAt: PHONES.measuredAt,
});
