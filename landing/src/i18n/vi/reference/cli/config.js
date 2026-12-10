// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Vietnamese, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Reads and writes the machine settings in ~/.crossbind/config.json, and lists every key.':
        'Đọc và ghi thiết lập của máy trong ~/.crossbind/config.json, và liệt kê mọi key.',
    "`crossbind config` reads and writes this machine's settings, in `~/.crossbind/config.json`.":
        '`crossbind config` đọc và ghi thiết lập của máy này, trong `~/.crossbind/config.json`.',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'In ra giá trị và giá trị mặc định của `<key>` và của mọi key có tên chứa nó.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Đặt một key trong `~/.crossbind/config.json`. Key không xác định sẽ bị từ chối.',
    'Removes a key, so its default applies again.': 'Xóa một key, để giá trị mặc định của nó có hiệu lực trở lại.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'In ra thiết lập của máy (`system`, mặc định). `all` thêm cấu hình đã resolve của dự án và `project` chỉ in phần đó, nên cả hai đều cần một dự án.',
    'Lists every key with its description and default.': 'Liệt kê mọi key cùng mô tả và giá trị mặc định của nó.',
    'The keys:': 'Các key:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Nơi các bước toolchain chạy: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` hoặc `REMOTE`. Biến môi trường: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Địa chỉ runner cho `RUNNER=REMOTE`. Biến môi trường: cùng các tên đó với tiền tố `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'crossbind cloud của các lệnh tài khoản và các bản build trên cloud. Biến môi trường: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'Team phát triển Xcode mà các bản build iOS dùng để ký.',
    "This machine's upload key, which signs an Android app's release and its bundle for Google Play, and its alias in the keystore; `crossbind app key upload` sets both. Environment: `CROSSBIND_ANDROID_KEYSTORE` and `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Khóa tải lên của máy này, khóa ký bản release của ứng dụng Android và bundle của nó cho Google Play, cùng alias của nó trong keystore; `crossbind app key upload` đặt cả hai. Biến môi trường: `CROSSBIND_ANDROID_KEYSTORE` và `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The e-mail of the service account `crossbind app upload` uploads to Google Play as, through this machine's `gcloud` login, so no key of it exists. Environment: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.":
        'Email của tài khoản dịch vụ mà `crossbind app upload` dùng để tải lên Google Play, qua phiên đăng nhập `gcloud` của máy này, nên không có khóa nào của tài khoản đó tồn tại. Biến môi trường: `CROSSBIND_GOOGLE_PLAY_SERVICE_ACCOUNT`.',
    'The JSON key of that service account, where `gcloud` is not, as in CI. Environment: `CROSSBIND_GOOGLE_PLAY_KEY`.':
        'Khóa JSON của tài khoản dịch vụ đó, ở nơi không có `gcloud`, như trong CI. Biến môi trường: `CROSSBIND_GOOGLE_PLAY_KEY`.',
    "The path of the `.p8` file of the App Store Connect API key with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go to it in place of Xcode's account, and Apple notarizes a macOS app. `crossbind config set` keeps the path whole, and never the key's own text. Environment: `CROSSBIND_APPLE_API_KEY`.":
        'Đường dẫn của file `.p8` của khóa API App Store Connect mà `crossbind app store --send` và `crossbind app release` dùng để truy cập App Store Connect, các lần tải lên dùng để gửi tới đó thay cho tài khoản Xcode, và Apple dùng để notarize ứng dụng macOS. `crossbind config set` giữ nguyên toàn bộ đường dẫn, và không bao giờ giữ nội dung văn bản của khóa. Biến môi trường: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is App Store Connect's `AuthKey_<key id>.p8`, and the issuer ID App Store Connect shows above its keys. Environment: `CROSSBIND_APPLE_API_KEY_ID` and `CROSSBIND_APPLE_API_ISSUER`.":
        'ID của khóa, thứ tên file cho biết khi file vẫn mang tên mà App Store Connect đặt, `AuthKey_<key id>.p8`, và Issuer ID mà App Store Connect hiển thị phía trên các khóa của nó. Biến môi trường: `CROSSBIND_APPLE_API_KEY_ID` và `CROSSBIND_APPLE_API_ISSUER`.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Một wasi-sdk cục bộ, 34 trở lên, cho các bản build WASI dưới `RUNNER=LOCAL`. Biến môi trường: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Một tiền tố registry để kéo các image được ghim về; digest của bản phát hành vẫn giữ nguyên. Biến môi trường: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Một image dùng thay cho image được ghim. Không có digest của bản phát hành, các bản build không còn tái lập được. Biến môi trường: `CROSSBIND_IMAGE_WEB` và tương tự.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Token của runner không phải là key: `CROSSBIND_TOKEN` và `CROSSBIND_TOKEN_<IMAGE>` chỉ đến từ biến môi trường.',
};
