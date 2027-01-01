// The reference's "Descriptor and roles" page (src/reference/pages/extension-api/descriptor.js) in Vietnamese, keyed by its English.
export default {
    'Extension descriptors': 'Descriptor của extension',
    'Import the package root in the build config and call its default export.':
        'Import thư mục gốc của package trong cấu hình build và gọi export mặc định của nó.',
    'Import the package root in the build config and call its default export. The returned descriptor states what this extension supplies and which extensions it needs.':
        'Import thư mục gốc của package trong cấu hình build và gọi export mặc định của nó. Descriptor được trả về cho biết extension này cung cấp gì và cần những extension nào.',
    'A native app part': 'Một phần native của ứng dụng',
    'Stable extension name used in diagnostics, `without` and extension commands.':
        'Tên ổn định của extension, dùng trong chẩn đoán, `without` và các lệnh của extension.',
    'Absolute package folder for the extension’s files.': 'Thư mục tuyệt đối của package cho các file của extension.',
    'Other extensions this one brings. Declare the packages it imports as dependencies.':
        'Các extension khác mà extension này mang vào. Khai báo các package mà nó import làm dependency.',
    'Platforms where the extension works.': 'Các nền tảng mà extension hoạt động.',
    'Options received from the project.': 'Tùy chọn nhận từ dự án.',
    'Contributions to a channel opened by another extension. An app opens `app:part`.':
        'Đóng góp vào một kênh do extension khác mở. Ứng dụng mở kênh `app:part`.',
    '`contract` names the version of this API the extension is written for. This crossbind takes versions `13` to `15`. Name the oldest one that has everything the extension uses, so it builds with as many crossbind versions as it can.':
        '`contract` nêu phiên bản của API này mà extension được viết cho. crossbind này nhận các phiên bản từ `13` đến `15`. Hãy nêu phiên bản cũ nhất có đủ mọi thứ extension dùng, để nó build được với nhiều phiên bản crossbind nhất có thể.',
    'The oldest version this crossbind takes.': 'Phiên bản cũ nhất mà crossbind này nhận.',
    'Adds `usePage()` and `nativePart()` to the [native code](/reference/extension-api/native/), `assets`, `hybridManifests` and `window.hybrid` to the [Android part](/reference/extension-api/mobile/), `inStore` to [a part](/reference/extension-api/descriptor/#parts) and `output()` to [a command](/reference/extension-api/publishers/#commands).':
        'Thêm `usePage()` và `nativePart()` vào [mã native](/reference/extension-api/native/), `assets`, `hybridManifests` và `window.hybrid` vào [phần Android](/reference/extension-api/mobile/), `inStore` vào [một phần](/reference/extension-api/descriptor/#parts) và `output()` vào [một lệnh](/reference/extension-api/publishers/#commands).',
    'Adds `tv` and the Java class `BackHolder` to the [Android part](/reference/extension-api/mobile/), and `optIn: false` to [an output](/reference/extension-api/api/#the-api). The `install` of a [package source](/reference/extension-api/libraries/#package-sources) receives `libraries`, those the project links.':
        'Thêm `tv` và lớp Java `BackHolder` vào [phần Android](/reference/extension-api/mobile/), và `optIn: false` vào [một đầu ra](/reference/extension-api/api/#the-api). `install` của một [nguồn gói](/reference/extension-api/libraries/#package-sources) nhận `libraries`, là các thư viện mà dự án link.',
    'On any other version the build stops and says what to update: the extension or crossbind. An extension that also works with versions from before a breaking change lists them, as in `contract: [12, 13]`. To use a newer function only where the host has it, check `#if CROSSBIND_EXTENSION_CONTRACT >= 15` in C++ and `Extension.CONTRACT` in Java. [The contract](/guide/using-extensions/#contract) says which changes raise the version.':
        'Với mọi phiên bản khác, bản build dừng lại và cho biết cần cập nhật gì: extension hay crossbind. Một extension cũng chạy được với các phiên bản trước một thay đổi không tương thích thì liệt kê chúng, như `contract: [12, 13]`. Để chỉ dùng một hàm mới hơn ở nơi host có hàm đó, hãy kiểm tra `#if CROSSBIND_EXTENSION_CONTRACT >= 15` trong C++ và `Extension.CONTRACT` trong Java. [Hợp đồng](/guide/using-extensions/#contract) cho biết những thay đổi nào nâng phiên bản.',
    'Parts and roles': 'Phần và vai trò',
    'Set `roles` to the roles a part implements. If a part takes `tray` only on macOS, other platforms keep the host’s tray. Set `app:part.options` to a JSON value or return one from a function of `{ platform, app, project }`. The native entry reads it through `registry.options()`. A part that updates the app provides `update`. List third-party code in `bundled` so `crossbind licenses` can include it.':
        'Đặt `roles` thành các vai trò mà một phần thực hiện. Nếu một phần đảm nhận `tray` chỉ trên macOS, các nền tảng khác giữ khay hệ thống của host. Đặt `app:part.options` thành một giá trị JSON hoặc trả về giá trị đó từ một hàm của `{ platform, app, project }`. Entry point native đọc nó qua `registry.options()`. Một phần cập nhật ứng dụng cung cấp `update`. Liệt kê code bên thứ ba trong `bundled` để `crossbind licenses` có thể đưa nó vào.',
    'A build for a store that updates its apps itself leaves out an extension whose part has `update`. To have another part there instead, give it as `inStore` beside `update`.':
        'Bản build cho một cửa hàng tự cập nhật các ứng dụng của mình sẽ bỏ extension có phần chứa `update`. Để có một phần khác thay vào đó, hãy cung cấp nó dưới dạng `inStore` bên cạnh `update`.',
    'Put shared files under `sources` and platform-specific files under `macos`, `linux`, `windows`, `ios` or `android`. A platform may add `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` and `maven` as appropriate. See [mobile parts](/reference/extension-api/mobile/), [native code](/reference/extension-api/native/) and [page requests](/reference/extension-api/page/).':
        'Đặt file dùng chung dưới `sources` và file riêng của nền tảng dưới `macos`, `linux`, `windows`, `ios` hoặc `android`. Một nền tảng có thể thêm `frameworks`, `libraries`, `plist`, `entitlements`, `manifest` và `maven` khi phù hợp. Xem [phần trên di động](/reference/extension-api/mobile/), [code native](/reference/extension-api/native/) và [yêu cầu từ trang](/reference/extension-api/page/).',
    "On macOS and iOS, `localizedPlist` gives a text of the `plist` in the app’s other languages, as `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. The build writes those of the languages `app({ languages })` lists.":
        "Trên macOS và iOS, `localizedPlist` cho một đoạn văn bản của `plist` bằng các ngôn ngữ khác của ứng dụng, như `{ tr: { NSLocalNetworkUsageDescription: '…' } }`. Bản build ghi các đoạn của những ngôn ngữ mà `app({ languages })` liệt kê.",
    'In `app:part`, use `ios.swiftPackages` for Swift products pinned to an exact version, `ios.xcodeSources` for Swift files compiled in the app target and `android.strings` for public identifiers in Android resources.':
        'Trong `app:part`, hãy dùng `ios.swiftPackages` cho các sản phẩm Swift được cố định ở một phiên bản cụ thể, `ios.xcodeSources` cho các tệp Swift được biên dịch trong đích ứng dụng và `android.strings` cho các mã định danh công khai trong tài nguyên Android.',
    'Other contributions': 'Các đóng góp khác',
    '[Archives, recipes and package sources](/reference/extension-api/libraries/).':
        '[Archive, recipe và nguồn package](/reference/extension-api/libraries/).',
    '[Source files and bindings](/reference/extension-api/languages/).':
        '[File mã nguồn và binding](/reference/extension-api/languages/).',
    '[Build and serve a page](/reference/extension-api/languages/#integrations).':
        '[Build và phục vụ trang](/reference/extension-api/languages/#integrations).',
    'Describe a platform’s machines and toolchain.': 'Mô tả các máy và toolchain của một nền tảng.',
    'Return one command as an array of strings for each step. The step supplies `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (names only), `hasNetwork` and `isHeavy`. For package sources, `step.sourceRoot` gives a stable `{ host, container }` mount that covers the store and the work directory. A persistent runner can use it in place of the separate mounts. The runner decides how to mount tools and whether heavy jobs must take turns. The app extension requires `runner.usesDocker = true` for its local Docker image builds. It can read its own `settings`. These are omitted when serializing the step. A runner that transfers files sets `runner.transfersFiles = true` so package sources must declare the store folders to return. A runner that handles `step.cache` (the local directory and sccache variable names) sets `runner.supportsSccache = true`. An optional `runner.describe(settings, { exec, hasImage })` returns lines for `crossbind doctor`.':
        'Trả về một lệnh dưới dạng mảng chuỗi cho mỗi bước. Bước cung cấp `image`, `argv`, `cwd`, `env`, `mounts`, `tools`, `secrets` (chỉ tên), `hasNetwork` và `isHeavy`. Với nguồn package, `step.sourceRoot` cho một mount `{ host, container }` ổn định, bao gồm kho package và thư mục làm việc. Một runner chạy lâu dài có thể dùng nó thay cho các mount riêng lẻ. Runner quyết định cách mount công cụ và các job nặng có phải lần lượt chạy hay không. Extension ứng dụng yêu cầu `runner.usesDocker = true` cho các bản build image Docker cục bộ của nó. Runner có thể đọc `settings` riêng của nó. Chúng bị bỏ qua khi tuần tự hóa bước. Một runner truyền file đặt `runner.transfersFiles = true`, nên các nguồn package phải khai báo thư mục của kho cần trả về. Một runner xử lý `step.cache` (thư mục cục bộ và tên biến sccache) đặt `runner.supportsSccache = true`. `runner.describe(settings, { exec, hasImage })` tùy chọn trả về các dòng cho `crossbind doctor`.',
    '[Build files for selected targets](/reference/extension-api/api/).':
        '[Build file cho các target đã chọn](/reference/extension-api/api/).',
    '[Make a distribution file](/reference/extension-api/publishers/#installers).':
        '[Tạo file phân phối](/reference/extension-api/publishers/#installers).',
    '[Send files or a project](/reference/extension-api/publishers/).':
        '[Gửi file hoặc dự án](/reference/extension-api/publishers/).',
    '[Add commands](/reference/extension-api/publishers/#commands) under the extension name.':
        '[Thêm lệnh](/reference/extension-api/publishers/#commands) dưới tên extension.',
    'Declare settings the extension reads on this machine.': 'Khai báo các cài đặt mà extension đọc trên máy này.',
    'Describe keys the project can manage with `crossbind key`.':
        'Mô tả các khóa mà dự án có thể quản lý bằng `crossbind key`.',
};
