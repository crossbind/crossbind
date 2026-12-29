import { mobile } from './extensions/index.js';

// What crossbind's own packages say of themselves (each package.json's description, as the guide shows it) in Chinese (China),
// keyed by the English. Pages fill them into their own sentences, so a package published in a later release reads in
// Chinese (China) from the start; test/i18n.test.mjs holds them to the packages.
export default {
    ...mobile.packages,
    "Native controls, forms and lists for app pages, with React, Vue and Svelte adapters.": "应用页面的原生控件、表单和列表，以及 React、Vue 和 Svelte 适配器。",
    'Handoff on iOS and macOS, for the user activities the page sets and continues.':
        'iOS 和 macOS 上的接力（Handoff），用于页面设置和继续的用户活动。',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        '把 iOS 或 macOS 应用上传到 App Store Connect，用于 TestFlight 和 App Review。',
    "The system clipboard's text, read and written whenever the system lets an app.": '系统剪贴板中的文本，在系统允许应用访问时读取和写入。',
    'Sends an Android app to the Meta Horizon Store, to testers first and then to everyone.':
        '把 Android 应用发送到 Meta Horizon Store，先提供给测试人员，再面向所有人。',
    "Sends a Linux app's snaps to the Snap Store, to testers first and then to everyone.":
        '把 Linux 应用的 snap 发送到 Snap Store，先提供给测试人员，再面向所有人。',
    "An Android app in a window on Meta Quest headsets.":
        "在 Meta Quest 头显的窗口中运行的 Android 应用。",
    "A Linux app's snap, strictly confined, for the Snap Store.": 'Linux 应用的 snap，严格隔离，用于 Snap Store。',
    "Puts a desktop app's installers and update on a GitHub release.": '把桌面应用的安装程序和更新放到 GitHub Release 上。',
    'Sends an Android bundle to a Google Play track, as a draft or a staged rollout.':
        '把 Android bundle 发送到 Google Play 轨道，作为草稿或分阶段发布。',
    "Sends a Windows app's MSIX packages and listing to the Microsoft Store through Partner Center's submission API.":
        '通过 Partner Center 的提交 API，把 Windows 应用的 MSIX 包和商店详情页发送到 Microsoft Store。',
    "The quick actions of a phone app's icon.": '手机应用图标的快捷操作。',
    "An app's own updates, whole or of its page alone, each checked against its Ed25519 signature.":
        '应用自己的更新，可更新整个应用或仅更新其页面，每个更新都会用其 Ed25519 签名校验。',
};
