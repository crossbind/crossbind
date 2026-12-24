import { documented, h2, inBoth, newReactApp, p, shell, versusPage } from './page.js';
import { CROSSBIND, EXPO } from './screen.js';
import { DESKTOPS, FACTS_READ_AT, NATIVE_ON_WEB, NATIVE_PROJECTS, PHONES, SWIFT_KOTLIN, UPDATES, comparedApps, factsOf } from './tools.js';

export default versusPage('Expo', {
    headTitle: 'crossbind vs Expo: apps from web code or React Native',
    description: 'Expo builds iOS, Android and web apps with React Native. crossbind builds them from HTML and CSS, adds desktop apps, and also works inside an Expo app.',
    lede: 'Expo builds apps with React Native, whose screens are native views. crossbind builds apps from HTML and CSS, for desktops as well as phones. It can also add C++ and Rust to an Expo app.',
    is: 'is a framework for React Native apps, with services that build, submit and update them.',
    table: comparedApps(['crossbind', 'Expo'], [
        'Programming language', 'UI', 'Web engine', 'Native UI', 'C++ and Rust', NATIVE_ON_WEB, SWIFT_KOTLIN, NATIVE_PROJECTS, PHONES, DESKTOPS, 'Web', UPDATES, 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You have a web app, and want it on phones and desktops with the same HTML and CSS.',
            'You want desktop apps from the same code.',
            'You want the same C++ or Rust in the app and in browsers.',
        ],
        Expo: [
            'You want every screen made of native views.',
            'You want to use React Native\'s libraries.',
            'You want to send JavaScript changes to phones without a store review.',
        ],
    },
    code: [
        h2('code', 'The same screen in both'),
        p('A field for a name, and a greeting that follows it:'),
        inBoth('Expo', [
            ...CROSSBIND,
            p('Vue, Svelte and plain JavaScript work too. To start a project and open it in the iOS Simulator:'),
            newReactApp,
        ], [
            ...EXPO,
            p('To start a project and open it in the iOS Simulator:'),
            shell('npx create-expo-app@latest my-app', 'cd my-app', 'npx expo run:ios'),
        ]),
        p('You can also use both: crossbind [adds C++ and Rust to an Expo app](/guide/react-native/#expo), and to [its web build](/guide/metro/#web).'),
    ],
    source: documented(factsOf('Expo')),
    updatedAt: FACTS_READ_AT,
});
