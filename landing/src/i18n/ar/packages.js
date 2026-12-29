import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Arabic,
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Arabic from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "عناصر تحكم ونماذج وقوائم أصلية لصفحات التطبيق مع محوّلات React وVue وSvelte.",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'ميزة Handoff على iOS و macOS، لأنشطة المستخدم التي تعيّنها الصفحة وتواصلها.',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'يرفع تطبيق iOS أو macOS إلى App Store Connect، من أجل TestFlight و App Review.',
    "The system clipboard's text, read and written whenever the system lets an app.":
        'نص حافظة النظام، قراءةً وكتابةً متى سمح النظام للتطبيق بذلك.',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        'يرسل تطبيق Android إلى Meta Horizon Store، للمختبِرين أولًا ثم للجميع.',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        'يرسل حزم snap لتطبيق Linux إلى Snap Store، للمختبِرين أولًا ثم للجميع.',
    "An Android app in a window on Meta Quest headsets.":
        "تطبيق Android في نافذة على نظارات Meta Quest.",
    "A Linux app's snap, strictly confined, for the Snap Store.":
        'حزمة snap لتطبيق Linux، بعزل صارم، لمتجر Snap Store.',
    "Puts a desktop app's installers and update on a GitHub release.":
        'يضع مثبِّتات تطبيق سطح المكتب وتحديثه في إصدار GitHub.',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        'يرسل الحزمة المجمّعة لتطبيق Android إلى مسار في Google Play، كمسودة أو كطرح مرحلي.',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        'يرسل حزم MSIX لتطبيق Windows وصفحته في المتجر إلى Microsoft Store عبر واجهة API للإرسال في Partner Center.',
    "The quick actions of a phone app's icon.": 'الإجراءات السريعة لأيقونة تطبيق الهاتف.',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        'التحديثات الخاصة بالتطبيق، كاملًا أو لصفحته وحدها، ويُتحقق من كل منها بتوقيع Ed25519 الخاص به.',
};
