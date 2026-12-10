// The guide's "Vite" page (src/guide/pages/vite.js) in Vietnamese, keyed by its English.
export default {
    Vite: 'Vite',
    "Add crossbind to a Vite project: crossbind() beside your framework's plugin, a dev server that rebuilds the wasm, and a build that ships it.":
        'Thêm crossbind vào một dự án Vite: crossbind() cạnh plugin của framework, một dev server build lại wasm, và một bản build mang theo nó.',
    "`crossbind()` in Vite's plugins turns each header and `.rs` file you import into a module. `vite` rebuilds the wasm when a native file changes and reloads the page, and `vite build` puts it beside your bundle. React, Vue, Svelte, Solid and Preact need nothing beyond their own plugin.":
        '`crossbind()` trong danh sách plugin của Vite biến mỗi file header và file `.rs` bạn import thành một module. `vite` build lại wasm khi một file native thay đổi và tải lại trang, và `vite build` đặt wasm cạnh bundle của bạn. React, Vue, Svelte, Solid và Preact không cần gì ngoài plugin riêng của chúng.',
    'Set up': 'Thiết lập',
    "Add `crossbind()` to the plugins, beside your framework's:":
        'Thêm `crossbind()` vào danh sách plugin, cạnh plugin của framework:',
    'The rest of the project, its `crossbind.config.js`, the C++ in `src/native` and the header a page imports, is the same for every bundler: see [Browser](/guide/browser/#setup).':
        'Phần còn lại của dự án, `crossbind.config.js`, code C++ trong `src/native` và file header mà trang import, giống nhau với mọi bundler: xem [Trình duyệt](/guide/browser/#setup).',
    'Develop and build': 'Phát triển và build',
    'The plugin:': 'Plugin:',
    'sends `Cross-Origin-Opener-Policy` and `Cross-Origin-Embedder-Policy` from the dev server and from `vite preview`, so a multithreaded build runs with no server config of yours;':
        'gửi `Cross-Origin-Opener-Policy` và `Cross-Origin-Embedder-Policy` từ dev server và từ `vite preview`, nên một bản build đa luồng chạy được mà bạn không cần cấu hình máy chủ;',
    'watches the native sources, `paths.native` (`src/native` unless set): saving a `.cpp`, `.h` or `.rs` file there rebuilds the wasm and reloads the page;':
        'theo dõi mã nguồn native, `paths.native` (mặc định là `src/native`): lưu một file `.cpp`, `.h` hoặc `.rs` ở đó sẽ build lại wasm và tải lại trang;',
    'serves `/crossbind.js`, `/crossbind.wasm` and `/crossbind.data.txt` from the newest build;':
        'phục vụ `/crossbind.js`, `/crossbind.wasm` và `/crossbind.data.txt` từ bản build mới nhất;',
    "loads them from Vite's `base`, so a build with `--base /app/` runs from `/app/`.":
        'tải chúng từ `base` của Vite, nên một bản build với `--base /app/` chạy từ `/app/`.',
    '`crossbind app dev` and `crossbind app build` run Vite as well, to make an app of the page: see [Apps](/guide/apps/).':
        '`crossbind app dev` và `crossbind app build` cũng chạy Vite, để tạo một ứng dụng từ trang: xem [Ứng dụng](/guide/apps/).',
    'Threads in production': 'Thread khi chạy production',
    "The plugin sends the isolation headers from the dev server and `vite preview` alone. A multithreaded build (`target.runtime: 'mt'`) runs in `vite preview` and fails on a host that does not send them, with nothing in the build's output to warn you: set them on the host, as [Threads and workers](/guide/threads/#coop-coep) shows for each. A single-threaded build needs none.":
        "Plugin chỉ gửi header cô lập từ dev server và `vite preview`. Một bản build đa luồng (`target.runtime: 'mt'`) chạy được trong `vite preview` nhưng thất bại trên một hosting không gửi chúng, mà đầu ra của bản build không có gì cảnh báo bạn: hãy đặt chúng trên hosting, như [Thread và worker](/guide/threads/#coop-coep) hướng dẫn cho từng nơi. Một bản build đơn luồng không cần header nào.",
    'Check it': 'Kiểm tra',
    '`npx vite` starts, and the Network tab shows no 404 for `/crossbind.js`, `/crossbind.wasm` or `/crossbind.data.txt`.':
        '`npx vite` khởi động, và tab “Network” không hiển thị lỗi 404 nào cho `/crossbind.js`, `/crossbind.wasm` hay `/crossbind.data.txt`.',
    'A call into the C++ returns, after `await initNative()`.':
        'Một lời gọi vào code C++ trả về kết quả, sau `await initNative()`.',
    '`npx vite build` writes `dist/` with the bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx vite build` ghi `dist/` với bundle, `crossbind.js` và `crossbind.wasm`.',
    '`npx vite preview` serves the build, and a multithreaded page has `crossOriginIsolated === true` in the console.':
        '`npx vite preview` phục vụ bản build, và một trang đa luồng có `crossOriginIsolated === true` trong console.',
    Pitfalls: 'Những lỗi thường gặp',
    '**Isolation headers of your own.** The plugin already sends them in development and preview: another layer only confuses the next reader of the config.':
        '**Header cô lập của riêng bạn.** Plugin đã gửi chúng khi phát triển và khi preview: thêm một lớp nữa chỉ khiến người đọc cấu hình sau này bối rối.',
    "**crossbind's paths in the Vite config.** The plugin reads them from `crossbind.config.js`: change them there.":
        '**Đường dẫn của crossbind trong cấu hình Vite.** Plugin đọc chúng từ `crossbind.config.js`: hãy thay đổi chúng ở đó.',
    "**Another runtime than you meant.** Threads do not run unless `crossbind.config.js` sets `target.runtime: 'mt'`.":
        "**Runtime khác với ý bạn.** Thread không chạy trừ khi `crossbind.config.js` đặt `target.runtime: 'mt'`.",
    '**A build error while the page still loads.** The dev server shows the failure in its overlay, and the page runs the last build that worked: `npx vite build` once shows the error in full.':
        '**Lỗi build trong khi trang vẫn tải.** Dev server hiển thị lỗi trong lớp phủ (overlay) của nó, và trang chạy bản build thành công gần nhất: chạy `npx vite build` một lần sẽ hiển thị đầy đủ lỗi.',
    '**No rebuild after a C++ edit.** The dev server watches `paths.native`: if the sources moved out of `src/native`, point it at them.':
        '**Không build lại sau khi sửa C++.** Dev server theo dõi `paths.native`: nếu mã nguồn đã được chuyển ra khỏi `src/native`, hãy trỏ nó đến đó.',
    'Complete projects: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) and [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).':
        'Các dự án hoàn chỉnh: [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite) và [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite).',
};
