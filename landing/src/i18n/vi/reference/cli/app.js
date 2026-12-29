// The reference's "crossbind app" page (src/reference/pages/cli/app.js) in Vietnamese, keyed by its English.
export default {
    "VR previews in crossbind Lab":
        "Xem trước trong VR với crossbind Lab",
    "In hybrid builds, **Open in window** blocks `openxr.*` calls. **Open with VR** allows only the verified project to make those calls while its preview is open. After `session.end()` the project can start another session. After pressing Back in VR, reopen the project from Lab to grant access again.":
        "Trong bản dựng kết hợp, **Mở trong cửa sổ** chặn các lệnh gọi `openxr.*`. Với **Mở với VR**, chỉ dự án đã xác minh mới được thực hiện các lệnh gọi đó trong lúc bản xem trước đang mở. Sau `session.end()`, dự án có thể bắt đầu phiên mới. Sau khi nhấn Quay lại trong VR, hãy mở lại dự án từ Lab để cấp lại quyền truy cập.",
    "Override Lab detection with `window`, `vr` or `hybrid`.":
        "Ghi đè chế độ Lab phát hiện bằng `window`, `vr` hoặc `hybrid`.",
    'Add this option to `app preview --web --snapshot <id>` to print a private browser link. The recipient needs their own project key with `snapshots:read` permission. The browser displays the offline web build in a sandbox. For the local simulator, omit `--link`.':
        'Thêm tùy chọn này vào `app preview --web --snapshot <id>` để lấy liên kết riêng tư. Người nhận cần có khóa dự án riêng với quyền `snapshots:read`. Trình duyệt hiển thị bản dựng web ngoại tuyến trong môi trường biệt lập. Để dùng trình mô phỏng cục bộ, hãy bỏ qua `--link`.',
    'Use `crossbind app preview --web` or `crossbind app dev --web` to simulate native controls in a browser without signing in. It uses the web build on 127.0.0.1 and excludes `--cloud` and `--remove`. Check appearance and system features with `app dev`.':
        'Dùng `crossbind app preview --web` hoặc `crossbind app dev --web` để mô phỏng các điều khiển gốc trong trình duyệt mà không cần đăng nhập. Lệnh này phục vụ bản dựng web tại 127.0.0.1 và không hỗ trợ `--cloud` hay `--remove`. Kiểm tra giao diện và tính năng hệ thống bằng `app dev`.',
    'With `app preview --web`, open a trusted build from `crossbind cloud previews`. You need `snapshots:read` access. The build must work offline with `index.html` at the root. The CLI serves it from memory on a fresh local port. Omit `--host` and `--port`.':
        'Dùng `app preview --web` để mở một bản dựng đáng tin cậy trong danh sách của `crossbind cloud previews`. Bạn cần quyền `snapshots:read`. Bản dựng phải chạy được khi ngoại tuyến và có `index.html` ở thư mục gốc. CLI phục vụ bản dựng từ bộ nhớ qua một cổng cục bộ mới. Bỏ qua `--host` và `--port`.',
    'For `--snapshot`, supply both IDs or set `CROSSBIND_WORKSPACE` and `CROSSBIND_PROJECT`.':
        'Với `--snapshot`, hãy cung cấp cả hai ID hoặc đặt `CROSSBIND_WORKSPACE` và `CROSSBIND_PROJECT`.',
    'Upload the directory saved by `--stage-package` without rebuilding. Specify one store and platform.':
        'Tải thư mục đã lưu bằng `--stage-package` lên mà không cần dựng lại. Chỉ định một cửa hàng và một nền tảng.',
    'Stop `release` if the latest tested build has a different number. Send Google Play listing changes separately with `store --send`.':
        'Nếu bản dựng được thử nghiệm gần nhất có số khác, `release` sẽ dừng. Gửi riêng các thay đổi của trang Google Play bằng `store --send`.',
    'Use `store` to check this build in Google Play production or App Store review.':
        'Dùng `store` để xem trạng thái bản dựng này trên kênh phát hành chính thức của Google Play hoặc trong quá trình xét duyệt của App Store.',
    'crossbind app': 'crossbind app',
    app: 'app',
    'Run an app during development or share a preview.':
        'Chạy ứng dụng trong lúc phát triển hoặc chia sẻ bản xem trước.',
    "Run an app during development or share a preview. Install [the app extension](/guide/apps/) and select `output: 'app'`. Linux, Windows and Android builds use Docker by default. Build a distributable app with [crossbind build](/reference/cli/build/).":
        "Chạy ứng dụng trong lúc phát triển hoặc chia sẻ bản xem trước. Cài [extension ứng dụng](/guide/apps/) và chọn `output: 'app'`. Bản build Linux, Windows và Android mặc định dùng Docker. Build ứng dụng để phân phối bằng [crossbind build](/reference/cli/build/).",
    Commands: 'Lệnh',
    'Serve the page, open the app and watch for changes. A failed rebuild keeps the last working version open.':
        'Phục vụ trang, mở ứng dụng và theo dõi thay đổi. Một lần build lại thất bại vẫn giữ phiên bản hoạt động gần nhất được mở.',
    'Build the project that `crossbind build -p ios` or `-p android` wrote and open the app in the iOS Simulator, on an iPhone or iPad with `-a device`, or on the attached Android device, on its own page with no dev server. The page console appears in the terminal, and the command ends when the app ends.':
        'Build dự án mà `crossbind build -p ios` hoặc `-p android` đã ghi rồi mở ứng dụng trong iOS Simulator, trên iPhone hoặc iPad với `-a device`, hoặc trên thiết bị Android đang kết nối, với trang riêng của nó và không có dev server. Console của trang hiển thị trong terminal, và lệnh kết thúc khi ứng dụng kết thúc.',
    'Run `crossbind app preview` to open a preview in the crossbind app. Use `--cloud` for a cloud preview.':
        'Chạy `crossbind app preview` để mở bản xem trước trong ứng dụng crossbind. Dùng `--cloud` cho bản xem trước trên cloud.',
    'List the key types. Use `crossbind key create <name>` to generate a key.':
        'Liệt kê các loại khóa. Dùng `crossbind key create <name>` để tạo một khóa.',
    'Build, package and send files to the selected stores. List store names separated by commas. A store receives each group of files in one call with a single version.':
        'Build, đóng gói và gửi file đến các cửa hàng đã chọn. Liệt kê tên các cửa hàng, phân tách bằng dấu phẩy. Mỗi cửa hàng nhận từng nhóm file trong một lần gọi với một phiên bản duy nhất.',
    'Release the pending version in the selected stores. A store must provide a release action. `crossbind release app-store` sends the newest TestFlight build to App Review. `crossbind release microsoft-store` sends the submission to certification.':
        'Phát hành phiên bản đang chờ trên các cửa hàng đã chọn. Cửa hàng phải cung cấp thao tác phát hành. `crossbind release app-store` gửi bản build TestFlight mới nhất đến App Review. `crossbind release microsoft-store` gửi bản gửi xét duyệt đi chứng nhận.',
    "Build and sign an update of the app's page for one platform. Installed apps get it from the `pageUrl` of `updater()`.":
        'Build và ký một bản cập nhật cho trang của ứng dụng trên một nền tảng. Các ứng dụng đã cài đặt lấy bản cập nhật từ `pageUrl` của `updater()`.',
    'Upload the updates that `updater build` made to the bucket that `uploadTo` of `updater()` names.':
        'Tải các bản cập nhật do `updater build` tạo lên bucket mà `uploadTo` trong `updater()` nêu.',
    'Prepare a store page. Use `--send` to submit it.': 'Chuẩn bị trang của cửa hàng. Dùng `--send` để gửi nó.',
    Options: 'Tùy chọn',
    'Choose platforms, separated by commas. `host` selects this machine.':
        'Chọn nền tảng, phân tách bằng dấu phẩy. `host` chọn máy này.',
    'Choose one or more outputs. Use `-o app` to select the app when another output produces the same form.':
        'Chọn một hoặc nhiều đầu ra. Dùng `-o app` để chọn ứng dụng khi một đầu ra khác tạo ra cùng dạng.',
    'Choose architectures, such as `arm64` or `x64`.': 'Chọn kiến trúc, như `arm64` hoặc `x64`.',
    'Choose `st` for single-threaded or `mt` for multithreaded code where the output supports both.':
        'Chọn `st` cho code đơn luồng hoặc `mt` cho code đa luồng khi đầu ra hỗ trợ cả hai.',
    'Choose a connected iPhone or iPad by name when several are connected. Use `-a device` for a physical iOS device.':
        'Chọn iPhone hoặc iPad đang kết nối theo tên khi có nhiều thiết bị được kết nối. Dùng `-a device` cho thiết bị iOS thật.',
    'Choose the host for the development or preview server.': 'Chọn host cho dev server hoặc máy chủ xem trước.',
    'Choose its port.': 'Chọn cổng của nó.',
    'Remove a preview.': 'Xóa một bản xem trước.',
    'Use crossbind cloud for a preview.': 'Dùng crossbind cloud cho bản xem trước.',
    'Select the Google Play track on upload, for example `internal`.':
        'Chọn kênh Google Play khi tải lên, ví dụ `internal`.',
    'Select the testing channel on upload: `edge`, `beta` or `candidate` in the Snap Store, `alpha`, `beta`, `rc` or one of your own in the Meta Horizon Store.':
        'Chọn kênh thử nghiệm khi tải lên: `edge`, `beta` hoặc `candidate` trên Snap Store; `alpha`, `beta`, `rc` hoặc kênh của riêng bạn trên Meta Horizon Store.',
    'Limit the release where the store supports a staged rollout. For example, `--rollout 10%` requests ten percent.':
        'Giới hạn bản phát hành khi cửa hàng hỗ trợ phát hành theo giai đoạn. Ví dụ, `--rollout 10%` yêu cầu mười phần trăm.',
    'Send the store page.': 'Gửi trang của cửa hàng.',
    'Open an app that `app open` built earlier instead of building it again.':
        'Mở một ứng dụng mà `app open` đã build trước đó, không build lại.',
    'Require this app id. If the app has another, nothing is installed or removed.':
        'Yêu cầu đúng ID ứng dụng này. Nếu ứng dụng có ID khác, sẽ không có gì được cài hay gỡ.',
    'Remove the app and its data before installing it.':
        'Gỡ ứng dụng cùng dữ liệu của nó trước khi cài.',
    "Write the app's id, the device and the app's path to this file once the app is open.":
        'Ghi ID ứng dụng, thiết bị và đường dẫn của ứng dụng vào tệp này khi ứng dụng đã mở.',
    'Page tool': 'Công cụ của trang',
    "crossbind chooses the page tool from the config files in the project root. If it finds more than one, set `page` to the tool name, for example `page: 'webpack'`. To select Rspack or Rolldown, include its config file.":
        "crossbind chọn công cụ của trang dựa trên các file cấu hình ở thư mục gốc của dự án. Nếu tìm thấy nhiều hơn một, hãy đặt `page` thành tên công cụ, ví dụ `page: 'webpack'`. Để chọn Rspack hoặc Rolldown, hãy thêm file cấu hình của nó.",
    Tool: 'Công cụ',
    Rolldown: 'Rolldown',
    "For a custom script, set `page` to the command and its arguments, for example `page: ['node', 'build.mjs']` for esbuild or `page: ['bun', 'build.ts']` for Bun. For scripts, Rollup and Rolldown, crossbind serves the page itself and reruns the command on edits.":
        "Với script tùy chỉnh, đặt `page` thành lệnh và đối số của nó, ví dụ `page: ['node', 'build.mjs']` cho esbuild hoặc `page: ['bun', 'build.ts']` cho Bun. Với script, Rollup và Rolldown, crossbind tự phục vụ trang và chạy lại lệnh khi có chỉnh sửa.",
    "Pass page arguments after `--`. If the page and app folders overlap, set `outDir: 'release'` in crossbind.config.js and keep the page in `dist`.":
        "Truyền đối số của trang sau `--`. Nếu thư mục của trang và ứng dụng chồng lên nhau, hãy đặt `outDir: 'release'` trong crossbind.config.js và giữ trang trong `dist`.",
};
