// The guide's "Installers and signing" page (src/guide/pages/installers.js) in Vietnamese, keyed by its English.
export default {
    'Installers and signing': 'Trình cài đặt và ký số',
    'The disk image, Debian package, setup program and archives a desktop app build writes, and the keys that sign a macOS or Windows app.':
        'Ảnh đĩa, package Debian, chương trình cài đặt và các file lưu trữ mà một bản build ứng dụng desktop ghi ra, và các khóa ký ứng dụng macOS hoặc Windows.',
    "`crossbind build` writes a desktop app's installers beside it: a disk image on macOS, a Debian package, a tar.gz and, on request, a snap on Linux, and a setup program, a zip and, on request, an MSIX package on Windows. Keys in the environment sign macOS and Windows apps; without them the app still builds, and the build warns what its users will see.":
        '`crossbind build` ghi các trình cài đặt của một ứng dụng desktop bên cạnh nó: một ảnh đĩa trên macOS, một package Debian, một file tar.gz và, khi được yêu cầu, một snap trên Linux, và một chương trình cài đặt, một file zip và, khi được yêu cầu, một package MSIX trên Windows. Các khóa trong môi trường ký ứng dụng macOS và Windows; không có chúng, ứng dụng vẫn build được, và bản build cảnh báo những gì người dùng sẽ thấy.',
    'What each platform gets': 'Mỗi nền tảng nhận được gì',
    '`release/<name>.dmg`: a disk image with the app beside a link to Applications, for its user to drag it there.':
        '`release/<name>.dmg`: một ảnh đĩa có ứng dụng bên cạnh một liên kết tới thư mục Ứng dụng, để người dùng kéo ứng dụng vào đó.',
    '`release/<name>-linux-<arch>.deb`: a Debian package that puts the app in `/usr/lib/<package>`, its command in `/usr/bin`, and its entry and icon in the menu.':
        '`release/<name>-linux-<arch>.deb`: một package Debian đặt ứng dụng vào `/usr/lib/<package>`, lệnh của nó vào `/usr/bin`, và mục cùng biểu tượng của nó vào menu.',
    "`release/<name>-linux-<arch>.tar.gz`: the app's folder, which unpacks anywhere its user can write.":
        '`release/<name>-linux-<arch>.tar.gz`: thư mục của ứng dụng, giải nén được ở bất kỳ đâu người dùng có quyền ghi.',
    '`release/<name>-linux-<arch>.snap`: a snap for the Snap Store, made only where `extensions` lists [`snap()`](/extensions/snap/).':
        '`release/<name>-linux-<arch>.snap`: một snap cho Snap Store, chỉ được tạo khi `extensions` liệt kê [`snap()`](/extensions/snap/).',
    '`release/<name>-win32-<arch>-setup.exe`: a setup program that installs the app for the current user, without administrator rights, in `%LOCALAPPDATA%\\Programs\\<app name>`.':
        '`release/<name>-win32-<arch>-setup.exe`: một chương trình cài đặt ứng dụng cho người dùng hiện tại, không cần quyền quản trị, vào `%LOCALAPPDATA%\\Programs\\<app name>`.',
    "`release/<name>-win32-<arch>.zip`: the app's folder, signed.":
        '`release/<name>-win32-<arch>.zip`: thư mục của ứng dụng, đã được ký.',
    "`release/<name>-win32-<arch>.msix`: an MSIX package, made only on request. With `msix({ name, publisher, publisherDisplayName })` it carries the identity the [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) gives the app and stays unsigned, as the Store signs it; with `msix()` in `extensions` it is for handing out, signed with the app's key.":
        '`release/<name>-win32-<arch>.msix`: một package MSIX, chỉ được tạo khi có yêu cầu. Với `msix({ name, publisher, publisherDisplayName })`, nó mang danh tính mà [Microsoft Store](/guide/winget-microsoft-store/#microsoft-store) cấp cho ứng dụng và không được ký, vì Store sẽ ký nó; với `msix()` trong `extensions`, nó dùng để phân phối trực tiếp, được ký bằng khóa của ứng dụng.',
    "**The Debian package** depends on WebKitGTK 4.1 (2.40 or later), GTK 3 and the packages its extensions name in `linux.depends`; `apt install ./<name>-linux-<arch>.deb` installs them with it. Its name is `name` in lower case, with hyphens for underscores, and its maintainer and description come from `package.json`'s `author` and `description`. It is not signed: apt checks repositories, not packages.":
        '**Package Debian** phụ thuộc vào WebKitGTK 4.1 (2.40 trở lên), GTK 3 và các package mà các extension của nó nêu trong `linux.depends`; `apt install ./<name>-linux-<arch>.deb` cài chúng cùng lúc. Tên của nó là `name` viết thường, với dấu gạch ngang thay cho dấu gạch dưới, còn người duy trì và mô tả lấy từ `author` và `description` của `package.json`. Nó không được ký: apt kiểm tra repository, không kiểm tra package.',
    "**The setup program** adds the app to the Start menu and to the apps list in Settings, whose Uninstall removes the app and keeps its data. Where the WebView2 Runtime is missing, it downloads Microsoft's installer and runs it after checking Microsoft's signature. While the app runs, an update or an uninstall asks to close it first. `/S` installs without a window.":
        '**Chương trình cài đặt** thêm ứng dụng vào menu Bắt đầu và vào danh sách ứng dụng trong Cài đặt, nơi nút Gỡ cài đặt xóa ứng dụng nhưng giữ lại dữ liệu của nó. Ở nơi thiếu WebView2 Runtime, nó tải trình cài đặt của Microsoft về và chạy sau khi kiểm tra chữ ký của Microsoft. Trong khi ứng dụng đang chạy, một lần cập nhật hoặc gỡ cài đặt sẽ yêu cầu đóng nó trước. `/S` cài đặt mà không hiện cửa sổ.',
    "**The tar.gz and the zip** register neither the app's link schemes nor a menu entry.":
        '**File tar.gz và file zip** không đăng ký scheme liên kết của ứng dụng lẫn mục trong menu.',
    "The package, the shortcut and the folder take the app's name, so `crossbind build` stops before compiling on a `name` that makes no Debian name, or on an app name with any of `< > : / | ? *` or a space or dot at its end.":
        'Package, lối tắt và thư mục mang tên ứng dụng, nên `crossbind build` dừng lại trước khi biên dịch nếu `name` không tạo được tên Debian, hoặc nếu tên ứng dụng chứa bất kỳ ký tự nào trong `< > : / | ? *` hay kết thúc bằng dấu cách hoặc dấu chấm.',
    'Choosing installers': 'Chọn trình cài đặt',
    'A build runs every installer of its platform, with `without` listing any to skip.':
        'Quá trình build chạy mọi trình cài đặt của nền tảng đó, với `without` liệt kê những trình cần bỏ qua.',
    "That ships only a disk image and a Debian package. With the updater listed, keep `tar-gz` for Linux and `nsis` for Windows: they carry the app's [updates](/guide/updates/). Each installer is an [extension](/guide/using-extensions/), so one of your own can add a format such as AppImage.":
        'Cấu hình đó chỉ phát hành một disk image và một package Debian. Khi trình cập nhật được khai báo, hãy giữ `tar-gz` cho Linux và `nsis` cho Windows: chúng mang [bản cập nhật](/guide/updates/) của ứng dụng. Mỗi trình cài đặt là một [extension](/guide/using-extensions/), nên một extension của riêng bạn có thể thêm định dạng như AppImage.',
    "The setup program and the MSIX package need the app's id, which `app({ id })` sets, as above; a new app from the template has one. Without it, the build leaves the setup program out and says so, and stops where `extensions` lists `msix()`.":
        'Chương trình cài đặt và package MSIX cần id của ứng dụng, do `app({ id })` đặt, như ở trên; một ứng dụng mới tạo từ template đã có id. Không có id, bản build bỏ qua chương trình cài đặt và báo điều đó, và dừng lại khi `extensions` liệt kê `msix()`.',
    'Signing a macOS app': 'Ký ứng dụng macOS',
    'Without a key, the build signs a macOS app ad hoc, and it opens only on the Mac that built it. With a Developer ID identity, the build signs the app with it, in the hardened runtime. With an App Store Connect API key as well, Apple notarizes the app and the build staples the ticket before making the disk image, so the app opens on any Mac, offline too. The disk image itself stays unsigned.':
        'Không có khóa, bản build ký ứng dụng macOS theo kiểu ad hoc, và nó chỉ mở được trên máy Mac đã build nó. Với một danh tính Developer ID, bản build ký ứng dụng bằng danh tính đó, trong hardened runtime. Khi có thêm một khóa API App Store Connect, Apple notarize ứng dụng và bản build gắn ticket vào trước khi tạo ảnh đĩa, nên ứng dụng mở được trên mọi máy Mac, kể cả khi ngoại tuyến. Bản thân ảnh đĩa không được ký.',
    'A code signing identity in the keychain, by name or hash, such as `Developer ID Application: <name> (<team>)`.':
        'Một danh tính ký code trong chuỗi khóa, theo tên hoặc hash, như `Developer ID Application: <name> (<team>)`.',
    "The API key's `.p8` file, which App Store Connect gives once, or its text, as a CI secret holds it.":
        'File `.p8` của khóa API, thứ App Store Connect chỉ cấp một lần, hoặc nội dung văn bản của nó, như cách một secret CI lưu nó.',
    "The key's ID. Not needed while the file keeps the name App Store Connect gives it, `AuthKey_<key id>.p8`.":
        'ID của khóa. Không cần khi file vẫn giữ tên mà App Store Connect đặt, `AuthKey_<key id>.p8`.',
    "The issuer ID of the key's team.": 'Issuer ID của team sở hữu khóa.',
    "On your own Mac, `crossbind config set APPLE_API_KEY <its .p8 file>` and `crossbind config set APPLE_API_ISSUER <its issuer ID>` keep the key in `~/.crossbind/config.json`, which takes the file's path and never the key's own text; a variable the environment sets wins over each.":
        'Trên máy Mac của riêng bạn, `crossbind config set APPLE_API_KEY <its .p8 file>` và `crossbind config set APPLE_API_ISSUER <its issuer ID>` giữ khóa trong `~/.crossbind/config.json`, nơi nhận đường dẫn của file và không bao giờ nhận nội dung văn bản của khóa; một biến do môi trường đặt sẽ được ưu tiên hơn mỗi thiết lập này.',
    'The API key alone signs nothing, since it also serves [App Store](/guide/app-store/) uploads: without an identity the app is signed ad hoc. The build stops before compiling when the keychain lacks the identity, or when two of its identities share the name, as after a renewal.':
        'Chỉ riêng khóa API thì không ký được gì, vì nó còn phục vụ việc tải lên [App Store](/guide/app-store/): không có danh tính, ứng dụng được ký ad hoc. Bản build dừng lại trước khi biên dịch khi chuỗi khóa thiếu danh tính, hoặc khi hai danh tính trong đó trùng tên, như sau khi gia hạn.',
    "Notarizing takes a few minutes; the build gives up after two hours, and a rejection stops it with Apple's log. A signed app that is not notarized opens on another Mac only after its user allows it in System Settings.":
        'Việc notarize mất vài phút; bản build bỏ cuộc sau hai giờ, và một lần bị từ chối sẽ dừng nó kèm log của Apple. Một ứng dụng đã ký nhưng chưa notarize chỉ mở được trên máy Mac khác sau khi người dùng cho phép nó trong Cài đặt hệ thống.',
    'Signing a Windows app': 'Ký ứng dụng Windows',
    'Without a key, a Windows app and its setup program stay unsigned, so SmartScreen warns about them after a download. With a key in the environment, the build signs the app, the setup program and its uninstaller with Authenticode and a timestamp, using jsign.':
        'Không có khóa, ứng dụng Windows và chương trình cài đặt của nó không được ký, nên SmartScreen cảnh báo về chúng sau khi tải về. Khi có khóa trong môi trường, bản build ký ứng dụng, chương trình cài đặt và trình gỡ cài đặt của nó bằng Authenticode kèm dấu thời gian, dùng jsign.',
    'The key can be any that jsign takes: a cloud key service (Azure Artifact Signing, formerly Trusted Signing; Azure Key Vault; AWS or Google Cloud KMS; SSL.com eSigner) or a PKCS#12 file. Key files reach the container read-only, and passwords never appear on a command line:':
        'Khóa có thể là bất kỳ loại nào jsign nhận: một dịch vụ khóa trên cloud (Azure Artifact Signing, trước đây là Trusted Signing; Azure Key Vault; AWS hoặc Google Cloud KMS; SSL.com eSigner) hoặc một file PKCS#12. File khóa đến container ở chế độ chỉ đọc, và mật khẩu không bao giờ xuất hiện trên dòng lệnh:',
    "jsign's store type, such as `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` or `PKCS12`.":
        'Loại kho của jsign, như `TRUSTEDSIGNING`, `AZUREKEYVAULT`, `AWS`, `GOOGLECLOUD`, `ESIGNER` hoặc `PKCS12`.',
    "The key store: the service's endpoint or name, or the PKCS#12 file.":
        'Kho khóa: endpoint hoặc tên của dịch vụ, hoặc file PKCS#12.',
    "The key's name in it.": 'Tên của khóa trong kho.',
    "Its password, or the service's access token.": 'Mật khẩu của kho, hoặc access token của dịch vụ.',
    "The key's password, where it is not the store's.": 'Mật khẩu của khóa, khi nó khác mật khẩu của kho.',
    'The certificate chain, as a `.p7b` file, for a cloud key that comes without one.':
        'Chuỗi chứng chỉ, dưới dạng file `.p7b`, cho một khóa trên cloud không kèm chuỗi chứng chỉ.',
    'The timestamp server.': 'Máy chủ dấu thời gian.',
    'With Azure Artifact Signing, for example:': 'Ví dụ với Azure Artifact Signing:',
    'A hardware token cannot sign: the container does not reach it. SmartScreen trusts a certificate as its downloads build a reputation, so the first downloads of a new certificate may still warn.':
        'Token phần cứng không ký được: container không chạm tới nó. SmartScreen tin tưởng một chứng chỉ khi các lượt tải về của nó tạo dựng được uy tín, nên những lượt tải về đầu tiên của một chứng chỉ mới vẫn có thể bị cảnh báo.',
    'Full reference: [Installers and signing](/reference/app/installers/).':
        'Tài liệu tham khảo đầy đủ: [Trình cài đặt và ký số](/reference/app/installers/).',
};
