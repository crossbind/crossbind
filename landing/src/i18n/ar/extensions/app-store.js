// The app-store extension's page, its README (extensions/app-store/README.md), in Arabic, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'يرفع تطبيق iOS أو macOS إلى App Store Connect، من أجل TestFlight و App Review.',
    npm: 'npm',
    Source: 'المصدر',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'يثبّته ذلك بمدير حزم التطبيق ويدرجه في `crossbind.config.js` الخاص بالتطبيق:',
    Use: 'الاستخدام',
    "`-p` names the platforms an upload sends: `ios`, `macos`, or `ios,macos` for both. Without `-p` go those `crossbind.config.js` names, where `host` on a Mac is macOS alone. `crossbind store` lists what only Apple's sites take, and `crossbind store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'يسمّي `-p` المنصات التي يرسلها الرفع: `ios` أو `macos` أو `ios,macos` لكليهما. ودون `-p` تُرسَل المنصات التي يسمّيها `crossbind.config.js`، حيث يعني `host` على جهاز Mac منصة macOS وحدها. ويسرد `crossbind store` ما لا تقبله إلا مواقع Apple، ويرسل `crossbind store app-store --send` صفحة المتجر في `store/app-store` وحدها، دون بناء، إلى الإصدار الذي يحمل رقم `package.json`، عبر مفتاح App Store Connect API.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** يبني الرفع التطبيق برقم البناء التالي، ويؤرشفه ويرفعه إلى App Store Connect، حيث يسلّمه TestFlight إلى من يختبرون التطبيق.',
    "**macOS:** the upload builds the app in the App Sandbox, with an updater for the page alone and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** يبني الرفع التطبيق داخل App Sandbox، مع أداة تحديث للصفحة وحدها ولإصدار macOS 13 أو أحدث، ويصدّره Xcode إلى سجل تطبيق iOS، كشراء شامل (universal purchase). ويوقّع حساب Xcode أو مفتاح Admin التطبيق وحزمة المثبِّت الخاصة به في السحابة، فلا حاجة إلى إنشاء أي شهادة يدويًا.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'يسلّم طرح الإصدار النسخة إلى App Review، دون بناء، مع أحدث بناء منها لدى من يختبرون التطبيق في TestFlight ومع صفحة المتجر في `store/app-store`: تذهب لقطات الشاشة `APP_DESKTOP` مع نسخة macOS، والبقية مع نسخة iOS. ويطرح `--rollout` ما يوافق عليه App Review على مراحل خلال 7 أيام.',
    Platforms: 'المنصات',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'تطبيق iOS، مبني على جهاز Mac باستخدام Xcode، وتطبيق macOS، مبني ومرفوع على macOS.',
    '[The guide](/guide/app-store/#needs) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](/guide/app-store/#mac-app-store) section what the App Sandbox changes.':
        'يضم [الدليل](/guide/app-store/#needs) ما يحتاج إليه قبل البناء وكيف يطلب ما ينقصه، ويضم قسمه [Mac App Store](/guide/app-store/#mac-app-store) ما يغيّره App Sandbox.',
};
