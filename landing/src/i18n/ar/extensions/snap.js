// The snap extension's page, its README (extensions/snap/README.md), in Arabic, keyed by its English.
export default {
    snap: 'snap',
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'حزمة snap لتطبيق Linux، بعزل صارم، لمتجر Snap Store.',
    npm: 'npm',
    Source: 'المصدر',
    Use: 'الاستخدام',
    "A Linux build then writes a `.snap` named after the app and its architecture beside the app's folder. It holds the app alone: WebKitGTK and GTK come from the GNOME runtime snap, which snapd installs with it.":
        'ثم يكتب بناء Linux ملف `.snap` باسم التطبيق ومعماريته بجوار مجلد التطبيق. ولا يحوي إلا التطبيق: يأتي WebKitGTK و GTK من snap بيئة تشغيل GNOME الذي يثبّته snapd معه.',
    'Try it on a Linux machine with `sudo snap install --dangerous ./my-app-linux-x64.snap`, then send it to the Snap Store with [`snapStore()`](/guide/snap-store/).':
        'جرّبه على جهاز Linux بالأمر `sudo snap install --dangerous ./my-app-linux-x64.snap`، ثم أرسله إلى Snap Store باستخدام [`snapStore()`](/guide/snap-store/).',
    'The Store updates the app. It keeps a prerelease, such as `1.2.3-beta.1`, to its `edge` and `beta` channels.':
        'يحدّث المتجر التطبيق. ويُبقي الإصدار التجريبي، مثل `1.2.3-beta.1`، في قناتيه `edge` و `beta`.',
    Permissions: 'الأذونات',
    "A snap reaches only what its plugs name. The app gets its windows, sound, network, sign-in and the user's files without asking. `plugs` adds others by [snapd's names](https://snapcraft.io/docs/supported-interfaces), as `camera` and `audio-record`. The user turns those two on, in the system's settings or with `sudo snap connect my-app:camera`, and opens the app again.":
        'لا يصل snap إلا إلى ما تسمّيه منافذه (plugs). ويحصل التطبيق على نوافذه والصوت والشبكة وتسجيل الدخول وملفات المستخدم دون سؤال. ويضيف `plugs` غيرها [بأسمائها في snapd](https://snapcraft.io/docs/supported-interfaces)، مثل `camera` و `audio-record`. ويشغّل المستخدم هذين الاثنين من إعدادات النظام أو بالأمر `sudo snap connect my-app:camera`، ثم يفتح التطبيق من جديد.',
    Platforms: 'المنصات',
    'Linux, x64 and arm64.': 'Linux، على x64 و arm64.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `snap` with an installer takes its place, and `without: ['snap']` in `crossbind.config.js` leaves it out. [The reference](/reference/extension-api/publishers/#installers) says what one gives.":
        "ويحل محله ملحق اسمه `snap` فيه مثبِّت، ويستبعده `without: ['snap']` في `crossbind.config.js`. ويوضح [المرجع](/reference/extension-api/publishers/#installers) ما يقدمه المثبِّت.",
};
