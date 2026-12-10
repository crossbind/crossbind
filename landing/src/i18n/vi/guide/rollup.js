// The guide's "Rollup" page (src/guide/pages/rollup.js) in Vietnamese, keyed by its English.
export default {
    Rollup: 'Rollup',
    'Build a library or a tool with Rollup or Rolldown and crossbind(): headers as modules, a watch of the native sources, and the glue beside the bundle.':
        'Build một thư viện hoặc một công cụ bằng Rollup hoặc Rolldown và crossbind(): file header thành module, theo dõi mã nguồn native, và glue code nằm cạnh bundle.',
    "For a library or a tool you bundle with Rollup or Rolldown directly. An app wants [Vite](/guide/vite/) instead, which runs Rollup's plugin hooks, crossbind's among them, with a dev server and the isolation headers.":
        'Dành cho một thư viện hoặc một công cụ mà bạn đóng gói trực tiếp bằng Rollup hoặc Rolldown. Một ứng dụng nên dùng [Vite](/guide/vite/), công cụ chạy các plugin hook của Rollup, trong đó có của crossbind, cùng một dev server và các header cô lập.',
    'Set up': 'Thiết lập',
    'Rolldown takes the same `crossbind()` in `rolldown.config.js`. It resolves packages itself, so it needs no node-resolve plugin.':
        'Rolldown nhận cùng `crossbind()` trong `rolldown.config.js`. Nó tự resolve các package, nên không cần plugin node-resolve.',
    'What the plugin does': 'Plugin làm gì',
    "Leaves `/crossbind.js`, the glue, out of the bundle, which loads it as it runs, and resolves `cargo:` imports and dependencies' headers to their files.":
        'Để `/crossbind.js`, glue code, ở ngoài bundle, thứ tải nó khi chạy, và resolve các import `cargo:` cùng file header của dependency về file của chúng.',
    'Turns each header and `.rs` file into the JavaScript of its bindings.':
        'Biến mỗi file header và file `.rs` thành JavaScript của các binding của nó.',
    "Builds the dependencies, and adds the native sources, `paths.native`, to Rollup's watch.":
        'Build các dependency, và thêm mã nguồn native, `paths.native`, vào danh sách theo dõi của Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Link wasm, và xuất `crossbind.js`, `crossbind.wasm` và `crossbind.data.txt` thành asset của bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup thuần không có base path, nên bundle tải chúng từ gốc của trang web. Nó cũng không có dev server: `rollup -c -w` build lại wasm khi một file native thay đổi, và không có gì tải lại trang.',
    "As an app's page": 'Làm trang của một ứng dụng',
    "`crossbind app build` runs `rollup -c`, or `rolldown -c` for a project with a `rolldown.config.js`, and makes a desktop or mobile app of the page ([Apps](/guide/apps/)). `crossbind app dev` serves the page itself, which the tool's watch builds again, and opens the app on it: [The tool](/reference/cli/app/#tool) has the watch's options and the page's folder.":
        '`crossbind app build` chạy `rollup -c`, hoặc `rolldown -c` với dự án có `rolldown.config.js`, và tạo một ứng dụng desktop hoặc di động từ trang ([Ứng dụng](/guide/apps/)). `crossbind app dev` tự phục vụ trang, thứ mà chế độ theo dõi của công cụ build lại, và mở ứng dụng trên đó: [Công cụ](/reference/cli/app/#tool) có các tùy chọn của chế độ theo dõi và thư mục của trang.',
    Threads: 'Thread',
    "A library built with `target.runtime: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Một thư viện được build với `target.runtime: 'mt'` cần header cô lập ở bất cứ nơi nào nó chạy, và Rollup chỉ ghi bundle: ứng dụng dùng thư viện đó sẽ gửi các header này ([Thread và worker](/guide/threads/#coop-coep)).",
    'Check it': 'Kiểm tra',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` chạy không có lỗi, và `dist/` chứa bundle của bạn, `crossbind.js` và `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Với `-w`, sửa một file `.cpp` sẽ build lại.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Một dự án dùng thư viện gọi được nó: `await initNative()`, rồi đến hàm.',
    Pitfalls: 'Những lỗi thường gặp',
    '**Native sources elsewhere.** The watch takes `paths.native`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Mã nguồn native ở nơi khác.** Chế độ theo dõi dùng `paths.native`, mặc định là `src/native`: mã nguồn được chuyển đi nơi khác cần đặt giá trị này, nếu không việc sửa chúng sẽ không build gì.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Thư viện IIFE hoặc UMD cho Node.** Loader cần module chuẩn: hãy dùng `esm` hoặc `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Glue code bị đóng gói vào thư viện.** Plugin để `/crossbind.js` ở ngoài, để dự án dùng thư viện tải bản đã build: đừng đóng gói nó.',
};
