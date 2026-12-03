// The react-native extension's page, its README (extensions/react-native/README.md), in French, keyed by its English.
export default {
    'react-native': 'react-native',
    'React Native and Expo apps: the native module, the builds Xcode and Gradle run, and `"plugins": ["crossbind"]` in an Expo app\'s config.':
        'Apps React Native et Expo\u00a0: le module natif, les builds que lancent Xcode et Gradle, et `"plugins": ["crossbind"]` dans la configuration d’une app Expo.',
    npm: 'npm',
    Source: 'Code source',
    Install: 'Installation',
    "React Native's autolinking reads the app's own dependencies, so the app installs this package, and the package of its iOS pod beside it.":
        'L’autolinking de React Native lit les dépendances propres à l’app\u00a0: l’app installe donc ce paquet, ainsi que le paquet de son pod iOS.',
    Use: 'Utilisation',
    "An Expo app lists the extension, and names crossbind among its config's plugins:":
        'Une app Expo déclare l’extension, et nomme crossbind parmi les plugins de sa configuration\u00a0:',
    "`expo prebuild` then leaves out the x86_64 simulator architecture crossbind's libraries have no slice for, adopts the scene lifecycle iOS 27 asks for, and sets the NDK crossbind's Android libraries build with.":
        '`expo prebuild` omet alors l’architecture x86_64 du simulateur, pour laquelle les bibliothèques de crossbind n’ont pas de slice, adopte le cycle de vie des scènes que demande iOS 27, et définit le NDK avec lequel se compilent les bibliothèques Android de crossbind.',
};
