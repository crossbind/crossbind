// The app-store extension's page, its README (extensions/app-store/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        '把 iOS 或 macOS 應用程式上傳到 App Store Connect，用於 TestFlight 和 App Review。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "An upload sends the iOS app, then the macOS one; `-p` sends one alone, and `crossbind app upload -p ios` with no store name comes here. `crossbind app store` lists what only Apple's sites take, and `crossbind app store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        '上傳會先送出 iOS 應用程式，再送出 macOS 應用程式；`-p` 只會送出其中一個，而沒有指定商店名稱的 `crossbind app upload -p ios` 也會使用這個擴充功能。`crossbind app store` 會列出只能在 Apple 網站上完成的事項，`crossbind app store app-store --send` 則會透過 App Store Connect API 金鑰，在不需要建置的情況下，把 `store/app-store` 中的商店資訊頁單獨送到與 `package.json` 版本號對應的版本中。',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS：**上傳會用下一個建置編號建置應用程式、封存它，並上傳到 App Store Connect，再由 App Store Connect 的 TestFlight 交給測試人員。',
    "**macOS:** the upload builds the app in the App Sandbox, without its updater and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS：**上傳會在 App Sandbox 中建置應用程式，不含更新程式，適用 macOS 13 或以上版本，再由 Xcode 以通用購買的形式把它匯出到 iOS 應用程式的記錄中。Xcode 的帳號或 Admin 金鑰會在雲端簽署應用程式及其安裝程式套件，所以你不需要手動建立任何憑證。',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        '發布會在不需要建置的情況下，把該版本連同 TestFlight 測試人員手上最新的建置和 `store/app-store` 中的商店資訊頁一起送交 App Review：其中 `APP_DESKTOP` 的螢幕截圖會隨 macOS 版本送出，其他的則隨 iOS 版本送出。`--rollout` 會在 7 天內分階段推出 App Review 核准的版本。',
    Platforms: '平台',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'iOS 應用程式（在 Mac 上用 Xcode 建置），以及 macOS 應用程式（在 macOS 上建置並上傳）。',
    'Replace or leave out': '取代或移除',
    "An extension named `app-store` with a publisher takes its place, and `app: { without: ['app-store'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名為 `app-store` 且帶有發布器的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['app-store'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 說明了這類擴充功能要提供什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) section what the App Sandbox changes.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#app-store-connect) 說明了建置前需要準備什麼，以及它如何詢問缺少的項目；其中的 [Mac App Store](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#mac-app-store) 一節則說明了 App Sandbox 會帶來哪些改變。',
};
