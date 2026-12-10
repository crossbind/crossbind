// The guide's "esbuild and Bun" page (src/guide/pages/esbuild-bun.js) in Vietnamese, keyed by its English.
export default {
    'esbuild and Bun': 'esbuild và Bun',
    "Add crossbind to a build script of esbuild's JS API or of Bun.build: crossbind() in the plugins, and the glue written beside the output.":
        'Thêm crossbind vào một script build dùng JS API của esbuild hoặc Bun.build: crossbind() trong danh sách plugin, và glue code được ghi cạnh đầu ra.',
    "esbuild's JS API and `Bun.build` take `crossbind()` in their plugins. Header and `.rs` imports become modules, a `cargo:` import or a dependency's header resolves to its file, and each build writes `crossbind.js` and `crossbind.wasm` beside its output.":
        'JS API của esbuild và `Bun.build` nhận `crossbind()` trong danh sách plugin của chúng. Các import file header và `.rs` trở thành module, một import `cargo:` hoặc file header của một dependency được resolve về file của nó, và mỗi bản build ghi `crossbind.js` và `crossbind.wasm` cạnh đầu ra của nó.',
    'Set up': 'Thiết lập',
    'esbuild 0.17 or later takes it through its JS API (`esbuild.build`, `esbuild.context`), with `bundle: true`; its command line alone takes no plugins:':
        'esbuild 0.17 trở lên nhận nó qua JS API (`esbuild.build`, `esbuild.context`), với `bundle: true`; riêng dòng lệnh của esbuild không nhận plugin nào:',
    'Bun 1.2.22 or later, through `Bun.build`:': 'Bun 1.2.22 trở lên, qua `Bun.build`:',
    "The page loads the glue from the build's `publicPath`, or from the site root: set `publicPath` when `outdir` is served from a subfolder. The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Trang tải glue code từ `publicPath` của bản build, hoặc từ gốc của trang web: hãy đặt `publicPath` khi `outdir` được phục vụ từ một thư mục con. Phần còn lại của dự án giống nhau với mọi bundler: [Trình duyệt](/guide/browser/#setup).',
    "As an app's page": 'Làm trang của một ứng dụng',
    "No config file shows crossbind which script builds the page, so `crossbind.config.js` names it, as `app({ build: ['node', 'build.mjs'] })` or `['bun', 'build.bun.mjs']` ([Apps](/guide/apps/)). The script runs with the app's platform in `CROSSBIND_APP_PLATFORM`, and `crossbind()` builds the app's host and puts the page into the app once the build has written it, beside the build's `outdir`. `crossbind app dev` runs the script anew at each edit and serves the page itself: [The tool](/reference/cli/app/#tool).":
        "Không có file cấu hình nào cho crossbind biết script nào build trang, nên `crossbind.config.js` nêu tên nó, như `app({ build: ['node', 'build.mjs'] })` hoặc `['bun', 'build.bun.mjs']` ([Ứng dụng](/guide/apps/)). Script chạy với nền tảng của ứng dụng trong `CROSSBIND_APP_PLATFORM`, và `crossbind()` build host của ứng dụng và đưa trang vào ứng dụng sau khi bản build đã ghi nó, cạnh `outdir` của bản build. `crossbind app dev` chạy lại script ở mỗi lần sửa và tự phục vụ trang: [Công cụ](/reference/cli/app/#tool).",
    Threads: 'Thread',
    "esbuild's `serve` sends no headers of yours, so a multithreaded page needs another server in development, any static server that sends the two, as `serve` with a `serve.json`, and the host's headers in production: [Threads and workers](/guide/threads/#coop-coep).":
        '`serve` của esbuild không gửi header nào của bạn, nên một trang đa luồng cần một máy chủ khác khi phát triển, bất kỳ máy chủ tĩnh nào gửi được hai header đó, như `serve` với một `serve.json`, và header của hosting khi chạy production: [Thread và worker](/guide/threads/#coop-coep).',
    'Check it': 'Kiểm tra',
    'The build exits 0, and `dist/` holds the bundle, `crossbind.js` and `crossbind.wasm`.':
        'Bản build thoát với mã 0, và `dist/` chứa bundle, `crossbind.js` và `crossbind.wasm`.',
    "Served with the page's `index.html`, the C++ call returns.":
        'Khi được phục vụ cùng `index.html` của trang, lời gọi C++ trả về kết quả.',
    Pitfalls: 'Những lỗi thường gặp',
    '**No bundling.** With `bundle: false`, esbuild leaves the header import as it is, and the browser cannot load a header.':
        '**Không đóng gói.** Với `bundle: false`, esbuild giữ nguyên import file header, và trình duyệt không thể tải một file header.',
    '**Bun before 1.2.22.** The plugin links in `onEnd`, which Bun added in 1.2.22: an older Bun stops the build.':
        '**Bun trước 1.2.22.** Plugin link trong `onEnd`, thứ Bun thêm vào ở 1.2.22: một bản Bun cũ hơn sẽ dừng bản build.',
    '**Watch mode.** `context.watch()` builds again and relinks after a C++ edit; reload the page for the new wasm.':
        '**Chế độ watch.** `context.watch()` build lại và link lại sau khi sửa C++; hãy tải lại trang để nhận wasm mới.',
};
