// The snap-store extension's page, its README (extensions/snap-store/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        '把 Linux 應用程式的 snap 送到 Snap Store 的測試頻道，把測試人員手上的版本推出給所有人，並送出應用程式的頁面。',
    npm: 'npm',
    Source: '來源',
    Install: '安裝',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        '這會用應用程式的套件管理器安裝這兩個擴充功能，並把它們列在應用程式的 `crossbind.config.js` 中：',
    Use: '用法',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        '上傳會為每種架構建置一個 snap，並把它放到測試頻道：除非 `--channel` 指定 `beta` 或 `candidate`，否則為 `edge`。發布會在不需要建置的情況下，把測試頻道中最新的 snap 放到 `stable`，`--rollout` 會先提供給一定百分比的裝置。`store/snap-store` 中的頁面會隨發布一起送出，也可以用 `crossbind store snap-store --send` 單獨送出。',
    Platforms: '平台',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.': '由 [`snap()`](/extensions/snap/) 封裝的 Linux 應用程式。',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[指南](/guide/snap-store/)說明了它需要什麼、如何登入，以及頁面的檔案。',
};
