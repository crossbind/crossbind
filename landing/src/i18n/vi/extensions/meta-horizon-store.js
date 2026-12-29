// The meta-horizon-store extension's page, its README (extensions/meta-horizon-store/README.md), in Vietnamese, keyed by its English.
export default {
    'meta-horizon-store': 'meta-horizon-store',
    'Sends an Android app to a testing channel of the Meta Horizon Store, and puts what the testers have out to everyone.':
        'Gửi một ứng dụng Android lên một kênh thử nghiệm của Meta Horizon Store, và đưa những gì người kiểm thử có tới mọi người.',
    npm: 'npm',
    Source: 'Mã nguồn',
    "That installs it with the app's package manager and lists it in the app's `crossbind.config.js`:":
        'Lệnh này cài nó bằng trình quản lý package của ứng dụng và khai báo nó trong `crossbind.config.js` của ứng dụng:',
    "`appId` is the App ID that Meta's dashboard shows under Development › API. `ageGroup` is `TEENS_AND_ADULTS`, `MIXED_AGES` or `CHILDREN`.":
        '`appId` là App ID mà bảng điều khiển của Meta hiển thị trong Development › API. `ageGroup` là `TEENS_AND_ADULTS`, `MIXED_AGES` hoặc `CHILDREN`.',
    Use: 'Cách dùng',
    "An upload builds the APK, signs it with the app's release key and puts it on a testing channel: `alpha` unless `--channel` names another. The text in `store/meta-horizon-store/release_notes.txt` goes with it as its release notes. A release copies the newest build of the testing channels to the store, with no build. Invite your own account to the testing channel in the dashboard: Meta shows its builds to members alone, and a release needs to see them.":
        'Một lần tải lên build APK, ký nó bằng khóa phát hành của ứng dụng và đưa nó vào một kênh thử nghiệm: `alpha`, trừ khi `--channel` nêu kênh khác. Văn bản trong `store/meta-horizon-store/release_notes.txt` đi kèm làm ghi chú phát hành. Một lần phát hành sao chép bản build mới nhất của các kênh thử nghiệm lên cửa hàng, không cần build. Hãy mời cả tài khoản của chính bạn vào kênh thử nghiệm trong bảng điều khiển: Meta chỉ hiển thị các bản build của kênh cho thành viên, và một lần phát hành cần thấy chúng.',
    "A new app goes to Meta's review once you press Submit for Review in the dashboard. After Meta has approved it, a release goes out to everyone at once. The app's page, its pictures and a phased release are set in the dashboard alone. [The guide](/guide/meta-horizon-store/) goes through all of it, from your organization's verification to the review.":
        'Một ứng dụng mới được Meta xét duyệt sau khi bạn nhấn Submit for Review trong bảng điều khiển. Sau khi Meta phê duyệt, một lần phát hành đến với mọi người cùng lúc. Trang của ứng dụng, hình ảnh và phát hành theo giai đoạn chỉ được thiết lập trong bảng điều khiển. [Hướng dẫn](/guide/meta-horizon-store/) đi qua toàn bộ các bước, từ việc xác minh tổ chức của bạn đến khâu xét duyệt.',
    "An upload runs [Meta's `ovr-platform-util`](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), from the PATH or from where `crossbind config set OVR_PLATFORM_UTIL` says. On a terminal it asks for your account's token, which the dashboard makes under Account › Account settings, and keeps it in the system keychain. CI sets `CROSSBIND_META_HORIZON_STORE_TOKEN`. Meta's program takes the token on its command line, where other users of the machine can see it while it runs.":
        'Một lần tải lên chạy [`ovr-platform-util` của Meta](https://developers.meta.com/vr/resources/publish-reference-platform-command-line-utility/), từ PATH hoặc từ nơi mà `crossbind config set OVR_PLATFORM_UTIL` chỉ ra. Trên terminal, nó hỏi token của tài khoản bạn, được bảng điều khiển tạo trong Account › Account settings, và giữ token trong keychain của hệ thống. CI đặt `CROSSBIND_META_HORIZON_STORE_TOKEN`. Chương trình của Meta nhận token trên dòng lệnh, nơi những người dùng khác của máy có thể thấy nó trong khi chương trình chạy.',
    Platforms: 'Nền tảng',
    'An Android app, in a window with [`quest()`](/extensions/quest/) or with a VR scene.':
        'Một ứng dụng Android, trong một cửa sổ với [`quest()`](/extensions/quest/) hoặc với một cảnh VR.',
};
