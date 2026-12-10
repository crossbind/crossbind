// The guide's "Next.js" page (src/guide/pages/nextjs.js) in Vietnamese, keyed by its English.
export default {
    'Next.js': 'Next.js',
    'Add crossbind to a Next.js app: crossbind(nextConfig) around its config, under Turbopack or webpack, with the C++ called from a client component.':
        'Thêm crossbind vào ứng dụng Next.js: crossbind(nextConfig) bao quanh cấu hình, dưới Turbopack hoặc webpack, với code C++ được gọi từ một client component.',
    'Next.js has no plugin list, so `crossbind()` wraps its config, from Next 16, under Turbopack, its default, or webpack (`--webpack`). The C++ runs in the browser, so a client component calls it.':
        'Next.js không có danh sách plugin, nên `crossbind()` bao quanh cấu hình của nó, từ Next 16, dưới Turbopack, mặc định của Next, hoặc webpack (`--webpack`). Code C++ chạy trong trình duyệt, nên một client component gọi nó.',
    'Set up': 'Thiết lập',
    'A CommonJS config takes it the same way, `module.exports = crossbind(nextConfig)`, and a config that is a function stays one: `crossbind((phase) => ({ ... }))`. The App Router and the Pages Router take it alike.':
        'Một cấu hình CommonJS nhận nó theo cùng cách, `module.exports = crossbind(nextConfig)`, và một cấu hình là hàm vẫn là hàm: `crossbind((phase) => ({ ... }))`. App Router và Pages Router đều nhận nó như nhau.',
    'Call the C++ from a client component, `initNative()` in an effect:':
        'Gọi code C++ từ một client component, `initNative()` trong một effect:',
    'What the wrapper adds': 'Những gì wrapper thêm vào',
    '`next build` puts `crossbind.js` and `crossbind.wasm` under `/_next/static/crossbind/`, which `next start` serves.':
        '`next build` đặt `crossbind.js` và `crossbind.wasm` dưới `/_next/static/crossbind/`, nơi `next start` phục vụ.',
    '`next dev` serves the debug glue under `/_crossbind/`, linked again after a C++ change as the page asks for it: reload the page.':
        '`next dev` phục vụ glue code debug dưới `/_crossbind/`, được link lại sau một thay đổi C++ khi trang yêu cầu nó: hãy tải lại trang.',
    "A multithreaded page, with `target.runtime: 'mt'`, gets the isolation headers on every route, from `next dev` and `next start`. A static export (`output: 'export'`) has no server, so its host sends them: [Threads and workers](/guide/threads/#coop-coep).":
        "Một trang đa luồng, với `target.runtime: 'mt'`, nhận header cô lập trên mọi route, từ `next dev` và `next start`. Một static export (`output: 'export'`) không có máy chủ, nên hosting của nó gửi các header đó: [Thread và worker](/guide/threads/#coop-coep).",
    "Beside your own keys, the wrapper adds Turbopack's `rules` and `resolveAlias`, the `webpack` hook, under `next dev` a `rewrites` entry for `/_crossbind/:file`, the isolation `headers` for an `mt` build, and `compiler.runAfterProductionCompile`, which runs after yours.":
        'Ngoài các khóa của bạn, wrapper thêm `rules` và `resolveAlias` của Turbopack, hook `webpack`, với `next dev` thêm một mục `rewrites` cho `/_crossbind/:file`, `headers` cô lập cho bản build `mt`, và `compiler.runAfterProductionCompile`, chạy sau hàm của bạn.',
    'C++ on the server, and apps': 'C++ trên máy chủ, và ứng dụng',
    "The wrapper builds the browser's wasm. A route handler or a server component that needs C++ on the server uses a Node build: see [Node.js](/guide/node/). `crossbind app build` makes a desktop or mobile app of the site's static export, its C++ running natively in the app: see [Apps](/guide/apps/), and [The tool](/reference/cli/app/#tool) for how it runs Next.":
        'Wrapper build wasm cho trình duyệt. Một route handler hoặc server component cần C++ trên máy chủ sẽ dùng một bản build Node: xem [Node.js](/guide/node/). `crossbind app build` tạo một ứng dụng desktop hoặc di động từ static export của trang web, code C++ của nó chạy native trong ứng dụng: xem [Ứng dụng](/guide/apps/), và [Công cụ](/reference/cli/app/#tool) để biết cách nó chạy Next.',
    'Check it': 'Kiểm tra',
    '`npx next dev`: the C++ call returns, and the glue answers 200 at `/_crossbind/crossbind.js`.':
        '`npx next dev`: lời gọi C++ trả về kết quả, và glue code trả lời 200 tại `/_crossbind/crossbind.js`.',
    '`npx next build`: `.next/static/crossbind/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx next build`: `.next/static/crossbind/` chứa `crossbind.js` và `crossbind.wasm`.',
    '`npx next start`: the same page works.': '`npx next start`: cùng trang đó hoạt động.',
    'Both again with `--webpack`, if the project builds with webpack.':
        'Chạy lại cả hai với `--webpack`, nếu dự án build bằng webpack.',
    Pitfalls: 'Những lỗi thường gặp',
    '**A server component calling C++.** Call it from a client component, `initNative()` in an effect.':
        '**Server component gọi C++.** Hãy gọi nó từ một client component, `initNative()` trong một effect.',
    "**A new import under Turbopack.** Turbopack takes `cargo:` imports and dependencies' headers as the config loads: after adding one, restart `next dev`.":
        '**Import mới dưới Turbopack.** Turbopack nhận các import `cargo:` và file header của dependency khi cấu hình được nạp: sau khi thêm một import, hãy khởi động lại `next dev`.',
    '**Another host name.** Next refuses its `/_next/*` files to a dev server opened by a host name other than its own, as `127.0.0.1` for one on `localhost`: open the host it prints, or set `allowedDevOrigins`.':
        '**Tên host khác.** Next từ chối phục vụ các file `/_next/*` cho một dev server được mở bằng tên host khác với tên của nó, như `127.0.0.1` cho một server trên `localhost`: hãy mở host mà nó in ra, hoặc đặt `allowedDevOrigins`.',
    '**Next 15 or older.** `crossbind(nextConfig)` needs Next 16: its build hook and its dev output folder.':
        '**Next 15 trở xuống.** `crossbind(nextConfig)` cần Next 16: hook build và thư mục đầu ra dev của nó.',
};
