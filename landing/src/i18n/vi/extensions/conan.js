// The conan extension's page, its README (extensions/conan/README.md), in Vietnamese, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Package C và C++ từ ConanCenter, mỗi package được build bằng toolchain của target mà nó link vào.',
    npm: 'npm',
    Source: 'Mã nguồn',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes the packages the project uses:":
        'Lệnh này cài nó bằng trình quản lý package của dự án và khai báo nó trong `crossbind.config.js`, nơi nó nhận các package mà dự án dùng:',
    Use: 'Cách dùng',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Một bản build cài các package cho từng target của nó bằng trình biên dịch và flag của crossbind, và ghi các phiên bản đã dùng vào `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) có các tùy chọn mà một package nhận, những gì một bản build làm và các dòng giấy phép.',
    Platforms: 'Nền tảng',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes. No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Bản build web, Android và iOS, và addon Node.js cho Linux, macOS và Windows. Các image toolchain có sẵn Conan; package iOS và macOS được build trên máy Mac của bạn, với Conan trong `PATH` của máy. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) nêu cần phiên bản Conan nào. Không có WASI: Conan không có target WASI, nên `crossbind build -p wasi` dừng lại khi conan còn được khai báo.',
    'A library may declare Conan packages too. The build takes each package once: at the version the project declares, else at the highest one declared, while their options agree.':
        'Một thư viện cũng có thể khai báo package Conan. Bản build lấy mỗi package một lần: ở phiên bản dự án khai báo, nếu không thì ở phiên bản cao nhất được khai báo, miễn là các tùy chọn của chúng khớp nhau.',
};
