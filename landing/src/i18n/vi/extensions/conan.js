// The conan extension's page, its README (extensions/conan/README.md), in Vietnamese, keyed by its English.
export default {
    conan: 'conan',
    'C and C++ packages from ConanCenter, each built with the toolchain of the target it links into.':
        'Package C và C++ từ ConanCenter, mỗi package được build bằng toolchain của target mà nó link vào.',
    npm: 'npm',
    Source: 'Mã nguồn',
    'crossbind has it as a dependency: there is nothing to install or list.':
        'crossbind có sẵn nó dưới dạng dependency: không cần cài đặt hay khai báo gì.',
    Use: 'Cách dùng',
    "A build installs the packages for each of its targets with crossbind's compilers and flags, and writes the versions it took to `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) has the options a package takes, what a build does and the license rows.":
        'Một bản build cài các package cho từng target của nó bằng trình biên dịch và flag của crossbind, và ghi các phiên bản đã dùng vào `conan.lock`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#declare-then-import) có các tùy chọn mà một package nhận, những gì một bản build làm và các dòng giấy phép.',
    Platforms: 'Nền tảng',
    'Web, Android and iOS builds, and Node.js addons for Linux, macOS and Windows. The toolchain images carry Conan; iOS and macOS packages build on your Mac, with the Conan on its `PATH`. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) says which Conan that takes.':
        'Bản build web, Android và iOS, và addon Node.js cho Linux, macOS và Windows. Các image toolchain có sẵn Conan; package iOS và macOS được build trên máy Mac của bạn, với Conan trong `PATH` của máy. [conan.md](https://github.com/crossbind/crossbind/blob/main/docs/api/conan.md#requirement) nêu cần phiên bản Conan nào.',
    Replace: 'Thay thế',
    'An extension named `conan` that `crossbind.config.js` lists with a package source of its own takes its place. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) says what one gives.':
        'Một extension tên `conan` mà `crossbind.config.js` khai báo, có nguồn package riêng, sẽ thế chỗ nó. [extensions.md](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#package-sources) nêu những gì một nguồn package cung cấp.',
};
