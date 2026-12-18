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
    "Builds the dependencies, and adds the native sources, `nativeDir`, to Rollup's watch.":
        'Build các dependency, và thêm mã nguồn native, `nativeDir`, vào danh sách theo dõi của Rollup.',
    'Links the wasm, and emits `crossbind.js`, `crossbind.wasm` and `crossbind.data.txt` as assets of the bundle.':
        'Link wasm, và xuất `crossbind.js`, `crossbind.wasm` và `crossbind.data.txt` thành asset của bundle.',
    'Plain Rollup has no base path, so the bundle loads them from the site root. It has no dev server either: `rollup -c -w` builds the wasm again when a native file changes, and nothing reloads a page.':
        'Rollup thuần không có base path, nên bundle tải chúng từ gốc của trang web. Nó cũng không có dev server: `rollup -c -w` build lại wasm khi một file native thay đổi, và không có gì tải lại trang.',
    "As an app's page": 'Làm trang của một ứng dụng',
    "For an [app](/guide/apps/), `crossbind build` runs `rollup -c` or `rolldown -c`. Include a Rolldown config file to select Rolldown. If both configs exist, set `page: 'rolldown'` or `page: 'rollup'`. See [Page tool](/reference/cli/app/#tool) for the commands each tool runs.":
        "Với [ứng dụng](/guide/apps/), `crossbind build` chạy `rollup -c` hoặc `rolldown -c`. Thêm file cấu hình Rolldown để chọn Rolldown. Nếu có cả hai cấu hình, đặt `page: 'rolldown'` hoặc `page: 'rollup'`. Xem [Công cụ của trang](/reference/cli/app/#tool) để biết lệnh mà mỗi công cụ chạy.",
    '`crossbind app dev` serves the page and runs the build command again when a file changes. If the build fails, the app keeps showing the last working page.':
        '`crossbind app dev` phục vụ trang và chạy lại lệnh build khi một file thay đổi. Nếu build thất bại, ứng dụng vẫn hiển thị trang hoạt động gần nhất.',
    "The app receives the entire `output.dir` folder or the folder containing `output.file`. Files left over from earlier builds go into the app too. Use a clean folder for the page and keep the app outside it with `outDir: 'release'`.":
        "Ứng dụng nhận toàn bộ thư mục `output.dir` hoặc thư mục chứa `output.file`. File còn sót từ các lần build trước cũng đi vào ứng dụng. Dùng một thư mục sạch cho trang và giữ ứng dụng bên ngoài nó bằng `outDir: 'release'`.",
    Threads: 'Thread',
    "A library built with `threading: 'mt'` needs the isolation headers wherever it runs, and Rollup only writes the bundle: the app that uses it sends them ([Threads and workers](/guide/threads/#coop-coep)).":
        "Một thư viện được build với `threading: 'mt'` cần header cô lập ở bất cứ nơi nào nó chạy, và Rollup chỉ ghi bundle: ứng dụng dùng thư viện đó sẽ gửi các header này ([Thread và worker](/guide/threads/#coop-coep)).",
    'Check it': 'Kiểm tra',
    '`npx rollup -c` runs without errors, and `dist/` holds your bundle, `crossbind.js` and `crossbind.wasm`.':
        '`npx rollup -c` chạy không có lỗi, và `dist/` chứa bundle của bạn, `crossbind.js` và `crossbind.wasm`.',
    'With `-w`, editing a `.cpp` file builds again.': 'Với `-w`, sửa một file `.cpp` sẽ build lại.',
    'A project that uses the library calls it: `await initNative()`, then the function.':
        'Một dự án dùng thư viện gọi được nó: `await initNative()`, rồi đến hàm.',
    Pitfalls: 'Những lỗi thường gặp',
    '**Native sources elsewhere.** The watch takes `nativeDir`, `src/native` unless set: sources moved elsewhere need it set, or their edits build nothing.':
        '**Mã nguồn native ở nơi khác.** Chế độ theo dõi dùng `nativeDir`, mặc định là `src/native`: mã nguồn được chuyển đi nơi khác cần đặt giá trị này, nếu không việc sửa chúng sẽ không build gì.',
    '**An IIFE or UMD library for Node.** The loader expects standard modules: use `esm` or `cjs`.':
        '**Thư viện IIFE hoặc UMD cho Node.** Loader cần module chuẩn: hãy dùng `esm` hoặc `cjs`.',
    '**The glue bundled into the library.** The plugin leaves `/crossbind.js` out, so the project that uses the library loads the built one: do not bundle it.':
        '**Glue code bị đóng gói vào thư viện.** Plugin để `/crossbind.js` ở ngoài, để dự án dùng thư viện tải bản đã build: đừng đóng gói nó.',
};
