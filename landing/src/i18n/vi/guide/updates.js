// The guide's "Updates" page (src/guide/pages/updates.js) in Vietnamese, keyed by its English.
export default {
    Updates: 'Cập nhật',
    'A desktop app that updates itself: the key pair, the signed update the build writes, and the page code that checks for one and installs it.':
        'Một ứng dụng desktop tự cập nhật: cặp khóa, bản cập nhật đã ký mà bản build ghi ra, và code của trang kiểm tra rồi cài đặt bản cập nhật.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. iOS and Android apps update through their stores, and a Windows app installed from its MSIX package through Windows: `updater.check()` rejects there.':
        'Một ứng dụng desktop có thể tự cập nhật từ địa chỉ trong `updater({ url })`, với các bản cập nhật được ký bằng một khóa chỉ bạn giữ. Bản build ghi mỗi bản cập nhật bên cạnh ứng dụng, và trang của bạn quyết định khi nào cài đặt. Ứng dụng iOS và Android cập nhật qua cửa hàng của chúng, và ứng dụng Windows cài từ package MSIX cập nhật qua Windows: `updater.check()` reject ở đó.',
    'The key': 'Khóa',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind app key updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` cài trình cập nhật và khai báo nó, còn `crossbind app key updater` tạo cặp khóa. Khóa công khai được đặt trong lời gọi của nó, cạnh địa chỉ manifest của bản cập nhật:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Khóa bí mật được đặt trong `CROSSBIND_UPDATER_PRIVATE_KEY` ở nơi ứng dụng được build, và không ở đâu khác: ai có nó đều có thể ký một bản cập nhật mà ứng dụng sẽ cài.',
    'What the build writes': 'Những gì bản build ghi ra',
    "With the private key, `crossbind app build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Với khóa riêng tư, `crossbind app build` ghi bản cập nhật của mỗi ứng dụng desktop bên cạnh ứng dụng, được ký bằng Ed25519:',
    "`dist/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`dist/<name>-<platform>-<arch>.update.json`, manifest: phiên bản của `package.json`, file cập nhật và chữ ký của nó.',
    'The update file: on macOS `dist/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. So `app({ installers })` has to keep those two.':
        'File cập nhật: trên macOS là `dist/<name>-darwin-<arch>.app.zip`, ứng dụng đã ký và notarize; trên Linux là file `.tar.gz` của trình cài đặt `tar-gz`; trên Windows là chương trình cài đặt của trình cài đặt `nsis`. Vì vậy `app({ installers })` phải giữ hai trình cài đặt đó.',
    'Upload both where `url` points, the file beside the manifest; `{platform}` is `darwin`, `linux` or `win32`, and `{arch}` is `x64` or `arm64`. A GitHub release works as it is: [GitHub Releases](/guide/github-releases/#updates) uploads them and gives the address.':
        'Tải cả hai lên nơi `url` trỏ tới, file cập nhật bên cạnh manifest; `{platform}` là `darwin`, `linux` hoặc `win32`, và `{arch}` là `x64` hoặc `arm64`. Một bản phát hành trên GitHub dùng được ngay: [GitHub Releases](/guide/github-releases/#updates) tải chúng lên và cho biết địa chỉ.',
    'Checking from the page': 'Kiểm tra từ trang',
    'The page checks for an update and installs it when it decides to, such as after its user agrees; the app never asks on its own:':
        'Trang kiểm tra bản cập nhật và cài đặt nó khi trang quyết định, chẳng hạn sau khi người dùng đồng ý; ứng dụng không bao giờ tự hỏi:',
    "`updater.check()` resolves to `{ version }` when the manifest's version is newer than the app's (by semver), else `null`.":
        '`updater.check()` resolve thành `{ version }` khi phiên bản của manifest mới hơn phiên bản của ứng dụng (theo semver), nếu không thì `null`.',
    "`updater.install()` downloads the file and installs it only if the signature covers the app's id, platform, architecture, version and the file's SHA-512. The app then quits and opens the new version, so save what you need first; the promise rejects if installing fails.":
        '`updater.install()` tải file về và chỉ cài đặt nếu chữ ký bao trùm id, nền tảng, kiến trúc, phiên bản của ứng dụng và SHA-512 của file. Sau đó ứng dụng thoát và mở phiên bản mới, nên hãy lưu những gì bạn cần trước; promise sẽ reject nếu cài đặt thất bại.',
    'One check or install runs at a time; another rejects meanwhile. A manifest over 64 KiB or a file over 2 GiB fails.':
        'Mỗi lúc chỉ chạy một lần kiểm tra hoặc cài đặt; lần khác sẽ reject trong lúc đó. Một manifest lớn hơn 64 KiB hoặc một file lớn hơn 2 GiB sẽ thất bại.',
    'In development, `check()` works but `install()` replaces nothing.':
        'Trong lúc phát triển, `check()` hoạt động nhưng `install()` không thay thế gì.',
    'The app\'s C++ calls the same by name, with `invoke("updater.check", …)` from `<crossbind/extension.h>`.':
        'Code C++ của ứng dụng gọi cùng các hàm đó theo tên, bằng `invoke("updater.check", …)` từ `<crossbind/extension.h>`.',
    'How it installs': 'Cách nó cài đặt',
    "**macOS:** the bundle in the zip takes the app's place, and opens.":
        '**macOS:** bundle trong file zip thế chỗ ứng dụng, rồi mở ra.',
    "**Linux:** the folder in the archive takes the app's place, and its executable opens.":
        '**Linux:** thư mục trong file lưu trữ thế chỗ ứng dụng, và file thực thi của nó được mở.',
    '**Windows:** the setup program waits up to 30 seconds for the app to quit, installs the update and opens it; if the app does not quit, it opens the old one again.':
        '**Windows:** chương trình cài đặt chờ tối đa 30 giây để ứng dụng thoát, cài bản cập nhật và mở nó; nếu ứng dụng không thoát, nó mở lại phiên bản cũ.',
    'On macOS and Linux the swap happens in one step, which local file systems such as APFS and ext4 support; on a network share the update fails and the app stays as it is. An app updates only where its user can change it: a macOS app run from its disk image or download folder updates once moved to Applications, and a Linux app installed from its Debian package updates through the package manager.':
        'Trên macOS và Linux, việc hoán đổi diễn ra trong một bước, điều mà các hệ thống file cục bộ như APFS và ext4 hỗ trợ; trên một thư mục chia sẻ qua mạng, bản cập nhật thất bại và ứng dụng giữ nguyên. Một ứng dụng chỉ cập nhật được ở nơi người dùng có quyền thay đổi nó: một ứng dụng macOS chạy từ ảnh đĩa hoặc thư mục tải về chỉ cập nhật được sau khi chuyển vào thư mục Ứng dụng, và một ứng dụng Linux cài từ package Debian cập nhật qua trình quản lý package.',
    'Who an update comes from': 'Bản cập nhật đến từ ai',
    'An app signed for its platform accepts updates only from its own signer, so the updater key alone cannot install anything else:':
        'Một ứng dụng được ký cho nền tảng của nó chỉ nhận bản cập nhật từ chính bên ký của nó, nên chỉ riêng khóa của trình cập nhật thì không cài được thứ gì khác:',
    "**macOS:** the bundle in the zip must meet the requirement the app's own signature states; for a Developer ID, that names its identifier and team.":
        '**macOS:** bundle trong file zip phải đáp ứng yêu cầu mà chính chữ ký của ứng dụng nêu; với Developer ID, yêu cầu đó nêu định danh và team của nó.',
    "**Windows:** the setup program must carry an Authenticode signature Windows trusts, whose certificate has the same common name as the app's. A common name is only a name: any authority Windows trusts may certify it for whoever it finds holds it, and Windows checks no revocation for it.":
        '**Windows:** chương trình cài đặt phải mang một chữ ký Authenticode mà Windows tin tưởng, với chứng chỉ có cùng common name với của ứng dụng. Common name chỉ là một cái tên: bất kỳ tổ chức nào Windows tin tưởng cũng có thể chứng nhận nó cho người mà tổ chức đó xác định là chủ sở hữu, và Windows không kiểm tra thu hồi cho nó.',
    'A renewed certificate keeps the team and the common name, so its updates install. An app signed ad hoc or not at all, and a Linux app, accept any update the key signed. A Windows app signed with a certificate Windows does not trust, such as a self-signed one, installs no update and says why.':
        'Một chứng chỉ được gia hạn giữ nguyên team và common name, nên các bản cập nhật của nó vẫn được cài. Một ứng dụng được ký ad hoc hoặc không được ký, và một ứng dụng Linux, nhận mọi bản cập nhật mà khóa đã ký. Một ứng dụng Windows được ký bằng chứng chỉ mà Windows không tin tưởng, như chứng chỉ tự ký, sẽ không cài bản cập nhật nào và cho biết lý do.',
    'What the build checks': 'Những gì bản build kiểm tra',
    "`crossbind app build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind app build` dừng lại trước khi biên dịch trừ khi `url` là https (hoặc http trên localhost) và nêu một manifest, khóa công khai hợp lệ, phiên bản trong `package.json` là semver, và khóa riêng tư là cặp của khóa công khai.',
    'The [updater](/extensions/updater/) extension does all of this; a desktop app has it only where its config lists it. Full reference: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).':
        'Extension [updater](/extensions/updater/) làm tất cả việc này; một ứng dụng desktop chỉ có nó khi cấu hình của ứng dụng khai báo nó. Tham khảo đầy đủ: [app.md](https://github.com/crossbind/crossbind/blob/main/docs/api/app.md#updates).',
};
