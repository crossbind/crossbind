// The cpp extension's page, its README (extensions/cpp/README.md), in Vietnamese, keyed by its English.
export default {
    cpp: 'cpp',
    'C and C++ headers, as crossbind binds them through SWIG, with the settings a library gives its own.':
        'File header C và C++, theo cách crossbind đưa chúng sang JavaScript qua SWIG, cùng các thiết lập mà một thư viện đặt cho file header của mình.',
    npm: 'npm',
    Source: 'Mã nguồn',
    "That installs it with the project's package manager and lists it in `crossbind.config.js`, where it takes where the project's headers are and what it binds:":
        'Lệnh đó cài nó bằng trình quản lý package của dự án và khai báo nó trong `crossbind.config.js`, nơi nó nhận vị trí các file header của dự án và những gì dự án đưa sang JavaScript:',
    "A library that ships headers brings it from its own `crossbind.extension.js`, with what SWIG needs to read them, which reaches that library's headers alone: a project that imports only its libraries' headers installs nothing.":
        'Một thư viện phát hành file header sẽ mang nó theo từ `crossbind.extension.js` của chính thư viện, cùng những gì SWIG cần để đọc chúng, chỉ áp dụng cho file header của thư viện đó: một dự án chỉ import file header của các thư viện của nó thì không cài gì cả.',
    Use: 'Cách dùng',
    "The project's own headers bind every function and class, a library's header what the app imports of it, and a SWIG module (`.i`) beside a header what it says. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) lists every setting, and [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) what binds.":
        'Các file header riêng của dự án đưa mọi hàm và lớp sang JavaScript, file header của một thư viện đưa những gì ứng dụng import từ nó, và một module SWIG (`.i`) bên cạnh file header đưa những gì module đó khai báo. [crossbind-config.md](https://github.com/crossbind/crossbind/blob/main/docs/api/crossbind-config.md#c-and-c-headers) liệt kê mọi thiết lập, và [cpp-binding-rules.md](https://github.com/crossbind/crossbind/blob/main/docs/api/cpp-binding-rules.md) cho biết những gì được đưa sang.',
    Platforms: 'Nền tảng',
    "Every platform crossbind builds. On a Mac, `@crossbind/bridge-tools` runs SWIG and the preprocessor for every bridge but Android's, and the toolchain images run them for the rest. `crossbind doctor` checks that the bridge tools load.":
        'Mọi nền tảng mà crossbind build. Trên máy Mac, `@crossbind/bridge-tools` chạy SWIG và bộ tiền xử lý cho mọi bridge trừ của Android, còn các image toolchain chạy chúng cho phần còn lại. `crossbind doctor` kiểm tra rằng bridge tools tải được.',
};
