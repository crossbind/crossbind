// The reference's "crossbind config" page (src/reference/pages/cli/config.js) in Vietnamese, keyed by its English.
export default {
    'crossbind config': 'crossbind config',
    config: 'config',
    'Inspect the machine settings declared by the extensions in this project.':
        'Xem các cài đặt của máy mà extension trong dự án này khai báo.',
    'Inspect the machine settings declared by the extensions in this project. Outside a project only the built-in settings are available.':
        'Xem các cài đặt của máy mà extension trong dự án này khai báo. Bên ngoài một dự án, chỉ có các cài đặt có sẵn.',
    'Use `crossbind config set NAME value` for ordinary values. For a secret, omit the value and enter it at the prompt. The command shows where a secret is stored and keeps its value out of the listing. File settings take paths.':
        'Dùng `crossbind config set NAME value` cho giá trị thông thường. Với một bí mật, hãy bỏ giá trị và nhập nó khi được hỏi. Lệnh cho biết bí mật được lưu ở đâu và không hiển thị giá trị của nó trong danh sách. Cài đặt dạng file nhận đường dẫn.',
    'Set `CROSSBIND_` followed by the name to override a setting for this process. For example, `CROSSBIND_RUNNER=cloud crossbind build` uses the cloud runner. Ordinary settings live in `~/.crossbind/config.json`. Secrets use the system keychain.':
        'Đặt `CROSSBIND_` theo sau là tên để ghi đè một cài đặt cho tiến trình này. Ví dụ, `CROSSBIND_RUNNER=cloud crossbind build` dùng runner trên cloud. Cài đặt thông thường nằm trong `~/.crossbind/config.json`. Bí mật dùng chuỗi khóa của hệ thống.',
    'Settings in an app with the store extensions': 'Cài đặt trong ứng dụng có extension của cửa hàng',
    'Where commands run (crossbind).': 'Nơi các lệnh chạy (crossbind).',
    'The origin of the cloud service (cloud).': 'Origin của dịch vụ cloud (cloud).',
    'The cloud token for a CI build (cloud).': 'Token cloud cho bản build trên CI (cloud).',
    'The App Store Connect API key, a .p8 file (macos, app-store).':
        'Khóa API App Store Connect, một file .p8 (macos, app-store).',
    'Its ID, where its file is not named AuthKey_<key id>.p8 (macos, app-store).':
        'ID của nó, khi file của nó không có tên AuthKey_<key id>.p8 (macos, app-store).',
    "Its issuer's ID (macos, app-store).": 'ID của bên phát hành khóa (macos, app-store).',
    'The Apple team that signs an app whose config names none (macos).':
        'Nhóm Apple ký ứng dụng khi cấu hình của ứng dụng không nêu nhóm nào (macos).',
    'The Developer ID a macOS app is signed with outside the App Store (macos).':
        'Developer ID dùng để ký ứng dụng macOS bên ngoài App Store (macos).',
    'The addresses of your build servers, separated by commas (remote).':
        'Địa chỉ các máy chủ build của bạn, phân tách bằng dấu phẩy (remote).',
    'One token per address, in the same order (remote).': 'Một token cho mỗi địa chỉ, theo cùng thứ tự (remote).',
    'The local WASI SDK folder (wasi).': 'Thư mục WASI SDK cục bộ (wasi).',
    'The kind of key that signs a Windows app, as jsign names it (windows, msix, nsis).':
        'Loại khóa ký ứng dụng Windows, theo cách jsign gọi tên (windows, msix, nsis).',
    "Its file, or its name at the cloud's key service (windows, msix, nsis).":
        'File của nó, hoặc tên của nó trong dịch vụ khóa trên cloud (windows, msix, nsis).',
    "The key's name in it (windows, msix, nsis).": 'Tên khóa bên trong nó (windows, msix, nsis).',
    'Its password (windows, msix, nsis).': 'Mật khẩu của nó (windows, msix, nsis).',
    "The key's own password (windows, msix, nsis).": 'Mật khẩu riêng của khóa (windows, msix, nsis).',
    'Its certificates, where the key comes without them (windows, msix, nsis).':
        'Các chứng chỉ của nó, khi khóa không đi kèm chứng chỉ (windows, msix, nsis).',
    'The server that says when a program was signed (windows, msix, nsis).':
        'Máy chủ xác nhận thời điểm một chương trình được ký (windows, msix, nsis).',
    "The repository releases go to, as owner/name, where it is not package.json's (github).":
        'Kho mã mà các bản phát hành được đưa vào, dạng owner/name, khi không phải kho mã trong package.json (github).',
    "What writes to the repository's contents (github).": 'Thứ ghi vào nội dung của kho mã (github).',
    'The service account that uploads, by its e-mail, whose token your own gcloud sign-in gets (google-play).':
        'Tài khoản dịch vụ thực hiện tải lên, theo email của nó, có token do phiên đăng nhập gcloud của chính bạn lấy (google-play).',
    'Its JSON key, where no gcloud is signed in (google-play).':
        'Khóa JSON của nó, khi không có gcloud nào đã đăng nhập (google-play).',
    'An access token of it, as a CI makes one (google-play).': 'Một access token của nó, như CI tạo ra (google-play).',
    "Your Google account's sign-in, which an upload on a terminal makes (google-play).":
        'Phiên đăng nhập tài khoản Google của bạn, do một lần tải lên trong terminal tạo ra (google-play).',
    'The tenant of the Entra ID application Partner Center knows (microsoft-store).':
        'Tenant của ứng dụng Entra ID mà Partner Center biết (microsoft-store).',
    'Its client id (microsoft-store).': 'Client ID của nó (microsoft-store).',
    'Its key (microsoft-store).': 'Khóa của nó (microsoft-store).',
    'The sign-in to the Ubuntu One account a snap is registered with, which an upload on a terminal makes (snap-store).':
        'Phiên đăng nhập vào tài khoản Ubuntu One mà một snap được đăng ký, do một lần tải lên trong terminal tạo ra (snap-store).',
    "Your Meta account's token, which its dashboard makes and an upload on a terminal asks for (meta-horizon-store).":
        'Token của tài khoản Meta của bạn, do bảng điều khiển của Meta tạo và lần tải lên trong terminal hỏi đến (meta-horizon-store).',
    "Meta's ovr-platform-util program, by its path or its name on the PATH (meta-horizon-store).":
        'Chương trình ovr-platform-util của Meta, theo đường dẫn hoặc theo tên trong PATH (meta-horizon-store).',
    "The key that signs an app's updates (updater).": 'Khóa ký các bản cập nhật của một ứng dụng (updater).',
    'The ID of the access key to the bucket that page updates go to (updater).':
        'ID của khóa truy cập vào bucket chứa các bản cập nhật trang (updater).',
    'The secret of that access key (updater).':
        'Phần bí mật của khóa truy cập đó (updater).',
    'The keystore of the key that signs an Android app for a store (android-key).':
        'Keystore của khóa ký ứng dụng Android cho cửa hàng (android-key).',
    "The key's name in it (android-key).": 'Tên khóa bên trong nó (android-key).',
    'Its password (android-key).': 'Mật khẩu của nó (android-key).',
    "The key's own password, where it has one (android-key).": 'Mật khẩu riêng của khóa, nếu có (android-key).',
    "Godot's editor program, such as `/Applications/Godot.app/Contents/MacOS/Godot` (godot).":
        'Chương trình soạn thảo của Godot, như `/Applications/Godot.app/Contents/MacOS/Godot` (godot).',
    'Meta XR Simulator, such as `/Applications/MetaXRSimulator.app` (openxr).':
        'Meta XR Simulator, như `/Applications/MetaXRSimulator.app` (openxr).',
};
