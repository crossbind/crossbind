// The guide's "Webpack and Rspack" page (src/guide/pages/webpack-rspack.js) in Vietnamese, keyed by its English.
export default {
    'Webpack and Rspack': 'Webpack và Rspack',
    "Add crossbind to a Webpack or Rspack project: crossbind() in the plugins, with the loader's rule and the dev server's headers and middleware.":
        'Thêm crossbind vào một dự án Webpack hoặc Rspack: crossbind() trong danh sách plugin, cùng rule của loader, các header và middleware của dev server.',
    "Webpack and Rspack take the same `crossbind()` in their plugins: each calls a plugin's `apply(compiler)` first, and crossbind's webpack integration answers either. It makes headers and `.rs` files modules, serves the compiled module from the dev server with the isolation headers, and writes it beside the build.":
        'Webpack và Rspack nhận cùng `crossbind()` trong danh sách plugin: mỗi công cụ gọi `apply(compiler)` của plugin trước tiên, và tích hợp webpack của crossbind đáp ứng cả hai. Nó biến file header và file `.rs` thành module, phục vụ module đã biên dịch từ dev server cùng header cô lập, và ghi module đó cạnh bản build.',
    'If both webpack and Rspack have configs, set `page` to the desired tool. Include the Rspack config when selecting `rspack`.':
        'Nếu cả webpack và Rspack đều có cấu hình, hãy đặt `page` thành công cụ mong muốn. Thêm cấu hình Rspack khi chọn `rspack`.',
    'Set up': 'Thiết lập',
    'Add `crossbind()` to the plugins. In Rspack:': 'Thêm `crossbind()` vào danh sách plugin. Trong Rspack:',
    'In Webpack, the same:': 'Trong Webpack, cũng vậy:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Phần còn lại của dự án, `crossbind.config.js`, code C++ trong `src/native` và file header mà trang import, giống nhau với mọi bundler: xem [Trình duyệt](/guide/browser/#setup).',
    'What crossbind() adds': 'Những gì crossbind() thêm vào',
    'As the compiler applies it, `crossbind()` adds:': 'Khi compiler áp dụng nó, `crossbind()` thêm:',
    'the rule whose loader makes headers and `.rs` files modules, and resolves `cargo:` crate imports, `conan:` header imports and bare Rust package imports;':
        'rule có loader biến file header và file `.rs` thành module, và resolve các import crate `cargo:`, import file header `conan:` và import package Rust không có tiền tố;',
    "the dev server's isolation headers and, in front of your own middleware, the one that links and serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt`, reloading the page after a change under `nativeDir`.":
        'header cô lập của dev server và, đứng trước middleware của riêng bạn, middleware link và phục vụ `/crossbind.js`, `/crossbind.wasm` và `/crossbind.data.txt`, tải lại trang sau một thay đổi trong `nativeDir`.',
    "The runtime loads from `output.publicPath` as webpack resolves it, `auto` included, so an app served from `/app/` finds it there. A production build writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` beside webpack's output.":
        'Runtime tải từ `output.publicPath` theo cách webpack resolve nó, kể cả `auto`, nên một ứng dụng được phục vụ từ `/app/` sẽ tìm thấy nó ở đó. Một bản build production ghi `crossbind.js`, `crossbind.wasm` và, khi có [file dữ liệu](/guide/data-files/), `crossbind.data.txt` cạnh đầu ra của webpack.',
    'Your own devServer': 'devServer của riêng bạn',
    'A `devServer` block of your own stays as it is: crossbind adds its headers to yours, and puts its middleware in front of those your `setupMiddlewares` gives.':
        'Một khối `devServer` của riêng bạn được giữ nguyên: crossbind thêm header của nó vào header của bạn, và đặt middleware của nó trước các middleware mà `setupMiddlewares` của bạn cung cấp.',
    "A header of yours named `Cross-Origin-Opener-Policy` or `Cross-Origin-Embedder-Policy` takes the place of crossbind's, and a multithreaded build needs them to be `same-origin` and `require-corp`. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        'Một header của bạn tên `Cross-Origin-Opener-Policy` hoặc `Cross-Origin-Embedder-Policy` sẽ thay thế header của crossbind, và một bản build đa luồng cần chúng là `same-origin` và `require-corp`. Khi chạy production, hosting gửi các header này: [Thread và worker](/guide/threads/#coop-coep).',
    'Check it': 'Kiểm tra',
    'The dev server starts, and the page loads with no 404 for `/crossbind.js` or `/crossbind.wasm`.':
        'Dev server khởi động, và trang tải mà không có lỗi 404 cho `/crossbind.js` hay `/crossbind.wasm`.',
    'Saving a `.cpp` or `.h` file under `src/native` rebuilds and reloads the page.':
        'Lưu một file `.cpp` hoặc `.h` trong `src/native` sẽ build lại và tải lại trang.',
    'The production build writes `dist/` with `crossbind.js` and `crossbind.wasm`, and `crossbind.data.txt` when data files are preloaded.':
        'Bản build production ghi `dist/` với `crossbind.js` và `crossbind.wasm`, cùng `crossbind.data.txt` khi file dữ liệu được tải trước.',
    'A call into the C++ returns after `await initNative()`, and a multithreaded page has `crossOriginIsolated === true`.':
        'Một lời gọi vào code C++ trả về kết quả sau `await initNative()`, và một trang đa luồng có `crossOriginIsolated === true`.',
    Pitfalls: 'Những lỗi thường gặp',
    '**A rule of your own for headers.** `crossbind()` adds the rule for `.h` files; another would hand them to Babel or SWC, which cannot parse C.':
        '**Rule của riêng bạn cho file header.** `crossbind()` thêm rule cho file `.h`; một rule khác sẽ trao chúng cho Babel hoặc SWC, những công cụ không phân tích được C.',
    '**Other isolation headers.** Values other than `same-origin` and `require-corp` in `devServer.headers` stop a multithreaded build.':
        '**Header cô lập khác.** Các giá trị khác `same-origin` và `require-corp` trong `devServer.headers` sẽ làm dừng một bản build đa luồng.',
    '**Next.js.** Its config takes `crossbind(nextConfig)` around it, not a plugin: see [Next.js](/guide/nextjs/).':
        '**Next.js.** Cấu hình của nó được bao bởi `crossbind(nextConfig)`, không phải một plugin: xem [Next.js](/guide/nextjs/).',
    'A complete project: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).':
        'Một dự án hoàn chỉnh: [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack).',
};
