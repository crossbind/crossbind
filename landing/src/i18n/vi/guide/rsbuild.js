// The guide's "Rsbuild" page (src/guide/pages/rsbuild.js) in Vietnamese, keyed by its English.
export default {
    Rsbuild: 'Rsbuild',
    "Add crossbind to an Rsbuild project: crossbind() in Rsbuild's plugins, built on its Rspack, with the dev and preview servers' headers.":
        'Thêm crossbind vào một dự án Rsbuild: crossbind() trong danh sách plugin của Rsbuild, build trên Rspack của nó, cùng header của dev server và preview server.',
    "`crossbind()` in Rsbuild's plugins builds the page on Rsbuild's Rspack, in each web environment, and gives Rsbuild's dev and preview servers what the page needs. It takes Rsbuild 2, with any of its framework plugins.":
        '`crossbind()` trong danh sách plugin của Rsbuild build trang trên Rspack của Rsbuild, trong mỗi môi trường web, và cung cấp cho dev server và preview server của Rsbuild những gì trang cần. Nó dùng được với Rsbuild 2, cùng bất kỳ plugin framework nào của Rsbuild.',
    'Set up': 'Thiết lập',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`. Rspack without Rsbuild takes it as Webpack does: see [Webpack and Rspack](/guide/webpack-rspack/). The rest of the project is the same for every bundler: [Browser](/guide/browser/#setup).":
        'Nó nằm trong `plugins` của chính Rsbuild, không phải trong `tools.rspack`. Rspack không có Rsbuild nhận nó như Webpack: xem [Webpack và Rspack](/guide/webpack-rspack/). Phần còn lại của dự án giống nhau với mọi bundler: [Trình duyệt](/guide/browser/#setup).',
    'What crossbind() adds': 'Những gì crossbind() thêm vào',
    'Header and `.rs` imports become modules in every web environment.':
        'Các import file header và `.rs` trở thành module trong mọi môi trường web.',
    '`rsbuild build` puts `crossbind.js` and `crossbind.wasm` beside the build.':
        '`rsbuild build` đặt `crossbind.js` và `crossbind.wasm` cạnh bản build.',
    '`rsbuild dev` serves the glue, links it again and reloads the page after a C++ change, and sends the isolation headers; `rsbuild preview` sends them too. In production the host sends them: [Threads and workers](/guide/threads/#coop-coep).':
        '`rsbuild dev` phục vụ glue code, link lại nó và tải lại trang sau một thay đổi C++, và gửi header cô lập; `rsbuild preview` cũng gửi chúng. Khi chạy production, hosting gửi các header này: [Thread và worker](/guide/threads/#coop-coep).',
    'Check it': 'Kiểm tra',
    "`npx rsbuild dev`: the page's C++ call returns, with no 404 for `/crossbind.js` or `/crossbind.wasm`.":
        '`npx rsbuild dev`: lời gọi C++ của trang trả về kết quả, không có lỗi 404 cho `/crossbind.js` hay `/crossbind.wasm`.',
    '`npx rsbuild build`: `dist/` holds `crossbind.js` and `crossbind.wasm`.':
        '`npx rsbuild build`: `dist/` chứa `crossbind.js` và `crossbind.wasm`.',
    '`npx rsbuild preview`: the same page works from the build.':
        '`npx rsbuild preview`: cùng trang đó hoạt động từ bản build.',
    Pitfalls: 'Những lỗi thường gặp',
    "**The plugin among Rspack's tools.** In `tools.rspack.plugins` it builds, as Webpack's integration, but Rsbuild's servers get neither the glue's middleware nor the headers: put it in `plugins`.":
        '**Plugin nằm trong các công cụ của Rspack.** Trong `tools.rspack.plugins`, nó vẫn build, như tích hợp Webpack, nhưng các server của Rsbuild không nhận được middleware của glue code lẫn các header: hãy đặt nó trong `plugins`.',
    '**A server environment.** crossbind adds its part to web environments only: the C++ runs in the browser.':
        '**Môi trường server.** crossbind chỉ thêm phần của nó vào môi trường web: code C++ chạy trong trình duyệt.',
};
