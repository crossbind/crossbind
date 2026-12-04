// The react-native extension's page, its README (extensions/react-native/README.md), in Arabic, keyed by its English.
export default {
    'react-native': 'react-native',
    'React Native and Expo apps: the native module, the builds Xcode and Gradle run, and `"plugins": ["crossbind"]` in an Expo app\'s config.':
        'تطبيقات React Native و Expo: الوحدة الأصلية، وعمليات البناء التي يشغّلها Xcode و Gradle، و `"plugins": ["crossbind"]` في إعدادات تطبيق Expo.',
    npm: 'npm',
    Source: 'المصدر',
    Install: 'التثبيت',
    "React Native's autolinking reads the app's own dependencies, so the app installs this package, and the package of its iOS pod beside it.":
        'تقرأ ميزة autolinking في React Native تبعيات التطبيق نفسه، لذا يثبّت التطبيق هذه الحزمة، وحزمة pod الخاصة بها لنظام iOS بجوارها.',
    Use: 'الاستخدام',
    "An Expo app lists the extension, and names crossbind among its config's plugins:":
        'يدرج تطبيق Expo الملحق، ويذكر crossbind ضمن المكوّنات الإضافية في إعداداته:',
    "`expo prebuild` then leaves out the x86_64 simulator architecture crossbind's libraries have no slice for, adopts the scene lifecycle iOS 27 asks for, and sets the NDK crossbind's Android libraries build with.":
        'ثم يستبعد `expo prebuild` معمارية المحاكي x86_64 التي ليس لمكتبات crossbind شريحة (slice) لها، ويعتمد دورة حياة المشاهد (scene lifecycle) التي يطلبها iOS 27، ويضبط NDK الذي تُبنى به مكتبات crossbind لنظام Android.',
};
