// The shortcuts extension's page, its README (extensions/shortcuts/README.md), in Arabic, keyed by its English.
export default {
    shortcuts: 'shortcuts',
    "The quick actions of a phone app's icon.": 'الإجراءات السريعة لأيقونة تطبيق الهاتف.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, with the quick actions of the app's icon:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق، مع الإجراءات السريعة لأيقونة التطبيق:',
    Use: 'الاستخدام',
    "A TypeScript page has the event's types with `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.":
        "تحصل صفحة TypeScript على أنواع الحدث عبر `import type { ShortcutItem } from '@crossbind/extension-shortcuts/page';`.",
    Platforms: 'المنصات',
    'iOS and Android.': 'iOS و Android.',
    'Its own quick actions alone': 'إجراءاته السريعة الخاصة وحدها',
    'It declares the quick actions its call lists and gets their taps. Another extension that declares quick actions of its own gets theirs, and two that declare one type stop the build.':
        'يعلن الإجراءات السريعة التي يدرجها استدعاؤه ويتلقى النقرات عليها. ويتلقى ملحق آخر يعلن إجراءات سريعة خاصة به نقراته، ويوقف ملحقان يعلنان النوع نفسه البناء.',
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) has what an item takes.':
        'يوضح [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#quick-actions) ما يقبله العنصر.',
};
