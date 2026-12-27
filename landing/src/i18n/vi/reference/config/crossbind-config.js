// The reference's "Configuration" page (src/reference/pages/config/crossbind-config.js) in Vietnamese, keyed by its English.
export default {
    Configuration: 'Cấu hình',
    'Set build defaults in crossbind.config.js or crossbind.config.mjs at the project root.':
        'Đặt giá trị build mặc định trong crossbind.config.js hoặc crossbind.config.mjs ở thư mục gốc của dự án.',
    'Set build defaults in `crossbind.config.js` or `crossbind.config.mjs` at the project root. The file exports one object. Runtime options belong to [initNative](/reference/js/init-native/).':
        'Đặt giá trị build mặc định trong `crossbind.config.js` hoặc `crossbind.config.mjs` ở thư mục gốc của dự án. File export một object. Tùy chọn runtime thuộc về [initNative](/reference/js/init-native/).',
    'A browser project': 'Một dự án cho trình duyệt',
    'Project and extensions': 'Dự án và extension',
    'Base name for files. Defaults to the package name without its scope.':
        'Tên cơ sở cho các file. Mặc định là tên package không kèm scope.',
    'An array of extension descriptors or a function of `{ platform }` that returns one. Import the package and call its default export with its options.':
        'Một mảng descriptor của extension hoặc một hàm của `{ platform }` trả về mảng đó. Import package và gọi export mặc định của nó với các tùy chọn của nó.',
    "Names of extensions to leave out, for example `['deb', 'zip']`. A required package can make that selection invalid.":
        "Tên các extension cần bỏ, ví dụ `['deb', 'zip']`. Một package bắt buộc có thể làm lựa chọn đó không hợp lệ.",
    'Change [library settings](/reference/config/overrides/) by extension name.':
        'Thay đổi [cài đặt của thư viện](/reference/config/overrides/) theo tên extension.',
    Directories: 'Thư mục',
    'One folder or a list of folders containing native sources. Paths are relative to the project.':
        'Một thư mục hoặc danh sách thư mục chứa mã nguồn native. Đường dẫn tương đối so với dự án.',
    'Folder for the finished files. Defaults to `dist`. Use `release` for an app whose web tool writes to `dist`. The two directories must be separate, including through symlinks.':
        'Thư mục cho các file hoàn chỉnh. Mặc định là `dist`. Dùng `release` cho ứng dụng có công cụ web ghi vào `dist`. Hai thư mục phải tách biệt, kể cả qua symlink.',
    'C++ sources': 'Mã nguồn C++',
    "Give the [C++ extension](/reference/extension-options/cpp/) any additional directories, for example `cpp({ headerDir: ['include'] })`.":
        "Cung cấp cho [extension C++](/reference/extension-options/cpp/) các thư mục bổ sung, ví dụ `cpp({ headerDir: ['include'] })`.",
    Targets: 'Target',
    'A name or list. Built-in choices include `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` and `wasi-http`. Extensions can add outputs such as `app` and `react-native`.':
        'Một tên hoặc danh sách. Các lựa chọn có sẵn gồm `browser`, `edge`, `node`, `node-addon`, `executable`, `wasi-cli` và `wasi-http`. Extension có thể thêm đầu ra như `app` và `react-native`.',
    'List of platforms. Use `host` for this machine or choose `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` or `wasi`.':
        'Danh sách nền tảng. Dùng `host` cho máy này hoặc chọn `macos`, `windows`, `linux`, `linuxmusl`, `ios`, `android`, `wasm` hoặc `wasi`.',
    'An architecture, an array or a function that selects architectures. A macOS app combines arm64 and x64 by default.':
        'Một kiến trúc, một mảng hoặc một hàm chọn kiến trúc. Ứng dụng macOS mặc định kết hợp arm64 và x64.',
    'Select `st` or `mt`, or an array, for outputs that support a choice.':
        'Chọn `st` hoặc `mt`, hoặc một mảng, cho các đầu ra cho phép lựa chọn.',
    'Settings that vary by target': 'Cài đặt thay đổi theo target',
    'The following settings also accept functions of the target. Returning `null` or `undefined` leaves a setting at its default for that target. Give a literal setting a value of the declared type.':
        'Các cài đặt sau cũng nhận hàm của target. Trả về `null` hoặc `undefined` sẽ giữ cài đặt ở giá trị mặc định cho target đó. Hãy cho cài đặt dạng giá trị cố định một giá trị đúng kiểu đã khai báo.',
    'List of compiler arguments for project sources.': 'Danh sách đối số compiler cho mã nguồn của dự án.',
    'List of linker arguments.': 'Danh sách đối số linker.',
    'Map environment names to string values.': 'Ánh xạ tên biến môi trường sang giá trị chuỗi.',
    'Map data files to their destinations in the build.': 'Ánh xạ file dữ liệu sang đích của chúng trong bản build.',
    "Names or prefixes ending in `*` to forward to WASI programs. Only the application project can opt into every variable with `['*']`.":
        "Tên hoặc tiền tố kết thúc bằng `*` để chuyển tiếp cho chương trình WASI. Chỉ dự án ứng dụng mới có thể cho phép mọi biến bằng `['*']`.",
    'Apps and stores': 'Ứng dụng và cửa hàng',
    "Choose a tool by name when several have config files. For a custom build give a command array such as `['node', 'build.mjs']`.":
        "Chọn công cụ theo tên khi nhiều công cụ có file cấu hình. Với bản build tùy chỉnh, hãy cung cấp mảng lệnh như `['node', 'build.mjs']`.",
    'List of store names to use by default for upload, release and store commands.':
        'Danh sách tên cửa hàng mà các lệnh tải lên, phát hành và cửa hàng dùng mặc định.',
    'The output extension declares what it makes. Set app identity and display options on [app()](/reference/app/window/). Set library archive and recipe details on [library](/reference/extension-api/libraries/).':
        'Extension đầu ra khai báo những gì nó tạo ra. Đặt danh tính và tùy chọn hiển thị của ứng dụng trong [app()](/reference/app/window/). Đặt archive và chi tiết recipe của thư viện trong [library](/reference/extension-api/libraries/).',
    'Type declarations': 'Khai báo kiểu',
    'Use `sync` or `promise` for the generated declaration style. With `-sJSPI` in `linkFlags` it is `promise` by itself.':
        'Dùng `sync` hoặc `promise` cho kiểu khai báo được tạo. Khi có `-sJSPI` trong `linkFlags`, giá trị này tự là `promise`.',
    'License metadata': 'Metadata giấy phép',
    'Tag identifying the source revision in the license information.':
        'Tag xác định bản sửa đổi mã nguồn trong thông tin giấy phép.',
    'Runtime settings': 'Cài đặt runtime',
    'A build can target several platforms at once. [Select an output at the command line](/reference/cli/build/) to narrow it. Configure workers and files when you initialize the module.':
        'Một bản build có thể nhắm đến nhiều nền tảng cùng lúc. [Chọn một đầu ra trên dòng lệnh](/reference/cli/build/) để thu hẹp nó. Cấu hình worker và file khi bạn khởi tạo module.',
    none: 'không có',
    App: 'Ứng dụng',
    Export: 'Export',
};
