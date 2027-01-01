// The reference's "Libraries and package sources" page (src/reference/pages/extension-api/libraries.js) in Vietnamese, keyed by its English.
export default {
    'Libraries and package sources': 'Thư viện và nguồn package',
    'A library extension describes the native archive, the files consumed with it and how to build it.':
        'Một extension thư viện mô tả archive native, các file dùng cùng nó và cách build nó.',
    'A library extension describes the native archive, the files consumed with it and how to build it. A project lists the library once in `extensions`.':
        'Một extension thư viện mô tả archive native, các file dùng cùng nó và cách build nó. Dự án liệt kê thư viện một lần trong `extensions`.',
    'Map platform names to the packages that supply their archives. A single package can serve all of its own platforms.':
        'Ánh xạ tên nền tảng sang các package cung cấp archive của chúng. Một package duy nhất có thể phục vụ mọi nền tảng của chính nó.',
    'Use `false` to compile from source in the consuming project.':
        'Dùng `false` để biên dịch từ mã nguồn trong dự án dùng thư viện.',
    'A source directory or list of directories. Mutually exclusive with `recipe`.':
        'Một thư mục mã nguồn hoặc danh sách thư mục. Không dùng cùng `recipe`.',
    '[Prepare and build a source tree](/reference/config/crossbind-build/).':
        '[Chuẩn bị và build một cây mã nguồn](/reference/config/crossbind-build/).',
    'The library’s output folder, relative to its package.':
        'Thư mục đầu ra của thư viện, tương đối so với package của nó.',
    'Library name or names in link order. A function can choose them per target.':
        'Tên thư viện theo thứ tự link. Một hàm có thể chọn chúng theo target.',
    'Choose `static` or `shared` where supported.': 'Chọn `static` hoặc `shared` khi được hỗ trợ.',
    'Require a threading mode, for example `mt`.': 'Yêu cầu một chế độ threading, ví dụ `mt`.',
    'Compiler arguments required by consumers.': 'Đối số compiler mà dự án dùng thư viện cần.',
    'Linker arguments required by consumers.': 'Đối số linker mà dự án dùng thư viện cần.',
    'Default environment for consumers.': 'Môi trường mặc định cho dự án dùng thư viện.',
    'Data files from the library’s built files.': 'File dữ liệu từ các file đã build của thư viện.',
    'The library’s own environment names or prefixes. A library cannot request every variable with `*`.':
        'Tên hoặc tiền tố biến môi trường riêng của thư viện. Một thư viện không thể yêu cầu mọi biến bằng `*`.',
    'Commands the recipe can build from the library’s source.':
        'Các lệnh mà recipe có thể build từ mã nguồn của thư viện.',
    'License information for code bundled with the library.': 'Thông tin giấy phép cho code đi kèm thư viện.',
    'Dependency graph': 'Đồ thị dependency',
    'List other libraries in `extensions` and declare their packages in package.json. Use `features` for optional components. The recipe’s `deps` includes the dependencies it uses. A project can [override fields](/reference/config/overrides/) without editing an installed library.':
        'Liệt kê các thư viện khác trong `extensions` và khai báo package của chúng trong package.json. Dùng `features` cho các thành phần tùy chọn. `deps` của recipe gồm các dependency mà nó dùng. Một dự án có thể [override các trường](/reference/config/overrides/) mà không sửa thư viện đã cài.',
    "A Rust library declares `rust({ crate: '.' })` in its descriptor’s `extensions`. A consumer then sees the crate’s bindings while retaining its own language and build options.":
        "Một thư viện Rust khai báo `rust({ crate: '.' })` trong `extensions` của descriptor. Khi đó dự án dùng nó thấy binding của crate trong khi vẫn giữ ngôn ngữ và tùy chọn build của riêng mình.",
    'Package sources': 'Nguồn package',
    'Choose one source for each library in a link. The rule includes indirect dependencies. For example, `gdal()` brings the expat port. Conan’s `libkml` also brings expat, even when you omit `expat` from `conan({ … })`. zlib is the exception: Conan’s packages [use the port](/reference/extension-options/conan/#options).':
        'Chọn một nguồn cho mỗi thư viện trong một lần link. Quy tắc này bao gồm cả dependency gián tiếp. Ví dụ, `gdal()` mang theo port expat. `libkml` của Conan cũng mang theo expat, kể cả khi bạn bỏ `expat` khỏi `conan({ … })`. zlib là ngoại lệ: các gói của Conan [dùng port](/reference/extension-options/conan/#options).',
    'Crossbind checks declared names first. After resolving packages, it checks the package and library names for each target before compiling your code. For example, `tiff()` and Conan’s `libtiff` both provide `tiff`. The error names both sources. Keep the port or get the libraries that need to share a dependency from the same package manager. Changing their order cannot select a version.':
        'crossbind kiểm tra các tên đã khai báo trước. Sau khi phân giải package, nó kiểm tra tên package và tên thư viện cho từng target trước khi biên dịch code của bạn. Ví dụ, `tiff()` và `libtiff` của Conan đều cung cấp `tiff`. Lỗi nêu tên cả hai nguồn. Hãy giữ port hoặc lấy các thư viện cần dùng chung một dependency từ cùng một trình quản lý package. Thay đổi thứ tự của chúng không thể chọn phiên bản.',
    'A package source resolves named packages from another package manager. For example, [Conan](/reference/extension-options/conan/) supplies C and C++ libraries. List the source in `extensions` where it is needed. Its package names also appear in the recipe’s `deps`.':
        'Một nguồn package phân giải các package có tên từ một trình quản lý package khác. Ví dụ, [Conan](/reference/extension-options/conan/) cung cấp thư viện C và C++. Liệt kê nguồn trong `extensions` ở nơi cần đến nó. Tên package của nó cũng xuất hiện trong `deps` của recipe.',
};
