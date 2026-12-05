// The google-play extension's page, its README (extensions/google-play/README.md), in Chinese (Taiwan), keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        '把 Android bundle 送到 Google Play 的測試群組，以分階段推出的比例把測試人員手上的版本推出到正式版，也可以單獨送出應用程式的商店資訊頁。',
    npm: 'npm',
    Source: '來源',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        '它隨 `@crossbind/core-app-host` 一起提供：不需要安裝，也不需要列出。',
    Use: '用法',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        '上傳會用 Google Play 接受的下一個 versionCode 建置 Android 應用程式，並把它的 bundle 推出給某個測試群組的測試人員：除非 `--track` 指定了其他測試群組，否則為 `internal`。沒有指定商店名稱的 `crossbind app upload -p android` 也會使用它。發布會在不需要建置的情況下，把測試群組中最新的版本推出到正式版，`--rollout` 則會先把它提供給一定百分比的使用者。`store/google-play` 中的商店資訊頁（文字、圖片和設定）會隨發布一起送出，也可以用 `crossbind app store google-play --send` 單獨送出；上傳則會送出該版本的版本資訊。',
    Platforms: '平台',
    'An Android app.': 'Android 應用程式。',
    'Replace or leave out': '取代或移除',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "名為 `google-play` 且帶有發布器的擴充功能會取代它，`crossbind.config.js` 中的 `app: { without: ['google-play'] }` 則會移除它。[extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) 說明了這類擴充功能要提供什麼。",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) 說明了建置前需要準備什麼，以及它如何詢問缺少的項目。',
};
