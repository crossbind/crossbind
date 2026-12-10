// The guide's "Quick start" page (src/guide/pages/quick-start.js) in Vietnamese, keyed by its English.
export default {
    'Quick start': 'Bắt đầu nhanh',
    'Prerequisites, a new project or an existing one, and your first call into C++.':
        'Yêu cầu, một dự án mới hoặc có sẵn, và lời gọi đầu tiên vào C++.',
    "Scaffold a new project, or add crossbind to an app you already have. Either way you end up with `crossbind()` in your bundler's config, a `crossbind.config.js` and a header you import from JavaScript.":
        'Tạo khung một dự án mới, hoặc thêm crossbind vào ứng dụng bạn đã có. Dù theo cách nào, cuối cùng bạn cũng có `crossbind()` trong cấu hình của bundler, một file `crossbind.config.js` và một file header mà bạn import từ JavaScript.',
    'Rather try it first?': 'Muốn thử trước?',
    'The [tutorial](/tutorial/) runs in your browser with nothing to install: short steps from a first function to Rust and packages.':
        '[Hướng dẫn tương tác](/tutorial/) chạy trong trình duyệt của bạn, không cần cài gì: các bước ngắn từ hàm đầu tiên đến Rust và package.',
    Prerequisites: 'Yêu cầu',
    'The toolchains come as Docker images, so you need little on your machine:':
        'Các toolchain có sẵn dưới dạng image Docker, nên bạn cần ít thứ trên máy:',
    '**Docker**, for the WebAssembly, WASI and Android toolchains. The first build pulls the images. Without Docker, [Remote builds](/guide/remote-builds/) run them on another machine.':
        '**Docker**, cho các toolchain WebAssembly, WASI và Android. Lần build đầu tiên sẽ kéo các image về. Không có Docker, [Build từ xa](/guide/remote-builds/) chạy chúng trên một máy khác.',
    '**Node.js 24.20+**.': '**Node.js 24.20+**.',
    '**CMake 3.28+**, for mobile only.': '**CMake 3.28+**, chỉ cho di động.',
    '**Xcode** and **CocoaPods**, for iOS only, on a Mac. Xcode must find Node.js; see [React Native](/guide/react-native/#ios).':
        '**Xcode** và **CocoaPods**, chỉ cho iOS, trên máy Mac. Xcode phải tìm thấy Node.js; xem [React Native](/guide/react-native/#ios).',
    '**A Rust toolchain** (`cargo` and the platform targets), only for Rust on iOS or macOS, or with `RUNNER=LOCAL`. Other builds run cargo in the image. See [Rust](/guide/rust/).':
        '**Toolchain Rust** (`cargo` và các target của nền tảng), chỉ cho Rust trên iOS hoặc macOS, hoặc với `RUNNER=LOCAL`. Các bản build khác chạy cargo trong image. Xem [Rust](/guide/rust/).',
    '**wasmtime**, only to run WASI output and the prebuilt `-standalone-wasi` tools.':
        '**wasmtime**, chỉ để chạy đầu ra WASI và các công cụ build sẵn `-standalone-wasi`.',
    'Set it up with a coding agent': 'Thiết lập bằng một AI agent lập trình',
    'Using a coding agent such as Claude Code, Codex, Cursor or Copilot? Paste this line into it. The agent installs the crossbind skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'Bạn đang dùng một AI agent lập trình như Claude Code, Codex, Cursor hay Copilot? Hãy dán dòng này vào đó. Agent sẽ cài skill crossbind, thêm crossbind vào dự án và kiểm tra một lời gọi từ JavaScript, theo [hướng dẫn này](/agent/prompt.md).',
    'Prefer to do it yourself? Keep going.': 'Muốn tự làm? Hãy đọc tiếp.',
    'A new project': 'Một dự án mới',
    'The scaffolder sets up the bundler with `crossbind()` and a starter `crossbind.config.js`. Answer the prompts; if unsure, pick Web, React and Vite. For a desktop or mobile app, pick Desktop and App, then follow [Apps](/guide/apps/).':
        'Trình tạo khung thiết lập bundler với `crossbind()` và một file `crossbind.config.js` khởi đầu. Trả lời các câu hỏi; nếu không chắc, hãy chọn Web, React và Vite. Với ứng dụng desktop hoặc di động, chọn Desktop và App, rồi làm theo [Ứng dụng](/guide/apps/).',
    'Arguments answer the prompts in order, for CI and scripts:':
        'Các đối số trả lời các câu hỏi theo thứ tự, cho CI và script:',
    'Then install, start the dev server, and skip to [your first call](#first-call).':
        'Sau đó cài đặt, khởi động dev server và chuyển đến [lời gọi đầu tiên](#first-call).',
    'An existing project': 'Một dự án có sẵn',
    "Install crossbind and add `crossbind()` to your bundler's plugins. Vite is shown here; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun and Next.js are on [Bundler plugins](/reference/extension-options/tools/), Metro on [React Native](/guide/react-native/#metro).":
        'Cài crossbind và thêm `crossbind()` vào danh sách plugin của bundler. Ở đây minh họa bằng Vite; Webpack, Rspack, Rsbuild, Rollup, esbuild, Bun và Next.js có trong [Plugin bundler](/reference/extension-options/tools/), Metro có trong [React Native](/guide/react-native/#metro).',
    'Versions on this page': 'Các phiên bản trên trang này',
    'Install commands here follow the npm `{tag}` tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Các lệnh cài đặt ở đây theo tag npm `{tag}`. Khi trang này được build, điều đó có nghĩa là `{brand}@{release}` ([nhật ký thay đổi]({changelog})) và `create-crossbind@{creator}`. Để thiết lập đúng các phiên bản này về sau, hãy ghim chúng:',
    '`crossbind()` reads `crossbind.config.js` from your project root. The minimal one sets `paths.config`, which every other path resolves from:':
        '`crossbind()` đọc `crossbind.config.js` từ thư mục gốc của dự án. File tối giản đặt `paths.config`, nơi mọi đường dẫn khác được resolve từ đó:',
    'Everything else it takes: [Configuration](/reference/config/crossbind-config/).':
        'Mọi thứ khác mà nó nhận: [Cấu hình](/reference/config/crossbind-config/).',
    'Your first call': 'Lời gọi đầu tiên',
    'C++ lives in `src/native`. Declare the class in a header: the binder reads only headers.':
        'Code C++ nằm trong `src/native`. Khai báo class trong một file header: trình tạo binding chỉ đọc file header.',
    'Import the header from your app and call it. The header module exports `initNative()`; one call starts every native module you imported. In a browser the module runs in a Web Worker by default, so each call returns a promise.':
        'Import file header từ ứng dụng của bạn và gọi nó. Module của file header export `initNative()`; một lời gọi khởi động mọi module native bạn đã import. Trong trình duyệt, theo mặc định module chạy trong một Web Worker, nên mỗi lời gọi trả về một promise.',
    'First build': 'Lần build đầu tiên',
    'The first `npm run dev` compiles in Docker and takes a while. Later builds reuse the cache, and editing the header reloads the page.':
        'Lần `npm run dev` đầu tiên biên dịch trong Docker và mất một lúc. Các lần build sau dùng lại cache, và sửa file header sẽ tải lại trang.',
    'Build for production': 'Build cho production',
    "Your bundler's build compiles a release build through `crossbind()`.":
        'Lệnh build của bundler biên dịch một bản build release qua `crossbind()`.',
    'Building for another platform? Each one has its own page: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Apps](/guide/apps/), [React Native](/guide/react-native/) and [Executables](/guide/executables/).':
        'Build cho nền tảng khác? Mỗi nền tảng có trang riêng: [Node.js](/guide/node/), [Edge](/guide/edge/), [Electron](/guide/electron/), [Ứng dụng](/guide/apps/), [React Native](/guide/react-native/) và [File thực thi](/guide/executables/).',
    'Where to next': 'Tiếp theo',
    '[C++](/guide/cpp/): what binds, and the C++ and JavaScript types.':
        '[C++](/guide/cpp/): những gì có binding, và các kiểu C++ và JavaScript.',
    '[Prebuilt libraries](/guide/prebuilt-libraries/): use a prebuilt library instead of compiling one.':
        '[Thư viện build sẵn](/guide/prebuilt-libraries/): dùng một thư viện build sẵn thay vì tự biên dịch.',
    '[Files](/guide/files/): where files live in the browser, in Node.js and on the edge.':
        '[File](/guide/files/): nơi file nằm trong trình duyệt, trong Node.js và trên edge.',
    '[Troubleshooting](/guide/troubleshooting/): when the first build fails.':
        '[Khắc phục sự cố](/guide/troubleshooting/): khi lần build đầu tiên thất bại.',
    'Install commands here follow the default npm tag. When this page was built, that meant `{brand}@{release}` ([changelog]({changelog})) and `create-crossbind@{creator}`. To set up the same versions later, pin them:':
        'Các lệnh cài đặt ở đây theo tag npm mặc định. Khi trang này được build, điều đó có nghĩa là `{brand}@{release}` ([nhật ký thay đổi]({changelog})) và `create-crossbind@{creator}`. Để thiết lập đúng các phiên bản này về sau, hãy ghim chúng:',
};
