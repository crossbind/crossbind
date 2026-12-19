// The guide's "Publishing packages" page (src/guide/pages/publishing-a-library.js) in Vietnamese, keyed by its English.
export default {
    'Publishing packages': 'Phát hành package',
    'A library package exports its descriptor from the package root.':
        'Package thư viện export descriptor của nó từ thư mục gốc của package.',
    'A library package exports its descriptor from the package root. A project installs it for the build and lists the extension in its config.':
        'Package thư viện export descriptor của nó từ thư mục gốc của package. Dự án cài nó cho quá trình build và liệt kê extension trong cấu hình của mình.',
    'Choose the package layout': 'Chọn bố cục package',
    'Start with `npm create crossbind@beta -- my-lib Library Prebuilt` for a prebuilt library. Use one package if the source and supported architectures fit together. For large archives, put the descriptor in a base package and list [platform packages](/reference/extension-api/libraries/#libraries) in `library.packages`.':
        'Bắt đầu với `npm create crossbind@beta -- my-lib Library Prebuilt` cho thư viện build sẵn. Dùng một package nếu mã nguồn và các kiến trúc được hỗ trợ vừa với nhau. Với archive lớn, đặt descriptor trong package cơ sở và liệt kê [package nền tảng](/reference/extension-api/libraries/#libraries) trong `library.packages`.',
    'Write the descriptor': 'Viết descriptor',
    'Declare the packages the descriptor imports as dependencies. Set `type` to `module`, export `./index.js` and include the `crossbind-extension` keyword. Include the headers and archives in the published files. Install build tools as development dependencies.':
        'Khai báo các package mà descriptor import làm dependency. Đặt `type` thành `module`, export `./index.js` và thêm từ khóa `crossbind-extension`. Đưa file header và archive vào các file được phát hành. Cài công cụ build làm dependency cho phát triển.',
    'Build and try it': 'Build và thử',
    'Use `npm pack` to make a tarball. In a clean consumer, run `crossbind add ./paper-1.0.0.tgz` and call one of its functions. Check every architecture you intend to publish.':
        'Dùng `npm pack` để tạo tarball. Trong một dự án sạch dùng thư viện, chạy `crossbind add ./paper-1.0.0.tgz` và gọi một trong các hàm của nó. Kiểm tra mọi kiến trúc bạn định phát hành.',
    'Platform packages': 'Package nền tảng',
    'The base package tells crossbind where each platform’s archives are available. Build each platform package before packing it. The iOS build links the archives for the requested SDK through the React Native module.':
        'Package cơ sở cho crossbind biết archive của mỗi nền tảng nằm ở đâu. Build từng package nền tảng trước khi đóng gói nó. Bản build iOS link các archive cho SDK được yêu cầu thông qua module React Native.',
    'Building upstream sources': 'Build mã nguồn của dự án gốc',
    'A [recipe](/reference/config/crossbind-build/) can download, verify and patch a source archive. Pin the upstream version with `nativeVersion` and the download with `sha256`.':
        '[Recipe](/reference/config/crossbind-build/) có thể tải xuống, xác minh và vá một archive mã nguồn. Ghim phiên bản của dự án gốc bằng `nativeVersion` và bản tải xuống bằng `sha256`.',
    'Native dependencies': 'Dependency native',
    'Declare the extension dependencies and their npm packages together. The resolved dependency graph determines build order and which archives a consumer links.':
        'Khai báo dependency của extension và package npm của chúng cùng nhau. Đồ thị dependency đã phân giải quyết định thứ tự build và những archive mà dự án dùng thư viện link vào.',
    Licenses: 'Giấy phép',
    'Ship the upstream license, identify the source revision and include notices for bundled code. [Check the licenses](/reference/cli/licenses/) in a consumer build before publishing.':
        'Phân phối giấy phép của dự án gốc, xác định bản sửa đổi mã nguồn và đưa vào thông báo giấy phép cho code đi kèm. [Kiểm tra giấy phép](/reference/cli/licenses/) trong bản build của một dự án dùng package trước khi phát hành.',
    'Rust crates': 'Crate Rust',
    "A package that ships a Rust crate lists `rust({ crate: '.' })` in the descriptor. Include its sources and Cargo.toml so consumers can generate bindings.":
        "Package phân phối một crate Rust liệt kê `rust({ crate: '.' })` trong descriptor. Đưa mã nguồn và Cargo.toml của nó vào để các dự án dùng package có thể tạo binding.",
};
