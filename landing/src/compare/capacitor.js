import { CAPACITOR, CROSSBIND, GREET_H } from './greet.js';
import { documented, h2, inBoth, newProject, p, shell, versusPage } from './page.js';
import { DESKTOPS, FACTS_READ_AT, NATIVE_PROJECTS, PHONES, SWIFT_KOTLIN, UPDATES, comparedApps, factsOf } from './tools.js';

export default versusPage('Capacitor', {
    headTitle: 'crossbind vs Capacitor: web apps on phones and desktops',
    description: 'Both turn a web app into an iOS and Android app. Capacitor uses plugins in Swift and Kotlin. crossbind calls C++ and Rust, and also builds desktop apps.',
    lede: 'Capacitor turns a web app into an iOS and Android app. crossbind does that too, and builds the same app for macOS, Windows and Linux.',
    is: 'puts a web app in a native iOS or Android project, with plugins in Swift and Kotlin.',
    table: comparedApps(['crossbind', 'Capacitor'], [
        'Programming language', 'UI', 'Web engine', 'Native UI', 'C++ and Rust', SWIFT_KOTLIN, NATIVE_PROJECTS, PHONES, DESKTOPS, 'Web', UPDATES, 'App stores', 'Store upload', 'License',
    ]),
    reasons: {
        crossbind: [
            'You want the same app on desktops too.',
            'You want to call C++ or Rust from the page, without a plugin for each platform.',
            'You do not want Xcode and Android projects in your repository.',
        ],
        Capacitor: [
            'You want to write native code in Swift, and in Java or Kotlin.',
            'You want to open and change the iOS and Android projects yourself.',
            'You need one of its many plugins, or a Cordova plugin.',
        ],
    },
    code: [
        h2('code', 'Call native code from the page'),
        p('You only need this if your app has native code of its own. crossbind imports one C++ header on every platform. A Capacitor plugin is written twice, in Swift for iOS and in Java or Kotlin for Android:'),
        inBoth('Capacitor', [
            GREET_H,
            CROSSBIND.cpp,
            p('The build generates the binding. To start a project:'),
            newProject('Desktop App'),
        ], [
            ...CAPACITOR,
            p('To start a project:'),
            shell('npm init @capacitor/app@latest'),
        ]),
        p('On iOS, also change `CapacitorView.swift` so that it returns `MyViewController()`. Capacitor explains these files for [iOS](https://capacitorjs.com/docs/ios/custom-code) and for [Android](https://capacitorjs.com/docs/android/custom-code). With crossbind, Swift and Kotlin go in [an extension](/guide/using-extensions/#write).'),
    ],
    source: documented(factsOf('Capacitor')),
    updatedAt: FACTS_READ_AT,
});
