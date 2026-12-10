// The Integrations page of the guide (src/guide/pages/integrations.js) in Vietnamese, keyed by its English: its rows and what search reads.
export default {
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Các bundler, framework di động và desktop, runtime và registry package mà crossbind làm việc cùng, mỗi mục mở ra phần thiết lập của nó.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Các công cụ crossbind làm việc cùng, từ bundler trong dự án của bạn đến registry mà code native của bạn được lấy về.',
    Bundlers: 'Bundler',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Lưu một file native sẽ build lại wasm và tải lại trang',
    Webpack: 'Webpack',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() trong danh sách plugin, thêm rule của loader và các header của dev server',
    Rspack: 'Rspack',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Cùng crossbind() đó, qua API tương thích Webpack của Rspack',
    Rsbuild: 'Rsbuild',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() trong danh sách plugin của Rsbuild, với middleware và các header của dev server',
    Rollup: 'Rollup',
    'crossbind() in a plain Rollup or Rolldown build':
        'crossbind() trong một bản build Rollup hoặc Rolldown thông thường',
    esbuild: 'esbuild',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() trong danh sách plugin của esbuild, glue code được ghi cạnh bản build',
    Bun: 'Bun',
    "The same crossbind() in Bun.build's plugins": 'Cùng crossbind() đó trong danh sách plugin của Bun.build',
    'Next.js': 'Next.js',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) bao quanh cấu hình, dưới Turbopack hoặc webpack',
    Metro: 'Metro',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Biến các import file header, `.i` và `.rs` thành module trong lúc Metro đóng gói',
    'No bundler': 'Không dùng bundler',
    'The CLI builds a loader and its wasm for a classic script tag':
        'CLI build một loader cùng wasm của nó cho thẻ script cổ điển',
    'Mobile and desktop': 'Di động và desktop',
    'React Native': 'React Native',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'C++ của bạn chạy dưới dạng code native trên iOS và Android, được gọi qua JSI',
    Expo: 'Expo',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Cùng các package đó và một config plugin, trong một development build, vì Expo Go không tải được C++',
    Electron: 'Electron',
    'The main process loads your C++ as a Node-API addon': 'Main process tải C++ của bạn dưới dạng addon Node-API',
    Runtimes: 'Runtime',
    'Node.js': 'Node.js',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, hoặc addon Node-API để dùng bộ nhớ native và truy cập hệ thống',
    'Cloudflare Workers': 'Cloudflare Workers',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker import loader cùng wasm của nó, và Wrangler đóng gói cả hai',
    wasmtime: 'wasmtime',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Chạy C và C++ được build thành WASI command, và phục vụ một component WASI HTTP',
    Spin: 'Spin',
    'Serves the same WASI HTTP component with `spin up`': 'Phục vụ cùng component WASI HTTP đó bằng `spin up`',
    wasmCloud: 'wasmCloud',
    'Serves the same WASI HTTP component with `wash dev`': 'Phục vụ cùng component WASI HTTP đó bằng `wash dev`',
    'Package registries': 'Registry package',
    npm: 'npm',
    'Prebuilt libraries: {count} C and C++ libraries, built from pinned upstream sources':
        'Thư viện build sẵn: {count} thư viện C và C++, build từ mã nguồn gốc đã ghim phiên bản',
    'crates.io': 'crates.io',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crate được khai báo trong `cargo({ … })` và import bằng `cargo:`',
    ConanCenter: 'ConanCenter',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Package được khai báo trong `conan({ … })`, build từ mã nguồn cho từng target',
    'Coding agents': 'Coding agent',
    'crossbind skill': 'Skill crossbind',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Dạy coding agent kiểm tra mức độ phù hợp, chọn tích hợp và kiểm tra bản build',
    'A bundler with no plugin here can still drive the build: [Another bundler](/reference/extension-options/tools/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Bundler chưa có plugin ở đây vẫn có thể điều khiển bản build: [Bundler khác](/reference/extension-options/tools/#own-plugin) liệt kê các hàm mà một plugin gọi. Với mọi trường hợp khác, hãy hỏi trên [Discussions](https://github.com/crossbind/crossbind/discussions).',
    Integrations: 'Tích hợp',
};
