// The guide's "Updates" page (src/guide/pages/updates.js) in Vietnamese, keyed by its English.
export default {
    Updates: 'Cập nhật',
    'Update a desktop app as a whole, or the page of an app from a store, with updates that only your key signs.':
        'Cập nhật toàn bộ một ứng dụng desktop, hoặc trang của một ứng dụng từ cửa hàng, bằng các bản cập nhật chỉ do khóa của bạn ký.',
    'A desktop app can update itself from the address in `updater({ url })`, with updates signed by a key only you hold. The build writes each update beside the app, and your page decides when to install one. An app from a store updates through its store, but it can [take a new page](/guide/updates/#page-updates) from your server in between.':
        'Một ứng dụng desktop có thể tự cập nhật từ địa chỉ trong `updater({ url })`, với các bản cập nhật được ký bằng một khóa chỉ bạn giữ. Bản build ghi mỗi bản cập nhật bên cạnh ứng dụng, và trang của bạn quyết định khi nào cài đặt. Ứng dụng từ cửa hàng cập nhật qua cửa hàng của nó, nhưng trong thời gian đó vẫn có thể [nhận một trang mới](/guide/updates/#page-updates) từ máy chủ của bạn.',
    'The key': 'Khóa',
    "`crossbind add @crossbind/extension-updater` installs the updater and lists it, and `crossbind key create updater` makes the key pair. The public key goes in its call, beside the address of the update's manifest:":
        '`crossbind add @crossbind/extension-updater` cài trình cập nhật và khai báo nó, còn `crossbind key create updater` tạo cặp khóa. Khóa công khai được đặt trong lời gọi của nó, cạnh địa chỉ manifest của bản cập nhật:',
    'The private key goes in `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built, and nowhere else: whoever has it can sign an update the app installs.':
        'Khóa bí mật được đặt trong `CROSSBIND_UPDATER_PRIVATE_KEY` ở nơi ứng dụng được build, và không ở đâu khác: ai có nó đều có thể ký một bản cập nhật mà ứng dụng sẽ cài.',
    'What the build writes': 'Những gì bản build ghi ra',
    "With the private key, `crossbind build` writes each desktop app's update beside the app, signed with Ed25519:":
        'Với khóa riêng tư, `crossbind build` ghi bản cập nhật của mỗi ứng dụng desktop bên cạnh ứng dụng, được ký bằng Ed25519:',
    "`release/<name>-<platform>-<arch>.update.json`, the manifest: `package.json`'s version, the update's file and its signature.":
        '`release/<name>-<platform>-<arch>.update.json`, manifest: phiên bản của `package.json`, file cập nhật và chữ ký của nó.',
    'The update file: on macOS `release/<name>-darwin-<arch>.app.zip`, the signed and notarized app; on Linux the `.tar.gz` of the `tar-gz` installer; on Windows the setup program of the `nsis` installer. Keep those packagers out of `without`.':
        'File cập nhật: trên macOS là `release/<name>-darwin-<arch>.app.zip`, ứng dụng đã ký và notarize; trên Linux là `.tar.gz` của trình cài đặt `tar-gz`; trên Windows là chương trình cài đặt của trình cài đặt `nsis`. Không đưa các packager đó vào `without`.',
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
    'Updating the page of a store app': 'Cập nhật trang của một ứng dụng từ cửa hàng',
    'An app from the App Store, Google Play or another store can take a new page from your server without a new version in the store: its HTML, CSS, JavaScript and the files beside them. Its C++, its extensions and their options stay as the store installed them. Add `pageUrl` to the call before you send the app to the store, as an app without it never asks:':
        'Một ứng dụng từ App Store, Google Play hay cửa hàng khác có thể nhận trang mới từ máy chủ của bạn mà không cần phiên bản mới trên cửa hàng: HTML, CSS, JavaScript và các file đi kèm. C++, các extension và tùy chọn của chúng vẫn như khi cửa hàng cài đặt. Hãy thêm `pageUrl` vào lời gọi trước khi gửi ứng dụng lên cửa hàng, vì ứng dụng không có nó sẽ không bao giờ hỏi:',
    'An app that has no desktop version outside the stores needs no `url`. In the page, call `updater.ready()` once the page has drawn and its calls to the C++ answer, then look for an update:':
        'Ứng dụng không có phiên bản desktop bên ngoài cửa hàng thì không cần `url`. Trong trang, hãy gọi `updater.ready()` khi trang đã vẽ xong và các lời gọi tới C++ có phản hồi, rồi tìm bản cập nhật:',
    '`updater.ready()` keeps an update. If its page does not call it within 10 seconds in front of the user, or in three starts, the app goes back to the page before and does not install that version again.':
        '`updater.ready()` giữ lại bản cập nhật. Nếu trang của bản cập nhật không gọi nó trong 10 giây hiển thị trước người dùng, hoặc trong ba lần khởi động, ứng dụng quay về trang trước đó và không cài lại phiên bản ấy.',
    '`restart: false` shows the new page from the next start of the app. Without it every window shows the new page at once, so save what you need first.':
        '`restart: false` hiển thị trang mới từ lần khởi động tiếp theo của ứng dụng. Nếu không có nó, mọi cửa sổ hiển thị trang mới ngay, nên hãy lưu trước những gì bạn cần.',
    'To send an update, raise the version in `package.json`, build the page for each platform with the private key set, and upload what is in `release/updates/` to where `pageUrl` points, the `.page-update` file last:':
        'Để gửi một bản cập nhật, hãy tăng phiên bản trong `package.json`, build trang cho từng nền tảng khi đã đặt khóa riêng tư, rồi tải nội dung của `release/updates/` lên nơi `pageUrl` trỏ tới, file `.page-update` sau cùng:',
    "Where `pageUrl` shows a bucket of Cloudflare R2, `crossbind updater upload` does the upload. Name the bucket in `updater()` as `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, and keep its access key with `crossbind config set UPDATER_ACCESS_KEY_ID` and `crossbind config set UPDATER_SECRET_ACCESS_KEY`.":
        "Nếu `pageUrl` hiển thị nội dung của một bucket trên Cloudflare R2, `crossbind updater upload` sẽ lo việc tải lên. Hãy khai báo bucket trong `updater()` dưới dạng `uploadTo: 'https://<account>.r2.cloudflarestorage.com/<bucket>'`, và lưu khóa truy cập của nó bằng `crossbind config set UPDATER_ACCESS_KEY_ID` và `crossbind config set UPDATER_SECRET_ACCESS_KEY`.",
    'Do the same for each version you send to a store, so that its address answers from the first day. After a change of the C++, an extension or crossbind, the apps that are out do not take the update, and the command says so: send that change through the store.':
        'Làm tương tự cho mỗi phiên bản bạn gửi lên cửa hàng, để địa chỉ của nó phản hồi ngay từ ngày đầu. Sau một thay đổi ở C++, ở một extension hoặc ở crossbind, các ứng dụng đã phát hành không nhận bản cập nhật, và lệnh sẽ báo điều đó: hãy gửi thay đổi ấy qua cửa hàng.',
    "Use this for fixes, texts and small changes. Apple's App Review Guideline 2.5.2 does not allow an app to download code that adds or changes its features, so a new feature goes through the store. [Page updates](/reference/app/updates/#page-updates) has the files, the limits and which apps an update fits.":
        'Hãy dùng cách này cho các bản sửa lỗi, văn bản và thay đổi nhỏ. App Review Guideline 2.5.2 của Apple không cho phép ứng dụng tải về code thêm hoặc thay đổi tính năng của nó, nên tính năng mới phải đi qua cửa hàng. [Cập nhật trang](/reference/app/updates/#page-updates) nêu các file, các giới hạn và bản cập nhật hợp với những ứng dụng nào.',
    'What the build checks': 'Những gì bản build kiểm tra',
    "`crossbind build` stops before compiling unless `url` is https (or http on localhost) and names a manifest, the public key is a valid one, the `package.json` version is semver, and the private key is the public key's pair.":
        '`crossbind build` dừng lại trước khi biên dịch trừ khi `url` là https (hoặc http trên localhost) và nêu một manifest, khóa công khai hợp lệ, phiên bản trong `package.json` là semver, và khóa riêng tư là cặp của khóa công khai.',
    'The [updater](/extensions/updater/) extension does all of this; an app has it only where its config lists it. Full reference: [Updates](/reference/app/updates/).':
        'Extension [updater](/extensions/updater/) làm tất cả việc này; một ứng dụng chỉ có nó khi cấu hình của ứng dụng khai báo nó. Tài liệu tham khảo đầy đủ: [Cập nhật](/reference/app/updates/).',
};
