// The app-store extension's page, its README (extensions/app-store/README.md), in Korean, keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        'TestFlight와 App Review를 위해 iOS 또는 macOS 앱을 App Store Connect에 업로드합니다.',
    npm: 'npm',
    Source: '소스',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '`@crossbind/core-app-host`에 함께 들어 있으므로 따로 설치하거나 나열할 것이 없습니다.',
    Use: '사용',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        '업로드는 iOS 앱을 보낸 다음 macOS 앱을 보냅니다. `-p`는 하나만 보내며, 스토어 이름 없이 실행한 `crossbind app upload -p ios`도 이 확장으로 옵니다. `crossbind app store`는 Apple 사이트에서만 받는 것을 나열하고, `crossbind app store app-store --send`는 App Store Connect API 키로, 빌드 없이, `store/app-store`의 스토어 등록정보만 `package.json`의 번호에 해당하는 버전으로 보냅니다.',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS:** 업로드는 다음 빌드 번호로 앱을 빌드하고, 아카이브한 다음 App Store Connect에 업로드하며, App Store Connect의 TestFlight가 테스터에게 앱을 전달합니다.',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS:** 업로드는 업데이터 없이 macOS 13 이상용으로 App Sandbox에서 앱을 빌드하고, Xcode가 이를 유니버설 구입으로 iOS 앱의 레코드에 내보냅니다. Xcode의 계정이나 Admin 키가 클라우드에서 앱과 설치 패키지에 서명하므로 인증서를 직접 만들 필요가 없습니다.',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        'release는 빌드 없이, TestFlight 테스터가 가진 그 버전의 최신 빌드와 `store/app-store`의 스토어 등록정보와 함께 버전을 App Review에 넘깁니다. `APP_DESKTOP` 스크린샷은 macOS 버전과 함께, 나머지는 iOS 버전과 함께 갑니다. `--rollout`은 App Review가 승인한 것을 7일에 걸쳐 단계적으로 출시합니다.',
    Platforms: '플랫폼',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'Xcode가 있는 Mac에서 빌드하는 iOS 앱, 그리고 macOS에서 빌드하고 업로드하는 macOS 앱.',
    'Replace or leave out': '대체하거나 빼기',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "게시자를 가진, 이름이 `app-store`인 확장이 이 자리를 차지하며, `crossbind.config.js`의 `app: { without: ['app-store'] }` 설정으로 이 확장을 뺄 수 있습니다. 게시자가 제공해야 하는 것은 [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers)에 있습니다.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '빌드 전에 필요한 것과 빠진 것을 묻는 방식은 [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect)에, App Sandbox가 바꾸는 것은 그 문서의 [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) 섹션에 있습니다.',
};
