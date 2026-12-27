// The guide's "Threads and workers" page (src/guide/pages/threads.js) in Vietnamese, keyed by its English.
export default {
    'Threads and workers': 'Thread và worker',
    'st versus mt, useWorker, and the COOP/COEP headers production needs.':
        'st so với mt, useWorker và các header COOP/COEP mà production cần.',
    "Two independent switches: `threading: 'st' | 'mt'` is a build-time choice of threads inside the wasm module, and `useWorker` a runtime choice of the JavaScript thread the module runs on. Use either, both or neither.":
        "Hai công tắc độc lập: `threading: 'st' | 'mt'` là lựa chọn lúc build về thread bên trong module wasm, còn `useWorker` là lựa chọn lúc chạy về thread JavaScript mà module chạy trên đó. Dùng một trong hai, cả hai hoặc không cái nào.",
    'The two axes': 'Hai trục',
    "threading: 'st'": "threading: 'st'",
    "threading: 'mt'": "threading: 'mt'",
    '`useWorker: true`, the browser default': '`useWorker: true`, mặc định trên trình duyệt',
    'wasm in one Web Worker, main thread stays free': 'wasm trong một Web Worker, main thread vẫn rảnh',
    'wasm in a worker, pthreads started from there: needs COOP/COEP; OPFS on by default':
        'wasm trong một worker, pthread được khởi động từ đó: cần COOP/COEP; OPFS bật theo mặc định',
    'wasm on the main thread, synchronous calls': 'wasm trên main thread, lời gọi đồng bộ',
    'pthreads through `SharedArrayBuffer` on the main thread: needs COOP/COEP':
        'pthread qua `SharedArrayBuffer` trên main thread: cần COOP/COEP',
    'You want': 'Bạn muốn',
    Pick: 'Hãy chọn',
    'The quickest path to C++ in the browser': 'Cách nhanh nhất để dùng C++ trong trình duyệt',
    '`st`, the defaults': '`st`, các giá trị mặc định',
    'Synchronous calls from the page': 'Lời gọi đồng bộ từ trang',
    'Persistent storage in the browser (OPFS)': 'Lưu trữ bền vững trong trình duyệt (OPFS)',
    '`mt`, or `st` with [`-sJSPI`](/reference/bindings/cpp/#jspi), in the default worker':
        '`mt`, hoặc `st` với [`-sJSPI`](/reference/bindings/cpp/#jspi), trong worker mặc định',
    'CPU-bound parallelism (image, geo, crypto)': 'Song song hóa tác vụ nặng CPU (ảnh, địa lý, mật mã)',
    'Cloudflare Workers, Deno Deploy, Vercel Edge': 'Cloudflare Workers, Deno Deploy, Vercel Edge',
    '`st` only, with no worker': 'chỉ `st`, không có worker',
    'React Native': 'React Native',
    'always `mt`; no host configuration needed': 'luôn là `mt`; không cần cấu hình host',
    'Turning on multithreading': 'Bật đa luồng',
    'If any dependency is `mt`, your project becomes `mt` too: a multithreaded library cannot be used single-threaded.':
        'Nếu có dependency nào là `mt`, dự án của bạn cũng trở thành `mt`: một thư viện đa luồng không dùng được ở chế độ đơn luồng.',
    'The COOP/COEP requirement': 'Yêu cầu COOP/COEP',
    'Multithreaded wasm needs `SharedArrayBuffer`, which browsers gate behind cross-origin isolation. Your host has to send two response headers:':
        'Wasm đa luồng cần `SharedArrayBuffer`, thứ mà trình duyệt chỉ cho dùng khi có cô lập cross-origin. Host của bạn phải gửi hai header phản hồi:',
    'Without them `SharedArrayBuffer` is undefined and init fails quietly. Check it from the console on the deployed page:':
        'Thiếu chúng, `SharedArrayBuffer` là undefined và việc khởi tạo thất bại mà không báo gì. Hãy kiểm tra từ console trên trang đã triển khai:',
    Host: 'Host',
    'Where the headers go': 'Nơi đặt các header',
    'Vite dev server and preview': 'Dev server và preview của Vite',
    'sent by `crossbind()`': 'do `crossbind()` gửi',
    'Webpack and Rspack dev servers': 'Dev server của Webpack và Rspack',
    'Rsbuild dev server and preview': 'Dev server và preview của Rsbuild',
    '`next dev` and `next start`': '`next dev` và `next start`',
    'sent by `crossbind(nextConfig)`': 'do `crossbind(nextConfig)` gửi',
    Vercel: 'Vercel',
    'the `headers` array in `vercel.json`': 'mảng `headers` trong `vercel.json`',
    'Netlify, Cloudflare Pages': 'Netlify, Cloudflare Pages',
    'a `_headers` file': 'một file `_headers`',
    nginx: 'nginx',
    '`add_header Cross-Origin-Opener-Policy same-origin;` and the COEP twin':
        '`add_header Cross-Origin-Opener-Policy same-origin;` và header COEP tương ứng',
    'Express or your own server': 'Express hoặc máy chủ của riêng bạn',
    'middleware that sets both on every response': 'middleware đặt cả hai trên mọi phản hồi',
    '`serve`, for a static page': '`serve`, cho một trang tĩnh',
    'a `serve.json` in the folder it starts in': 'một file `serve.json` trong thư mục mà nó khởi động',
    'Amazon CloudFront': 'Amazon CloudFront',
    'a response headers policy': 'một “Response headers policy”',
    'GitHub Pages': 'GitHub Pages',
    'none: it sends no headers of yours, so an `mt` build cannot run there':
        'không có: nó không gửi header nào của bạn, nên một bản build `mt` không thể chạy ở đó',
    'require-corp blocks third-party assets': 'require-corp chặn tài nguyên bên thứ ba',
    'Cross-origin images, fonts and scripts stop loading unless they send `Cross-Origin-Resource-Policy: cross-origin`. Load them with a `crossorigin` attribute from a server that answers CORS, switch to `Cross-Origin-Embedder-Policy: credentialless`, or proxy them through your own origin.':
        'Hình ảnh, font và script cross-origin sẽ không tải được nữa trừ khi chúng gửi `Cross-Origin-Resource-Policy: cross-origin`. Hãy tải chúng với thuộc tính `crossorigin` từ một máy chủ có trả lời CORS, chuyển sang `Cross-Origin-Embedder-Policy: credentialless`, hoặc chuyển tiếp chúng qua origin của chính bạn.',
    'The headers reach the whole page, and `Cross-Origin-Opener-Policy: same-origin` also cuts the link between it and a popup of another origin it opens, which a popup sign-in uses.':
        'Các header ảnh hưởng đến toàn bộ trang, và `Cross-Origin-Opener-Policy: same-origin` còn cắt liên kết giữa trang và một popup thuộc origin khác mà trang mở, thứ mà đăng nhập bằng popup sử dụng.',
    'What changes with useWorker': 'useWorker thay đổi những gì',
    'The module runs in its own Web Worker, and the page talks to it through proxies: the same API, but every call returns a promise. It is on by default in every browser; pass `useWorker: false` to keep the module on the page thread. [Worker mode](/reference/js/init-native/#worker) lists everything that changes.':
        'Module chạy trong Web Worker riêng của nó, và trang giao tiếp với nó qua proxy: cùng một API, nhưng mọi lời gọi đều trả về promise. Nó được bật theo mặc định trên mọi trình duyệt; truyền `useWorker: false` để giữ module trên thread của trang. [Chế độ worker](/reference/js/init-native/#worker) liệt kê mọi thứ thay đổi.',
    'Where it does not apply': 'Nơi không áp dụng',
    '**Edge runtimes** (Cloudflare Workers, Deno Deploy, Vercel Edge) have no Worker constructor and no `SharedArrayBuffer`: `st` only, with `m.FS` in memory.':
        '**Runtime edge** (Cloudflare Workers, Deno Deploy, Vercel Edge) không có constructor Worker và không có `SharedArrayBuffer`: chỉ `st`, với `m.FS` trong bộ nhớ.',
    "**React Native** builds are always `mt`, with the device's own threads: no headers are needed, and `useWorker` does not apply. An Expo app's web build is a browser build: `mt` there needs the headers.":
        'Bản build **React Native** luôn là `mt`, với các thread riêng của thiết bị: không cần header nào, và `useWorker` không áp dụng. Bản build web của ứng dụng Expo là một bản build cho trình duyệt: `mt` ở đó cần các header.',
    '**Node.js** runs `mt` without any host configuration.': '**Node.js** chạy `mt` mà không cần cấu hình host nào.',
    Pitfalls: 'Những lỗi thường gặp',
    '**Works in dev, fails in production.** An `mt` build needs the headers the dev server sends and your host may not. Check `crossOriginIsolated`.':
        '**Chạy được khi phát triển, lỗi trên production.** Một bản build `mt` cần các header mà dev server gửi còn host của bạn có thể không gửi. Hãy kiểm tra `crossOriginIsolated`.',
    '**Mixed builds.** Mixing `mt` and `st` builds in one bundle fails with a streaming-compile error. Rebuild from clean after switching.':
        '**Bản build lẫn lộn.** Trộn bản build `mt` và `st` trong một bundle sẽ lỗi với một lỗi streaming-compile. Hãy build lại từ đầu sau khi chuyển đổi.',
    '**A multithreaded start that hangs with no error.** Suspect a blocked storage backend first: an OPFS that is there need not work, as in the WebKit that Playwright bundles. The runtime tries it before mounting and falls back to `/memfs/` with a logged error.':
        '**Khởi động đa luồng bị treo mà không báo lỗi.** Hãy nghi ngờ backend lưu trữ bị chặn trước tiên: một OPFS có mặt chưa chắc đã hoạt động, như trong bản WebKit mà Playwright đóng gói kèm. Runtime thử nó trước khi mount và quay về `/memfs/` kèm một lỗi được ghi log.',
};
