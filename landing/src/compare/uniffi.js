import { CROSSBIND, GREET_RS, UNIFFI } from './greet.js';
import { h2, inBoth, measured, newRustProject, p, versusPage } from './page.js';
import { LABELS, PHONES } from './results.js';
import { comparedBindings, factsOf } from './tools.js';

const MEASURED = ['ios', 'android'];
const JAVASCRIPT_TOOL = 'https://jhugman.github.io/uniffi-bindgen-react-native/';

export default versusPage('UniFFI', {
    headTitle: 'crossbind vs UniFFI: Rust and C++ for JavaScript',
    description: 'UniFFI connects Rust to Kotlin, Swift and Python. crossbind connects Rust and C++ to JavaScript in browsers, Node.js, React Native, desktop and mobile apps.',
    lede: 'UniFFI connects Rust to Kotlin, Swift and Python. crossbind connects Rust and C++ to JavaScript, in browsers, Node.js, React Native, and desktop and mobile apps.',
    is: `generates bindings for Kotlin, Swift, Python and Ruby. A separate tool, [uniffi-bindgen-react-native](${JAVASCRIPT_TOOL}), adds JavaScript.`,
    table: comparedBindings(['crossbind', 'UniFFI'], [
        'Languages', 'Bindings', 'JavaScript', 'Kotlin, Swift, Python', 'React Native', 'Browser', 'Node.js', 'TypeScript types', 'Async Rust functions', ...MEASURED.map((key) => LABELS[key]), 'License',
    ], PHONES.rows(['crossbind-rust', 'uniffi'], MEASURED)),
    reasons: {
        crossbind: [
            'You call the Rust code only from JavaScript.',
            'You want to import a Rust file as it is, without attributes.',
            'You have C++ code as well.',
        ],
        UniFFI: [
            'You call the same Rust code from Kotlin, Swift or Python too.',
            'You want async Rust functions.',
            'You want a tool that is proven in production: Firefox uses it on desktop and mobile.',
        ],
    },
    code: [
        h2('code', 'Call Rust from React Native'),
        p('Both apps call the same function:'),
        inBoth('UniFFI', [
            GREET_RS,
            CROSSBIND.phoneRust,
            p('The build generates the binding. To start a project:'),
            newRustProject('Mobile "React Native" "Native CLI"'),
        ], UNIFFI),
        p(`In React Native, UniFFI's code lives in a library of its own. The [uniffi-bindgen-react-native guide](${JAVASCRIPT_TOOL}guides/rn/getting-started.html) shows how to make one.`),
    ],
    source: measured({
        ...factsOf('UniFFI'),
        what: 'the same React Native app',
        study: PHONES,
        measuredTool: 'uniffi-bindgen-react-native',
        version: PHONES.versions['uniffi-bindgen-react-native'],
        note: `The calls ran in the iOS Simulator and in the Android emulator, in release builds. UniFFI passes a string as a byte buffer, which takes several native calls each time. What the table says about JavaScript comes from [uniffi-bindgen-react-native's documentation](${JAVASCRIPT_TOOL}).`,
    }),
    updatedAt: PHONES.measuredAt,
});
