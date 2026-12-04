// The app-store extension's page, its README (extensions/app-store/README.md), in Arabic, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'يرفع تطبيق iOS أو macOS إلى App Store Connect، من أجل TestFlight و App Review.',
    npm: 'npm',
    Source: 'المصدر',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'يأتي مع `@crossbind/core-app-host`: فلا حاجة إلى تثبيته ولا إلى إدراجه.',
    Use: 'الاستخدام',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        'يرسل الرفع تطبيق iOS، ثم تطبيق macOS؛ ويرسل `-p` واحدًا منهما وحده، وينتهي `crossbind app upload -p ios` دون اسم متجر إلى هنا. ويسرد `crossbind app store` ما لا تقبله إلا مواقع Apple، ويرسل `crossbind app store app-store --send` صفحة المتجر في `store/app-store` وحدها، دون بناء، إلى الإصدار الذي يحمل رقم `package.json`، عبر مفتاح App Store Connect API.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** يبني الرفع التطبيق برقم البناء التالي، ويؤرشفه ويرفعه إلى App Store Connect، حيث يسلّمه TestFlight إلى من يختبرون التطبيق.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** يبني الرفع التطبيق داخل App Sandbox، دون أداة التحديث الخاصة به ولإصدار macOS 13 أو أحدث، ويصدّره Xcode إلى سجل تطبيق iOS، كشراء شامل (universal purchase). ويوقّع حساب Xcode أو مفتاح Admin التطبيق وحزمة المثبِّت الخاصة به في السحابة، فلا حاجة إلى إنشاء أي شهادة يدويًا.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'يسلّم طرح الإصدار النسخة إلى App Review، دون بناء، مع أحدث بناء منها لدى من يختبرون التطبيق في TestFlight ومع صفحة المتجر في `store/app-store`: تذهب لقطات الشاشة `APP_DESKTOP` مع نسخة macOS، والبقية مع نسخة iOS. ويطرح `--rollout` ما يوافق عليه App Review على مراحل خلال 7 أيام.',
    Platforms: 'المنصات',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'تطبيق iOS، مبني على جهاز Mac باستخدام Xcode، وتطبيق macOS، مبني ومرفوع على macOS.',
    'Replace or leave out': 'الاستبدال أو الاستبعاد',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "ويحل محله ملحق اسمه `app-store` فيه ناشر، ويستبعده `app: { without: ['app-store'] }` في `crossbind.config.js`. ويوضح [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) ما يقدمه الناشر.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        'يضم [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) ما يحتاج إليه قبل البناء وكيف يطلب ما ينقصه، ويضم قسمه [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) ما يغيّره App Sandbox.',
};
