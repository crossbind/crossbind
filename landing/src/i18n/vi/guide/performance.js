// The guide's "Performance and size" page (src/guide/pages/performance.js) in Vietnamese, keyed by its English.
export default {
    'Performance and size': 'Hiệu năng và kích thước',
    'What ships in a crossbind binary, the build defaults, the flags safe to change, and how to measure speed.':
        'Những gì nằm trong một binary crossbind, các giá trị build mặc định, những flag an toàn để thay đổi, và cách đo tốc độ.',
    'Every build links only what your imports reach and compiles with production flags. Most apps need none of the settings below, and native code is faster only where a measurement says so.':
        'Mọi bản build chỉ link những gì các import của bạn chạm tới và biên dịch với flag production. Phần lớn ứng dụng không cần thiết lập nào bên dưới, và code native chỉ nhanh hơn ở nơi phép đo cho thấy như vậy.',
    'What ends up in the binary': 'Những gì nằm trong binary',
    'Libraries link statically, so only the parts your bindings reach ship. Release builds compile with `-O3`; dev servers serve debug builds, so measure size and speed on a production build.':
        'Thư viện được link tĩnh, nên chỉ những phần mà binding của bạn chạm tới mới được phát hành. Bản build release biên dịch với `-O3`; dev server phục vụ bản build debug, nên hãy đo kích thước và tốc độ trên bản build production.',
    "The bindings decide what is reachable. From a dependency's header only what you import binds ([C++](/guide/cpp/#imports)), and library code that nothing you import reaches stays out:":
        'Binding quyết định những gì chạm tới được. Từ file header của một dependency, chỉ những gì bạn import mới có binding ([C++](/guide/cpp/#imports)), và phần code thư viện mà không thứ gì bạn import chạm tới sẽ không nằm trong đó:',
    "`import * as`, `import()`, `require` and a bare `import 'x.h'` bind the whole header. On this site's library demos (2.0.0-beta.63), binding only the imported functions shrank the wasm by 47% for GEOS, 40% for OpenSSL, 11% for zlib and 4% for GDAL.":
        "`import * as`, `import()`, `require` và một `import 'x.h'` trơn sẽ tạo binding cho toàn bộ file header. Trên các bản demo thư viện của trang này (2.0.0-beta.63), chỉ tạo binding cho các hàm được import đã làm wasm nhỏ đi 47% với GEOS, 40% với OpenSSL, 11% với zlib và 4% với GDAL.",
    'Android ships libraries whole': 'Android phát hành nguyên thư viện',
    'crossbind builds Android libraries as shared libraries (`.so`), which keep everything they export: on Android, importing fewer functions trims the bindings, not the libraries.':
        'crossbind build thư viện Android dưới dạng thư viện dùng chung (`.so`), giữ mọi thứ chúng export: trên Android, import ít hàm hơn chỉ làm gọn binding, không làm gọn thư viện.',
    'Two more things add to what ships: the [data files](/guide/data-files/) you declare, and `export.wholeArchive: true`, which links every archive whole (for libraries whose members register themselves from static initializers).':
        'Hai thứ nữa làm tăng những gì được phát hành: các [file dữ liệu](/guide/data-files/) bạn khai báo, và `export.wholeArchive: true`, tùy chọn link nguyên mọi archive (cho các thư viện có thành phần tự đăng ký từ static initializer).',
    'An [app](/guide/apps/) ships no browser engine. The sample app is 6.7 MB on an arm64 Mac, 1.8 MB zipped, 6 MB of it Hermes, the JavaScript engine the bindings run in; it shows its first native result 0.34 s after launch on an M-series Mac. Its Windows executable is 4.6 MB on x64, its iOS app 4.7 MB, and its Android release APK 14.8 MB with both ABIs, of which Google Play delivers one. Leaving out every default extension a plain app has saved 0.22 MB of 12.82 MB on macOS and 0.23 MB of 5.20 MB on Linux.':
        'Một [ứng dụng](/guide/apps/) không mang theo engine trình duyệt nào. Ứng dụng mẫu có kích thước 6,7 MB trên máy Mac arm64, 1,8 MB khi nén zip, trong đó 6 MB là Hermes, engine JavaScript mà binding chạy trong đó; nó hiển thị kết quả native đầu tiên 0,34 s sau khi khởi chạy trên máy Mac dòng M. File thực thi Windows của nó là 4,6 MB trên x64, ứng dụng iOS 4,7 MB và APK release Android 14,8 MB với cả hai ABI, trong đó Google Play chỉ giao một. Bỏ đi mọi extension mặc định mà một ứng dụng thông thường có đã tiết kiệm 0,22 MB trên 12,82 MB trên macOS và 0,23 MB trên 5,20 MB trên Linux.',
    'Speed: measure, do not assume': 'Tốc độ: hãy đo, đừng giả định',
    'Native code is not automatically faster than JavaScript. Every call converts its arguments and results, and for a small function that can cost more than the work. What a call costs depends on what crosses. Measured in Node.js on an M-series Mac:':
        'Code native không tự động nhanh hơn JavaScript. Mọi lời gọi đều chuyển đổi đối số và kết quả của nó, và với một hàm nhỏ, chi phí đó có thể lớn hơn chính công việc. Chi phí của một lời gọi phụ thuộc vào những gì đi qua. Đo trong Node.js trên máy Mac dòng M:',
    Call: 'Lời gọi',
    wasm: 'wasm',
    'Node-API addon': 'Addon Node-API',
    'returns a short `std::string`': 'trả về một `std::string` ngắn',
    'about 160 ns': 'khoảng 160 ns',
    'about 70 ns': 'khoảng 70 ns',
    'takes a short `std::string`': 'nhận một `std::string` ngắn',
    'about 155 ns': 'khoảng 155 ns',
    'about 85 ns': 'khoảng 85 ns',
    'takes a `const char*`': 'nhận một `const char*`',
    'about 0.33 µs': 'khoảng 0,33 µs',
    'about 1.2 µs': 'khoảng 1,2 µs',
    'calls back into JavaScript': 'gọi ngược vào JavaScript',
    'about 0.5 µs': 'khoảng 0,5 µs',
    'about 2.1 µs': 'khoảng 2,1 µs',
    'Compute-bound runs went either way. Before moving work to native code:':
        'Các lần chạy nặng về tính toán cho kết quả theo cả hai hướng. Trước khi chuyển công việc sang code native:',
    '**Benchmark the real workload** against the JavaScript you would otherwise ship, with representative inputs, on a production build.':
        '**Đo hiệu năng khối lượng công việc thật** so với code JavaScript mà nếu không bạn sẽ phát hành, với đầu vào tiêu biểu, trên bản build production.',
    '**Keep loops on the native side.** One call that runs a whole pipeline crosses the boundary once; a call per element crosses it every time.':
        '**Giữ vòng lặp ở phía native.** Một lời gọi chạy cả một pipeline chỉ đi qua ranh giới một lần; một lời gọi cho mỗi phần tử thì đi qua mỗi lần.',
    "**Count the worker hop.** In a browser `useWorker` is on by default, so every call is also a message to the module's worker and back ([Runtime API](/reference/js/init-native/#worker)).":
        '**Tính cả bước nhảy sang worker.** Trong trình duyệt, `useWorker` được bật theo mặc định, nên mọi lời gọi còn là một thông điệp tới worker của module và quay về ([Runtime API](/reference/js/init-native/#worker)).',
    "**Profile with the browser's tools:** the Performance tab for time spent in JavaScript and wasm, the Memory tab for the heap, and Lighthouse for the download, which counts toward the page's load metrics.":
        '**Phân tích hiệu năng bằng công cụ của trình duyệt:** tab Performance cho thời gian trong JavaScript và wasm, tab Memory cho heap và Lighthouse cho lượng tải về, vốn được tính vào các chỉ số tải trang.',
    "To see where the time goes, the browser's Performance tab splits a run between JavaScript and wasm, and its Memory tab shows how the heap allocates. Lighthouse counts the wasm's download in the page's first paints.":
        'Để xem thời gian đi đâu, tab “Performance” của trình duyệt chia một lần chạy giữa JavaScript và wasm, và tab “Memory” cho thấy heap cấp phát thế nào. Lighthouse tính thời gian tải wasm vào các lần vẽ đầu tiên của trang.',
    'The defaults': 'Các giá trị mặc định',
    'Every wasm build gets these. If the app works, leave them.':
        'Mọi bản build wasm đều có những thiết lập này. Nếu ứng dụng hoạt động, hãy để nguyên.',
    'An `-O` flag of your own comes later and replaces it.': 'Một flag `-O` của riêng bạn đứng sau và thay thế nó.',
    '`-O3` in release builds, none in debug': '`-O3` trong bản build release, không có trong bản build debug',
    'On in every wasm build.': 'Bật trong mọi bản build wasm.',
    'A C++ throw reaches JavaScript as an `Error`.': 'Một lệnh throw của C++ đến JavaScript dưới dạng `Error`.',
    "Starts at Emscripten's initial size and grows on demand.":
        'Bắt đầu ở kích thước ban đầu của Emscripten và tăng khi cần.',
    'A fixed size with no guard page.': 'Kích thước cố định, không có trang bảo vệ.',
    '64 KB, or 1 MB when the link includes Rust': '64 KB, hoặc 1 MB khi bước link có Rust',
    'At most two pthread workers; asking for more aborts.': 'Tối đa hai worker pthread; yêu cầu nhiều hơn sẽ bị hủy.',
    '`-pthread`, a pool of `Math.min(navigator.hardwareConcurrency || 1, 2)` workers, `PTHREAD_POOL_SIZE_STRICT=2`':
        '`-pthread`, một pool gồm `Math.min(navigator.hardwareConcurrency || 1, 2)` worker, `PTHREAD_POOL_SIZE_STRICT=2`',
    'Raise it on `Cannot enlarge function table`.': 'Hãy tăng nó khi gặp `Cannot enlarge function table`.',
    '`m.FS`, OPFS and data files rely on them.': '`m.FS`, OPFS và file dữ liệu dựa vào chúng.',
    '`FORCE_FILESYSTEM=1` in every build, `WASMFS` in browser and Node.js builds':
        '`FORCE_FILESYSTEM=1` trong mọi bản build, `WASMFS` trong bản build cho trình duyệt và Node.js',
    'The module runs under a strict Content Security Policy.':
        'Module chạy dưới một Content Security Policy nghiêm ngặt.',
    'Strings crossing the boundary need it in Firefox and WebKit.':
        'Chuỗi đi qua ranh giới cần nó trong Firefox và WebKit.',
    'Safe overrides': 'Các ghi đè an toàn',
    'Emscripten flags go in `binary.emccFlags` of a `targetSpecs` entry. Filter the entry by `platform`, `arch`, `runtime`, `buildType` or `runtimeEnv` so a flag reaches only the builds that need it.':
        'Flag Emscripten được đặt trong `binary.emccFlags` của một mục `targetSpecs`. Hãy lọc mục theo `platform`, `arch`, `runtime`, `buildType` hoặc `runtimeEnv` để một flag chỉ đến các bản build cần nó.',
    'Flags worth changing, and when:': 'Các flag đáng thay đổi, và khi nào:',
    'Startup allocates a lot, such as a model or a large dataset, and you see pauses while the heap grows.':
        'Lúc khởi động cấp phát nhiều, như một mô hình hoặc một bộ dữ liệu lớn, và bạn thấy các khoảng dừng trong khi heap tăng.',
    'The C++ uses large local arrays or deep recursion. An overflow is silent in a release build: later, unrelated calls fail with `unreachable` or `memory access out of bounds`. Add `-sSTACK_OVERFLOW_CHECK=2` to find the function.':
        'Code C++ dùng mảng cục bộ lớn hoặc đệ quy sâu. Tràn stack không báo gì trong bản build release: sau đó, các lời gọi không liên quan lỗi với `unreachable` hoặc `memory access out of bounds`. Thêm `-sSTACK_OVERFLOW_CHECK=2` để tìm ra hàm gây lỗi.',
    'An `mt` build measurably scales past two threads. Strict mode 1 warns and grows the pool instead of aborting.':
        'Một bản build `mt` mở rộng được quá hai thread theo phép đo. Chế độ strict 1 cảnh báo và tăng pool thay vì hủy.',
    'A run fails with `Cannot enlarge function table`.': 'Một lần chạy lỗi với `Cannot enlarge function table`.',
    "A wasm32 heap cannot pass 4 GB. For more, build `wasm64`: `crossbind build -a wasm64` (a plain build skips it), or `target: { arch: 'wasm64' }` with a bundler plugin. Every flag crossbind sets is in [Override points](/reference/config/overrides/#defaults-reference).":
        "Heap wasm32 không vượt quá được 4 GB. Để có nhiều hơn, hãy build `wasm64`: `crossbind build -a wasm64` (một bản build thông thường bỏ qua nó), hoặc `target: { arch: 'wasm64' }` với plugin bundler. Mọi flag mà crossbind đặt đều có trong [Điểm override](/reference/config/overrides/#defaults-reference).",
    'What to leave alone': 'Những gì nên để nguyên',
    '`-Os` or `-Oz` for a smaller file: an `-O` flag in `emccFlags` comes after the default `-O3` and replaces it, trading speed for size. Measure both on your own binary before keeping it: on the GDAL demo `-Oz` took 1.5% off the wasm and 0.1% off what brotli sends, since the libraries come compiled and the flag reaches only the link.':
        '`-Os` hoặc `-Oz` để file nhỏ hơn: một flag `-O` trong `emccFlags` đứng sau `-O3` mặc định và thay thế nó, đổi tốc độ lấy kích thước. Hãy đo cả hai trên binary của bạn trước khi giữ: với demo GDAL, `-Oz` giảm 1,5% kích thước wasm và 0,1% dữ liệu brotli gửi đi, vì các thư viện đã được biên dịch sẵn và flag chỉ ảnh hưởng đến bước link.',
    'Turning off `ALLOW_MEMORY_GROWTH` for predictable allocation: the first allocation past the initial heap then fails with out of memory instead of growing.':
        'Tắt `ALLOW_MEMORY_GROWTH` để cấp phát có thể dự đoán: khi đó lần cấp phát đầu tiên vượt quá heap ban đầu sẽ lỗi hết bộ nhớ thay vì tăng heap.',
    'A pool of 32 pthreads for parallelism: each pthread is a Web Worker with its own startup, runtime and stack (only the heap is shared), so raise the pool only as far as a measurement shows the work scales.':
        'Một pool 32 pthread để song song hóa: mỗi pthread là một Web Worker với phần khởi động, runtime và stack riêng (chỉ heap được dùng chung), nên chỉ tăng pool đến mức mà phép đo cho thấy công việc mở rộng được.',
    'Flags that fight the defaults: the loader, `m.FS`, OPFS and data files depend on `MODULARIZE`, `WASMFS` and `FORCE_FILESYSTEM`; strict-CSP pages on `DYNAMIC_EXECUTION=0`; and C++ errors in JavaScript on `-fwasm-exceptions` (the standard library throws even when your own code does not).':
        'Các flag xung đột với giá trị mặc định: trình tải, `m.FS`, OPFS và file dữ liệu phụ thuộc vào `MODULARIZE`, `WASMFS` và `FORCE_FILESYSTEM`; các trang có CSP nghiêm ngặt phụ thuộc vào `DYNAMIC_EXECUTION=0`; và lỗi C++ trong JavaScript phụ thuộc vào `-fwasm-exceptions` (thư viện chuẩn vẫn throw ngay cả khi code của bạn không throw).',
    Apps: 'Ứng dụng',
};
