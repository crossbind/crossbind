// The guide's "Troubleshooting" page (src/guide/pages/troubleshooting.js) in Vietnamese, keyed by its English.
export default {
    Troubleshooting: 'Khắc phục sự cố',
    'The errors people actually hit, and the standard fix for each.':
        'Những lỗi người ta thực sự gặp, và cách sửa tiêu chuẩn cho từng lỗi.',
    'Most failures have a standard fix that does not touch generated files. Read the error, find its layer (build, link, binding, runtime or hosting) and apply the smallest fix that layer offers.':
        'Phần lớn lỗi đều có một cách sửa tiêu chuẩn không động đến các file được tạo ra. Hãy đọc lỗi, xác định tầng của nó (build, link, binding, runtime hay triển khai) và áp dụng cách sửa nhỏ nhất mà tầng đó cung cấp.',
    'Build errors': 'Lỗi build',
    'ENOENT: no such file or directory … /dist/…': 'ENOENT: no such file or directory … /dist/…',
    'A dependency is not built yet. Build the whole graph (`npm install && npm run build`), or that dependency first: a filtered build of one package skips its dependencies.':
        'Một dependency chưa được build. Hãy build toàn bộ đồ thị (`npm install && npm run build`), hoặc build dependency đó trước: một bản build được lọc cho một package sẽ bỏ qua các dependency của nó.',
    'undefined symbol: <name>': 'undefined symbol: <name>',
    '**A missing library.** No library in `extensions` provides the symbol, or its package for this platform is not installed: `crossbind add` it, with `-p` for a platform the project does not build by default.':
        '**Thiếu thư viện.** Không thư viện nào trong `extensions` cung cấp symbol đó, hoặc package của nó cho nền tảng này chưa được cài: thêm nó bằng `crossbind add`, với `-p` cho nền tảng mà dự án không build mặc định.',
    '**A symbol clash.** When two libraries export the same name, use an `edits` entry in the recipe to rename one set, or change the libraries selected for that platform.':
        '**Xung đột symbol.** Khi hai thư viện export cùng một tên, hãy dùng một mục `edits` trong recipe để đổi tên symbol của một thư viện, hoặc thay đổi các thư viện được chọn cho nền tảng đó.',
    'cannot find -l<libname>': 'cannot find -l<libname>',
    'The dependency built, but produced a different `.a` name than expected. Check `export.libName` in that package and confirm the file exists under its `dist/.../lib/`.':
        'Dependency đã build xong, nhưng tạo ra một tên `.a` khác với dự kiến. Hãy kiểm tra `export.libName` trong package đó và xác nhận file tồn tại dưới `dist/.../lib/` của nó.',
    'CPU intrinsics that will not compile': 'Intrinsic CPU không biên dịch được',
    'Upstream code using `__asm__`, `CPL_CPUID` or `<immintrin.h>` has no wasm equivalent. Gate it behind `#ifdef __wasm__` through a `edits` entry:':
        'Code của dự án gốc dùng `__asm__`, `CPL_CPUID` hoặc `<immintrin.h>` không có tương đương trong wasm. Hãy bao nó sau `#ifdef __wasm__` qua một mục `edits`:',
    'shared-memory is disallowed … not compiled with atomics':
        'shared-memory is disallowed … not compiled with atomics',
    "A multithreaded link pulled in a Rust archive built without atomics, almost always an old prebuilt of a Rust package. Rebuild that package's wasm output (after `rustup toolchain install nightly --component rust-src`), or update to a version whose `mt` prebuilt has them.":
        'Một bước link đa luồng đã kéo vào một archive Rust được build không có atomics, hầu như luôn là một bản build sẵn cũ của một package Rust. Hãy build lại đầu ra wasm của package đó (sau `rustup toolchain install nightly --component rust-src`), hoặc cập nhật lên một phiên bản có bản build sẵn `mt` chứa atomics.',
    'RuntimeError: index out of bounds during the build': 'RuntimeError: index out of bounds trong lúc build',
    "Emscripten itself ran out of memory while linking. Raise it with `linkFlags: ['-sINITIAL_MEMORY=512MB']`.":
        "Chính Emscripten đã hết bộ nhớ trong lúc link. Hãy tăng nó bằng `linkFlags: ['-sINITIAL_MEMORY=512MB']`.",
    'configure: error: cannot find … (an autotools library)': 'configure: error: cannot find … (thư viện autotools)',
    "A `configure` build of a package cannot find a dependency's header or library. List the dependency, and pass its folders from `getBuildParams`, as `--with-x=${depPaths.x.header}`. Check that the key is the dependency's short name: with a wrong one CMake and configure fall back to the system's headers without a word.":
        'Bản build `configure` của một package không tìm thấy file header hoặc thư viện của một dependency. Hãy khai báo dependency, và truyền các thư mục của nó từ `getBuildParams`, như `--with-x=${depPaths.x.header}`. Hãy kiểm tra khóa là tên ngắn của dependency: với một khóa sai, CMake và configure sẽ lặng lẽ quay về dùng file header của hệ thống.',
    'Code signing fails on a build utility (iOS)': 'Ký code thất bại ở một công cụ build (iOS)',
    "An upstream project builds and signs a tool of its own, and there is no developer certificate. For iOS targets, return `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` and `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` from the recipe's `getBuildParams`, as libjpeg-turbo's does for its SIMD coverage tool.":
        'Một dự án gốc build và ký một công cụ của riêng nó, trong khi không có chứng chỉ nhà phát triển. Với các target iOS, hãy trả về `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_ALLOWED=NO` và `-DCMAKE_XCODE_ATTRIBUTE_CODE_SIGNING_REQUIRED=NO` từ `getBuildParams` của recipe, như recipe của libjpeg-turbo làm cho công cụ đo độ phủ SIMD của nó.',
    'Binding errors': 'Lỗi binding',
    'Cannot call … due to unbound types': 'Cannot call … due to unbound types',
    'The function binds, but its signature names a type the bridge does not know, so the call throws. The [binding rules](/guide/cpp/#rules) have the details:':
        'Hàm có binding, nhưng chữ ký của nó nêu một kiểu mà cầu nối không biết, nên lời gọi throw lỗi. [Các quy tắc binding](/guide/cpp/#rules) có chi tiết:',
    'A template instantiation such as `Buffer<int>`: put a plain class over it.':
        'Một template instantiation như `Buffer<int>`: hãy đặt một class thường bọc nó.',
    '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` or `std::variant`: return a struct, or one of the [vectors and maps](/guide/cpp/#containers) that bind.':
        '`std::pair`, `std::tuple`, `std::array`, `std::set`, `std::unordered_map` hoặc `std::variant`: hãy trả về một struct, hoặc một trong các [vector và map](/guide/cpp/#containers) có binding.',
    'A vector of a class by value: return `std::vector<std::shared_ptr<MyClass>>`.':
        'Một vector chứa class theo giá trị: hãy trả về `std::vector<std::shared_ptr<MyClass>>`.',
    '… is not a function': '… is not a function',
    'The name is missing from the object or from the module:': 'Tên bị thiếu trên object hoặc trên module:',
    'A method of a second base class: a class binds with its first base only.':
        'Một phương thức của class cơ sở thứ hai: một class chỉ có binding với class cơ sở đầu tiên.',
    'A template, or a method inherited from one.': 'Một template, hoặc một phương thức kế thừa từ template.',
    'A private member or an operator.': 'Một thành viên private hoặc một toán tử.',
    'A function or class declared only in the `.cpp` or in an anonymous namespace: the public surface has to be in the header.':
        'Một hàm hoặc class chỉ được khai báo trong file `.cpp` hoặc trong một anonymous namespace: phần công khai phải nằm trong file header.',
    'A function of a library header that the app does not import by name: see [what a library header binds](/guide/cpp/#imports).':
        'Một hàm của file header thư viện mà ứng dụng không import theo tên: xem [file header của thư viện tạo binding cho những gì](/guide/cpp/#imports).',
    'An overload answers with an argument error': 'Một overload trả lời bằng lỗi đối số',
    'Overloads are told apart by their number of arguments, so of two with the same number only the first one declared binds, and a call meant for the other throws a `TypeError` such as `int takes a number, got "…"`. The build names each overload it left out: give it another name.':
        'Các overload được phân biệt theo số lượng đối số, nên trong hai overload có cùng số đối số chỉ overload được khai báo trước có binding, và một lời gọi dành cho overload kia sẽ throw một `TypeError` như `int takes a number, got "…"`. Bản build nêu tên từng overload mà nó đã bỏ qua: hãy đặt cho nó tên khác.',
    "BindingError: Cannot register public name '<Name>' twice":
        "BindingError: Cannot register public name '<Name>' twice",
    'Two registrations share one name in JavaScript. Every language registers into one namespace, so a C++ `class Counter` in one header and a Rust `pub struct Counter` in a `.rs` import collide, and the page stops as it starts. Rename one side. The other registration is often not where you expect: search every imported header, `.rs` file and `cargo:` crate for the name in the message.':
        'Hai lần đăng ký dùng chung một tên trong JavaScript. Mọi ngôn ngữ đều đăng ký vào cùng một namespace, nên một `class Counter` C++ trong một file header và một `pub struct Counter` Rust trong một import `.rs` sẽ xung đột, và trang dừng ngay khi khởi động. Hãy đổi tên một bên. Lần đăng ký còn lại thường không nằm ở nơi bạn nghĩ: hãy tìm tên trong thông báo ở mọi file header, file `.rs` và crate `cargo:` được import.',
    'SWIG fails to generate a binding': 'SWIG không tạo được binding',
    'A `%feature` error or `Unable to find …` means the generated interface does not fit the header: write the `.i` file yourself, as [Custom bindings](/guide/custom-bindings/) shows.':
        'Lỗi `%feature` hoặc `Unable to find …` có nghĩa là interface được tạo không khớp với file header: hãy tự viết file `.i`, như [Binding tùy chỉnh](/guide/custom-bindings/) hướng dẫn.',
    'Runtime errors': 'Lỗi runtime',
    'A multithreaded build on a host that does not send the isolation headers. Add COOP/COEP; see [Threads and workers](/guide/threads/#coop-coep).':
        'Một bản build đa luồng trên một host không gửi các header cô lập. Hãy thêm COOP/COEP; xem [Thread và worker](/guide/threads/#coop-coep).',
    'Mounting `/opfs/...` on the page thread. Use `initNative({ useWorker: true })`.':
        'Mount `/opfs/...` trên thread của trang. Hãy dùng `initNative({ useWorker: true })`.',
    'OPFS is off: the default in `st` builds, or `fs: { opfs: false }`. Turn it on with `fs: { opfs: true }`, or write under `/memfs/...`.':
        'OPFS bị tắt: mặc định trong bản build `st`, hoặc `fs: { opfs: false }`. Bật nó bằng `fs: { opfs: true }`, hoặc ghi dưới `/memfs/...`.',
    'The C++ needed the network, a file under `/opfs`, a timer or a promise where it cannot wait: in a property, in `m.FS`, or in C++ that other C++ calls through JavaScript. Move that work into a function or a method that you `await`; see [C++ that waits](/reference/bindings/cpp/#jspi).':
        'C++ cần mạng, một file dưới `/opfs`, một bộ hẹn giờ hoặc một promise ở nơi nó không thể chờ: trong một property, trong `m.FS`, hoặc trong C++ mà C++ khác gọi qua JavaScript. Hãy chuyển việc đó vào một hàm hoặc phương thức mà bạn gọi với `await`; xem [C++ có thể chờ](/reference/bindings/cpp/#jspi).',
    'They were written under `/memfs/`, which lasts for the session. Write them under `/opfs/<app>/` to keep them, in a worker with OPFS on; see [Files](/guide/files/).':
        'Chúng được ghi dưới `/memfs/`, thư mục chỉ tồn tại trong một phiên. Hãy ghi chúng dưới `/opfs/<app>/` để giữ lại, trong một worker có bật OPFS; xem [File](/guide/files/).',
    'The wasm heap hit its ceiling. Raise `-sINITIAL_MEMORY` or `-sMAXIMUM_MEMORY`, or stream the input instead of holding it all. Memory grows by default, so this usually means the design holds too much at once.':
        'Heap wasm đã chạm trần. Hãy tăng `-sINITIAL_MEMORY` hoặc `-sMAXIMUM_MEMORY`, hoặc stream đầu vào thay vì giữ toàn bộ. Theo mặc định bộ nhớ có thể tăng, nên lỗi này thường có nghĩa là thiết kế giữ quá nhiều thứ cùng lúc.',
    'A [binding rule](/guide/cpp/#rules) is broken, or the call came before `initNative()` resolved. Check the rules first, then the order.':
        'Một [quy tắc binding](/guide/cpp/#rules) bị vi phạm, hoặc lời gọi xảy ra trước khi `initNative()` resolve. Hãy kiểm tra các quy tắc trước, rồi đến thứ tự.',
    "In worker mode, construction returned a promise. Write `const c = await new X(...)`, and set `dts: 'promise'`. A module linked with [`-sJSPI`](/reference/bindings/cpp/#jspi) needs the `await` everywhere.":
        "Ở chế độ worker, việc khởi tạo đã trả về một promise. Hãy viết `const c = await new X(...)`, và đặt `dts: 'promise'`. Một module được link với [`-sJSPI`](/reference/bindings/cpp/#jspi) cần `await` ở mọi nơi.",
    'Calls hang forever with useWorker: true': 'Các lời gọi treo mãi với useWorker: true',
    'Either the worker never started (check the Network tab for the worker script), or the C++ in it is stuck in a loop (the Sources tab shows the worker).':
        'Hoặc worker không bao giờ khởi động (hãy kiểm tra script của worker trong tab Network), hoặc code C++ trong đó bị kẹt trong một vòng lặp (tab Sources hiển thị worker).',
    'Cross-cutting symptoms': 'Các triệu chứng chung',
    '**The streaming compile fails.** `wasm streaming compile failed` means either the host serves `.wasm` as `application/octet-stream` instead of `application/wasm`, or `mt` and `st` builds got mixed: clean and rebuild after switching.':
        '**Biên dịch streaming thất bại.** `wasm streaming compile failed` có nghĩa là host phục vụ `.wasm` dưới dạng `application/octet-stream` thay vì `application/wasm`, hoặc bản build `mt` và `st` bị trộn lẫn: hãy dọn sạch và build lại sau khi chuyển đổi.',
    '**The build succeeds but produces nothing.** Check that `platforms` and `output` select a compatible target and that the command line selects it too.':
        '**Build thành công nhưng không tạo ra gì.** Kiểm tra rằng `platforms` và `output` chọn một target tương thích và dòng lệnh cũng chọn nó.',
    '**Hot reload ignores a C++ change.** Restart the dev server, then check where `nativeDir` points: the plugins watch exactly those files.':
        '**Hot reload bỏ qua một thay đổi C++.** Hãy khởi động lại dev server, rồi kiểm tra `nativeDir` trỏ tới đâu: các plugin theo dõi đúng những file đó.',
    'When nothing above matches': 'Khi không có gì ở trên khớp',
    'Check the [prerequisites](/guide/quick-start/#prerequisites): most odd build failures are a missing tool.':
        'Hãy kiểm tra [các yêu cầu](/guide/quick-start/#prerequisites): phần lớn lỗi build khó hiểu là do thiếu công cụ.',
    'Rerun the `crossbind` command with `DEBUG=1`: a failure prints its full error, stack and cause chain, which usually names the failing step.':
        'Chạy lại lệnh `crossbind` với `DEBUG=1`: một lỗi sẽ in ra toàn bộ thông báo, stack và chuỗi nguyên nhân, thường nêu tên bước bị lỗi.',
    'Reduce to the smallest reproducer: a fresh project with only the failing dependency.':
        'Thu gọn về trường hợp tái hiện nhỏ nhất: một dự án mới chỉ có dependency bị lỗi.',
    'Search the error text in the source - error messages are unique enough to find where they are thrown.':
        'Tìm văn bản lỗi trong mã nguồn - thông báo lỗi đủ độc nhất để tìm ra nơi chúng được throw.',
    'File an issue when the error comes from the toolchain itself rather than from your configuration or the upstream library.':
        'Hãy tạo một issue khi lỗi đến từ chính toolchain chứ không phải từ cấu hình của bạn hay thư viện gốc.',
};
