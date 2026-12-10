// The reference's "crossbind build" page (src/reference/pages/cli/build.js) in Vietnamese, keyed by its English.
export default {
    'crossbind build': 'crossbind build',
    build: 'build',
    "Compiles the project's native code for each platform, architecture and runtime.":
        'Biên dịch code native của dự án cho từng nền tảng, kiến trúc và runtime.',
    "`crossbind build` compiles the project's native code. Bundler plugins and React Native run it for you.":
        '`crossbind build` biên dịch code native của dự án. Plugin của bundler và React Native chạy lệnh này cho bạn.',
    "`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32`, or `host` for this machine's desktop platform.":
        '`wasm`, `wasi`, `android`, `ios`, `darwin`, `linux`, `linuxmusl`, `win32` hoặc `host` cho nền tảng desktop của máy này.',
    '`wasm`, `wasi`, `android` and `ios`; desktop platforms build only when named':
        '`wasm`, `wasi`, `android` và `ios`; các nền tảng desktop chỉ được build khi được nêu tên',
    '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` or `x64`.':
        '`wasm32`, `wasm64`, `arm64-v8a`, `x86_64`, `iphoneos`, `iphonesimulator`, `arm64` hoặc `x64`.',
    'every arch but `wasm64`': 'mọi kiến trúc trừ `wasm64`',
    '`st` (single-threaded) or `mt` (multithreaded).': '`st` (đơn luồng) hoặc `mt` (đa luồng).',
    both: 'cả hai',
    '`release` or `debug`.': '`release` hoặc `debug`.',
    'The binaries to make: `browser`, `edge`, `node`, `native`, `wasi`, `http` or `app`. See below.':
        'Các binary cần tạo: `browser`, `edge`, `node`, `native`, `wasi`, `http` hoặc `app`. Xem bên dưới.',
    '`target.runtimeEnv` from `crossbind.config.js`; without it, only the archives':
        '`target.runtimeEnv` từ `crossbind.config.js`; nếu không có, chỉ các archive',
    'Builds `all` dependencies, or the ones named (comma-separated), from source into `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` does the same.':
        'Build `all` các dependency, hoặc những dependency được nêu tên (phân cách bằng dấu phẩy), từ mã nguồn vào `.crossbind/deps/`. `CROSSBIND_REBUILD_DEPS` làm điều tương tự.',
    'the prebuilt dependencies': 'các dependency build sẵn',
    "Also binds what the app's JavaScript imports into a `browser` module and writes `browser/imports.json`, for a page that resolves its imports itself, as the playground does. With a bundler, the plugin does this.":
        'Cũng đưa sang JavaScript những gì JavaScript của ứng dụng import vào một module `browser` và ghi `browser/imports.json`, cho một trang tự phân giải các import của mình, như playground làm. Với bundler, plugin làm việc này.',
    'a `browser` module binds only the headers in `paths.native`':
        'một module `browser` chỉ tạo binding cho các file header trong `paths.native`',
    'A list option takes commas or repeats: `-p darwin,linux` or `-p darwin -p linux`. Not every combination exists: `android`, `ios` and the desktop platforms build `mt` only, `wasi` and `edge` are single-threaded, and `ios` and `darwin` build only on a Mac (elsewhere they are skipped).':
        'Một tùy chọn dạng danh sách nhận dấu phẩy hoặc lặp lại: `-p darwin,linux` hoặc `-p darwin -p linux`. Không phải tổ hợp nào cũng tồn tại: `android`, `ios` và các nền tảng desktop chỉ build `mt`, `wasi` và `edge` là đơn luồng, còn `ios` và `darwin` chỉ build trên máy Mac (ở nơi khác chúng bị bỏ qua).',
    'What `-e` makes on each platform:': '`-e` tạo ra gì trên mỗi nền tảng:',
    'On `wasm`: `browser`, `edge` and `node` each make a module and its loader.':
        'Trên `wasm`: `browser`, `edge` và `node` mỗi cái tạo một module và trình tải của nó.',
    'On a desktop platform: `node` makes a Node-API addon, `native` an executable.':
        'Trên nền tảng desktop: `node` tạo một addon Node-API, `native` tạo một file thực thi.',
    'On `wasi`: `wasi` makes a command, `http` a wasi:http component.':
        'Trên `wasi`: `wasi` tạo một lệnh, `http` tạo một component wasi:http.',
    'On any app platform: `app` makes the app without its page, which `app build` adds. That is the app itself on `darwin`, `linux` and `win32`, and an Xcode or Gradle project on `ios` and `android`.':
        'Trên mọi nền tảng ứng dụng: `app` tạo ứng dụng không kèm trang của nó, thứ mà `app build` thêm vào. Đó là chính ứng dụng trên `darwin`, `linux` và `win32`, và một dự án Xcode hoặc Gradle trên `ios` và `android`.',
    'Android and iOS take no other value: React Native links their archives.':
        'Android và iOS không nhận giá trị nào khác: React Native link các archive của chúng.',
    'More in [Browser](/guide/browser/), [Node.js](/guide/node/) and [Executables](/guide/executables/).':
        'Xem thêm ở [Trình duyệt](/guide/browser/), [Node.js](/guide/node/) và [File thực thi](/guide/executables/).',
    '**What it touches:**': '**Những gì nó tác động:**',
    'Each step runs in a container of the pinned toolchain image, or where [Remote builds](/guide/remote-builds/) sends it. `ios` and `darwin` compile with Xcode on the Mac.':
        'Mỗi bước chạy trong một container của image toolchain được ghim, hoặc ở nơi mà [Build từ xa](/guide/remote-builds/) gửi nó tới. `ios` và `darwin` biên dịch bằng Xcode trên máy Mac.',
    'It writes the cache in `.crossbind/`, the output folder (`paths.output`, by default `.crossbind/build`) and shared caches in `~/.crossbind/cache/`, which can be deleted whenever no build runs; a `DOCKER_EXEC` container is made again after.':
        'Nó ghi cache trong `.crossbind/`, thư mục đầu ra (`paths.output`, mặc định là `.crossbind/build`) và các cache dùng chung trong `~/.crossbind/cache/`, có thể xóa bất cứ khi nào không có bản build nào đang chạy; một container `DOCKER_EXEC` sẽ được tạo lại sau đó.',
    'A project with Conan packages or crates gets `conan.lock` and `crossbind.cargo.lock` next to its config.':
        'Một dự án có package Conan hoặc crate sẽ có `conan.lock` và `crossbind.cargo.lock` bên cạnh file cấu hình.',
    'It downloads the crates, Conan packages and sources a build needs.':
        'Nó tải về các crate, package Conan và mã nguồn mà một bản build cần.',
};
