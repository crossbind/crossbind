// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Arabic, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'يرسل تطبيق Android إلى قناة اختبار في Meta Horizon Store، ويطرح ما لدى المختبِرين للجميع.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` هو App ID الذي تعرضه لوحة تحكم Meta ضمن Development › API. و`ageGroup` هو `TEENS_AND_ADULTS` أو `MIXED_AGES` أو `CHILDREN`.',
    Use: 'الاستخدام',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'يبني الرفع ملف APK ويوقّعه بمفتاح إصدار التطبيق ويضعه على قناة اختبار: `alpha` ما لم يحدد `--channel` قناة أخرى. ويذهب معه النص الموجود في `store/meta-horizon-store/release_notes.txt` كملاحظات الإصدار. وينسخ طرح الإصدار إلى المتجر، دون بناء، أحدث بناء لدى قنوات الاختبار. وتجب دعوة حسابك أيضًا إلى قناة الاختبار في لوحة التحكم: لا تعرض Meta عمليات بناء القناة إلا لأعضائها، ويحتاج طرح الإصدار إلى رؤيتها.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'ينتقل التطبيق الجديد إلى مراجعة Meta عند الضغط على Submit for Review في لوحة التحكم. وبعد أن توافق عليه Meta، يصل طرح الإصدار إلى الجميع دفعة واحدة. أما صفحة التطبيق وصوره والطرح المرحلي فتُضبط في لوحة التحكم وحدها. ويشرح [الدليل](/guide/meta-horizon-store/) كل ذلك، من التحقق من مؤسستك إلى المراجعة.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'يشغّل الرفع [`ovr-platform-util` من Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)، من PATH أو من المكان الذي يحدده `crossbind config set OVR_PLATFORM_UTIL`. وفي الطرفية يطلب الرمز المميز لحسابك، الذي تنشئه لوحة التحكم ضمن Account › Account settings، ويحفظه في سلسلة المفاتيح في النظام. وتضبط CI المتغير `CROSSBIND_META_HORIZON_STORE_TOKEN`. ويتلقى برنامج Meta الرمز المميز في سطر الأوامر، حيث يمكن لمستخدمي الجهاز الآخرين رؤيته أثناء تشغيله.',
    Platforms: 'المنصات',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'تطبيق Android، في نافذة باستخدام [`quest()`](/extensions/quest/) أو بمشهد VR.',
};
