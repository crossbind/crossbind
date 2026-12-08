// The Integrations page of the guide (src/guide/pages/integrations.js) in Vietnamese, keyed by its English: its rows and what search reads.
export default {
    Integrations: 'Tích hợp',
    'The bundlers, mobile and desktop frameworks, runtimes and package registries crossbind works with, each opening its setup.':
        'Các bundler, framework di động và desktop, runtime và registry package mà crossbind làm việc cùng, mỗi mục mở ra phần thiết lập của nó.',
    'The tools crossbind works with, from the bundler in your project to the registry your native code comes from.':
        'Các công cụ crossbind làm việc cùng, từ bundler trong dự án của bạn đến registry mà code native của bạn được lấy về.',
    Bundlers: 'Bundler',
    'Saving a native file rebuilds the wasm and reloads the page':
        'Lưu một file native sẽ build lại wasm và tải lại trang',
    "crossbind() in its plugins, which adds the loader's rule and the dev server's headers":
        'crossbind() trong danh sách plugin, thêm rule của loader và các header của dev server',
    "The same crossbind(), through Rspack's Webpack-compatible API":
        'Cùng crossbind() đó, qua API tương thích Webpack của Rspack',
    "crossbind() in Rsbuild's plugins, with its dev server's middleware and headers":
        'crossbind() trong danh sách plugin của Rsbuild, với middleware và các header của dev server',
    'crossbind() in a plain Rollup or Rolldown build':
        'crossbind() trong một bản build Rollup hoặc Rolldown thông thường',
    "crossbind() in esbuild's plugins, the glue written beside the build":
        'crossbind() trong danh sách plugin của esbuild, glue code được ghi cạnh bản build',
    "The same crossbind() in Bun.build's plugins": 'Cùng crossbind() đó trong danh sách plugin của Bun.build',
    'crossbind(nextConfig) around its config, under Turbopack or webpack':
        'crossbind(nextConfig) bao quanh cấu hình, dưới Turbopack hoặc webpack',
    'Turns header, `.i` and `.rs` imports into modules while Metro bundles':
        'Biến các import file header, `.i` và `.rs` thành module trong lúc Metro đóng gói',
    'The CLI builds a loader and its wasm for a classic script tag':
        'CLI build một loader cùng wasm của nó cho thẻ script cổ điển',
    'Mobile and desktop': 'Di động và desktop',
    'Your C++ runs as native code on iOS and Android, called over JSI':
        'C++ của bạn chạy dưới dạng code native trên iOS và Android, được gọi qua JSI',
    'The same packages and a config plugin, in a development build, as Expo Go cannot load C++':
        'Cùng các package đó và một config plugin, trong một development build, vì Expo Go không tải được C++',
    'The main process loads your C++ as a Node-API addon': 'Main process tải C++ của bạn dưới dạng addon Node-API',
    Runtimes: 'Runtime',
    'WebAssembly, or a Node-API addon for native memory and system access':
        'WebAssembly, hoặc addon Node-API để dùng bộ nhớ native và truy cập hệ thống',
    'The Worker imports the loader and its wasm, and Wrangler bundles both':
        'Worker import loader cùng wasm của nó, và Wrangler đóng gói cả hai',
    'Runs C and C++ built as a WASI command, and serves a WASI HTTP component':
        'Chạy C và C++ được build thành WASI command, và phục vụ một component WASI HTTP',
    'Serves the same WASI HTTP component with `spin up`': 'Phục vụ cùng component WASI HTTP đó bằng `spin up`',
    'Serves the same WASI HTTP component with `wash dev`': 'Phục vụ cùng component WASI HTTP đó bằng `wash dev`',
    'Package registries': 'Registry package',
    'The crossbind ports: {count} C and C++ libraries, prebuilt from pinned upstream sources':
        'Các port crossbind: {count} thư viện C và C++, build sẵn từ mã nguồn gốc đã ghim phiên bản',
    'Crates declared in `cargo({ … })` and imported with `cargo:`':
        'Crate được khai báo trong `cargo({ … })` và import bằng `cargo:`',
    'Packages declared in `conan({ … })`, built from source for each target':
        'Package được khai báo trong `conan({ … })`, build từ mã nguồn cho từng target',
    'Coding agents': 'Coding agent',
    'Teaches a coding agent to check the fit, pick the integration and verify the build':
        'Dạy coding agent kiểm tra mức độ phù hợp, chọn tích hợp và kiểm tra bản build',
    '[{name}]({href}): {summary}': '[{name}]({href}): {summary}',
    Vite: 'Vite',
    Webpack: 'Webpack',
    Rspack: 'Rspack',
    Rsbuild: 'Rsbuild',
    Rollup: 'Rollup',
    esbuild: 'esbuild',
    Bun: 'Bun',
    'Next.js': 'Next.js',
    Metro: 'Metro',
    'No bundler': 'Không dùng bundler',
    'React Native': 'React Native',
    Expo: 'Expo',
    Electron: 'Electron',
    'Node.js': 'Node.js',
    'Cloudflare Workers': 'Cloudflare Workers',
    wasmtime: 'wasmtime',
    Spin: 'Spin',
    wasmCloud: 'wasmCloud',
    npm: 'npm',
    'crates.io': 'crates.io',
    ConanCenter: 'ConanCenter',
    'crossbind skill': 'Skill crossbind',
    'A bundler with no plugin here can still drive the build: [Another bundler](/guide/bundler-plugins/#own-plugin) lists the functions a plugin calls. For anything else, ask in [Discussions](https://github.com/crossbind/crossbind/discussions).':
        'Bundler chưa có plugin ở đây vẫn có thể điều khiển bản build: [Bundler khác](/guide/bundler-plugins/#own-plugin) liệt kê các hàm mà một plugin gọi. Với mọi trường hợp khác, hãy hỏi trên [Discussions](https://github.com/crossbind/crossbind/discussions).',
};
