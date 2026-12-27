// The snap-store extension's page, its README (extensions/snap-store/README.md), in Vietnamese, keyed by its English.
export default {
    'snap-store': 'snap-store',
    "Sends a Linux app's snaps to a testing channel of the Snap Store, puts what the testers have out to everyone, and sends the app's page.":
        'Gửi các snap của một ứng dụng Linux lên một kênh thử nghiệm của Snap Store, phát hành cho mọi người những gì người kiểm thử có, và gửi trang của ứng dụng.',
    npm: 'npm',
    Source: 'Mã nguồn',
    Install: 'Cài đặt',
    "That installs both with the app's package manager and lists them in the app's `crossbind.config.js`:":
        'Lệnh này cài cả hai bằng trình quản lý package của ứng dụng và khai báo chúng trong `crossbind.config.js` của ứng dụng:',
    Use: 'Cách dùng',
    'An upload builds a snap for each architecture and puts it on a testing channel: `edge` unless `--channel` names `beta` or `candidate`. A release puts the newest snaps the testing channels have on `stable`, with no build, and `--rollout` gives them to a percent of the devices first. The page in `store/snap-store` goes with a release, or alone with `crossbind store snap-store --send`.':
        'Một lần tải lên build một snap cho mỗi kiến trúc và đưa nó vào một kênh thử nghiệm: `edge`, trừ khi `--channel` nêu `beta` hoặc `candidate`. Một lần phát hành đưa các snap mới nhất mà các kênh thử nghiệm có lên `stable`, không kèm bản build, và `--rollout` trao chúng cho một tỉ lệ phần trăm thiết bị trước. Trang trong `store/snap-store` đi kèm một lần phát hành, hoặc được gửi riêng bằng `crossbind store snap-store --send`.',
    Platforms: 'Nền tảng',
    'A Linux app, which [`snap()`](/extensions/snap/) packs.':
        'Một ứng dụng Linux, được [`snap()`](/extensions/snap/) đóng gói.',
    "[The guide](/guide/snap-store/) has what it needs, how it signs in and the page's files.":
        '[Hướng dẫn](/guide/snap-store/) có những gì nó cần, cách nó đăng nhập và các file của trang.',
};
