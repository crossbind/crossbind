// The snap-store extension's page, its README (extensions/snap-store/README.md), in Chinese (China), keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        '把 Linux 应用的 snap 发送到 Snap Store 的测试渠道，把测试人员手中的版本发布给所有人，并发送应用的页面。',
    npm: 'npm',
    Source: '来源',
    Install: '安装',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        '这会用应用的包管理器安装这两个扩展，并把它们列在应用的 `crossbind.config.js` 中：',
    Use: '用法',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        '上传会为每种架构构建一个 snap，并把它放到测试渠道：默认是 `edge`，除非 `--channel` 指定了 `beta` 或 `candidate`。发布会在无需构建的情况下，把测试渠道中最新的 snap 放到 `stable`，`--rollout` 会先把它们提供给一定百分比的设备。`store/snap-store` 中的页面会随发布一起发送，也可以用 `crossbind store snap-store --send` 单独发送。',
    Platforms: '平台',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.': '由 [`snap()`](/extensions/snap/) 打包的 Linux 应用。',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[指南](/guide/snap-store/)介绍了它需要什么、如何登录，以及页面的文件。',
};
