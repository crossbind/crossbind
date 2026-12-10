// The reference's "Override points" page (src/reference/pages/config/overrides.js) in Vietnamese, keyed by its English.
export default {
    '33': '33',
    'Override points': 'Điểm override',
    'The sixteen places a build can be changed, from the least invasive to the most, and the defaults they change.':
        'Mười sáu nơi có thể thay đổi một bản build, từ ít can thiệp nhất đến nhiều nhất, và các giá trị mặc định mà chúng thay đổi.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. These are the sixteen places to change one, in five layers from the least invasive to the most; start with the least invasive one that does the job.':
        'crossbind chọn giá trị mặc định cho mọi flag build, biến môi trường, đường dẫn và toolchain. Đây là mười sáu nơi để thay đổi một giá trị như vậy, chia thành năm tầng từ ít can thiệp nhất đến nhiều nhất; hãy bắt đầu với nơi ít can thiệp nhất mà vẫn làm được việc.',
    'Layer 1: Target filter (narrow the build matrix)': 'Tầng 1: Bộ lọc target (thu hẹp ma trận build)',
    '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}':
        '1. crossbind.config.js target.{platform,arch,runtime,buildType,runtimeEnv}',
    'Restrict which built-in targets build. It changes no default; it skips the targets you do not need.':
        'Giới hạn những target có sẵn nào được build. Nó không thay đổi giá trị mặc định nào; nó bỏ qua các target bạn không cần.',
    "When to reach for this **first**: shipping faster (don't build iOS for an internal Node tool), or constraining a per-package build (a wasm-only package has no reason to define ios/android variants).":
        'Khi nào nên dùng cách này **trước tiên**: để phát hành nhanh hơn (đừng build iOS cho một công cụ Node nội bộ), hoặc để giới hạn bản build của một package (một package chỉ dành cho wasm không có lý do gì để định nghĩa biến thể ios/android).',
    'Layer 2: Per-target declarative overrides': 'Tầng 2: Override khai báo theo từng target',
    '2. targetSpecs[].specs.cmake.compileOptions': '2. targetSpecs[].specs.cmake.compileOptions',
    "Add compiler flags to the sources crossbind compiles with its own CMakeLists (your native sources and the generated bindings) for matching targets. Entries from dependencies are added too. CMake configure flags (`-D…`) for an upstream library belong in its recipe's `getBuildParams` (#11); an array under `specs.cmake` is rejected.":
        'Thêm flag trình biên dịch cho các file nguồn mà crossbind biên dịch bằng CMakeLists riêng của nó (mã nguồn native của bạn và các binding được tạo ra) với các target khớp. Các phần tử từ dependency cũng được thêm vào. Flag configure của CMake (`-D…`) cho một thư viện gốc thuộc về `getBuildParams` trong recipe của nó (#11); một mảng dưới `specs.cmake` sẽ bị từ chối.',
    '3. targetSpecs[].specs.binary.emccFlags': '3. targetSpecs[].specs.binary.emccFlags',
    'Append `-s` / `-O` flags to emcc command. Wasm only.': 'Thêm flag `-s` / `-O` vào lệnh emcc. Chỉ dành cho Wasm.',
    '4. targetSpecs[].specs.env': '4. targetSpecs[].specs.env',
    'Environment variables of the running module. A value can be a pure function of `(state, target)`, which crossbind calls wherever it reads the env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), and `_CROSSBIND_DATA_PATH_` in a value becomes the runtime data folder. `crossbind.config.js` has no top-level `env`.':
        'Biến môi trường của module đang chạy. Một giá trị có thể là một hàm thuần của `(state, target)`, thứ crossbind gọi ở mọi nơi nó đọc env ([ADR-0003](https://github.com/crossbind/crossbind/blob/main/docs/adr/0003-function-typed-env-values.md)), và `_CROSSBIND_DATA_PATH_` trong một giá trị trở thành thư mục dữ liệu lúc chạy. `crossbind.config.js` không có `env` ở cấp cao nhất.',
    '5. targetSpecs[].specs.data': '5. targetSpecs[].specs.data',
    'Bundle data files into the `.data` preload.': 'Đóng gói file dữ liệu vào phần preload `.data`.',
    '6. targetSpecs[].specs.ignoreLibName': '6. targetSpecs[].specs.ignoreLibName',
    'Suppress specific `.a` names from the link line. Use when an upstream lib clashes with another transitive dep.':
        'Bỏ các tên `.a` cụ thể khỏi dòng link. Dùng khi một thư viện gốc xung đột với một dependency bắc cầu khác.',
    'Layer 3: crossbind.config.js global': 'Tầng 3: thiết lập toàn cục của crossbind.config.js',
    '7. functions.isEnabled: (target) => boolean': '7. functions.isEnabled: (target) => boolean',
    'Override the default "is this target buildable?" check (default: returns true if the target\'s output binary already exists). Useful for skipping heavy targets in CI subsets.':
        'Override bước kiểm tra mặc định “target này có build được không?” (mặc định: trả về true nếu binary đầu ra của target đã tồn tại). Hữu ích để bỏ qua các target nặng trong các tập con của CI.',
    '8. extensions: [...], without and overrides': '8. extensions: [...], without và overrides',
    "`extensions` lists what the project builds with: libraries, package sources, languages and an app's extensions, each called with its options, as `gdal({ features: ['jpeg2000'] })` ([The graph](/reference/extension-api/libraries/#the-graph)). A library's platform packages link in the order their `package.json` files give (pnpm topological per ADR-0002), and a library of the graph whose `target.runtime` is `'mt'` auto-promotes you to `mt`.":
        "`extensions` liệt kê những gì dự án dùng để build: thư viện, nguồn package, ngôn ngữ và các extension của một ứng dụng, mỗi thứ được gọi với tùy chọn của nó, như `gdal({ features: ['jpeg2000'] })` ([Đồ thị](/reference/extension-api/libraries/#the-graph)). Các package nền tảng của một thư viện được link theo thứ tự mà các file `package.json` của chúng đưa ra (thứ tự topo của pnpm theo ADR-0002), và một thư viện trong đồ thị có `target.runtime` là `'mt'` sẽ tự động nâng bạn lên `mt`.",
    "`without: ['lerc']` leaves out a library or an extension the graph would bring, and `overrides: { proj: { getBuildParams } }` rebuilds a library from source with other flags ([Customizing a build](/guide/customizing-a-build/)). Both are read in the project being built alone.":
        "`without: ['lerc']` bỏ một thư viện hoặc một extension mà đồ thị sẽ mang vào, và `overrides: { proj: { getBuildParams } }` build lại một thư viện từ mã nguồn với flag khác ([Tùy chỉnh bản build](/guide/customizing-a-build/)). Cả hai chỉ được đọc trong dự án đang build.",
    '9. paths.cmake': '9. paths.cmake',
    "Point at a custom `CMakeLists.txt` instead of the project default. Rarely needed: crossbind's bundled CMakeLists works for almost every project.":
        'Trỏ tới một `CMakeLists.txt` tùy chỉnh thay cho file mặc định của dự án. Hiếm khi cần: CMakeLists đi kèm crossbind phù hợp với gần như mọi dự án.',
    'Layer 4: crossbind.build.js hooks (package authors only)':
        'Tầng 4: các hook của crossbind.build.js (chỉ dành cho tác giả package)',
    "These are for the authors of the library families in `extensions/`, wrapping an upstream library. Consumer apps don't write `crossbind.build.js`.":
        'Các hook này dành cho tác giả của các họ thư viện trong `extensions/`, những người bọc một thư viện gốc. Ứng dụng sử dụng không viết `crossbind.build.js`.',
    '10. getURL: (version) => string': '10. getURL: (version) => string',
    'Source acquisition: the CLI downloads the tarball at this URL and extracts it.':
        'Lấy mã nguồn: CLI tải tarball tại URL này và giải nén nó.',
    '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]':
        '11. getBuildParams: (target, depPaths, ext, buildPath) => string[]',
    "Returns flags appended to `cmake configure` (or `configureProgram`, default `./configure`, if `buildType: 'configure'`). Receives the current `target`, this target's dependency paths (`depPaths.<libName>.header`, `.lib`), the library extension (`'so'` on Android, `'a'` elsewhere) and the target's build directory.":
        "Trả về các flag được nối vào `cmake configure` (hoặc `configureProgram`, mặc định `./configure`, nếu `buildType: 'configure'`). Nhận `target` hiện tại, đường dẫn dependency của target này (`depPaths.<libName>.header`, `.lib`), phần mở rộng của thư viện (`'so'` trên Android, `'a'` ở nơi khác) và thư mục build của target.",
    '12. getExtraLibs: (target) => string[]': '12. getExtraLibs: (target) => string[]',
    'Returns extra libs to add to the link line beyond what `dependencies` already wires up.':
        'Trả về các thư viện bổ sung cần thêm vào dòng link ngoài những gì `dependencies` đã kết nối.',
    '13. env: ((target) => string[]) | string[]': '13. env: ((target) => string[]) | string[]',
    'Build-time env vars (CFLAGS, CXXFLAGS, LDFLAGS as string literals). Different from `targetSpecs[].specs.env` (#4), which is runtime.':
        'Biến môi trường lúc build (CFLAGS, CXXFLAGS, LDFLAGS dưới dạng chuỗi literal). Khác với `targetSpecs[].specs.env` (#4), thứ dành cho lúc chạy.',
    '14. replaceList: [{regex, replacement, paths}] or sourceReplaceList: (target, depPaths) => Array<...>':
        '14. replaceList: [{regex, replacement, paths}] hoặc sourceReplaceList: (target, depPaths) => Array<...>',
    "Patch upstream source via regex. Use when the upstream lib has CPU intrinsics, raw pointers, or platform-specific assembly that doesn't compile for your target.":
        'Vá mã nguồn của thư viện gốc bằng regex. Dùng khi thư viện gốc có CPU intrinsic, con trỏ thô hoặc assembly riêng cho nền tảng không biên dịch được cho target của bạn.',
    'Real example: gdal-wasm uses this to gate CPU intrinsics; curl-wasm uses it to swap socket calls for `emscripten_fetch`.':
        'Ví dụ thực tế: gdal-wasm dùng cách này để chặn các CPU intrinsic; curl-wasm dùng nó để thay các lời gọi socket bằng `emscripten_fetch`.',
    "`replaceList` patches the extracted source once, for every target. `sourceReplaceList` runs per target in a `configure` build, on the target's copy of the source.":
        '`replaceList` vá mã nguồn đã giải nén một lần, cho mọi target. `sourceReplaceList` chạy theo từng target trong một bản build `configure`, trên bản sao mã nguồn của target.',
    "An upstream fix the pinned release lacks goes in `patches` instead, as the unified diff upstream published: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. It is applied with `git apply` before `replaceList`, and a patch that does not apply stops the build ([crossbind.build.js](/reference/config/crossbind-build/)).":
        "Một bản sửa của thư viện gốc mà bản phát hành được ghim chưa có sẽ đặt trong `patches` thay vào đó, dưới dạng unified diff mà dự án gốc đã công bố: `patches: [{ file: new URL('./patches/fix.patch', import.meta.url), advisories: ['CVE-…'] }]`. Nó được áp dụng bằng `git apply` trước `replaceList`, và một bản vá không áp dụng được sẽ làm dừng bản build ([crossbind.build.js](/reference/config/crossbind-build/)).",
    '15. beforeRun: (cmakeDir) => Array<{program, parameters}>':
        '15. beforeRun: (cmakeDir) => Array<{program, parameters}>',
    'Run shell commands before cmake configure (e.g. `autoreconf -fi` for autotools projects).':
        'Chạy lệnh shell trước bước cmake configure (ví dụ `autoreconf -fi` cho các dự án autotools).',
    "16. copyToSource / copyToDist: { 'src': ['dest', ...] }":
        "16. copyToSource / copyToDist: { 'src': ['dest', ...] }",
    "`copyToSource` injects files into the build dir before configure (gdal's empty.cpp linker hint). `copyToDist` ships extra files alongside artifacts (openssl's cacert.pem).":
        '`copyToSource` chèn file vào thư mục build trước bước configure (file empty.cpp gợi ý cho linker của gdal). `copyToDist` phát hành thêm file cùng artifact (cacert.pem của openssl).',
    'Layer 5: System (machine-wide)': 'Tầng 5: Hệ thống (toàn máy)',
    '~/.crossbind/config.json: host-wide keys': '~/.crossbind/config.json: các key cho toàn máy',
    'Required for iOS device builds (not the simulator).':
        'Bắt buộc cho bản build trên thiết bị iOS (không phải trình mô phỏng).',
    "This machine's upload key, which signs an Android app's release and its bundle; `crossbind app key upload` sets it ([The upload key](/guide/google-play/#upload-key)). Env: `CROSSBIND_ANDROID_KEYSTORE`.":
        'Khóa tải lên của máy này, khóa ký bản release của ứng dụng Android và bundle của nó; `crossbind app key upload` đặt nó ([Khóa tải lên](/guide/google-play/#upload-key)). Biến môi trường: `CROSSBIND_ANDROID_KEYSTORE`.',
    "The upload key's alias in `ANDROID_KEYSTORE`. Env: `CROSSBIND_ANDROID_KEY_ALIAS`.":
        'Alias của khóa tải lên trong `ANDROID_KEYSTORE`. Biến môi trường: `CROSSBIND_ANDROID_KEY_ALIAS`.',
    "The `.p8` file of an App Store Connect API key, with which `crossbind app store --send` and `crossbind app release` reach App Store Connect, uploads go in place of Xcode's account and Apple notarizes a macOS app ([Signing a macOS app](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` keeps its full path and refuses the key's own text. Env: `CROSSBIND_APPLE_API_KEY`.":
        'File `.p8` của một khóa API App Store Connect, mà `crossbind app store --send` và `crossbind app release` dùng để truy cập App Store Connect, các lần tải lên dùng thay cho tài khoản Xcode, và Apple dùng để notarize ứng dụng macOS ([Ký ứng dụng macOS](/reference/app/installers/#signing-a-macos-app)). `crossbind config set` giữ đường dẫn đầy đủ của nó và từ chối nội dung văn bản của khóa. Biến môi trường: `CROSSBIND_APPLE_API_KEY`.',
    "The key's ID, which the file's name gives where it is `AuthKey_<key id>.p8`. Env: `CROSSBIND_APPLE_API_KEY_ID`.":
        'ID của khóa, thứ tên file cho biết khi file có tên `AuthKey_<key id>.p8`. Biến môi trường: `CROSSBIND_APPLE_API_KEY_ID`.',
    "The key's issuer ID, which App Store Connect shows above its keys. Env: `CROSSBIND_APPLE_API_ISSUER`.":
        'Issuer ID của khóa, thứ App Store Connect hiển thị phía trên các khóa của nó. Biến môi trường: `CROSSBIND_APPLE_API_ISSUER`.',
    "Where toolchain steps run. `'DOCKER_EXEC'` reuses a long-lived container that you create yourself. crossbind never creates one; when it is missing or wrong, it prints the exact `docker run` command, name and both mounts. `'LOCAL'` skips Docker and needs every toolchain installed. `'REMOTE'` sends each image's steps to that image's runner, without waiting on the lock below, and stops a step whose image has no address ([Remote builds](/guide/remote-builds/)). On a Mac, `@crossbind/bridge-tools` makes every bridge but Android's under any runner, so a macOS or iOS build, which Xcode compiles, runs on the Mac alone. Under either Docker runner, builds running at the same time compile one at a time, as their containers share the memory of Docker's VM; a waiting build says so and names `~/.crossbind/docker-compile.lock`. Env: `CROSSBIND_RUNNER`.":
        "Nơi các bước toolchain chạy. `'DOCKER_EXEC'` dùng lại một container chạy lâu dài mà bạn tự tạo. crossbind không bao giờ tạo container đó; khi nó không có hoặc sai, crossbind in ra chính xác lệnh `docker run`, tên và cả hai mount. `'LOCAL'` bỏ qua Docker và cần cài đủ mọi toolchain. `'REMOTE'` gửi các bước của mỗi image tới runner của image đó, không chờ file lock nêu bên dưới, và dừng một bước có image không có địa chỉ ([Build từ xa](/guide/remote-builds/)). Trên máy Mac, `@crossbind/bridge-tools` tạo mọi cầu nối trừ cầu nối của Android với bất kỳ runner nào, nên một bản build macOS hoặc iOS, thứ Xcode biên dịch, chỉ chạy trên máy Mac. Với cả hai runner Docker, các bản build chạy cùng lúc sẽ biên dịch lần lượt từng bản, vì các container của chúng dùng chung bộ nhớ của máy ảo Docker; một bản build đang chờ sẽ báo điều đó và nêu `~/.crossbind/docker-compile.lock`. Biến môi trường: `CROSSBIND_RUNNER`.",
    "Under `RUNNER=REMOTE`, the address of that image's runner. Its token comes only from `CROSSBIND_TOKEN_<IMAGE>` in the environment. Env: `CROSSBIND_REMOTE_URL_<IMAGE>`.":
        'Với `RUNNER=REMOTE`, địa chỉ của runner cho image đó. Token của nó chỉ đến từ `CROSSBIND_TOKEN_<IMAGE>` trong môi trường. Biến môi trường: `CROSSBIND_REMOTE_URL_<IMAGE>`.',
    'Under `RUNNER=REMOTE`, the runner of every image without an address of its own; its token comes from `CROSSBIND_TOKEN`. Env: `CROSSBIND_REMOTE_URL`.':
        'Với `RUNNER=REMOTE`, runner cho mọi image không có địa chỉ riêng; token của nó đến từ `CROSSBIND_TOKEN`. Biến môi trường: `CROSSBIND_REMOTE_URL`.',
    'A registry prefix to pull the build images from, such as `registry.example.dev/crossbind`. crossbind appends the release digest, so builds stay reproducible. Env: `CROSSBIND_REGISTRY_MIRROR`.':
        'Một tiền tố registry để pull các image build về, như `registry.example.dev/crossbind`. crossbind thêm digest của bản phát hành vào sau, nên các bản build vẫn tái tạo được. Biến môi trường: `CROSSBIND_REGISTRY_MIRROR`.',
    'The image for wasm and wasi builds instead of the pinned one. A reference without the release digest loses the reproducibility guarantee. Env: `CROSSBIND_IMAGE_WEB`.':
        'Image cho các bản build wasm và wasi thay cho image được ghim. Một tham chiếu không có digest của bản phát hành sẽ mất đảm bảo tái tạo được. Biến môi trường: `CROSSBIND_IMAGE_WEB`.',
    'The same, for android builds. Env: `CROSSBIND_IMAGE_ANDROID`.':
        'Tương tự, cho các bản build android. Biến môi trường: `CROSSBIND_IMAGE_ANDROID`.',
    'The same, for Android apps, which build and package in the android-app image. Env: `CROSSBIND_IMAGE_ANDROID_APP`.':
        'Tương tự, cho ứng dụng Android, thứ được build và đóng gói trong image android-app. Biến môi trường: `CROSSBIND_IMAGE_ANDROID_APP`.',
    "Environment only. An image of this machine's Docker that builds of that image mount as Rust's tool image, to test one. It loses the reproducibility guarantee. Mounting an image takes Docker Engine 28 or later.":
        'Chỉ qua biến môi trường. Một image trong Docker của máy này mà các bản build của image đó mount làm image công cụ của Rust, để thử một image. Nó mất đảm bảo tái tạo được. Việc mount một image cần Docker Engine 28 trở lên.',
    "These apply to every crossbind project on the machine. Use them sparingly: they don't travel with the project.":
        'Các thiết lập này áp dụng cho mọi dự án crossbind trên máy. Hãy dùng chúng một cách hạn chế: chúng không đi theo dự án.',
    "`~/.crossbind/` keeps the rest of what crossbind has on the machine: the crossbind cloud sign-in (`credentials.json`), the Android upload key (`keys/`), Android's debug key (`android/`) and, on Windows, extensions' secrets (`secrets/`). What crossbind downloads or builds again (crates, Conan packages, Hermes, Gradle's caches) is in `~/.crossbind/cache/`, which can be deleted whenever no build runs. Earlier releases kept the settings in `~/.crossbind.json` and their caches in `~/.crossbind/` itself; the first run after upgrading from one moves the settings to `~/.crossbind/config.json` and deletes those caches, which builds then download again into `cache/`. A `RUNNER=DOCKER_EXEC` container mounts parts of `cache/`: make it again after the upgrade, and after deleting `cache/`.":
        '`~/.crossbind/` giữ phần còn lại của những gì crossbind có trên máy: phiên đăng nhập crossbind cloud (`credentials.json`), khóa tải lên Android (`keys/`), khóa debug của Android (`android/`) và, trên Windows, secret của các extension (`secrets/`). Những gì crossbind tải về hoặc build lại được (crate, package Conan, Hermes, cache của Gradle) nằm trong `~/.crossbind/cache/`, thư mục có thể xóa bất cứ lúc nào không có bản build nào đang chạy. Các bản phát hành trước giữ thiết lập trong `~/.crossbind.json` và cache của chúng ngay trong `~/.crossbind/`; lần chạy đầu tiên sau khi nâng cấp từ một bản như vậy sẽ chuyển thiết lập sang `~/.crossbind/config.json` và xóa các cache đó, rồi các bản build tải lại chúng vào `cache/`. Một container `RUNNER=DOCKER_EXEC` mount một phần của `cache/`: hãy tạo lại container sau khi nâng cấp, và sau khi xóa `cache/`.',
    '`CROSSBIND_SCCACHE=1`, set in the environment only, sends every C, C++, Objective-C and Objective-C++ compile through [sccache](https://github.com/mozilla/sccache), which its own `SCCACHE_*` variables point at a cache: a folder by default, or S3 and R2 with `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` and the `AWS_*` keys.':
        '`CROSSBIND_SCCACHE=1`, chỉ đặt trong môi trường, đưa mọi lần biên dịch C, C++, Objective-C và Objective-C++ qua [sccache](https://github.com/mozilla/sccache), công cụ mà các biến `SCCACHE_*` riêng của nó trỏ tới một cache: mặc định là một thư mục, hoặc S3 và R2 với `SCCACHE_BUCKET`, `SCCACHE_ENDPOINT`, `SCCACHE_REGION` và các khóa `AWS_*`.',
    "A wasm build compiles without it: sccache can cache none of emscripten's compiles.":
        'Một bản build wasm biên dịch mà không dùng nó: sccache không cache được lần biên dịch nào của emscripten.',
    "crossbind appends the target's platform and architecture to `SCCACHE_C_CUSTOM_CACHE_BUSTER`, which sccache hashes into every key, as the Windows image's compilers take their target from their own names.":
        'crossbind thêm nền tảng và kiến trúc của target vào `SCCACHE_C_CUSTOM_CACHE_BUSTER`, thứ sccache đưa vào hash của mọi key, vì các trình biên dịch của image Windows lấy target từ chính tên của chúng.',
    "A Mac needs sccache on the `PATH` (`brew install sccache`). Docker builds run the image's own, from image family 1.0.21, and get the settings by name, so no key sits on the command line; `SCCACHE_DIR` is mounted, and under `DOCKER_EXEC` it must be inside the project.":
        'Máy Mac cần sccache trong `PATH` (`brew install sccache`). Các bản build Docker chạy sccache của chính image, từ họ image 1.0.21, và nhận thiết lập theo tên, nên không có khóa nào nằm trên dòng lệnh; `SCCACHE_DIR` được mount, và với `DOCKER_EXEC` nó phải nằm bên trong dự án.',
    "`RUNNER=REMOTE` refuses it, as the runner would need your cache's keys.":
        '`RUNNER=REMOTE` từ chối nó, vì runner sẽ cần các khóa cache của bạn.',
    'Defaults reference': 'Tham chiếu giá trị mặc định',
    'Emscripten flags (always-on, set by buildWasm.js)': 'Flag của Emscripten (luôn bật, do buildWasm.js đặt)',
    '🔒 leave it, ✅ safe to override, ⚠️ change it only for the reason given.':
        '🔒 giữ nguyên, ✅ an toàn để override, ⚠️ chỉ thay đổi vì lý do được nêu.',
    '🔒 **`-O3`**, release: maximum optimization. Leave it unless you are debugging a codegen issue.':
        '🔒 **`-O3`**, release: tối ưu hóa tối đa. Giữ nguyên trừ khi bạn đang debug một vấn đề codegen.',
    '✅ **`-O0`**, debug: no optimization.': '✅ **`-O0`**, debug: không tối ưu hóa.',
    '🔒 **`-msimd128`**, wasm: the SIMD128 instruction set.': '🔒 **`-msimd128`**, wasm: tập lệnh SIMD128.',
    '🔒 **`-sMEMORY64=1`**, wasm64 only: 64-bit memory, set by `target.arch`, not by a flag.':
        '🔒 **`-sMEMORY64=1`**, chỉ wasm64: bộ nhớ 64 bit, do `target.arch` đặt, không phải do một flag.',
    "✅ **`-sSTACK_SIZE=1MB`** (and `-sSTACK_OVERFLOW_CHECK=1` in debug), when the link includes Rust: the stack for Rust code; a C++ build keeps Emscripten's 64KB. A size in the config wins (see `STACK_SIZE` below).":
        '✅ **`-sSTACK_SIZE=1MB`** (và `-sSTACK_OVERFLOW_CHECK=1` trong debug), khi bước link có Rust: stack cho code Rust; một bản build C++ giữ 64KB của Emscripten. Kích thước trong cấu hình được ưu tiên (xem `STACK_SIZE` bên dưới).',
    '✅ **`-pthread`** and **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, mt only: a thread pool of at most 2 workers, 1 where `hardwareConcurrency` is unavailable. `PTHREAD_POOL_SIZE` is tunable (see below).':
        '✅ **`-pthread`** và **`-sPTHREAD_POOL_SIZE=Math.min(navigator.hardwareConcurrency || 1, 2)`**, chỉ mt: một thread pool tối đa 2 worker, 1 worker ở nơi không có `hardwareConcurrency`. `PTHREAD_POOL_SIZE` có thể điều chỉnh (xem bên dưới).',
    '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, mt only: abort when more pthreads are asked for than the pool holds; no growth. Lower it to `1` (warn and grow) or `0` (grow silently) only if your code starts threads without bound.':
        '⚠️ **`-sPTHREAD_POOL_SIZE_STRICT=2`**, chỉ mt: dừng hẳn khi số pthread được yêu cầu nhiều hơn số mà pool chứa; không mở rộng. Chỉ hạ xuống `1` (cảnh báo và mở rộng) hoặc `0` (mở rộng không báo) nếu code của bạn khởi động thread không giới hạn.',
    '🔒 **`-lembind`**, always: the embind binding library. Required.':
        '🔒 **`-lembind`**, luôn luôn: thư viện binding embind. Bắt buộc.',
    '✅ **`-Wl,--whole-archive`**, the Bridge archive only: keeps embind registrations (static initializers) alive. `export.wholeArchive: true` on the app restores the old all-archives layout; a library can declare the same in its own config.':
        '✅ **`-Wl,--whole-archive`**, chỉ archive Bridge: giữ các lần đăng ký embind (static initializer) tồn tại. `export.wholeArchive: true` trên ứng dụng khôi phục bố cục cũ với mọi archive; một thư viện có thể khai báo điều tương tự trong cấu hình riêng của nó.',
    '🔒 **`-fwasm-exceptions`**, always: C++ exceptions through Wasm EH. Required for `throw` to work.':
        '🔒 **`-fwasm-exceptions`**, luôn luôn: exception C++ qua Wasm EH. Bắt buộc để `throw` hoạt động.',
    '🔒 **`-sWASM=1`**, always: wasm output, not asm.js.':
        '🔒 **`-sWASM=1`**, luôn luôn: đầu ra wasm, không phải asm.js.',
    "🔒 **`-sMODULARIZE=1`**, always: the ES module wrapper crossbind's bundling depends on.":
        '🔒 **`-sMODULARIZE=1`**, luôn luôn: wrapper ES module mà việc đóng gói của crossbind phụ thuộc vào.',
    '🔒 **`-sDYNAMIC_EXECUTION=0`**, always: no `eval` or `new Function`. Required under a strict Content Security Policy.':
        '🔒 **`-sDYNAMIC_EXECUTION=0`**, luôn luôn: không có `eval` hay `new Function`. Bắt buộc khi có Content Security Policy nghiêm ngặt.',
    '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, always: the function table size. Raise it on "Cannot enlarge function table".':
        '⚠️ **`-sRESERVED_FUNCTION_POINTERS=200`**, luôn luôn: kích thước bảng hàm. Hãy tăng nó khi gặp “Cannot enlarge function table”.',
    '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, always: the heap grows at run time. Do not disable it.':
        '🔒 **`-sALLOW_MEMORY_GROWTH=1`**, luôn luôn: heap tăng lúc chạy. Đừng tắt nó.',
    "🔒 **`-sFORCE_FILESYSTEM=1`**, always: always includes the filesystem, which crossbind's fs adapters depend on.":
        '🔒 **`-sFORCE_FILESYSTEM=1`**, luôn luôn: luôn bao gồm hệ thống file, thứ mà các adapter fs của crossbind phụ thuộc vào.',
    '🔒 **`-sWASMFS`**, browser and node: the new filesystem backend, which OPFS depends on.':
        '🔒 **`-sWASMFS`**, browser và node: backend hệ thống file mới, thứ mà OPFS phụ thuộc vào.',
    "🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` and `fdatasync` on a host file succeed instead of trapping in WasmFS's Node backend.":
        '🔒 **`-Wl,--wrap=__wasi_fd_sync`, `-Wl,--wrap=__syscall_fdatasync`**, node: `fsync` và `fdatasync` trên một file của host thành công thay vì trap trong backend Node của WasmFS.',
    "🔒 **`-sEXPORT_NAME=Module2`**, always: the JavaScript namespace crossbind's bundling depends on.":
        '🔒 **`-sEXPORT_NAME=Module2`**, luôn luôn: namespace JavaScript mà việc đóng gói của crossbind phụ thuộc vào.',
    'Emscripten 6.0.13 enables WebAssembly BigInt integration for every supported engine. crossbind therefore relies on that toolchain default instead of passing the deprecated `WASM_BIGINT` setting; `i64` values still cross the JavaScript boundary as `bigint`.':
        'Emscripten 6.0.13 bật tích hợp BigInt của WebAssembly cho mọi engine được hỗ trợ. Vì vậy, crossbind dựa vào giá trị mặc định đó của toolchain thay vì truyền thiết lập `WASM_BIGINT` đã lỗi thời; giá trị `i64` vẫn đi qua ranh giới JavaScript dưới dạng `bigint`.',
    'Per-runtimeEnv flags': 'Flag theo từng runtimeEnv',
    runtimeEnv: 'runtimeEnv',
    browser: 'browser',
    edge: 'edge',
    node: 'node',
    'CMake flags (set by getCmakeParameters.js)': 'Flag của CMake (do getCmakeParameters.js đặt)',
    '🔒 **`-DPROJECT_NAME`**: `general.name`; internal.': '🔒 **`-DPROJECT_NAME`**: `general.name`; dùng nội bộ.',
    '🔒 **`-DPROJECT_TARGET_*`**: the platform, arch, runtime and buildType, for routing.':
        '🔒 **`-DPROJECT_TARGET_*`**: nền tảng, arch, runtime và buildType, để định tuyến.',
    '🔒 **`-DBUILD_TYPE=STATIC`**, wasm and ios: static libraries, which emcc and iOS frameworks require.':
        '🔒 **`-DBUILD_TYPE=STATIC`**, wasm và ios: thư viện tĩnh, thứ mà emcc và framework iOS yêu cầu.',
    "🔒 **`-DBUILD_TYPE=SHARED`**, android: shared libraries, which Android's dynamic loading requires.":
        '🔒 **`-DBUILD_TYPE=SHARED`**, android: thư viện dùng chung, thứ mà cơ chế tải động của Android yêu cầu.',
    '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm and ios: the inverse of the above.':
        '🔒 **`-DBUILD_SHARED_LIBS=OFF`**, wasm và ios: ngược lại với flag ở trên.',
    '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, per platform: the toolchain pin.':
        '🔒 **`-DCMAKE_TOOLCHAIN_FILE`**, theo từng nền tảng: toolchain được ghim.',
    '🔒 **`-DANDROID_PLATFORM=android-33`**, android: the NDK API level, fixed (see Android API level below).':
        '🔒 **`-DANDROID_PLATFORM=android-33`**, android: API level của NDK, cố định (xem API level của Android bên dưới).',
    '🔒 **`-DANDROID_STL=c++_shared`**, android: one C++ runtime. Every library of an app links the one `libc++_shared.so` it ships, as Android compares `type_info` by address.':
        '🔒 **`-DANDROID_STL=c++_shared`**, android: một runtime C++ duy nhất. Mọi thư viện của một ứng dụng link cùng một `libc++_shared.so` mà ứng dụng mang theo, vì Android so sánh `type_info` theo địa chỉ.',
    '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: the iOS minimum, fixed (see iOS deployment target below).':
        '🔒 **`-DCMAKE_OSX_DEPLOYMENT_TARGET=15.1`**, ios: phiên bản iOS tối thiểu, cố định (xem deployment target iOS bên dưới).',
    'System defaults': 'Giá trị mặc định của hệ thống',
    Variable: 'Biến',
    Source: 'Mã nguồn',
    'Android NDK': 'Android NDK',
    'Docker image pin': 'Image Docker được ghim',
    'Android API': 'Android API',
    'CMake flag': 'Flag CMake',
    'iOS deployment': 'Deployment target iOS',
    '15.1': '15.1',
    Bitcode: 'Bitcode',
    'embedded (release) / marker (debug)': 'được nhúng (release) / marker (debug)',
    'iOS only': 'Chỉ iOS',
    'Emscripten cache': 'Cache của Emscripten',
    '`/emsdk/upstream/emscripten/cache` in the web image': '`/emsdk/upstream/emscripten/cache` trong image web',
    'WASI flags (`-p wasi`)': 'Flag WASI (`-p wasi`)',
    "Compile (C and C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` for C++). The explicit `--target` matters: the sdk's clang still defaults to wasip1. The `-mexception-handling` target feature is what unlocks wasi-libc's `setjmp.h`; engines only run the standard EH format, hence the legacy toggle.":
        'Biên dịch (C và C++): `--target=wasm32-wasip3 -D_WASI_EMULATED_SIGNAL -D_WASI_EMULATED_PROCESS_CLOCKS -D_WASI_EMULATED_MMAN -D_WASI_EMULATED_GETPID -mexception-handling -mllvm -wasm-enable-sjlj -mllvm -wasm-use-legacy-eh=false` (+ `-fwasm-exceptions` cho C++). `--target` tường minh là quan trọng: clang của sdk vẫn mặc định là wasip1. Target feature `-mexception-handling` là thứ mở khóa `setjmp.h` của wasi-libc; các engine chỉ chạy định dạng EH chuẩn, nên mới có flag legacy kia.',
    'Link (after every archive, as order matters): `-lunwind -lsetjmp -lwasi-emulated-*`, plus `assets/wasi-runtime/stubs.c` (clean-failing `dlopen` family, no-op `pthread_atfork`).':
        'Link (sau mọi archive, vì thứ tự là quan trọng): `-lunwind -lsetjmp -lwasi-emulated-*`, cùng với `assets/wasi-runtime/stubs.c` (họ hàm `dlopen` thất bại gọn gàng, `pthread_atfork` không làm gì).',
    "`-Wl,--wrap=lseek` routes `SEEK_END` through `fstat` and an absolute `SEEK_SET`. This keeps subsequent writes at the returned position with wasi-sdk 34's p3 libc, including negative end-relative offsets.":
        '`-Wl,--wrap=lseek` chuyển `SEEK_END` qua `fstat` và một `SEEK_SET` tuyệt đối. Điều này giữ các lần ghi tiếp theo ở đúng vị trí được trả về với libc p3 của wasi-sdk 34, kể cả offset âm tính từ cuối.',
    'Extra flags per target: `targetSpecs[].specs.binary.wasiFlags`.':
        'Flag bổ sung theo từng target: `targetSpecs[].specs.binary.wasiFlags`.',
};
