// The reference's "conan()" page (src/reference/pages/extension-options/conan.js) in Vietnamese, keyed by its English.
export default {
    'conan()': 'conan()',
    'The options of conan(), what a recipe can reach, conan.lock, types, licenses and limits.':
        'Các tùy chọn của conan(), những gì một recipe có thể truy cập, conan.lock, kiểu, giấy phép và giới hạn.',
    '`conan()` gives a project the C and C++ packages of ConanCenter. This page lists what it needs, what a recipe can reach, its lock file, the types it binds, the licenses it reports and its limits.':
        '`conan()` cung cấp cho dự án các package C và C++ của ConanCenter. Trang này liệt kê những gì nó cần, những gì một recipe có thể truy cập, file khóa của nó, các kiểu mà nó tạo binding, các giấy phép mà nó báo cáo và các giới hạn của nó.',
    Options: 'Tùy chọn',
    '`conan({ … })` takes the packages `conan:` imports, each by its Conan package name:':
        '`conan({ … })` nhận các package mà `conan:` import, mỗi package theo tên package Conan của nó:',
    'A value is a version, a Conan version range, or `{ version, options, cmake }`. `options` holds options the recipe defines. `cmake` holds CMake variables for what the recipe has no option for, as in `cmake: { HDF5_ENABLE_THREADS: false }`.':
        'Một giá trị là một phiên bản, một khoảng phiên bản Conan hoặc `{ version, options, cmake }`. `options` chứa các tùy chọn mà recipe định nghĩa. `cmake` chứa các biến CMake cho những gì recipe không có tùy chọn, như `cmake: { HDF5_ENABLE_THREADS: false }`.',
    "Where the project links the zlib port, as `gdal()` and `tiff()` do, packages that require zlib are built against it, at the port's version.":
        'Khi dự án link port zlib, như `gdal()` và `tiff()`, các gói cần zlib được build với port đó, theo phiên bản của port.',
    "A library or an extension the project uses may declare packages of its own the same way, as gdal's `jpeg2000` feature declares openjpeg. Each package is installed once: the project's own declaration wins, else the highest version where their options agree, which a line says; options that differ stop the build until the project declares the package.":
        'Một thư viện hoặc một extension mà dự án dùng có thể khai báo package riêng theo cùng cách, như feature `jpeg2000` của gdal khai báo openjpeg. Mỗi package được cài một lần: khai báo riêng của dự án được ưu tiên, nếu không thì phiên bản cao nhất khi các tùy chọn của chúng khớp nhau, điều mà một dòng thông báo nêu ra; các tùy chọn khác nhau sẽ làm dừng bản build cho tới khi dự án khai báo package đó.',
    'An option the recipe does not have stops the build after `conan install`. A default option the recipe drops for a target, as zlib drops `fPIC` on Windows, is skipped there.':
        'Một tùy chọn mà recipe không có sẽ làm dừng bản build sau `conan install`. Một tùy chọn mặc định mà recipe bỏ đi với một target, như zlib bỏ `fPIC` trên Windows, sẽ được bỏ qua ở đó.',
    "`conan:<package>/<header>` names a header under the package's include directory, subdirectories included: `conan:libxml2/libxml/parser.h`.":
        '`conan:<package>/<header>` chỉ một file header trong thư mục include của package, kể cả thư mục con: `conan:libxml2/libxml/parser.h`.',
    'Importing a package that `conan({ … })` does not declare fails the build. A package that another one requires, as zlib under libpng, is built and linked either way, and importable once it is declared.':
        'Import một package mà `conan({ … })` không khai báo sẽ làm bản build thất bại. Một package mà package khác yêu cầu, như zlib dưới libpng, vẫn được build và link, và import được khi đã được khai báo.',
    'A `conan:` import in a project that does not list conan stops the build, naming `crossbind add @crossbind/extension-conan`.':
        'Một import `conan:` trong dự án không khai báo conan sẽ làm dừng bản build, kèm lệnh `crossbind add @crossbind/extension-conan`.',
    '`shared` is not an option you can set: every package links statically into the module.':
        '`shared` không phải là tùy chọn bạn có thể đặt: mọi package đều được link tĩnh vào module.',
    Requirement: 'Yêu cầu',
    'With the default Docker runner, web, Android, Linux addon and Windows addon builds need nothing installed: the toolchain images carry Conan (2.33, from image family 1.0.11). iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH` (`brew install conan`, or `pipx install conan`); a Conan release older than your Xcode still takes its clang. `crossbind doctor` says whether the `conan` on the `PATH` does. The first build of a package needs the network, for ConanCenter and the sources its recipe downloads.':
        'Với runner Docker mặc định, bản build web, Android, addon Linux và addon Windows không cần cài gì: các image toolchain có sẵn Conan (2.33, từ họ image 1.0.11). Package iOS và macOS được build trên máy Mac của bạn bằng Xcode với mọi runner, nên chúng cần Conan 2.19 trở lên và CMake trong `PATH` (`brew install conan`, hoặc `pipx install conan`); một bản phát hành Conan cũ hơn Xcode của bạn vẫn nhận clang của Xcode đó. `crossbind doctor` cho biết `conan` trong `PATH` có đáp ứng không. Lần build đầu tiên của một package cần mạng, cho ConanCenter và mã nguồn mà recipe của nó tải về.',
    "Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`. Android, Linux and Windows packages are refused there: they need the images' NDK, sysroots and llvm-mingw.":
        'Dưới `RUNNER=local`, bản build web cần Conan 2.19 trở lên, Emscripten và CMake trong `PATH`. Package Android, Linux và Windows bị từ chối ở đó: chúng cần NDK, sysroot và llvm-mingw của các image.',
    'What a recipe can reach': 'Một recipe có thể chạm tới những gì',
    "A recipe is Python, and it runs the package's own build system. crossbind keeps that away from everything else:":
        'Một recipe là code Python, và nó chạy hệ thống build riêng của package. crossbind giữ nó tách biệt khỏi mọi thứ khác:',
    "Every `conan install` gets a work directory and a Conan home of its own, both deleted when it ends. Plugins, hooks, remotes or settings a recipe writes there never reach the next install, and no remote login carries over: packages come from ConanCenter, Conan's default remote.":
        'Mỗi lần `conan install` có thư mục làm việc và Conan home riêng, cả hai bị xóa khi kết thúc. Plugin, hook, remote hay thiết lập mà một recipe ghi vào đó không bao giờ tới được lần cài tiếp theo, và không có lần đăng nhập remote nào được giữ lại: package đến từ ConanCenter, remote mặc định của Conan.',
    "With the default `RUNNER=docker`, the container sees the package store and that work directory, not your project. What it reports back is checked before anything is copied: names and library names must be plain names, and every path, links followed, must stay inside the package's own folder in the store.":
        'Với `RUNNER=docker` mặc định, container thấy kho package và thư mục làm việc đó, không thấy dự án của bạn. Những gì nó báo lại được kiểm tra trước khi sao chép bất cứ thứ gì: tên và tên thư viện phải là tên thuần, và mọi đường dẫn, sau khi đi theo các liên kết, phải nằm trong thư mục riêng của package trong kho.',
    'A define a recipe declares for the code that uses it reaches your compile as one argument, and only as a plain name with a plain value (letters, digits and `_`, and `. + - / , :` in the value); any other is left out, with a notice.':
        'Một define mà recipe khai báo cho code dùng nó sẽ tới lần biên dịch của bạn dưới dạng một đối số, và chỉ khi là một tên thuần với giá trị thuần (chữ cái, chữ số và `_`, cùng `. + - / , :` trong giá trị); mọi define khác bị bỏ qua, kèm một thông báo.',
    "The store itself is shared and writable: a recipe built for one project can change what another project later takes from it, as a crate's build script can change cargo's registry cache. Delete `~/.crossbind/cache/conan/store` to build every package again.":
        'Bản thân kho được dùng chung và ghi được: một recipe được build cho một dự án có thể thay đổi những gì dự án khác lấy từ đó về sau, như build script của một crate có thể thay đổi cache registry của cargo. Hãy xóa `~/.crossbind/cache/conan/store` để build lại mọi package.',
    'With `CROSSBIND_RUNNER=docker-exec`, conan runs in the long-lived container the runner starts for the workspace.':
        'Với `CROSSBIND_RUNNER=docker-exec`, Conan chạy trong container tồn tại lâu dài mà runner khởi động cho workspace.',
    "With `RUNNER=remote`, conan runs on the runner of the package's image: the work directory travels, sources and build folders stay on the runner, and the built packages come back into the local store ([Remote builds](/guide/remote-builds/)).":
        'Với `RUNNER=remote`, conan chạy trên runner của image của package: thư mục làm việc được gửi đi, mã nguồn và thư mục build ở lại trên runner, còn các package đã build quay về kho cục bộ ([Build từ xa](/guide/remote-builds/)).',
    'With `RUNNER=local`, and for iOS and macOS whatever the runner, recipes run on your machine with your permissions, like any other host build.':
        'Với `RUNNER=local`, và với iOS và macOS bất kể runner nào, các recipe chạy trên máy của bạn với quyền của bạn, như mọi bản build khác trên máy host.',
    'conan.lock': 'conan.lock',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it and add requirements it does not list yet; delete it to resolve every version again.':
        'Lần cài đầu tiên ghi `conan.lock` bên cạnh `crossbind.config.js`. Nó ghim phiên bản và bản sửa đổi recipe của mọi package: hãy commit nó. Các lần cài sau tuân theo nó và thêm các yêu cầu mà nó chưa liệt kê; xóa nó để resolve lại mọi phiên bản.',
    Types: 'Kiểu',
    "Each `conan:` import is typed by an ambient module, `declare module 'conan:zlib/zlib.h'`, under `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes (see [TypeScript](/reference/js/typescript/)).":
        "Mỗi import `conan:` có kiểu dữ liệu nhờ một ambient module, `declare module 'conan:zlib/zlib.h'`, dưới `.crossbind/conan/types/`, thư mục mà `@crossbind/typescript-config` bao gồm (xem [TypeScript](/reference/js/typescript/)).",
    "The declarations list every bindable function of the header, even before the app imports it; only the imported ones are compiled in. A package's `ignoredDeclarations` still apply.":
        'Các khai báo liệt kê mọi hàm có thể tạo binding của file header, kể cả trước khi ứng dụng import nó; chỉ những hàm được import mới được biên dịch vào. `ignoredDeclarations` của một package vẫn được áp dụng.',
    Licenses: 'Giấy phép',
    "`crossbind licenses` lists every Conan package of the build with the license its recipe declares (a recipe's list as all of them, joined with `AND`), the source URL and SHA-256 the recipe downloads, and the license texts the package ships. The SBOM names it `pkg:conan/<package>@<version>`. It reads what the last build installed, so on a fresh checkout build first; until then it stops with an error instead of leaving the packages out.":
        '`crossbind licenses` liệt kê mọi package Conan của bản build cùng giấy phép mà recipe của nó khai báo (danh sách giấy phép của một recipe được tính là tất cả, nối bằng `AND`), URL mã nguồn và SHA-256 mà recipe tải về, và các văn bản giấy phép mà package mang theo. SBOM gọi nó là `pkg:conan/<package>@<version>`. Nó đọc những gì bản build gần nhất đã cài, nên với một bản checkout mới hãy build trước; cho tới lúc đó, nó dừng lại với một lỗi thay vì bỏ sót các package.',
    Limits: 'Giới hạn',
    'No WASI builds: Conan has no WASI target at all, so `-p wasi` stops while conan is listed.':
        'Không có bản build WASI: Conan hoàn toàn không có target WASI, nên `-p wasi` dừng lại khi conan còn được khai báo.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails the build with Conan's own error. The recipe's options can often switch the failing part off.":
        'Một recipe không build được cho Emscripten, NDK, iOS, macOS, một sysroot Linux hoặc llvm-mingw sẽ làm bản build thất bại với chính thông báo lỗi của Conan. Các tùy chọn của recipe thường có thể tắt phần bị lỗi.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added, so a package that needs one there stops the build at its symbols.":
        'Bản build web và React Native chỉ link chính các archive của package: các thư viện hệ thống và framework Apple mà recipe của nó yêu cầu không được thêm vào, nên một package cần một trong số đó ở đây sẽ làm dừng bản build tại các symbol của nó.',
    "A header binds as far as a prebuilt library's headers do ([C++ types](/reference/bindings/cpp/)): C APIs bind, and variadic functions such as `gzprintf` when imported by name; templates do not.":
        'Một file header có binding ở mức file header của một thư viện build sẵn có ([Kiểu C++](/reference/bindings/cpp/)): C API có binding, và cả hàm variadic như `gzprintf` khi được import theo tên; template thì không.',
    'Packages come from ConanCenter only; another remote or a login to one is not supported.':
        'Package chỉ đến từ ConanCenter; một remote khác, hoặc đăng nhập vào một remote, không được hỗ trợ.',
};
