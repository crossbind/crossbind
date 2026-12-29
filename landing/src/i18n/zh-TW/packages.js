import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Chinese (Taiwan),
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Chinese (Taiwan) from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "應用程式頁面的原生控制項、表單與清單，以及 React、Vue 和 Svelte 介接器。",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'iOS 和 macOS 上的「接力」，用於頁面設定和接續的使用者活動。',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        '把 iOS 或 macOS 應用程式上傳到 App Store Connect，用於 TestFlight 和 App Review。',
    "The system clipboard's text, read and written whenever the system lets an app.": '系統剪貼簿中的文字，只要系統允許應用程式存取，就能讀取和寫入。',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        '把 Android 應用程式送到 Meta Horizon Store，先提供給測試人員，再提供給所有人。',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        '把 Linux 應用程式的 snap 送到 Snap Store，先提供給測試人員，再提供給所有人。',
    "An Android app in a window on Meta Quest headsets.":
        "在 Meta Quest 頭戴裝置的視窗中執行的 Android 應用程式。",
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Linux 應用程式的 snap，嚴格隔離，用於 Snap Store。',
    "Puts a desktop app's installers and update on a GitHub release.": '把桌面應用程式的安裝程式和更新放到 GitHub release 上。',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        '把 Android bundle 送到 Google Play 的測試群組或正式版，以草稿或分階段推出的方式發布。',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        '透過 Partner Center 的送審 API，把 Windows 應用程式的 MSIX 套件和商店資訊頁送到 Microsoft Store。',
    "The quick actions of a phone app's icon.": '手機應用程式圖示的快速動作。',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        '應用程式自己的更新，可更新整個應用程式或僅更新其頁面，每個更新都會用它的 Ed25519 簽章驗證。',
};
