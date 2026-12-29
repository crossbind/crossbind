// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Chinese (China), keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        '把 Android 应用发送到 Meta Horizon Store 的测试渠道，并把测试人员手中的版本发布给所有人。',
    npm: 'npm',
    Source: '来源',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        '这会用应用的包管理器安装它，并把它列在应用的 `crossbind.config.js` 中：',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` 是 Meta 控制台在 Development › API 下显示的 App ID。`ageGroup` 是 `TEENS_AND_ADULTS`、`MIXED_AGES` 或 `CHILDREN`。',
    Use: '用法',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        '上传会构建 APK，用应用的发布密钥签名，并把它放到测试渠道：默认是 `alpha`，除非 `--channel` 指定了其他渠道。`store/meta-horizon-store/release_notes.txt` 中的文本会作为版本说明一起发送。发布会在无需构建的情况下，把测试渠道中最新的构建复制到商店。还要在控制台中邀请你自己的账户加入测试渠道：Meta 只向成员显示该渠道的构建，而发布需要能看到它们。',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        '在控制台中按下 Submit for Review 后，新应用会进入 Meta 的审核。Meta 批准之后，发布会一次性面向所有人。应用的页面、图片和分阶段发布只能在控制台中设置。从验证你的组织到审核，[指南](/guide/meta-horizon-store/)介绍了整个过程。',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        '上传会运行 [Meta 的 `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/)，它来自 PATH，或来自 `crossbind config set OVR_PLATFORM_UTIL` 指定的位置。在终端中，上传会询问你账户的令牌（由控制台在 Account › Account settings 下生成），并把它保存在系统钥匙串中。CI 需设置 `CROSSBIND_META_HORIZON_STORE_TOKEN`。Meta 的程序在命令行上接收令牌，运行期间这台机器的其他用户可以看到它。',
    Platforms: '平台',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        '一个 Android 应用：通过 [`quest()`](/extensions/quest/) 显示在窗口中，或带有 VR 场景。',
};
