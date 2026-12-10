// The reference's "Bundler plugins" page (src/reference/pages/extension-options/tools.js) in Vietnamese, keyed by its English.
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
    '[Vite](/guide/vite/)': '[Vite](/guide/vite/)',
    'Browser, apps': 'Trình duyệt, ứng dụng',
    '[Webpack](/guide/webpack-rspack/)': '[Webpack](/guide/webpack-rspack/)',
    '[Rspack](/guide/webpack-rspack/)': '[Rspack](/guide/webpack-rspack/)',
    '[Rsbuild](/guide/rsbuild/)': '[Rsbuild](/guide/rsbuild/)',
    '[Rollup and Rolldown](/guide/rollup/)': '[Rollup và Rolldown](/guide/rollup/)',
    '[esbuild and Bun](/guide/esbuild-bun/)': '[esbuild và Bun](/guide/esbuild-bun/)',
    'Browser, apps through `app({ build })`': 'Trình duyệt, ứng dụng qua `app({ build })`',
    '[Metro](/guide/metro/)': '[Metro](/guide/metro/)',
    'around the config: `crossbind(getDefaultConfig(__dirname))`':
        'bao quanh cấu hình: `crossbind(getDefaultConfig(__dirname))`',
    "[React Native](/guide/react-native/), and Expo's web build":
        '[React Native](/guide/react-native/), và bản build web của Expo',
    '[Next.js](/guide/nextjs/)': '[Next.js](/guide/nextjs/)',
    'around the config: `crossbind(nextConfig)`': 'bao quanh cấu hình: `crossbind(nextConfig)`',
    'Browser under Turbopack or webpack, apps from its static export':
        'Trình duyệt dưới Turbopack hoặc webpack, ứng dụng từ bản export tĩnh của nó',
    "The tool's first use of `crossbind()` decides which integration answers it: crossbind brings those of Vite, Rollup, Webpack, Rsbuild, esbuild, Metro and Next.js, and [another tool](#own-plugin) joins through an extension. Each reads the project's `crossbind.config.js`, or `crossbind.config.mjs`, from the folder the tool runs in, and each tool's page in the guide sets it up. A page is built for the [browser](/guide/browser/), and for an [app](/guide/apps/) as `crossbind app` runs the tool ([The tool](/reference/cli/app/#tool)). A page with no bundler builds with the CLI instead: see [No bundler](/guide/browser/#no-bundler).":
        'Lần dùng `crossbind()` đầu tiên của công cụ quyết định integration nào trả lời nó: crossbind mang theo integration của Vite, Rollup, Webpack, Rsbuild, esbuild, Metro và Next.js, và [một công cụ khác](#own-plugin) tham gia qua một extension. Mỗi integration đọc `crossbind.config.js`, hoặc `crossbind.config.mjs`, của dự án từ thư mục mà công cụ chạy trong đó, và trang của từng công cụ trong hướng dẫn thiết lập nó. Một trang được build cho [trình duyệt](/guide/browser/), và cho một [ứng dụng](/guide/apps/) khi `crossbind app` chạy công cụ ([Công cụ](/reference/cli/app/#tool)). Một trang không có bundler thì build bằng CLI: xem [Không dùng bundler](/guide/browser/#no-bundler).',
    'Another bundler': 'Bundler khác',
    "A tool crossbind does not know joins through an extension that gives an `integration`: its `claims` says which first use of `crossbind()` is its tool's, and its `plugin(api)` makes the tool's plugin from the api crossbind hands it. A tool with no plugin list takes `crossbind(config)` around its config instead, through `wraps` and `wrap`. [Integrations](/reference/extension-api/languages/#integrations) in the extensions reference has the contract, and `extensions/rollup` in the repository is the smallest one to copy; list yours in `crossbind.config.js`'s `extensions`.":
        'Một công cụ mà crossbind không biết sẽ tham gia qua một extension cung cấp `integration`: `claims` của nó cho biết lần dùng `crossbind()` đầu tiên nào thuộc về công cụ của nó, và `plugin(api)` của nó tạo plugin cho công cụ từ api mà crossbind trao cho. Một công cụ không có danh sách plugin thì nhận `crossbind(config)` bao quanh cấu hình của nó, qua `wraps` và `wrap`. [Tích hợp](/reference/extension-api/languages/#integrations) trong tài liệu tham khảo extension có hợp đồng, và `extensions/rollup` trong repository là extension nhỏ nhất để sao chép; hãy khai báo extension của bạn trong `extensions` của `crossbind.config.js`.',
    Browser: 'Trình duyệt',
};
