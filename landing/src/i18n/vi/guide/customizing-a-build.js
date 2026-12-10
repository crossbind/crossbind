// The guide's "Customizing a build" page (src/guide/pages/customizing-a-build.js) in Vietnamese, keyed by its English.
export default {
    'Customizing a build': 'Tùy chỉnh bản build',
    "Change what crossbind builds: a setting per target, a dependency built your way, or a library's own recipe, starting with the least invasive.":
        'Thay đổi những gì crossbind build: một thiết lập theo target, một dependency được build theo cách của bạn, hoặc recipe riêng của một thư viện, bắt đầu từ cách ít can thiệp nhất.',
    'crossbind picks a default for every build flag, environment variable, path and toolchain. When one does not fit, change the least you can: a `targetSpecs` entry before a dependency override, and an override before a recipe of your own.':
        'crossbind chọn giá trị mặc định cho mọi flag build, biến môi trường, đường dẫn và toolchain. Khi một giá trị không phù hợp, hãy thay đổi ít nhất có thể: một mục `targetSpecs` trước một override dependency, và một override trước một recipe của riêng bạn.',
    'Start with the least invasive': 'Bắt đầu từ cách ít can thiệp nhất',
    'Each override makes the build differ from the default in a way that is easy to miss: a `crossbind.build.js` hook doing what `targetSpecs[].specs.binary.emccFlags` could do makes the project harder to keep and to reason about. In order of preference:':
        'Mỗi override khiến bản build khác mặc định theo một cách dễ bị bỏ sót: một hook `crossbind.build.js` làm việc mà `targetSpecs[].specs.binary.emccFlags` có thể làm khiến dự án khó duy trì và khó hiểu hơn. Theo thứ tự ưu tiên:',
    'No override: restate the constraint as a [target filter](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).':
        'Không override: diễn đạt lại ràng buộc thành một [bộ lọc target](/reference/config/overrides/#layer-1-target-filter-narrow-the-build-matrix).',
    "`targetSpecs[].specs`, for a declarative change per target, the running module's environment variables included ([targetSpecs](/reference/config/crossbind-config/#target-specs)).":
        '`targetSpecs[].specs`, cho một thay đổi khai báo theo từng target, kể cả biến môi trường của module đang chạy ([targetSpecs](/reference/config/crossbind-config/#target-specs)).',
    "`crossbind.build.js` hooks, which a library's author writes to fetch its source and run its build ([below](#recipes)).":
        'Các hook `crossbind.build.js`, mà tác giả thư viện viết để tải mã nguồn và chạy bản build của nó ([bên dưới](#recipes)).',
    "`~/.crossbind/config.json`, for this machine's defaults.":
        '`~/.crossbind/config.json`, cho các giá trị mặc định của máy này.',
    'You want to': 'Bạn muốn',
    Use: 'Cách dùng',
    'Change something for every build': 'Thay đổi một điều cho mọi bản build',
    'Probably nothing: a `targetSpecs` entry with a precise filter':
        'Có lẽ không cần gì: một mục `targetSpecs` với bộ lọc chính xác',
    'Change something for one platform, runtime or build type':
        'Thay đổi một điều cho một nền tảng, runtime hoặc loại build',
    'A `targetSpecs` entry with that filter': 'Một mục `targetSpecs` với bộ lọc đó',
    'Pass an environment variable to the running module': 'Truyền một biến môi trường cho module đang chạy',
    '`targetSpecs[].specs.env`, a function where it depends on the state':
        '`targetSpecs[].specs.env`, là một hàm khi giá trị phụ thuộc vào trạng thái',
    'Build a dependency another way, or leave it out': 'Build một dependency theo cách khác, hoặc bỏ nó ra',
    '`overrides` or `without` in `crossbind.config.js` ([below](#dependencies))':
        '`overrides` hoặc `without` trong `crossbind.config.js` ([bên dưới](#dependencies))',
    'Patch the source of a library you wrap': 'Vá mã nguồn của một thư viện bạn bọc',
    '`replaceList` or `sourceReplaceList` in its `crossbind.build.js`':
        '`replaceList` hoặc `sourceReplaceList` trong `crossbind.build.js` của nó',
    'Set the Xcode team, or pick a runner other than Docker': 'Đặt team Xcode, hoặc chọn một runner khác Docker',
    'Every override point, with what it changes and an example: [Override points](/reference/config/overrides/).':
        'Mọi điểm override, kèm những gì nó thay đổi và một ví dụ: [Điểm override](/reference/config/overrides/).',
    'Build a dependency your way': 'Build dependency theo cách của bạn',
    "An app that needs a library, as `@crossbind/extension-zlib`, built otherwise than its published prebuilt (another version, more build flags, patched sources, a feature its prebuilt lacks), or left out or replaced, says so with `overrides` and `without` in its `crossbind.config.js`. crossbind then rebuilds the named libraries from source on every platform, wasm through the bundler plugins, Android through the React Native Gradle plugin and iOS through `pod install`, and links them instead of the prebuilt ones. Both are read in the project being built alone: a library's own config changes nothing for the app that links it.":
        'Một ứng dụng cần một thư viện, như `@crossbind/extension-zlib`, được build khác với bản build sẵn đã phát hành của nó (phiên bản khác, thêm flag build, mã nguồn đã vá, một feature mà bản build sẵn không có), hoặc cần bỏ ra hay thay thế thư viện đó, sẽ khai báo điều đó bằng `overrides` và `without` trong `crossbind.config.js` của nó. Khi đó crossbind build lại các thư viện được nêu tên từ mã nguồn trên mọi nền tảng, wasm qua các plugin bundler, Android qua plugin Gradle của React Native và iOS qua `pod install`, và link chúng thay cho các bản build sẵn. Cả hai chỉ được đọc trong dự án đang build: cấu hình riêng của một thư viện không thay đổi gì cho ứng dụng link nó.',
    "A library's own features, as `gdal({ features: { jpeg2000: true, curl: false } })`, need no override: its call asks for them, and a prebuilt built otherwise rebuilds from source as one with a recipe override does ([Libraries](/reference/extension-api/libraries/#libraries)).":
        'Các feature riêng của một thư viện, như `gdal({ features: { jpeg2000: true, curl: false } })`, không cần override: lời gọi thư viện yêu cầu chúng, và một bản build sẵn được build khác đi sẽ được build lại từ mã nguồn như một thư viện có override recipe ([Thư viện](/reference/extension-api/libraries/#libraries)).',
    "Overridable recipe keys: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (append by default; `{ set: [...] }` to replace), `getBuildParams` (chained: receives the base recipe function first, then the recipe's own arguments, which it must pass on to `base`), `targetSpecs`, `export`.":
        'Các khóa recipe có thể override: `nativeVersion`, `getURL`, `buildType`, `env`, `copyToSource`, `copyToDist`, `beforeRun`, `useIOSCMake`, `sourceReplaceList`, `getExtraLibs`, `replaceList` (mặc định là nối thêm; `{ set: [...] }` để thay thế), `getBuildParams` (nối chuỗi: nhận hàm recipe gốc trước, rồi đến các tham số riêng của recipe, mà nó phải truyền tiếp cho `base`), `targetSpecs`, `export`.',
    'One-off rebuilds without a file: `CROSSBIND_REBUILD_DEPS=all` (or a comma-separated name list) as an environment variable, or `crossbind build --rebuild-deps <names>`.':
        'Build lại một lần mà không cần file: `CROSSBIND_REBUILD_DEPS=all` (hoặc một danh sách tên ngăn cách bằng dấu phẩy) làm biến môi trường, hoặc `crossbind build --rebuild-deps <names>`.',
    "In a library's own build, an override or a `without` that changes a dependency is said at each build, and stops the build npm runs before publishing (`prepublishOnly`, `prepack`): its users would link the dependency as its recipe says. The old `crossbind.overrides.js` stops the build, naming where its entries go now.":
        'Trong bản build riêng của một thư viện, một override hoặc một `without` thay đổi dependency được báo ở mỗi lần build, và làm dừng bản build mà npm chạy trước khi phát hành (`prepublishOnly`, `prepack`): người dùng thư viện sẽ link dependency theo đúng recipe của nó. File `crossbind.overrides.js` cũ làm dừng bản build, và cho biết các mục của nó giờ thuộc về đâu.',
    'How a rebuild works': 'Cách build lại hoạt động',
    "The build compiles the dependency from source into `<app>/.crossbind/deps/<name>/` and writes a `.crossbind-rebuild.json` marker, keyed by a hash of its name, `nativeVersion`, package version and override. A new release of the dependency's package rebuilds it, since its recipe can build the same upstream release otherwise, as one that adds a patch does.":
        'Bản build biên dịch dependency từ mã nguồn vào `<app>/.crossbind/deps/<name>/` và ghi một marker `.crossbind-rebuild.json`, có khóa là hash của tên, `nativeVersion`, phiên bản package và override của nó. Một bản phát hành mới của package dependency sẽ build lại nó, vì recipe của nó có thể build cùng bản phát hành gốc theo cách khác, như một recipe thêm bản vá.',
    "Every config load takes a marker whose key still matches, and the dependency's paths switch to the rebuilt `dist`. This holds across processes: Android rebuilds as Gradle configures, and CMake's configure step picks the new paths up.":
        'Mỗi lần nạp cấu hình đều dùng một marker có khóa vẫn khớp, và đường dẫn của dependency chuyển sang `dist` đã build lại. Điều này đúng giữa các process: Android build lại khi Gradle cấu hình, và bước configure của CMake nhận các đường dẫn mới.',
    "The Android plugin passes a stamp of the rebuilt set to CMake (`-DCROSSBIND_DEPS_STAMP`), so changing the overrides runs CMake's configure again, with no `.cxx` folder to clean by hand.":
        'Plugin Android truyền một dấu của tập đã build lại cho CMake (`-DCROSSBIND_DEPS_STAMP`), nên việc thay đổi các override sẽ chạy lại bước configure của CMake, không cần dọn thư mục `.cxx` bằng tay.',
    'Rebuilds go target by target: adding a platform or an ABI later compiles only the missing targets. Builds of the same dependency at once wait for each other on a lock file (`<name>.lock`).':
        'Việc build lại diễn ra theo từng target: thêm một nền tảng hoặc một ABI sau đó chỉ biên dịch các target còn thiếu. Các bản build cùng một dependency chạy cùng lúc sẽ chờ nhau qua một file khóa (`<name>.lock`).',
    'Removing an override': 'Gỡ một override',
    "An override that changes the recipe, anything beyond `rebuild: true`, changes the marker's key, so deleting it goes back to the prebuilt artifacts at the next build.":
        'Một override thay đổi recipe, tức mọi thứ ngoài `rebuild: true`, sẽ thay đổi khóa của marker, nên xóa nó sẽ quay về các artifact build sẵn ở lần build tiếp theo.',
    'A bare `{ rebuild: true }` has the key of no override, as its output is the same, so its artifacts stay in use after you delete it. To bring the prebuilt ones back, drop the cache:':
        'Một `{ rebuild: true }` đơn thuần có cùng khóa với khi không có override, vì đầu ra của nó giống hệt, nên các artifact của nó vẫn được dùng sau khi bạn xóa nó. Để lấy lại các artifact build sẵn, hãy xóa cache:',
    'Sharp edges': 'Những điểm cần lưu ý',
    '**Override functions are keyed by their source text.** A value they capture from outside does not change the key, so editing it keeps the old cache: write every value inside the function.':
        '**Khóa của hàm override là mã nguồn của nó.** Một giá trị mà hàm lấy từ bên ngoài không làm thay đổi khóa, nên sửa giá trị đó vẫn giữ cache cũ: hãy viết mọi giá trị bên trong hàm.',
    'An incomplete rebuild, as one a killed build left or one without `dist/prebuilt/CMakeLists.txt`, counts as missing and builds again; a process that only reads it logs a line and falls back to the prebuilt artifacts.':
        'Một lần build lại chưa hoàn tất, như lần mà một bản build bị dừng giữa chừng để lại hoặc lần không có `dist/prebuilt/CMakeLists.txt`, được tính là còn thiếu và sẽ build lại; một process chỉ đọc nó sẽ ghi một dòng log và quay về các artifact build sẵn.',
    'A dependency without a `crossbind.build` recipe, which publishes no source build, logs `using prebuilt` and is not rebuilt.':
        'Một dependency không có recipe `crossbind.build`, tức không phát hành bản build từ mã nguồn, sẽ ghi log `using prebuilt` và không được build lại.',
    "**iOS takes overrides as the pods install:** the podspec's prepare command runs the rebuild and vendors the xcframework. After changing `overrides` or `without`, run `pod install` again, as an Xcode build alone keeps the previous artifacts.":
        '**iOS nhận override khi các pod được cài:** lệnh prepare của podspec chạy việc build lại và mang theo xcframework. Sau khi thay đổi `overrides` hoặc `without`, hãy chạy lại `pod install`, vì chỉ build bằng Xcode sẽ giữ các artifact trước đó.',
    "A library's recipe": 'Recipe của một thư viện',
    "A library's `crossbind.build.js` says how to fetch and build the upstream code it wraps; an app never writes one. In crossbind's own libraries each platform variant has one, at `extensions/<name>/<platform>/crossbind.build.js`, which imports or extends the shared recipe in `extensions/<name>/base/build.mjs`. The build merges its exports into `config.build` of the `crossbind.config.js` beside it.":
        '`crossbind.build.js` của một thư viện cho biết cách tải và build code gốc mà nó bọc; một ứng dụng không bao giờ viết file này. Trong các thư viện của chính crossbind, mỗi biến thể nền tảng có một file, ở `extensions/<name>/<platform>/crossbind.build.js`, import hoặc mở rộng recipe dùng chung trong `extensions/<name>/base/build.mjs`. Bản build gộp các export của nó vào `config.build` của `crossbind.config.js` bên cạnh.',
    'You need to': 'Bạn cần',
    'Download an upstream tarball': 'Tải về một tarball của dự án gốc',
    'Pass CMake or configure flags': 'Truyền flag CMake hoặc configure',
    'Patch source files between the download and the build': 'Vá file mã nguồn giữa lúc tải về và lúc build',
    '`replaceList`, or `sourceReplaceList` per target in a `configure` build':
        '`replaceList`, hoặc `sourceReplaceList` theo từng target trong một bản build `configure`',
    'Backport an upstream fix the pinned release lacks':
        'Backport một bản sửa lỗi của dự án gốc mà bản phát hành được ghim chưa có',
    'Start with the simplest hook that works: most libraries need only `getURL`, `buildType` and `getBuildParams`. zlib, the smallest:':
        'Hãy bắt đầu với hook đơn giản nhất mà vẫn hoạt động: hầu hết thư viện chỉ cần `getURL`, `buildType` và `getBuildParams`. zlib, thư viện nhỏ nhất:',
    "An autotools build, as OpenSSL's, names its configure program and passes flags per platform:":
        'Một bản build autotools, như của OpenSSL, nêu chương trình configure của nó và truyền flag theo từng nền tảng:',
    "`replaceList` patches the extracted source once, for every target. A `configure` build can also patch each target's copy: `sourceReplaceList(target, depPaths)` runs after the source is copied into the target's build directory, and its `paths` are relative to that directory.":
        '`replaceList` vá mã nguồn đã giải nén một lần, cho mọi target. Một bản build `configure` cũng có thể vá bản sao của từng target: `sourceReplaceList(target, depPaths)` chạy sau khi mã nguồn được sao chép vào thư mục build của target, và các `paths` của nó là tương đối với thư mục đó.',
    'Every hook, with its arguments: [crossbind.build.js](/reference/config/crossbind-build/), and the `state` and `target` they receive: [Build state and targets](/reference/config/build-state/). Making a library package of your own: [Publishing a library](/guide/publishing-a-library/).':
        'Mọi hook, cùng các tham số của nó: [crossbind.build.js](/reference/config/crossbind-build/), và `state` cùng `target` mà chúng nhận: [Trạng thái build và target](/reference/config/build-state/). Tự tạo package thư viện: [Phát hành package](/guide/publishing-a-library/).',
    'Anti-patterns': 'Cách làm nên tránh',
    'Replacing the build runner with `build: async (state)` where `getBuildParams` would do: you re-implement what crossbind already does. Override flags first.':
        'Thay runner build bằng `build: async (state)` khi `getBuildParams` là đủ: bạn sẽ viết lại những gì crossbind đã làm. Hãy override flag trước.',
    "A project's settings in `~/.crossbind/config.json`: it is this machine's, and CI does not have it. They go in `crossbind.config.js`.":
        'Đặt thiết lập của dự án trong `~/.crossbind/config.json`: file đó là của máy này, và CI không có nó. Các thiết lập đó thuộc về `crossbind.config.js`.',
    'Emscripten flags in both `targetSpecs` and `getBuildParams`: pick one place.':
        'Flag Emscripten ở cả `targetSpecs` lẫn `getBuildParams`: hãy chọn một nơi.',
    'Editing the extracted upstream source by hand instead of with `replaceList`: a `replaceList` patch holds across version bumps, a hand edit does not.':
        'Sửa tay mã nguồn gốc đã giải nén thay vì dùng `replaceList`: một bản vá `replaceList` vẫn giữ được qua các lần nâng phiên bản, còn sửa tay thì không.',
};
