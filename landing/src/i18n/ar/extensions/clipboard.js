// The clipboard extension's page, its README (extensions/clipboard/README.md), in Arabic, keyed by its English.
export default {
    clipboard: 'clipboard',
    "The system clipboard's text, read and written from an app's page on macOS, iOS, Android, Windows and Linux. The page has the web's `navigator.clipboard` as well, which reads on its user's gesture alone; this reads and writes at any time the system lets an app.":
        'نص حافظة النظام، قراءةً وكتابةً من صفحة التطبيق على macOS و iOS و Android و Windows و Linux. وللصفحة أيضًا `navigator.clipboard` من الويب، الذي لا يقرأ إلا بإيماءة من مستخدمها؛ أما هذا فيقرأ ويكتب في أي وقت يسمح فيه النظام للتطبيق بذلك.',
    npm: 'npm',
    Source: 'المصدر',
    Install: 'التثبيت',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`, whose host builds its native code in:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق، ويبني مضيف التطبيق كوده الأصلي ضمنه:',
    Use: 'الاستخدام',
    "A page of the role `project`, of an origin an extension serves, writes the clipboard on every platform, and reads it on iOS and Android alone, which tell their user of each read: elsewhere the host refuses it the read, as it refuses a page every function that does not name the page's role (see [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).":
        'الصفحة ذات الدور `project`، من أصل (origin) يخدمه ملحق، تكتب في الحافظة على كل المنصات، ولا تقرأ منها إلا على iOS و Android، اللذين يُعلمان مستخدمهما بكل قراءة: وفي غيرهما يرفض المضيف القراءة، كما يرفض للصفحة كل دالة لا تذكر دور الصفحة (التفاصيل في [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#origins)).',
    Platforms: 'المنصات',
    'iOS asks its user before an app reads what another app copied.':
        'يسأل iOS مستخدمه قبل أن يقرأ تطبيق ما نسخه تطبيق آخر.',
    'Android lets the app in front alone read the clipboard, and from Android 13 tells its user when one does.':
        'لا يسمح Android بقراءة الحافظة إلا للتطبيق الظاهر في الواجهة، وبدءًا من Android 13 يُعلم مستخدمه حين يفعل تطبيق ذلك.',
    'Windows waits a moment for another app that holds the clipboard, then rejects.':
        'ينتظر Windows لحظة إذا كان تطبيق آخر يحتجز الحافظة، ثم يفشل الطلب.',
};
