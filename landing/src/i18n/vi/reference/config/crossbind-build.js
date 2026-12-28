// The reference's "crossbind.build.js" page (src/reference/pages/config/crossbind-build.js) in Vietnamese, keyed by its English.
export default {
    'Library recipes': 'Recipe của thư viện',
    'Describe how to build a library under library.recipe in the extension descriptor.':
        'Mô tả cách build một thư viện trong library.recipe, trong descriptor của extension.',
    'Describe how to build a library under `library.recipe` in the extension descriptor. Its paths start at the package root.':
        'Mô tả cách build một thư viện trong `library.recipe`, trong descriptor của extension. Các đường dẫn của nó bắt đầu từ thư mục gốc của package.',
    'A local CMake library': 'Một thư viện CMake cục bộ',
    'Source trees': 'Cây mã nguồn',
    'A local directory or a download URL. A function can choose a source for a version or platform.':
        'Một thư mục cục bộ hoặc URL tải xuống. Một hàm có thể chọn nguồn cho từng phiên bản hoặc nền tảng.',
    'Required for a download. Pin the source version and verify the digest when updating it.':
        'Bắt buộc với bản tải xuống. Ghim phiên bản mã nguồn và xác minh digest khi cập nhật nó.',
    'A local copy skips `.git`, `node_modules`, `.crossbind`, a `dist` next to a package.json, build, cache and output folders, the library’s own `outDir` and separate projects inside the package. A nested project has its own package.json and crossbind config. This also applies when the package is a subfolder of the source.':
        'Bản sao cục bộ bỏ qua `.git`, `node_modules`, `.crossbind`, `dist` nằm cạnh package.json, các thư mục build, cache và đầu ra, `outDir` riêng của thư viện và các dự án riêng bên trong package. Một dự án lồng nhau có package.json và cấu hình crossbind riêng. Điều này cũng áp dụng khi package là thư mục con của mã nguồn.',
    'Prepare a copy': 'Chuẩn bị bản sao',
    'Patch files applied to the prepared source.': 'Các file patch được áp dụng cho mã nguồn đã chuẩn bị.',
    'Text changes, each with `files`, `find` and a string `replace`.':
        'Các thay đổi văn bản, mỗi thay đổi có `files`, `find` và một chuỗi `replace`.',
    'Map files from the package to paths inside the prepared source.':
        'Ánh xạ file từ package sang đường dẫn bên trong mã nguồn đã chuẩn bị.',
    'Map files to destinations in the package.': 'Ánh xạ file sang đích trong package.',
    'Build the archive': 'Build archive',
    'Arguments for the build system. A function can inspect the platform and the paths in `deps`.':
        'Đối số cho hệ thống build. Một hàm có thể kiểm tra nền tảng và các đường dẫn trong `deps`.',
    'Environment for the build tools.': 'Môi trường cho các công cụ build.',
    'Use `cmake`, `configure` or `make` from `crossbind/kit`, or supply your own build function.':
        'Dùng `cmake`, `configure` hoặc `make` từ `crossbind/kit`, hoặc cung cấp hàm build của riêng bạn.',
    'The kit also provides `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` and `iconPng`.':
        'Bộ kit cũng cung cấp `download`, `cacheDir`, `withLock`, `withLockSync`, `findFiles`, `writeIfChanged`, `copySource`, `joinPrograms`, `iconIco` và `iconPng`.',
    'For page outputs, import `localPage` from `crossbind/kit`. Set `name` and `files`. Supply a `source` directory or let the project build the page. Use `prepare(directory, context)` to edit the staged copy.':
        'Để xuất trang, hãy import `localPage` từ `crossbind/kit`. Đặt `name` và `files`. Chỉ định thư mục trong `source` hoặc để dự án build trang. Dùng `prepare(directory, context)` để chỉnh sửa bản sao đã chuẩn bị để đóng gói.',
    '`checkProgram(source, { target, machine, loader })` checks an ELF64 executable from a file path or a `Buffer`. Optional settings include `abi`, `libraries` and `allowStatic`.':
        '`checkProgram(source, { target, machine, loader })` kiểm tra tệp thực thi ELF64 từ đường dẫn tệp hoặc `Buffer`. Bạn có thể tùy chọn đặt `abi`, `libraries` và `allowStatic`.',
    '`checkFiles(page, files)` rejects duplicate paths and symbolic links. `copyPage(page, directory, files)` checks and copies the listed files into a new or empty directory. `await embedWasm(file, bytes)` replaces one `/* crossbind.wasm */` marker with the validated Wasm bytes as a list of decimal numbers.':
        '`checkFiles(page, files)` từ chối các đường dẫn trùng lặp và liên kết tượng trưng. `copyPage(page, directory, files)` kiểm tra rồi sao chép các file trong danh sách vào thư mục mới hoặc trống. `await embedWasm(file, bytes)` thay một dấu `/* crossbind.wasm */` duy nhất bằng các byte Wasm đã được kiểm tra dưới dạng danh sách số thập phân.',
    'Use `args` for project-specific configuration flags. Resolve dependency paths from `deps`, including packages supplied by package sources.':
        'Dùng `args` cho các flag cấu hình riêng của dự án. Phân giải đường dẫn dependency từ `deps`, bao gồm các package do nguồn package cung cấp.',
    Reuse: 'Dùng lại',
    'Several targets may share one prepared tree. Changes to source or edits create a new tree. Once no target uses the old tree, the build can discard it.':
        'Nhiều target có thể dùng chung một cây đã chuẩn bị. Thay đổi mã nguồn hoặc thay đổi văn bản sẽ tạo một cây mới. Khi không còn target nào dùng cây cũ, quá trình build có thể bỏ nó.',
    'Consumer builds': 'Bản build của dự án dùng thư viện',
    '[Override a recipe](/reference/config/overrides/#dependencies) to try a patch before publishing a new version.':
        '[Override một recipe](/reference/config/overrides/#dependencies) để thử một bản vá trước khi phát hành phiên bản mới.',
    Source: 'Mã nguồn',
};
