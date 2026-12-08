// The guide's "Electron" page (src/guide/pages/electron.js) in Vietnamese, keyed by its English.
export default {
    Electron: 'Electron',
    "Load a Node-API addon in Electron's main process, call it from the window, and package the app.":
        'Tải addon Node-API trong main process của Electron, gọi nó từ cửa sổ, và đóng gói ứng dụng.',
    "Electron's main process is Node.js, so it loads the same Node-API addon crossbind builds for [Node.js](/guide/node/#addon). The window has no Node.js: a preload script exposes the calls it needs, and the main process answers them over IPC.":
        'Main process của Electron là Node.js, nên nó tải cùng addon Node-API mà crossbind build cho [Node.js](/guide/node/#addon). Cửa sổ không có Node.js: một preload script cung cấp các lời gọi mà nó cần, và main process trả lời chúng qua IPC.',
    Setup: 'Thiết lập',
    'Start from the template:': 'Bắt đầu từ template:',
    'Or, in an existing app, add this config and build the addon:':
        'Hoặc, trong một ứng dụng có sẵn, thêm cấu hình này và build addon:',
    "C++ goes in `src/native`. The build writes this machine's addons, one per architecture, as `dist/my-app.<platform>-<arch>.node`, and the loader `dist/my-app.native.cjs`, which picks one at run time. `-p darwin,linux,win32` builds all three desktop platforms.":
        'Code C++ nằm trong `src/native`. Bản build ghi các addon của máy này, một cho mỗi kiến trúc, dưới dạng `dist/my-app.<platform>-<arch>.node`, và trình tải `dist/my-app.native.cjs`, chọn một addon lúc chạy. `-p darwin,linux,win32` build cả ba nền tảng desktop.',
    'The addon in the main process': 'Addon trong main process',
    'Load the addon in the main process and answer the window over IPC:':
        'Tải addon trong main process và trả lời cửa sổ qua IPC:',
    "The page calls `await window.native.sample()` and keeps Electron's sandbox. A prebuilt library works the same way: install its `-standalone-napi` package and import it in the main process, as on [Node.js](/guide/node/#addon).":
        'Trang gọi `await window.native.sample()` và giữ nguyên sandbox của Electron. Một thư viện build sẵn hoạt động theo cùng cách: cài package `-standalone-napi` của nó và import nó trong main process, như trên [Node.js](/guide/node/#addon).',
    'Nothing is rebuilt per Electron version: Node-API is ABI-stable, so the same addon loads in Node.js and in Electron, on Windows too, and `electron-rebuild` is not needed.':
        'Không có gì phải build lại theo từng phiên bản Electron: Node-API ổn định về ABI, nên cùng một addon tải được trong Node.js và trong Electron, kể cả trên Windows, và không cần `electron-rebuild`.',
    Packaging: 'Đóng gói',
    "Keep crossbind's output outside the asar archive: a library's native code reads its data, such as `proj.db`, with file APIs that cannot open a file inside the archive. With electron-builder:":
        'Hãy giữ đầu ra của crossbind bên ngoài archive asar: code native của một thư viện đọc dữ liệu của nó, như `proj.db`, bằng các API file không mở được file bên trong archive. Với electron-builder:',
    "`directories.output` moves electron-builder's output out of `dist`, where crossbind writes, and `dist/prebuilt` (the static archives the addon was linked from) stays out of the app. Package each platform with its addons in `dist`; the loader picks the one for the machine.":
        '`directories.output` chuyển đầu ra của electron-builder ra khỏi `dist`, nơi crossbind ghi, và `dist/prebuilt` (các archive tĩnh mà addon đã link từ đó) không nằm trong ứng dụng. Đóng gói từng nền tảng cùng các addon của nó trong `dist`; trình tải chọn addon cho máy.',
    "A library's `-standalone-napi` package keeps its data in its own `dist/data`, so unpack `node_modules/@crossbind/**` as well. Electron Forge takes `packagerConfig.asar.unpackDir: 'dist'`, and under pnpm it also wants `node-linker=hoisted`.":
        "Package `-standalone-napi` của một thư viện giữ dữ liệu trong `dist/data` riêng của nó, nên hãy giải nén cả `node_modules/@crossbind/**`. Electron Forge nhận `packagerConfig.asar.unpackDir: 'dist'`, và dưới pnpm nó còn cần `node-linker=hoisted`.",
    Limits: 'Giới hạn',
    "**macOS addons build only on a Mac** with Xcode's command line tools. Linux and Windows addons build in Docker on any host, a Mac included.":
        '**Addon macOS chỉ build được trên máy Mac** có công cụ dòng lệnh của Xcode. Addon Linux và Windows build trong Docker trên mọi host, kể cả máy Mac.',
    '**One Node environment per process.** The addon cannot load again in a `worker_threads` worker of the main process; `initNative()` there rejects with an error.':
        '**Một môi trường Node cho mỗi process.** Addon không tải lại được trong một worker `worker_threads` của main process; `initNative()` ở đó sẽ reject kèm một lỗi.',
    '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) is a complete app with electron-builder packaging, and a test that CI runs on macOS, Linux and Windows.':
        '[examples/desktop-electron](https://github.com/crossbind/crossbind/tree/main/examples/desktop-electron) là một ứng dụng hoàn chỉnh với bước đóng gói electron-builder, và một bài kiểm thử mà CI chạy trên macOS, Linux và Windows.',
};
