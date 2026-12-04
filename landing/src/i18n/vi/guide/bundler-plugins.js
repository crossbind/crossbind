// The guide's "Bundler plugins" page (src/guide/pages/bundler-plugins.js) in Vietnamese, keyed by its English.
export default {
    'Bundler plugins': 'Plugin bundler',
    "One plugin for every tool, crossbind(): in the plugin lists of Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild and Bun, around Metro's and Next.js's configs, and how another tool joins.":
        'Một plugin cho mọi công cụ, crossbind(): trong danh sách plugin của Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild và Bun, bao quanh cấu hình của Metro và Next.js, và cách một công cụ khác tham gia.',
    "One plugin serves every tool: `crossbind()`. It turns each header and `.rs` file you import into a JavaScript module. For the web it also compiles the wasm while you develop and emits it with your bundle; in a React Native app, the app's Xcode and Gradle builds compile the native code.":
        'Một plugin phục vụ mọi công cụ: `crossbind()`. Nó biến mỗi file header và file `.rs` bạn import thành một module JavaScript. Với web, nó còn biên dịch wasm trong lúc bạn phát triển và xuất nó cùng bundle; trong một ứng dụng React Native, các bản build Xcode và Gradle của ứng dụng biên dịch code native.',
    'What each tool takes': 'Mỗi công cụ nhận gì',
    Tool: 'Công cụ',
    'Where `crossbind()` goes': 'Nơi đặt `crossbind()`',
    'Builds for': 'Build cho',
    '[Vite](#vite)': '[Vite](#vite)',
    '[Browser](/guide/browser/) and [Apps](/guide/apps/)': '[Trình duyệt](/guide/browser/) và [Ứng dụng](/guide/apps/)',
    '[Webpack](#webpack)': '[Webpack](#webpack)',
    Browser: 'Trình duyệt',
    '[Rspack](#rspack)': '[Rspack](#rspack)',
    '[Rsbuild](#rsbuild)': '[Rsbuild](#rsbuild)',
    '[Rollup](#rollup) and Rolldown': '[Rollup](#rollup) và Rolldown',
    '[esbuild](#esbuild) and Bun': '[esbuild](#esbuild) và Bun',
    '[Metro](#metro)': '[Metro](#metro)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'bao quanh cấu hình: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), và bản build web của Expo',
    '[Next.js](#nextjs)': '[Next.js](#nextjs)',
    'around the config: `crossbind(nextConfig)`': 'bao quanh cấu hình: `crossbind(nextConfig)`',
    'Browser, under Turbopack or webpack': 'Trình duyệt, dưới Turbopack hoặc webpack',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in. A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Lần dùng `crossbind()` đầu tiên của công cụ quyết định integration nào trả lời nó: crossbind mang theo integration của Vite, Rollup, Webpack, Rsbuild, esbuild, Metro và Next.js, và [một công cụ khác](#own-plugin) tham gia qua một extension. Mỗi integration đọc `crossbind.config.js`, hoặc `crossbind.config.mjs`, của dự án từ thư mục mà công cụ chạy trong đó. Một trang không có bundler thì build bằng CLI: xem [Không dùng bundler](/guide/browser/#no-bundler).',
    Vite: 'Vite',
    "It sits next to your framework's plugin; React, Vue and Svelte need nothing more.":
        'Nó nằm cạnh plugin của framework; React, Vue và Svelte không cần gì thêm.',
    Webpack: 'Webpack',
    "As the compiler applies it, `crossbind()` adds the rule that makes headers and `.rs` files modules, and the dev server's COOP/COEP headers and the middleware that serves the compiled module. A `devServer` block of your own stays as it is: crossbind's headers join its `headers`, and its middleware goes in front of your `setupMiddlewares`.":
        'Khi trình biên dịch áp dụng nó, `crossbind()` thêm rule biến file header và file `.rs` thành module, cùng các header COOP/COEP của dev server và middleware phục vụ module đã biên dịch. Khối `devServer` của riêng bạn được giữ nguyên: các header của crossbind được thêm vào `headers` của nó, và middleware của crossbind đứng trước `setupMiddlewares` của bạn.',
    Rspack: 'Rspack',
    'Rspack takes the same plugin through its Webpack-compatible API.':
        'Rspack nhận cùng plugin đó qua API tương thích Webpack của nó.',
    Rsbuild: 'Rsbuild',
    "It goes in Rsbuild's own `plugins`, not in `tools.rspack`: from there it builds the page on Rsbuild's Rspack, gives the dev and preview servers COOP/COEP, and the dev server the middleware that serves the compiled module.":
        'Nó nằm trong `plugins` riêng của Rsbuild, không nằm trong `tools.rspack`: từ đó nó build trang trên Rspack của Rsbuild, trao COOP/COEP cho dev server và máy chủ xem trước, và trao cho dev server middleware phục vụ module đã biên dịch.',
    Rollup: 'Rollup',
    'For a plain Rollup or Rolldown build. Rollup has no dev server: `rollup -c -w` rebuilds the wasm when a native file changes, and nothing reloads a page.':
        'Dành cho một bản build Rollup hoặc Rolldown thuần. Rollup không có dev server: `rollup -c -w` build lại wasm khi một file native thay đổi, và không có gì tải lại trang.',
    'The bundle step writes `crossbind.js` and `crossbind.wasm` into the output directory. Plain Rollup has no base path, so the generated code loads them from the site root.':
        'Bước bundle ghi `crossbind.js` và `crossbind.wasm` vào thư mục đầu ra. Rollup thuần không có đường dẫn gốc, nên code được tạo ra tải chúng từ thư mục gốc của trang web.',
    'esbuild and Bun': 'esbuild và Bun',
    'Bun, from 1.2.22, takes the same plugin in `Bun.build`:': 'Bun, từ 1.2.22, nhận cùng plugin đó trong `Bun.build`:',
    "Each build writes `crossbind.js` and `crossbind.wasm` beside its output, and the page loads them from `publicPath`, or from the site root. esbuild's own server sends no headers, so a multithreaded page needs a server that does.":
        'Mỗi bản build ghi `crossbind.js` và `crossbind.wasm` bên cạnh đầu ra của nó, và trang tải chúng từ `publicPath`, hoặc từ thư mục gốc của trang web. Server riêng của esbuild không gửi header nào, nên một trang đa luồng cần một máy chủ có gửi.',
    Metro: 'Metro',
    'Metro has no plugin list, so `crossbind()` wraps its config, as the outermost wrapper. It is set up with the rest of a React Native app: see [React Native](/guide/react-native/#metro), and [Expo](/guide/react-native/#expo) for the web build it makes as well.':
        'Metro không có danh sách plugin, nên `crossbind()` bao quanh cấu hình của nó, ở vị trí wrapper ngoài cùng. Nó được thiết lập cùng phần còn lại của ứng dụng React Native: xem [React Native](/guide/react-native/#metro), và [Expo](/guide/react-native/#expo) cho bản build web mà nó cũng tạo ra.',
    'Next.js': 'Next.js',
    'Next.js has no plugin list either, so `crossbind()` wraps its config, from Next 16, under Turbopack or webpack.':
        'Next.js cũng không có danh sách plugin, nên `crossbind()` bao quanh cấu hình của nó, từ Next 16, dưới Turbopack hoặc webpack.',
    'The C++ runs in the browser, so call it from a client component, `initNative()` in an effect. `next build` puts the compiled module under `/_next/static/crossbind/`, `next dev` serves it as the page asks, and a multithreaded page gets COOP/COEP on every route. Under Turbopack, `next dev` finds a new `cargo:` import or package header after a restart.':
        'Code C++ chạy trong trình duyệt, nên hãy gọi nó từ một client component, với `initNative()` trong một effect. `next build` đặt module đã biên dịch dưới `/_next/static/crossbind/`, `next dev` phục vụ nó khi trang yêu cầu, và một trang đa luồng nhận COOP/COEP trên mọi route. Dưới Turbopack, `next dev` chỉ thấy một import `cargo:` hoặc file header package mới sau khi khởi động lại.',
    'Another bundler': 'Bundler khác',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Một công cụ mà crossbind không biết sẽ tham gia qua một extension cung cấp `integration`: `claims` của nó cho biết lần dùng `crossbind()` đầu tiên nào thuộc về công cụ của nó, và `plugin(api)` của nó tạo plugin cho công cụ từ api mà crossbind trao cho. Một công cụ không có danh sách plugin thì nhận `crossbind(config)` bao quanh cấu hình của nó, qua `wraps` và `wrap`. [Integrations](https://github.com/crossbind/crossbind/blob/main/docs/api/extensions.md#integrations) trong tài liệu tham khảo extension có hợp đồng, và `extensions/rollup` trong repository là extension nhỏ nhất để sao chép; hãy khai báo extension của bạn trong `extensions` của `crossbind.config.js`.',
};
