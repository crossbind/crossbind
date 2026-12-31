// The guide's "App languages" page (src/guide/pages/app-languages.js) in Arabic, keyed by its English.
export default {
    'App languages': 'لغات التطبيق',
    "Show a crossbind app in its user's language, and let them choose another in the app.":
        'عرض تطبيق crossbind بلغة مستخدمه، مع إتاحة اختيار لغة أخرى داخل التطبيق.',
    "List the languages your page has. The app opens in the one its user's system prefers, and your page can offer the others.":
        'تُسرد اللغات المتوفرة في الصفحة، فيفتح التطبيق باللغة التي يفضّلها نظام المستخدم، ويمكن للصفحة عرض اللغات الأخرى.',
    'List the languages': 'سرد اللغات',
    "Add `languages` to `app()`, the default first. Give each device's reason in every one of them.":
        'تُضاف `languages` إلى `app()`، واللغة الافتراضية أولًا، ويُذكر سبب استخدام كل جهاز بكل هذه اللغات.',
    "The system now lists these languages for your app, and shows its own dialogs and a macOS app's menus in the one in use.":
        'يسرد النظام الآن هذه اللغات لتطبيقك، ويعرض مربعات الحوار الخاصة به وقوائم تطبيق macOS باللغة المستخدمة.',
    'Show the page in it': 'عرض الصفحة بتلك اللغة',
    "`language.read()` answers the language to show. Your page's words are your own: load them with any i18n library, or from a file for each language.":
        'يعيد `language.read()` اللغة المطلوب عرضها. ونصوص الصفحة من كتابتك: يمكن تحميلها بأي مكتبة i18n، أو من ملف لكل لغة.',
    "The event `active` comes as the app returns to the front, where its user may have changed the language in the system's settings meanwhile.":
        'يصل الحدث `active` عند عودة التطبيق إلى الواجهة، وربما تغيّرت اللغة في هذه الأثناء من إعدادات النظام.',
    'Let the user choose': 'ترك الاختيار للمستخدم',
    '`language.choose()` keeps a language for this app, and `null` follows the system again. It answers as `read()` does, so the page changes at once.':
        'يحفظ `language.choose()` لغة لهذا التطبيق، ومع `null` يتبع التطبيق النظام من جديد. والإجابة هي نفسها إجابة `read()`، فتتغيّر الصفحة فورًا.',
    "On iOS, macOS and Android 13 or later the choice is the system's own setting for the app, so the app and the system's settings always agree. Android 12, Windows and Linux have no such setting, and the app keeps the choice itself.":
        'على iOS و macOS و Android 13 أو أحدث يكون الاختيار هو إعداد النظام نفسه للتطبيق، لذا يتطابق التطبيق وإعدادات النظام دائمًا. ولا يوجد إعداد كهذا في Android 12 و Windows و Linux، فيحفظ التطبيق الاختيار بنفسه.',
    "What the system draws, such as a macOS app's menus, takes the new language when the app next starts. See [the functions](/reference/js/app/#language) and [the settings](/reference/app/window/#settings).":
        'ما يرسمه النظام، مثل قوائم تطبيق macOS، ينتقل إلى اللغة الجديدة عند تشغيل التطبيق في المرة التالية. والتفاصيل في [الدوال](/reference/js/app/#language) و [الإعدادات](/reference/app/window/#settings).',
    'Right-to-left languages': 'اللغات من اليمين إلى اليسار',
    'Set `dir="rtl"` on the page for Arabic, Hebrew or Persian, and write your styles with logical properties, such as `margin-inline-start`.':
        'يُعيَّن `dir="rtl"` على الصفحة للعربية أو العبرية أو الفارسية، وتُكتب الأنماط بخصائص منطقية، مثل `margin-inline-start`.',
};
