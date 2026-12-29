// The app-store extension's page, its README (extensions/app-store/README.md), in Chinese (China), keyed by its English.
export default {
    'app-store': 'app-store',
    'Uploads an iOS or a macOS app to App Store Connect, for TestFlight and App Review.':
        '把 iOS 或 macOS 应用上传到 App Store Connect，用于 TestFlight 和 App Review。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        '这会用应用的包管理器安装它，并把它列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    "`-p` names the platforms an upload sends: `ios`, `macos`, or `ios,macos` for both. Without `-p` go those `crossbind.config.js` names, where `host` on a Mac is macOS alone. `crossbind store` lists what only Apple's sites take, and `crossbind store app-store --send` sends the listing in `store/app-store` alone, with no build, into the version of `package.json`'s number, through the App Store Connect API key.":
        '`-p` 指定上传要发送的平台：`ios`、`macos`，或用 `ios,macos` 发送两者。不带 `-p` 时，会发送 `crossbind.config.js` 中指定的平台，其中 `host` 在 Mac 上仅指 macOS。`crossbind store` 会列出只能在 Apple 网站上完成的事项，`crossbind store app-store --send` 则会通过 App Store Connect API 密钥，在无需构建的情况下，把 `store/app-store` 中的商店详情页单独发送到与 `package.json` 版本号对应的版本中。',
    '**iOS:** the upload builds the app with the next build number, archives it and uploads it to App Store Connect, whose TestFlight hands it to testers.':
        '**iOS：**上传会用下一个构建号构建应用，将其归档并上传到 App Store Connect，再由 App Store Connect 的 TestFlight 交给测试人员。',
    "**macOS:** the upload builds the app in the App Sandbox, with an updater for the page alone and for macOS 13 or later, and Xcode exports it into the iOS app's record, as a universal purchase. Xcode's account or an Admin key signs the app and its installer package in the cloud, so you make no certificate by hand.":
        '**macOS：**上传会在 App Sandbox 中构建应用，其中的更新程序只用于页面，面向 macOS 13 或更高版本，并由 Xcode 以通用购买的形式把它导出到 iOS 应用的记录中。Xcode 的账号或 Admin 密钥会在云端为应用及其安装包签名，因此你无需手动创建任何证书。',
    "A release hands the version to App Review, with no build, with the newest build of it TestFlight's testers have and the listing in `store/app-store`: its `APP_DESKTOP` screenshots go with the macOS version, the others with the iOS one. `--rollout` releases what App Review approves in phases over 7 days.":
        '发布会在无需构建的情况下，把该版本连同 TestFlight 测试人员手中最新的构建和 `store/app-store` 中的商店详情页一起提交给 App Review：其中的 `APP_DESKTOP` 截图随 macOS 版本提交，其他截图随 iOS 版本提交。`--rollout` 会把 App Review 批准的版本在 7 天内分阶段发布。',
    Platforms: '平台',
    'An iOS app, built on a Mac with Xcode, and a macOS app, built and uploaded on macOS.':
        'iOS 应用（在 Mac 上用 Xcode 构建），以及 macOS 应用（在 macOS 上构建并上传）。',
    '[The guide](/guide/app-store/#needs) has what it needs before the build and how it asks for what is missing, and its [Mac App Store](/guide/app-store/#mac-app-store) section what the App Sandbox changes.':
        '[指南](/guide/app-store/#needs)介绍了构建前需要准备什么，以及它如何询问缺少的内容；其中的 [Mac App Store](/guide/app-store/#mac-app-store) 一节介绍了 App Sandbox 会带来哪些变化。',
};
