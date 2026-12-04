// The Libraries page (src/ports/pages.js) and the frame every library's page shares, its install tabs
// (src/ports/platforms.js) and target labels (src/ports/catalog.js), in Vietnamese, keyed by the English.
export default {
    '`wasm32`, single-threaded and multi-threaded': '`wasm32`, đơn luồng và đa luồng',
    '`arm64-v8a` devices and the `x86_64` emulator': 'Thiết bị `arm64-v8a` và trình giả lập `x86_64`',
    '`arm64` devices and simulators': 'Thiết bị và trình mô phỏng `arm64`',
    macOS: 'macOS',
    '`arm64` and `x64`, macOS 11 or later': '`arm64` và `x64`, macOS 11 trở lên',
    Linux: 'Linux',
    '`x64` and `arm64`, glibc 2.28 or later': '`x64` và `arm64`, glibc 2.28 trở lên',
    'Linux (musl)': 'Linux (musl)',
    '`x64` and `arm64`, musl 1.2.5 or later': '`x64` và `arm64`, musl 1.2.5 trở lên',
    Windows: 'Windows',
    '`x64` and `arm64`, Windows 10 or later': '`x64` và `arm64`, Windows 10 trở lên',
    '`wasm32-wasip3`, single-threaded': '`wasm32-wasip3`, đơn luồng',
    'Built for': 'Build cho',
    'Runs in browsers; Node.js and edge runtimes use the same package. Built for {builds}.':
        'Chạy trong trình duyệt; Node.js và các runtime edge dùng cùng package này. Build cho {builds}.',
    'crossbind itself comes with your bundler plugin; [Bundler plugins]({href}) has Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js.':
        'Bản thân crossbind đi kèm plugin bundler của bạn; [Plugin bundler]({href}) có Vite, Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun và Next.js.',
    'Prebuilt addon': 'Addon build sẵn',
    'The prebuilt package needs no build: npm installs the addon of the machine, and every binding is an export.':
        'Package build sẵn không cần build: npm cài addon của máy, và mỗi binding là một export.',
    'The `-wasm` package runs in Node.js too, as one file for every platform and with no native build. Start Node through crossbind, and it builds whenever the native imports change.':
        'Package `-wasm` cũng chạy trong Node.js, là một file duy nhất cho mọi nền tảng và không cần build native. Hãy khởi động Node qua crossbind, và nó sẽ build lại mỗi khi các import native thay đổi.',
    '[Node.js]({href}#wasm) has the build a deployed app starts with.':
        '[Node.js]({href}#wasm) có bản build mà một ứng dụng đã triển khai dùng để khởi động.',
    'With C++ of your own': 'Với C++ của riêng bạn',
    'Build the addon': 'Build addon',
    'Your own headers and the library build into one addon. Install the platform packages you ship; the addon and its loader, `dist/<name>.native.cjs`, land in `dist`.':
        'Các file header của riêng bạn và thư viện được build thành một addon. Hãy cài các package nền tảng mà bạn phát hành; addon và loader của nó, `dist/<name>.native.cjs`, được đặt trong `dist`.',
    "`-p host` builds this machine's platform. [Node.js]({href}#addon) has the whole flow.":
        '`-p host` build cho nền tảng của máy này. [Node.js]({href}#addon) có toàn bộ quy trình.',
    'Cloudflare Workers, and the edge runtimes that follow their model, run the `-wasm` package single-threaded, with no Worker and no OPFS. A Worker has no bundler plugin, so it reaches {name} through a header of your own in `src/native`.':
        'Cloudflare Workers, và các runtime edge theo cùng mô hình, chạy package `-wasm` ở chế độ đơn luồng, không có Worker và không có OPFS. Một Worker không có plugin bundler, nên nó dùng {name} qua một file header của riêng bạn trong `src/native`.',
    "A free Worker gets 10 ms of CPU a request, and every plan caps a Worker's size: check the library's `.wasm` against yours. [Edge]({href}#cloudflare-workers) has the rest.":
        'Một Worker miễn phí có 10 ms CPU cho mỗi request, và mọi gói đều giới hạn kích thước của Worker: hãy so file `.wasm` của thư viện với giới hạn của bạn. [Edge]({href}#cloudflare-workers) có phần còn lại.',
    'WASI 0.3': 'WASI 0.3',
    'Spin, wasmCloud and `wasmtime serve` run an HTTP component, one that exports `wasi:http/handler`: a handler of your own in `src/native`, with {name} from the `-wasi` package linked in.':
        'Spin, wasmCloud và `wasmtime serve` chạy một component HTTP, tức component export `wasi:http/handler`: một handler của riêng bạn trong `src/native`, có link {name} từ package `-wasi`.',
    'The handler gets each request with its whole body. [Edge]({href}#http) has what it does and does not do yet.':
        'Handler nhận mỗi request cùng toàn bộ body của nó. [Edge]({href}#http) có những gì nó làm được và chưa làm được.',
    "Electron's main process loads the same Node-API addon as Node.js, with no rebuild for each Electron version. Load it there and hand the window its results over IPC; the window has no Node.js.":
        'Main process của Electron tải cùng addon Node-API như Node.js, không cần build lại cho từng phiên bản Electron. Hãy tải addon ở đó và gửi kết quả cho cửa sổ qua IPC; cửa sổ không có Node.js.',
    "A packaged app keeps the addon and its data outside the asar archive, where native code can read them: `asarUnpack: ['node_modules/@crossbind/**']` in electron-builder. [Electron]({href}) has the whole setup.":
        "Một ứng dụng đã đóng gói giữ addon và dữ liệu của nó bên ngoài file lưu trữ asar, nơi code native đọc được chúng: `asarUnpack: ['node_modules/@crossbind/**']` trong electron-builder. [Electron]({href}) có toàn bộ cách thiết lập.",
    'Built for {platform} {builds}.': 'Build cho {platform} {builds}.',
    'Built for {platform} {builds}, and {other} {otherBuilds}.':
        'Build cho {platform} {builds}, và {other} {otherBuilds}.',
    'The whole flow, Expo included, is on the [React Native]({href}) page.':
        'Toàn bộ quy trình, gồm cả Expo, có trên trang [React Native]({href}).',
    "Run {name}'s own command-line tools as they are, or build a program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.":
        'Chạy nguyên các công cụ dòng lệnh của chính {name}, hoặc build một chương trình của riêng bạn: `main(int, char**)` trong `src/native`, {name} là dependency, được build thành file thực thi native hoặc WASI command.',
    'A program of your own: `main(int, char**)` in `src/native`, {name} as a dependency, built as a native executable or a WASI command.':
        'Một chương trình của riêng bạn: `main(int, char**)` trong `src/native`, {name} là dependency, được build thành file thực thi native hoặc WASI command.',
    'Prebuilt tools': 'Công cụ build sẵn',
    'One upstream command ships as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        'Một lệnh gốc được phát hành dưới dạng file thực thi npm build cho `wasm32-wasip3`. Chúng cần `wasmtime` trong `PATH` và không cần trình biên dịch, xem [File thực thi]({href}#tools).',
    '{count} upstream commands ship as npm executables built for `wasm32-wasip3`. They need `wasmtime` on `PATH` and no compiler - see [Executables]({href}#tools).':
        '{count} lệnh gốc được phát hành dưới dạng file thực thi npm build cho `wasm32-wasip3`. Chúng cần `wasmtime` trong `PATH` và không cần trình biên dịch, xem [File thực thi]({href}#tools).',
    'All {count} commands': 'Tất cả {count} lệnh',
    "`-p host` builds this machine's platform, `-p linux,linuxmusl,darwin,win32` all four; the musl executable is fully static.":
        '`-p host` build cho nền tảng của máy này, `-p linux,linuxmusl,darwin,win32` cho cả bốn; file thực thi musl được link tĩnh hoàn toàn.',
    '[The command-line tool under Examples](#{id}) is a whole program built this way.':
        '[Công cụ dòng lệnh trong phần Ví dụ](#{id}) là một chương trình hoàn chỉnh được build theo cách này.',
    'With your own build system': 'Với hệ thống build của riêng bạn',
    'Each platform package ships headers, static archives and pkg-config files under `dist/prebuilt/<platform>-<arch>-mt-release`: put its `lib/pkgconfig` on `PKG_CONFIG_PATH`, or the tree on `CMAKE_PREFIX_PATH` where upstream installs CMake configs. A C++ library, and anything that links one, needs clang with `-stdlib=libc++`. [Executables]({href}#archives) has the rules.':
        'Mỗi package nền tảng chứa file header, thư viện tĩnh và file pkg-config trong `dist/prebuilt/<platform>-<arch>-mt-release`: hãy đặt `lib/pkgconfig` của nó vào `PKG_CONFIG_PATH`, hoặc cả cây thư mục vào `CMAKE_PREFIX_PATH` khi dự án gốc cài file cấu hình CMake. Thư viện C++, và mọi thứ link với nó, cần clang với `-stdlib=libc++`. [File thực thi]({href}#archives) có các quy tắc.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file. The last is a whole C++ program, built for WASI.":
        'Mỗi ví dụ là một file header C++ nhỏ và đoạn JavaScript gọi nó, cùng những gì nó in ra khi trang web được build. Tab **Chỉ JavaScript** làm điều tương tự bằng chính các file header của {name}, không cần file C++. Ví dụ cuối cùng là một chương trình C++ hoàn chỉnh, build cho WASI.',
    "Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The **JavaScript only** tab does the same with {name}'s own headers and no C++ file.":
        'Mỗi ví dụ là một file header C++ nhỏ và đoạn JavaScript gọi nó, cùng những gì nó in ra khi trang web được build. Tab **Chỉ JavaScript** làm điều tương tự bằng chính các file header của {name}, không cần file C++.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built. The last is a whole C++ program, built for WASI.':
        'Mỗi ví dụ là một file header C++ nhỏ và đoạn JavaScript gọi nó, cùng những gì nó in ra khi trang web được build. Ví dụ cuối cùng là một chương trình C++ hoàn chỉnh, build cho WASI.',
    'Each one is a small C++ header and the JavaScript that calls it, with what it printed when the site was built.':
        'Mỗi ví dụ là một file header C++ nhỏ và đoạn JavaScript gọi nó, cùng những gì nó in ra khi trang web được build.',
    'Setup for the JavaScript only examples': 'Thiết lập cho các ví dụ chỉ dùng JavaScript',
    'Imported straight from JavaScript, the headers need this configuration today; its comments say why.':
        'Khi được import thẳng từ JavaScript, các file header hiện cần cấu hình này; các comment trong đó giải thích lý do.',
    '{summary}. Prebuilt for {targets}.': '{summary}. Build sẵn cho {targets}.',
    'no published target yet': 'chưa có target nào được phát hành',
    '{summary}.': '{summary}.',
    'Port recipe': 'Recipe của port',
    'Upstream source': 'Mã nguồn gốc',
    'Web and Node.js': 'Web và Node.js',
    'WASI library': 'Thư viện WASI',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {targets} and {last}.':
        'Thư viện C và C++ build sẵn, mỗi thư viện được biên dịch từ mã nguồn gốc đã ghim phiên bản và phát hành cho {targets} và {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source and shipped for {last}.':
        'Thư viện C và C++ build sẵn, mỗi thư viện được biên dịch từ mã nguồn gốc đã ghim phiên bản và phát hành cho {last}.',
    'Prebuilt C and C++ libraries, each compiled from its pinned upstream source.':
        'Thư viện C và C++ build sẵn, mỗi thư viện được biên dịch từ mã nguồn gốc đã ghim phiên bản.',
    '{libraries} C and C++ libraries prebuilt for the web, Node.js, iOS, Android and WASI, plus the command-line tools of {tools} of them as npm executables.':
        '{libraries} thư viện C và C++ build sẵn cho web, Node.js, iOS, Android và WASI, cùng công cụ dòng lệnh của {tools} thư viện trong số đó dưới dạng file thực thi npm.',
    '{count} of them also ship their command-line tools as npm executables that run on wasmtime; see [Executables]({href}#tools).':
        '{count} thư viện trong số đó còn phát hành công cụ dòng lệnh dưới dạng file thực thi npm chạy trên wasmtime; xem [File thực thi]({href}#tools).',
};
