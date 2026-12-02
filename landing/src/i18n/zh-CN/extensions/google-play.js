// The google-play extension's page, its README (extensions/google-play/README.md), in Chinese (China), keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        '把 Android bundle 发送到 Google Play 测试轨道，按分阶段发布的比例把测试人员手中的版本发布到正式版轨道，还可以单独发送应用的商店详情页。',
    npm: 'npm',
    Source: '来源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它随 `@crossbind/core-app-host` 一起提供：无需安装，也无需列出。',
    Use: '用法',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        '上传会用 Google Play 接受的下一个 versionCode 构建 Android 应用，并把它的 bundle 发布给某个测试轨道的测试人员：默认是 `internal`，除非 `--track` 指定了其他轨道。不带商店名称的 `crossbind app upload -p android` 也会使用这个扩展。发布会在无需构建的情况下，把测试轨道上最新的版本发布到正式版轨道，`--rollout` 会先把它提供给一定百分比的用户。`store/google-play` 中的商店详情页（文本、图片和设置）会随发布一起发送，也可以用 `crossbind app store google-play --send` 单独发送；上传会发送该版本的版本说明。',
    Platforms: '平台',
    'An Android app.': 'Android 应用。',
    'Replace or leave out': '替换或去掉',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名为 `google-play` 且带有发布器的扩展会取代它，`crossbind.config.js` 中的 `app: { without: ['google-play'] }` 则会去掉它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 说明了发布器需要提供什么。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) 介绍了构建前需要准备什么，以及它如何询问缺少的内容。',
};
