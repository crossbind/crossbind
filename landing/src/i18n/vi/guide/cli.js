// The guide's "CLI" page (src/guide/pages/cli.js) in Vietnamese, keyed by its English.
export default {
    CLI: 'CLI',
    'Every crossbind command and its options.': 'Mọi lệnh crossbind và các tùy chọn của chúng.',
    'The `crossbind` command builds native code, builds and opens apps, and manages extensions, licenses, build containers and settings. Bundler plugins and React Native run `crossbind build` for you.':
        'Lệnh `crossbind` build code native, build và mở ứng dụng, và quản lý extension, giấy phép, container build và thiết lập. Plugin bundler và React Native chạy `crossbind build` giúp bạn.',
    'Commands at a glance': 'Tổng quan các lệnh',
    Command: 'Lệnh',
    Does: 'Chức năng',
    'compiles the project': 'biên dịch dự án',
    'builds an app, opens it on the dev server, or makes the key pair for its updates':
        'build một ứng dụng, mở nó trên dev server, hoặc tạo cặp khóa cho các bản cập nhật của nó',
    'installs an extension and adds it to `crossbind.config.js`':
        'cài một extension và thêm nó vào `crossbind.config.js`',
    'lists the licenses of the native dependencies': 'liệt kê giấy phép của các dependency native',
    'deletes the dependencies built from source': 'xóa các dependency được build từ mã nguồn',
    'manages the toolchain containers': 'quản lý các container toolchain',
    'starts, removes or scaffolds build runners': 'khởi động, xóa hoặc tạo khung các runner build',
    'checks this machine and the project for what a build needs':
        'kiểm tra máy này và dự án xem có đủ những gì một bản build cần',
    'your crossbind cloud account': 'tài khoản crossbind cloud của bạn',
    'the machine settings in `~/.crossbind/config.json`': 'thiết lập của máy trong `~/.crossbind/config.json`',
    'Run it from a package script or with `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` and `--version` (`-V`) work anywhere; the other commands need a project in the current folder. `--help` after a command lists its options. Set `DEBUG=1` to see the whole error of a failure.':
        'Chạy nó từ một script package hoặc bằng `npx crossbind`. `doctor`, `login`, `logout`, `usage`, `account`, `config` và `--version` (`-V`) hoạt động ở bất kỳ đâu; các lệnh khác cần một dự án trong thư mục hiện tại. `--help` sau một lệnh liệt kê các tùy chọn của nó. Đặt `DEBUG=1` để xem toàn bộ lỗi khi thất bại.',
    build: 'build',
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
    app: 'app',
    'Opens the app on the dev server. Editing the page reloads it; editing native code rebuilds the host and opens the app again.':
        'Mở ứng dụng trên dev server. Sửa trang sẽ tải lại nó; sửa code native sẽ build lại host và mở lại ứng dụng.',
    'Opens an iOS app on the connected iPhone or iPad, or the one named, instead of the Simulator.':
        'Mở một ứng dụng iOS trên iPhone hoặc iPad đang kết nối, hoặc thiết bị được nêu tên, thay vì Simulator.',
    'Builds the page and the host and writes the app to `dist/`.': 'Build trang và host và ghi ứng dụng vào `dist/`.',
    "Says which keys sign the app and where each is kept. `app key upload` makes this machine's upload key for Google Play; `app key updater` prints a new key pair for a desktop app's updates: the public key for `updater({ publicKey })`, the private key for `CROSSBIND_UPDATER_PRIVATE_KEY` where the app is built.":
        'Cho biết những khóa nào ký ứng dụng và mỗi khóa được giữ ở đâu. `app key upload` tạo khóa tải lên của máy này cho Google Play; `app key updater` in ra một cặp khóa mới cho các bản cập nhật của ứng dụng desktop: khóa công khai cho `updater({ publicKey })`, khóa riêng tư cho `CROSSBIND_UPDATER_PRIVATE_KEY` ở nơi ứng dụng được build.',
    "`app` runs the project's tool, with `crossbind()` in its config: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup or Rolldown, or the command `app({ build })` names in `crossbind.config.js`, as an esbuild or Bun script. `-p` is `macos`, `linux`, `windows`, `ios` or `android`; without it, crossbind takes `CROSSBIND_APP_PLATFORM`, else this machine's desktop platform. The tool's own options, such as `--port` or `--mode`, pass through to it.":
        '`app` chạy công cụ của dự án, có `crossbind()` trong cấu hình của nó: Vite, Rsbuild, Rspack, webpack, Next.js, Rollup, Rolldown hoặc lệnh mà `app({ build })` nêu trong `crossbind.config.js`, như một script esbuild hoặc Bun. `-p` là `macos`, `linux`, `windows`, `ios` hoặc `android`; nếu không có, crossbind lấy `CROSSBIND_APP_PLATFORM`, hoặc nếu không thì nền tảng desktop của máy này. Các tùy chọn riêng của công cụ, như `--port` hoặc `--mode`, được chuyển tiếp cho nó.',
    "What each platform's build writes is listed in [Apps](/guide/apps/#develop). `app build -p android` signs with this machine's debug key, or with the upload key `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` and `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` name, and then also writes `dist/<name>-android.aab`, the bundle Google Play takes.":
        'Những gì bản build của mỗi nền tảng ghi ra được liệt kê trong [Ứng dụng](/guide/apps/#develop). `app build -p android` ký bằng khóa debug của máy này, hoặc bằng khóa tải lên mà `CROSSBIND_ANDROID_KEYSTORE`, `CROSSBIND_ANDROID_KEY_ALIAS` và `CROSSBIND_ANDROID_KEYSTORE_PASSWORD` chỉ định, và khi đó cũng ghi `dist/<name>-android.aab`, bundle mà Google Play nhận.',
    "**What it touches:** Linux, Windows and Android apps build in the pinned Docker images, so they need `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`. Android's Gradle caches stay in `~/.crossbind/cache/android/` and its debug key in `~/.crossbind/android/`. An Android app opens through this machine's `adb`, which crossbind does not install. With `--device`, Xcode signs the app for its team with an account Xcode is signed in to, and registers the device with that team.":
        '**Những gì nó tác động:** Ứng dụng Linux, Windows và Android build trong các image Docker được ghim, nên chúng cần `RUNNER=DOCKER_RUN` hoặc `DOCKER_EXEC`. Cache Gradle của Android nằm trong `~/.crossbind/cache/android/` và khóa debug của nó trong `~/.crossbind/android/`. Một ứng dụng Android mở qua `adb` của máy này, thứ mà crossbind không cài. Với `--device`, Xcode ký ứng dụng cho team của nó bằng một tài khoản mà Xcode đã đăng nhập, và đăng ký thiết bị với team đó.',
    add: 'add',
    "Installs an extension package (a name, `name@version` or a path) with your project's package manager and adds it to `extensions` in `crossbind.config.js`. A library comes with its packages for the platforms the project builds, or those `-p` names. Running it again for the same package changes nothing. On Windows, the name or path cannot hold spaces, quotes or other characters the shell reads.":
        'Cài một package extension (tên, `name@version` hoặc đường dẫn) bằng trình quản lý package của dự án và thêm nó vào `extensions` trong `crossbind.config.js`. Một thư viện đi kèm các package của nó cho những nền tảng mà dự án build, hoặc những nền tảng mà `-p` nêu. Chạy lại cho cùng package không thay đổi gì. Trên Windows, tên hoặc đường dẫn không được chứa dấu cách, dấu nháy hay ký tự khác mà shell đọc.',
    licenses: 'licenses',
    'Prints each bundled native dependency with its SPDX license, native version and source URL, and marks the copyleft ones with `!`. It writes a file only when an option asks for one.':
        'In ra từng dependency native được đóng gói cùng giấy phép SPDX, phiên bản native và URL mã nguồn của nó, và đánh dấu các giấy phép copyleft bằng `!`. Nó chỉ ghi file khi có tùy chọn yêu cầu.',
    'Writes a third-party notices file in Markdown.': 'Ghi một file thông báo bên thứ ba bằng Markdown.',
    'Writes a CycloneDX SBOM.': 'Ghi một SBOM CycloneDX.',
    "`sbom.cdx.json`, or the path in the package's `crossbind.provenance.sbom`":
        '`sbom.cdx.json`, hoặc đường dẫn trong `crossbind.provenance.sbom` của package',
    'Writes the list with each license text.': 'Ghi danh sách kèm văn bản của từng giấy phép.',
    "Exits non-zero when a license field is missing or not valid SPDX. With `-e`, also when the binary lacks a notice that a bundled runtime's license asks for.":
        'Thoát với mã khác 0 khi một trường giấy phép bị thiếu hoặc không phải SPDX hợp lệ. Với `-e`, cũng thoát như vậy khi binary thiếu một thông báo mà giấy phép của một runtime được đóng gói yêu cầu.',
    "Adds what that platform's binary links statically beyond the package graph: vendored copies and the toolchain runtime.":
        'Thêm những gì binary của nền tảng đó link tĩnh ngoài đồ thị package: các bản sao vendored và runtime của toolchain.',
    'Adds the crossbind runtime that an addon for `--platform` compiles in; without `--platform`, the one its loader bundles.':
        'Thêm runtime crossbind mà một addon cho `--platform` biên dịch kèm; nếu không có `--platform`, runtime mà trình tải của nó đóng gói.',
    "Adds what an app carries beside its packages: crossbind's runtime, Hermes, JSI's `jsi.cpp` and webview/webview, for the app `--platform` names.":
        'Thêm những gì một ứng dụng mang theo bên cạnh các package của nó: runtime của crossbind, Hermes, `jsi.cpp` của JSI và webview/webview, cho ứng dụng mà `--platform` nêu.',
    "Adds musl's libc, which a static musl executable links.":
        'Thêm libc của musl, thứ mà một file thực thi musl tĩnh link vào.',
    "With `-e node`: writes a Node-API package's `LICENSE`, `sbom.cdx.json` and the license field of its `package.json`.":
        'Với `-e node`: ghi `LICENSE`, `sbom.cdx.json` và trường license trong `package.json` của một package Node-API.',
    'clean-deps': 'clean-deps',
    '`crossbind clean-deps [names...]` deletes the dependencies `--rebuild-deps` built from source (`.crossbind/deps/`), or only the ones named. The next build uses their prebuilt archives again.':
        '`crossbind clean-deps [names...]` xóa các dependency mà `--rebuild-deps` đã build từ mã nguồn (`.crossbind/deps/`), hoặc chỉ những dependency được nêu tên. Bản build tiếp theo lại dùng các archive build sẵn của chúng.',
    docker: 'docker',
    'One container per toolchain image and project. `[image]` is `web` (the default), `android`, `android-app`, `linux` or `windows`.':
        'Một container cho mỗi image toolchain và dự án. `[image]` là `web` (mặc định), `android`, `android-app`, `linux` hoặc `windows`.',
    'creates the long-lived container that `RUNNER=DOCKER_EXEC` runs steps in':
        'tạo container tồn tại lâu dài mà `RUNNER=DOCKER_EXEC` chạy các bước trong đó',
    'starts it': 'khởi động nó',
    'stops it': 'dừng nó',
    'removes it': 'xóa nó',
    'runs one program in the web image as a build step would, in `.crossbind/build`':
        'chạy một chương trình trong image web như một bước build, trong `.crossbind/build`',
    'The default, `RUNNER=DOCKER_RUN`, needs none of these: it starts a fresh container of the pinned image for every step.':
        'Mặc định, `RUNNER=DOCKER_RUN`, không cần lệnh nào trong số này: nó khởi động một container mới của image được ghim cho mỗi bước.',
    runner: 'runner',
    'Starts `crossbind-local-runner-<role>` in the local Docker and prints the commands that point builds at it.':
        'Khởi động `crossbind-local-runner-<role>` trong Docker cục bộ và in ra các lệnh để trỏ các bản build tới nó.',
    'Stops and removes that container.': 'Dừng và xóa container đó.',
    'Writes a deploy folder for `fly`, `cloudflare`, `cloudrun` or `azure` and prints its steps with a new token. It starts nothing.':
        'Ghi một thư mục triển khai cho `fly`, `cloudflare`, `cloudrun` hoặc `azure` và in ra các bước của nó cùng một token mới. Nó không khởi động gì.',
    'Their options:': 'Các tùy chọn của chúng:',
    'The toolchain the runner has: `web`, `android`, `linux` or `windows`. Every runner command takes it.':
        'Toolchain mà runner có: `web`, `android`, `linux` hoặc `windows`. Mọi lệnh runner đều nhận nó.',
    '`start`: the port it listens on.': '`start`: cổng mà nó lắng nghe.',
    '8787 to 8790, by role': '8787 đến 8790, theo vai trò',
    '`start`: the address it listens on.': '`start`: địa chỉ mà nó lắng nghe.',
    '`start`: the token builds send to it.': '`start`: token mà các bản build gửi tới nó.',
    '`$CROSSBIND_RUNNER_TOKEN`, else a new one': '`$CROSSBIND_RUNNER_TOKEN`, hoặc nếu không thì một token mới',
    '`init`: the folder to write.': '`init`: thư mục cần ghi.',
    '`init` for `cloudflare` only: 1 to 4 vCPUs.': '`init` chỉ cho `cloudflare`: 1 đến 4 vCPU.',
    'How builds use a runner: [Remote builds](/guide/remote-builds/#own-runner).':
        'Cách các bản build dùng runner: [Build từ xa](/guide/remote-builds/#own-runner).',
    doctor: 'doctor',
    "Checks this machine and the project in the current folder for what crossbind's builds need: Node; Docker, or the runners of `RUNNER=REMOTE`; on a Mac, Xcode, CMake and `@crossbind/bridge-tools`; whether the project's config and extensions load; and for an app, its tool, `adb` and what each installer needs. An extension can add checks of its own, as `@crossbind/extension-conan` checks the `conan` on the `PATH`.":
        'Kiểm tra máy này và dự án trong thư mục hiện tại xem có đủ những gì các bản build của crossbind cần: Node; Docker, hoặc các runner của `RUNNER=REMOTE`; trên Mac là Xcode, CMake và `@crossbind/bridge-tools`; cấu hình và các extension của dự án có tải được không; và với một ứng dụng là công cụ của nó, `adb` và những gì mỗi trình cài đặt cần. Một extension có thể thêm các bước kiểm tra riêng, như `@crossbind/extension-conan` kiểm tra `conan` trong `PATH`.',
    'Each check prints a line: `✓` when it passes, `!` for a warning, which stops some builds, or `✗` for a problem, which stops a build, with what to do about it. It exits 1 on a problem. It asks nothing and changes nothing, so CI can run it too; outside a project it checks the machine alone. For the stores and the keys that sign the app, run `crossbind app store` and `crossbind app key`.':
        'Mỗi bước kiểm tra in ra một dòng: `✓` khi đạt, `!` nếu là cảnh báo (khiến một số bản build dừng lại), hoặc `✗` nếu là vấn đề (khiến bản build dừng lại), kèm theo việc cần làm. Lệnh thoát với mã 1 khi có vấn đề. Lệnh không hỏi gì và không thay đổi gì, nên CI cũng có thể chạy nó; bên ngoài một dự án, lệnh chỉ kiểm tra máy. Với các cửa hàng ứng dụng và các khóa ký ứng dụng, hãy chạy `crossbind app store` và `crossbind app key`.',
    'login, logout, usage, account': 'login, logout, usage, account',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'Đăng nhập vào crossbind cloud: nhập mã được in ra trên crossbind.dev/device, khi đã đăng nhập ở đó bằng Apple, Google hoặc GitHub, rồi gõ con số mà trang hiển thị, nên lệnh này cần một terminal. Token được giữ trong `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'Quên và thu hồi token của máy này. `--all` thu hồi token của mọi máy đã đăng nhập vào tài khoản.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'Thời gian build trên cloud của tháng này theo từng image và phần còn lại, và số lần biên dịch Playground còn lại trong hôm nay.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'Xóa tài khoản và đăng xuất mọi máy. Không có `--yes` thì nó không xóa gì.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'Chúng làm việc với `CLOUD_URL`: `https://api.crossbind.dev` trừ khi `~/.crossbind/config.json` hoặc `CROSSBIND_CLOUD_URL` chỉ định địa chỉ khác. Giới hạn, và những gì cloud lưu giữ: [Build từ xa](/guide/remote-builds/#cloud).',
    config: 'config',
    'Prints the value and default of `<key>` and of every key whose name contains it.':
        'In ra giá trị và giá trị mặc định của `<key>` và của mọi key có tên chứa nó.',
    'Sets a key in `~/.crossbind/config.json`. An unknown key is refused.':
        'Đặt một key trong `~/.crossbind/config.json`. Key không xác định sẽ bị từ chối.',
    'Removes a key, so its default applies again.': 'Xóa một key, để giá trị mặc định của nó có hiệu lực trở lại.',
    "Prints the machine settings (`system`, the default). `all` adds the project's resolved configuration and `project` prints only that, so both need a project.":
        'In ra thiết lập của máy (`system`, mặc định). `all` thêm cấu hình đã resolve của dự án và `project` chỉ in phần đó, nên cả hai đều cần một dự án.',
    'Lists every key with its description and default.': 'Liệt kê mọi key cùng mô tả và giá trị mặc định của nó.',
    'The keys:': 'Các key:',
    'Where toolchain steps run: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` or `REMOTE`. Environment: `CROSSBIND_RUNNER`.':
        'Nơi các bước toolchain chạy: `DOCKER_RUN`, `DOCKER_EXEC`, `LOCAL` hoặc `REMOTE`. Biến môi trường: `CROSSBIND_RUNNER`.',
    'Runner addresses for `RUNNER=REMOTE`. Environment: the same names with a `CROSSBIND_` prefix.':
        'Địa chỉ runner cho `RUNNER=REMOTE`. Biến môi trường: cùng các tên đó với tiền tố `CROSSBIND_`.',
    'The crossbind cloud of the account commands and cloud builds. Environment: `CROSSBIND_CLOUD_URL`.':
        'crossbind cloud của các lệnh tài khoản và các bản build trên cloud. Biến môi trường: `CROSSBIND_CLOUD_URL`.',
    'The Xcode development team iOS builds sign with.': 'Team phát triển Xcode mà các bản build iOS dùng để ký.',
    'A local wasi-sdk, 34 or later, for WASI builds under `RUNNER=LOCAL`. Environment: `CROSSBIND_WASI_SDK_PATH`.':
        'Một wasi-sdk cục bộ, 34 trở lên, cho các bản build WASI dưới `RUNNER=LOCAL`. Biến môi trường: `CROSSBIND_WASI_SDK_PATH`.',
    'A registry prefix to pull the pinned images from; the release digest stays. Environment: `CROSSBIND_REGISTRY_MIRROR`.':
        'Một tiền tố registry để kéo các image được ghim về; digest của bản phát hành vẫn giữ nguyên. Biến môi trường: `CROSSBIND_REGISTRY_MIRROR`.',
    'An image to use instead of the pinned one. Without the release digest, builds are no longer reproducible. Environment: `CROSSBIND_IMAGE_WEB` and the like.':
        'Một image dùng thay cho image được ghim. Không có digest của bản phát hành, các bản build không còn tái lập được. Biến môi trường: `CROSSBIND_IMAGE_WEB` và tương tự.',
    'Runner tokens are not keys: `CROSSBIND_TOKEN` and `CROSSBIND_TOKEN_<IMAGE>` come only from the environment.':
        'Token của runner không phải là key: `CROSSBIND_TOKEN` và `CROSSBIND_TOKEN_<IMAGE>` chỉ đến từ biến môi trường.',
    'npm create crossbind': 'npm create crossbind',
    'A separate package, `create-crossbind`, scaffolds a project from a template. It asks for a name, a folder and a template, and arguments answer in order: `<dir> <group> <framework|variant> [<variant>]`. The groups are Web, Mobile, Desktop, Backend, Cloud, Native, Library and Extension; `-- --help` lists every template. It writes the folder and prints the next steps; it installs nothing.':
        'Một package riêng, `create-crossbind`, tạo khung dự án từ một template. Nó hỏi tên, thư mục và template, và các đối số trả lời theo thứ tự: `<dir> <group> <framework|variant> [<variant>]`. Các nhóm là Web, Mobile, Desktop, Backend, Cloud, Native, Library và Extension; `-- --help` liệt kê mọi template. Nó ghi thư mục và in ra các bước tiếp theo; nó không cài gì.',
};
