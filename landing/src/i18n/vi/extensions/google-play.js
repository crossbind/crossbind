// The google-play extension's page, its README (extensions/google-play/README.md), in Vietnamese, keyed by its English.
export default {
    'google-play': 'google-play',
    "Sends an Android bundle to a Google Play testing track, puts what the testers have out on production, at a staged rollout's share, and sends the app's listing alone.":
        'Gửi bundle Android lên một kênh thử nghiệm của Google Play, đưa những gì người kiểm thử có lên production theo tỉ lệ của một đợt phát hành theo giai đoạn, và gửi riêng trang ứng dụng.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'It comes with `@crossbind/core-app-host`: there is nothing to install or list.':
        'Extension này đi kèm `@crossbind/core-app-host`: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "An upload builds the Android app with the next versionCode Google Play takes and puts its bundle out to the testers of a testing track: `internal` unless `--track` names another. `crossbind app upload -p android` with no store name uses it. A release puts the newest release the testing tracks have out on production, with no build, and `--rollout` gives it to a percent of the users first. The listing in `store/google-play`, its texts, images and settings, goes with a release, or alone with `crossbind app store google-play --send`; an upload sends the release's notes.":
        'Một lần tải lên build ứng dụng Android với versionCode tiếp theo mà Google Play nhận và đưa bundle của nó tới người kiểm thử của một kênh thử nghiệm: `internal`, trừ khi `--track` nêu kênh khác. `crossbind app upload -p android` không kèm tên cửa hàng sẽ dùng extension này. Một lần phát hành đưa bản phát hành mới nhất mà các kênh thử nghiệm có lên production, không kèm bản build, và `--rollout` trao nó cho một tỉ lệ phần trăm người dùng trước. Trang ứng dụng trong `store/google-play`, gồm văn bản, hình ảnh và thiết lập, đi kèm một lần phát hành, hoặc được gửi riêng bằng `crossbind app store google-play --send`; một lần tải lên gửi ghi chú của bản phát hành.',
    Platforms: 'Nền tảng',
    'An Android app.': 'Ứng dụng Android.',
    'Replace or leave out': 'Thay thế hoặc bỏ đi',
    "An extension named `google-play` with a publisher takes its place, and `app: { without: ['google-play'] }` in `crossbind.config.js` leaves it out. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) says what one gives.":
        "Một extension tên `google-play` có publisher sẽ thế chỗ nó, và `app: { without: ['google-play'] }` trong `crossbind.config.js` bỏ nó đi. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#publishers) nêu những gì một publisher cung cấp.",
    '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) has what it needs before the build, and how it asks for what is missing.':
        '[app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#google-play) có những gì nó cần trước khi build, và cách nó hỏi những gì còn thiếu.',
};
