// The reference's "Build state and targets" page (src/reference/pages/config/build-state.js) in Vietnamese, keyed by its English.
export default {
    'Build state and targets': 'Trạng thái build và target',
    'The state and target objects a build hook receives, and every built-in target.':
        'Các object state và target mà một build hook nhận, và mọi target có sẵn.',
    'A `crossbind.build.js` hook receives a `state` object and a `target` object. This page lists every key of both and the built-in targets.':
        'Một hook `crossbind.build.js` nhận một object `state` và một object `target`. Trang này liệt kê mọi key của cả hai và các target có sẵn.',
    'The state object': 'Object state',
    'state.config (the resolved configuration)': 'state.config (cấu hình đã được resolve)',
    'The output of `loadConfig()` in `src/state/loadConfig.js`. Every key:':
        'Đầu ra của `loadConfig()` trong `src/state/loadConfig.js`. Mọi key:',
    'state.cache': 'state.cache',
    'Persisted to `.crossbind/cache.json` between builds:': 'Được lưu vào `.crossbind/cache.json` giữa các lần build:',
    '`isSourceNewer` checks mtime against this cache to decide whether to rebuild a target.':
        '`isSourceNewer` so sánh mtime với cache này để quyết định có build lại một target hay không.',
    'Alongside `cache.json`, the build writes fingerprint files next to its artifacts and treats a mismatch as a cache miss even when the artifact exists:':
        'Bên cạnh `cache.json`, bản build ghi các file fingerprint cạnh artifact của nó và coi một chỗ không khớp là cache miss, kể cả khi artifact đã tồn tại:',
    "The Bridge lib's bridge-file set (names + contents, and each bridge's `.key`: the hash of what it was made from, its header included), so a lib built from a smaller bridge set, or from a header that has changed since, cannot satisfy later builds.":
        'Tập file cầu nối của thư viện Bridge (tên + nội dung, và `.key` của mỗi cầu nối: hash của những gì tạo ra nó, kể cả file header), để một thư viện được build từ một tập cầu nối nhỏ hơn, hoặc từ một file header đã thay đổi kể từ đó, không thể đáp ứng các lần build sau.',
    'The config `emccFlags`, which also feed compile-time state (`CROSSBIND_JSPI`).':
        '`emccFlags` của cấu hình, thứ cũng đưa vào trạng thái lúc biên dịch (`CROSSBIND_JSPI`).',
    "The final link's inputs: resolved `emccFlags`, the lib list with each archive's size+mtime, the preloaded data map, the runtime assets bundled into the artifact (`assets/js-runtime` + `assets/cpp-runtime`, content-hashed), and the link layout (which archives are `--whole-archive`d, so flipping `export.wholeArchive` relinks automatically).":
        'Đầu vào của bước link cuối: `emccFlags` đã được resolve, danh sách thư viện với size+mtime của từng archive, bản đồ dữ liệu được preload, các asset runtime được đóng gói vào artifact (`assets/js-runtime` + `assets/cpp-runtime`, có hash theo nội dung), và bố cục link (archive nào được `--whole-archive`, nên việc bật tắt `export.wholeArchive` sẽ tự động link lại).',
    'So changing `emccFlags`, adding or removing a `.h` import, rebuilding a dependency package or editing the crossbind runtime relinks by itself, with no `.crossbind` clear. `crossbind build` does not stop at an existing dist file either: the link fingerprint decides, and a wiped dist forces a fresh link. Clear `.crossbind` only when the toolchain itself changes (the Docker image or emsdk).':
        'Vì vậy, việc thay đổi `emccFlags`, thêm hoặc bỏ một import `.h`, build lại một package dependency hay sửa runtime của crossbind đều tự link lại, không cần xóa `.crossbind`. `crossbind build` cũng không dừng lại ở một file dist đã tồn tại: fingerprint của bước link quyết định, và một dist bị xóa sẽ buộc link lại từ đầu. Chỉ xóa `.crossbind` khi chính toolchain thay đổi (image Docker hoặc emsdk).',
    'state.system': 'state.system',
    'Loaded from `~/.crossbind/config.json`, merged with defaults from `core/crossbind/src/utils/systemKeys.js`:':
        'Được tải từ `~/.crossbind/config.json`, gộp với các giá trị mặc định từ `core/crossbind/src/utils/systemKeys.js`:',
    'The target object': 'Object target',
    'A single entry from `state.targets[]`. Every key:': 'Một phần tử của `state.targets[]`. Mọi key:',
    'The 32 built-in targets': '32 target có sẵn',
    'From `core/crossbind/src/utils/targets.js` (the single source; state and the wasi bin runner both read it):':
        'Từ `core/crossbind/src/utils/targets.js` (nguồn duy nhất; cả state lẫn runner wasi bin đều đọc nó):',
    Wasm32: 'Wasm32',
    platform: 'platform',
    arch: 'arch',
    runtime: 'runtime',
    buildType: 'buildType',
    runtimeEnv: 'runtimeEnv',
    wasm: 'wasm',
    wasm32: 'wasm32',
    st: 'st',
    release: 'release',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    debug: 'debug',
    mt: 'mt',
    "**mt has no `edge` runtimeEnv.** Edge runtimes (Cloudflare Workers, Deno Deploy) don't expose Web Workers / SharedArrayBuffer. See [Edge](/guide/edge/#limits).":
        '**mt không có runtimeEnv `edge`.** Các edge runtime (Cloudflare Workers, Deno Deploy) không cung cấp Web Workers / SharedArrayBuffer. Xem [Edge](/guide/edge/#limits).',
    'Wasm64 (memory-64; same axes)': 'Wasm64 (memory-64; cùng các trục)',
    "Same shape as wasm32 above, but `arch: 'wasm64'`. Used when you need >4GB linear memory. Browser support is partial (Chrome 119+).":
        "Cùng dạng với wasm32 ở trên, nhưng `arch: 'wasm64'`. Được dùng khi bạn cần bộ nhớ tuyến tính >4GB. Hỗ trợ trên trình duyệt còn hạn chế (Chrome 119+).",
    WASI: 'WASI',
    wasi: 'wasi',
    http: 'http',
    '**Single-module builds** (`wasm32-wasip3`): `wasi` makes a command and `http` an HTTP component (a `wasi:http/handler` export) of the same archives; both run under a WASI runtime like wasmtime, not a JS host. See [Executables and WASI](/guide/executables/#wasi).':
        '**Bản build một module** (`wasm32-wasip3`): `wasi` tạo một command và `http` tạo một HTTP component (một export `wasi:http/handler`) từ cùng các archive; cả hai đều chạy dưới một WASI runtime như wasmtime, không phải host JS. Xem [File thực thi và WASI](/guide/executables/#wasi).',
    Android: 'Android',
    android: 'android',
    'arm64-v8a': 'arm64-v8a',
    x86_64: 'x86_64',
    '**Android is always `mt`.** No single-thread variant. NDK API 33, NDK {ndk}.':
        '**Android luôn là `mt`.** Không có biến thể đơn luồng. NDK API 33, NDK {ndk}.',
    iOS: 'iOS',
    ios: 'ios',
    iphoneos: 'iphoneos',
    iphonesimulator: 'iphonesimulator',
    "**iOS is always `mt`.** No single-thread variant. iOS deployment target 15.1 (Xcode 27 accepts nothing below 15.0; React Native's floor is 15.1); bitcode embedded.":
        '**iOS luôn là `mt`.** Không có biến thể đơn luồng. Deployment target iOS 15.1 (Xcode 27 không nhận gì dưới 15.0; mức tối thiểu của React Native là 15.1); bitcode được nhúng.',
    targetSpecs: 'targetSpecs',
    'The entries of `targetSpecs[]` are on the configuration page: [targetSpecs](/reference/config/crossbind-config/#target-specs).':
        'Các phần tử của `targetSpecs[]` nằm trên trang cấu hình: [targetSpecs](/reference/config/crossbind-config/#target-specs).',
    "When you write a hook, here's what to do": 'Khi bạn viết một hook, đây là những gì cần làm',
    'You want to': 'Bạn muốn',
    'Use this': 'Dùng',
    'Read which target is being built': 'Đọc target nào đang được build',
    'Find where source code is': 'Tìm nơi chứa mã nguồn',
    '`state.config.paths.build` (extracted upstream sources land here)':
        '`state.config.paths.build` (mã nguồn của thư viện gốc đã giải nén nằm ở đây)',
    'Find where artifacts go': 'Tìm nơi chứa artifact',
    "Find a dep's installed headers/libs": 'Tìm file header/thư viện đã cài của một dependency',
    '`state.allDependencyPaths[target.path][libName].header` / `.lib`':
        '`state.allDependencyPaths[target.path][libName].header` / `.lib`',
    'Add a CMake configure flag (`-D…`) to a recipe build':
        'Thêm một flag configure của CMake (`-D…`) vào một bản build theo recipe',
    '`getBuildParams` return value': 'Giá trị trả về của `getBuildParams`',
    'Add a compiler flag to the sources crossbind compiles itself':
        'Thêm một flag trình biên dịch cho các file nguồn mà crossbind tự biên dịch',
    'Add an emcc flag': 'Thêm một flag emcc',
    'Inject env to the running Wasm': 'Đưa biến môi trường vào Wasm đang chạy',
    'Patch upstream source': 'Vá mã nguồn của thư viện gốc',
    '`crossbind.build.js` `replaceList` or `sourceReplaceList(target, depPaths)` hook':
        '`replaceList` của `crossbind.build.js` hoặc hook `sourceReplaceList(target, depPaths)`',
    'Bundle data files into the .data preload': 'Đóng gói file dữ liệu vào phần preload .data',
    '`targetSpecs[].specs.data` or platform-variant `data: {}`':
        '`targetSpecs[].specs.data` hoặc `data: {}` theo biến thể nền tảng',
    'Run something before cmake': 'Chạy một thứ gì đó trước cmake',
};
