// The guide's "Browser" page (src/guide/pages/browser.js) in Vietnamese, keyed by its English.
export default {
    Browser: 'Trình duyệt',
    'WebAssembly in the browser: setup, a page without a bundler, workers and production hosting.':
        'WebAssembly trong trình duyệt: thiết lập, trang không dùng bundler, worker và triển khai lên production.',
    'In the browser your C++ runs as WebAssembly behind a JavaScript loader. A [bundler plugin](/reference/extension-options/tools/) turns each header you import into a module and ships the wasm with your bundle; without a bundler, the CLI builds both for a `<script>` tag.':
        'Trong trình duyệt, code C++ của bạn chạy dưới dạng WebAssembly phía sau một trình tải JavaScript. Một [plugin bundler](/reference/extension-options/tools/) biến mỗi file header bạn import thành một module và phát hành wasm cùng bundle của bạn; không có bundler, CLI build cả hai cho một thẻ `<script>`.',
    Setup: 'Thiết lập',
    'A browser project needs the plugin for its bundler, a `crossbind.config.js` at the root and a header imported from app code. The scaffolder sets up all three for React, Vue or Svelte on Vite, React on Rspack, or a page with no bundler:':
        'Một dự án trình duyệt cần plugin cho bundler của nó, một file `crossbind.config.js` ở thư mục gốc và một file header được import từ code của ứng dụng. Trình tạo khung thiết lập cả ba cho React, Vue hoặc Svelte trên Vite, React trên Rspack hoặc một trang không có bundler:',
    'In an existing app, add `crossbind()` to your bundler ([Bundler plugins](/reference/extension-options/tools/)) and this config:':
        'Trong một ứng dụng có sẵn, hãy thêm `crossbind()` vào bundler ([Plugin bundler](/reference/extension-options/tools/)) và cấu hình này:',
    'C++ lives in `src/native`. Import a header and call `initNative()` once:':
        'Code C++ nằm trong `src/native`. Import một file header và gọi `initNative()` một lần:',
    'Calls return promises because the module runs in a Web Worker by default; see [Workers and storage](#runtime).':
        'Các lời gọi trả về promise vì theo mặc định module chạy trong một Web Worker; xem [Worker và lưu trữ](#runtime).',
    'No bundler': 'Không dùng bundler',
    'A static page builds with the CLI and loads the result with a `<script>` tag. Point `paths.output` at the folder you serve and build for the browser:':
        'Một trang tĩnh build bằng CLI và tải kết quả bằng một thẻ `<script>`. Trỏ `paths.output` tới thư mục bạn phục vụ và build cho trình duyệt:',
    'That writes `dist/my-app-wasm-wasm32-st-release.browser.js` and its `.wasm`. Load the script with a classic `<script>` tag: it defines a global `initNative`. `path` says where the files are, relative to the page.':
        'Lệnh đó ghi `dist/my-app-wasm-wasm32-st-release.browser.js` và file `.wasm` của nó. Tải script bằng một thẻ `<script>` cổ điển: nó định nghĩa một `initNative` toàn cục. `path` cho biết các file nằm ở đâu, tương đối so với trang.',
    'Without a bundler, the build binds every `.h` file in `src/native`, and a library reaches the page through a header of your own. There is no dev server and no rebuild on save.':
        'Không có bundler, bản build tạo binding cho mọi file `.h` trong `src/native`, và một thư viện đến được trang qua một file header của riêng bạn. Không có dev server và không build lại khi lưu.',
    'Any static server shows the page, as `npx serve` does. Deploy the `dist` folder with it: the page loads its files from there. A multithreaded build (`-r mt`) also needs the [isolation headers](/guide/threads/#coop-coep), which `serve` takes from a `serve.json` in the folder it starts in.':
        'Mọi máy chủ tĩnh đều hiển thị được trang, như `npx serve`. Hãy triển khai thư mục `dist` lên máy chủ đó: trang tải file của nó từ đó. Một bản build đa luồng (`-r mt`) còn cần [header cô lập](/guide/threads/#coop-coep), mà `serve` lấy từ file `serve.json` trong thư mục nó khởi động.',
    'Workers and storage': 'Worker và lưu trữ',
    "In a browser, `initNative()` starts the module in a Web Worker. The page never blocks on C++, and every call returns a promise, construction included (`await new X()`). Set `dts: 'promise'` in `crossbind.config.js` so the generated types say the same.":
        "Trong trình duyệt, `initNative()` khởi động module trong một Web Worker. Trang không bao giờ bị chặn bởi C++, và mọi lời gọi đều trả về promise, kể cả việc khởi tạo (`await new X()`). Đặt `dts: 'promise'` trong `crossbind.config.js` để các kiểu được tạo ra cũng nói như vậy.",
    'Pass `useWorker: false` to keep the module on the page thread, where calls return their values directly and a long call blocks the page:':
        'Truyền `useWorker: false` để giữ module trên thread của trang, nơi các lời gọi trả về giá trị trực tiếp và một lời gọi dài sẽ chặn trang:',
    "Files under `/opfs/<app>/` survive a reload; OPFS needs the worker and is on by default only in `mt` builds. Files under `/memfs/<app>/` last for the session. More in [Files](/guide/files/). `useWorker` and `runtime: 'mt'` are independent choices ([Threads and workers](/guide/threads/)).":
        "File dưới `/opfs/<app>/` vẫn còn sau khi tải lại trang; OPFS cần worker và chỉ bật theo mặc định trong bản build `mt`. File dưới `/memfs/<app>/` tồn tại trong suốt phiên. Xem thêm ở [File](/guide/files/). `useWorker` và `runtime: 'mt'` là hai lựa chọn độc lập ([Thread và worker](/guide/threads/)).",
    Development: 'Phát triển',
    'The first dev start compiles in Docker (or on a [remote runner](/guide/remote-builds/)) and takes a while; later starts reuse the cache in `.crossbind/`. Dev servers build debug, production builds release.':
        'Lần khởi động dev đầu tiên biên dịch trong Docker (hoặc trên một [runner từ xa](/guide/remote-builds/)) và mất một lúc; các lần khởi động sau dùng lại cache trong `.crossbind/`. Dev server build debug, bản build production build release.',
    'Saving a header, a C++ source or a `.rs` file in `src/native` rebuilds and reloads the page. The Vite and webpack dev servers, and `vite preview`, send the COOP/COEP headers, so a multithreaded build runs locally.':
        'Lưu một file header, một file nguồn C++ hoặc một file `.rs` trong `src/native` sẽ build lại và tải lại trang. Dev server của Vite và webpack, cùng `vite preview`, gửi các header COOP/COEP, nên một bản build đa luồng chạy được cục bộ.',
    'Production build': 'Bản build production',
    "A production build (`vite build`, `rspack build` or webpack) writes `crossbind.js`, `crossbind.wasm` and, with [data files](/guide/data-files/), `crossbind.data.txt` to the output folder. Deploy them with the bundle. They load from Vite's `base` or webpack's `output.publicPath`, so an app on a sub-path finds them.":
        'Một bản build production (`vite build`, `rspack build` hoặc webpack) ghi `crossbind.js`, `crossbind.wasm` và, khi có [file dữ liệu](/guide/data-files/), `crossbind.data.txt` vào thư mục đầu ra. Hãy triển khai chúng cùng bundle. Chúng được tải từ `base` của Vite hoặc `output.publicPath` của webpack, nên một ứng dụng nằm trên đường dẫn con vẫn tìm thấy chúng.',
    "A single-threaded build needs no special headers. A `runtime: 'mt'` build needs `SharedArrayBuffer`, which browsers enable only on a cross-origin isolated page, so the production host has to send:":
        "Một bản build đơn luồng không cần header đặc biệt nào. Một bản build `runtime: 'mt'` cần `SharedArrayBuffer`, thứ mà trình duyệt chỉ bật trên một trang được cô lập cross-origin, nên host production phải gửi:",
    'Without them the module fails to start; `crossOriginIsolated` must be `true` in the console of the deployed page. [Threads and workers](/guide/threads/#coop-coep) shows how each host sends them. GitHub Pages cannot, so a multithreaded build does not run there.':
        'Thiếu chúng, module không khởi động được; `crossOriginIsolated` phải là `true` trong console của trang đã triển khai. [Thread và worker](/guide/threads/#coop-coep) chỉ cách mỗi host gửi chúng. GitHub Pages không gửi được, nên một bản build đa luồng không chạy ở đó.',
    Limits: 'Giới hạn',
    '**Next.js** has no example or test in the repository, and the webpack plugin does not run under Turbopack.':
        '**Next.js** không có ví dụ hay bài kiểm thử nào trong repository, và plugin webpack không chạy dưới Turbopack.',
    '**COEP in development.** The dev servers send `Cross-Origin-Embedder-Policy: require-corp` for every build, single-threaded too, so a cross-origin image or script without a `Cross-Origin-Resource-Policy` header fails to load in dev but not in production.':
        '**COEP khi phát triển.** Dev server gửi `Cross-Origin-Embedder-Policy: require-corp` cho mọi bản build, kể cả đơn luồng, nên một hình ảnh hoặc script cross-origin không có header `Cross-Origin-Resource-Policy` sẽ không tải được khi phát triển nhưng vẫn tải được trên production.',
    '**Synchronous callbacks into page code** do not cross the worker: design them as promise round-trips, or set `useWorker: false`.':
        '**Callback đồng bộ vào code của trang** không đi qua worker được: hãy thiết kế chúng thành các lượt đi và về bằng promise, hoặc đặt `useWorker: false`.',
    'Complete apps, each also a scaffolder template: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) and [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).':
        'Các ứng dụng hoàn chỉnh, mỗi ứng dụng cũng là một template của trình tạo khung: [web-react-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-react-vite), [web-vue-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-vue-vite), [web-svelte-vite](https://github.com/crossbind/crossbind/tree/main/examples/web-svelte-vite), [web-react-rspack](https://github.com/crossbind/crossbind/tree/main/examples/web-react-rspack) và [web-vanilla](https://github.com/crossbind/crossbind/tree/main/examples/web-vanilla).',
};
