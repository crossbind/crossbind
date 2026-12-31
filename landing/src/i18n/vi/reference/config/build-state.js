// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Vietnamese, keyed by its English.
export default {
    'Targets and build state': 'Target và trạng thái build',
    'A platform defines the machines available to a build.': 'Một nền tảng xác định các máy có sẵn cho một bản build.',
    'A platform defines the machines available to a build. An output specifies which of those machines it can use. Crossbind selects their compatible combinations before invoking a tool.':
        'Một nền tảng xác định các máy có sẵn cho một bản build. Một đầu ra chỉ định những máy nào trong số đó nó có thể dùng. crossbind chọn các tổ hợp tương thích của chúng trước khi gọi một công cụ.',
    'One target': 'Một target',
    'The public platform name, such as `macos`.': 'Tên công khai của nền tảng, như `macos`.',
    'The architecture or device choice for the platform.': 'Kiến trúc hoặc thiết bị được chọn cho nền tảng.',
    '`st` or `mt`.': '`st` hoặc `mt`.',
    '`release` by default, or `debug`.': 'Mặc định là `release`, hoặc `debug`.',
    'The selected output. A compiler can share an archive across outputs, so `compileFlags` is evaluated without an output.':
        'Đầu ra đã chọn. Compiler có thể dùng chung một archive cho nhiều đầu ra, nên `compileFlags` được tính mà không có đầu ra.',
    'Machine information provided by the platform.': 'Thông tin về máy do nền tảng cung cấp.',
    'Choosing targets': 'Chọn target',
    'A project can choose several outputs and platforms. Use `crossbind build -p host` to select the current machine’s platform. Request a single architecture with `-a`.':
        'Một dự án có thể chọn nhiều đầu ra và nền tảng. Dùng `crossbind build -p host` để chọn nền tảng của máy hiện tại. Yêu cầu một kiến trúc duy nhất bằng `-a`.',
    'Browser, edge and Node outputs use `wasm`. The default is wasm32 and single-threaded. A multithreaded browser build needs cross-origin isolation.':
        'Các đầu ra cho trình duyệt, edge và Node dùng `wasm`. Mặc định là wasm32 đơn luồng. Bản build đa luồng cho trình duyệt cần cross-origin isolation.',
    Memory64: 'Memory64',
    'Choose `-a wasm64` explicitly when supported by the output and runtime.':
        'Chọn `-a wasm64` một cách tường minh khi đầu ra và runtime hỗ trợ.',
    WASI: 'WASI',
    'Choose `wasi-cli` for a command or `wasi-http` for an HTTP component on `wasi`.':
        'Chọn `wasi-cli` cho một lệnh hoặc `wasi-http` cho một component HTTP trên `wasi`.',
    Android: 'Android',
    'The machines are `arm64`, `x64` and the 32-bit `arm`, which a TV may run alone. A library’s own package builds all three. An app builds `arm` in its package for TVs, and no other output does unless you name it. React Native requests its native module from Gradle.':
        'Các máy là `arm64`, `x64` và `arm` 32 bit, loại có thể là duy nhất mà một TV chạy được. Gói riêng của một thư viện build cả ba. Một ứng dụng build `arm` trong gói cho TV, và không đầu ra nào khác làm vậy trừ khi bạn nêu tên nó. React Native yêu cầu module native của nó qua Gradle.',
    'Extension context': 'Ngữ cảnh của extension',
    'Read the arguments of your extension callback. The [descriptor](/reference/extension-api/descriptor/) determines which callbacks crossbind calls.':
        'Đọc các đối số của callback trong extension của bạn. [Descriptor](/reference/extension-api/descriptor/) quyết định những callback nào crossbind gọi.',
    '[Project settings](/reference/config/crossbind-config/) apply to the selected target. Extensions receive their own options.':
        '[Cài đặt của dự án](/reference/config/crossbind-config/) áp dụng cho target đã chọn. Các extension nhận tùy chọn riêng của chúng.',
    Reuse: 'Dùng lại',
    'The project’s `.crossbind` folder holds intermediate files. New lists of bound headers can create separate bridge directories. An unchanged header list reuses the same directory.':
        'Thư mục `.crossbind` của dự án chứa các file trung gian. Danh sách mới các file header được tạo binding có thể tạo các thư mục bridge riêng. Một danh sách không đổi dùng lại cùng thư mục đó.',
    'Machine settings': 'Cài đặt của máy',
    '[Machine settings](/reference/cli/config/) belong to the extensions that declare them.':
        '[Cài đặt của máy](/reference/cli/config/) thuộc về các extension khai báo chúng.',
    'Target-specific settings': 'Cài đặt riêng cho target',
    'Use [functions of the target](/reference/config/crossbind-config/#target-specs) for flags, environment and data.':
        'Dùng [hàm của target](/reference/config/crossbind-config/#target-specs) cho flag, môi trường và dữ liệu.',
    'Build tools': 'Công cụ build',
    'Use [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) for recipe helpers.':
        'Dùng [crossbind/kit](/reference/config/crossbind-build/#tools-and-vendored-copies) cho các hàm hỗ trợ recipe.',
    iOS: 'iOS',
    'Use `device` or `simulator` to distinguish the SDKs.': 'Dùng `device` hoặc `simulator` để phân biệt các SDK.',
};
