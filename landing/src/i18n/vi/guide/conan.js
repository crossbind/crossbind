// The guide's "ConanCenter" page (src/guide/pages/conan.js) in Vietnamese, keyed by its English.
export default {
    ConanCenter: 'ConanCenter',
    'Import a C or C++ library from ConanCenter with the conan: scheme, built from source by crossbind.':
        'Import một thư viện C hoặc C++ từ ConanCenter bằng scheme conan:, được crossbind build từ mã nguồn.',
    "Declare a ConanCenter package in `conan({ … })` in `crossbind.config.js` and import its headers with the `conan:` prefix. crossbind builds the package from source, links it statically and binds the header like a prebuilt library's.":
        'Khai báo một package ConanCenter trong `conan({ … })` trong `crossbind.config.js` và import các file header của nó với tiền tố `conan:`. crossbind build package từ mã nguồn, link tĩnh nó và đưa file header sang JavaScript như file header của một thư viện build sẵn.',
    'What you need': 'Những gì bạn cần',
    'With the default Docker runner, web, Android, Linux and Windows builds need nothing installed: the images carry Conan. iOS and macOS packages build on your Mac with Xcode on any runner, so they need Conan 2.19 or later and CMake on the `PATH`. The first build of a package needs the network.':
        'Với runner Docker mặc định, bản build web, Android, Linux và Windows không cần cài gì: các image có sẵn Conan. Package iOS và macOS được build trên máy Mac của bạn bằng Xcode với mọi runner, nên chúng cần Conan 2.19 trở lên và CMake trong `PATH`. Lần build đầu tiên của một package cần mạng.',
    'Under `RUNNER=local`, web builds need Conan 2.19 or later, Emscripten and CMake on the `PATH`; Android, Linux and Windows packages cannot build there.':
        'Dưới `RUNNER=local`, bản build web cần Conan 2.19 trở lên, Emscripten và CMake trong `PATH`; package Android, Linux và Windows không build được ở đó.',
    'Declare the package': 'Khai báo package',
    "`crossbind add @crossbind/extension-conan` installs conan and lists it; its call holds what `conan:` imports. The key is the Conan package name; the value is a version, a Conan version range, or `{ version, options }` with the recipe's options as strings, numbers or booleans.":
        '`crossbind add @crossbind/extension-conan` cài conan và khai báo nó; lời gọi của nó chứa những gì `conan:` import. Khóa là tên package Conan; giá trị là một phiên bản, một khoảng phiên bản Conan, hoặc `{ version, options }` với các tùy chọn của recipe dưới dạng chuỗi, số hoặc boolean.',
    '`shared` cannot be set: every package links statically.': 'Không đặt được `shared`: mọi package đều link tĩnh.',
    'Import a header': 'Import một file header',
    "`conan:<package>/<header>` names a header in the package's include folder, subfolders included: `conan:libxml2/libxml/parser.h`. Importing a package that `conan({ … })` does not declare fails the build. A package another one requires (zlib under libpng) is built and linked either way; declare it to import it too. A library your project lists may declare packages to conan as well: each builds once, as your project declares it, or else at the highest version where the options agree.":
        '`conan:<package>/<header>` chỉ một file header trong thư mục include của package, kể cả thư mục con: `conan:libxml2/libxml/parser.h`. Import một package mà `conan({ … })` không khai báo sẽ làm bản build thất bại. Một package mà package khác cần (zlib dưới libpng) vẫn được build và link; hãy khai báo nó nếu bạn cũng muốn import nó. Một thư viện mà dự án của bạn khai báo cũng có thể khai báo package cho conan: mỗi package được build một lần, theo cách dự án của bạn khai báo, nếu không thì ở phiên bản cao nhất mà các tùy chọn khớp nhau.',
    'The header binds like any [library header](/guide/cpp/#imports). Without a bundler, Node.js resolves `conan:` imports through the hooks `crossbind build -o node` writes ([Node.js](/guide/node/)).':
        'File header tạo binding như mọi [file header của thư viện](/guide/cpp/#imports). Không có bundler, Node.js resolve các import `conan:` qua các hook mà `crossbind build -o node` ghi ra ([Node.js](/guide/node/)).',
    'Through your own header': 'Qua file header của riêng bạn',
    "Every package's headers are on your native include path, so your own header can use them. That is also how to reach what cannot bind directly, such as templates and header-only libraries:":
        'File header của mọi package đều nằm trong đường dẫn include native của bạn, nên file header của bạn dùng được chúng. Đó cũng là cách dùng những gì không tạo binding trực tiếp được, như template và thư viện chỉ có header:',
    "An exception thrown inside a package, such as libfmt's `fmt::format_error`, reaches your `catch`. Your sources compile with the defines a recipe declares for its users, such as libcurl's `CURL_STATICLIB` on Windows.":
        'Một exception được throw bên trong package, như `fmt::format_error` của libfmt, sẽ đến được `catch` của bạn. Mã nguồn của bạn được biên dịch với các define mà một recipe khai báo cho người dùng của nó, như `CURL_STATICLIB` của libcurl trên Windows.',
    'React Native and Node.js': 'React Native và Node.js',
    "The same imports work in a React Native app on Android and iOS. Android packages build for API level 31: in an app with a lower `minSdkVersion`, a package that calls a newer libc function fails to link. iOS packages build for iOS 15.1, device and simulator, and the `react-native-crossbind` pod links their archives; Metro reads Android's headers for arm64-v8a, so those packages build even for an app that builds x86_64 alone. The native build installs the packages before Metro bundles the bridges, and a Metro server started before that first build picks them up once they are staged.":
        'Cùng các import đó hoạt động trong ứng dụng React Native trên Android và iOS. Package Android được build cho API level 31: trong một ứng dụng có `minSdkVersion` thấp hơn, một package gọi hàm libc mới hơn sẽ không link được. Package iOS được build cho iOS 15.1, cho thiết bị và simulator, và pod `react-native-crossbind` link các archive của chúng; Metro đọc header Android cho arm64-v8a, nên các package đó vẫn được build ngay cả với ứng dụng chỉ build x86_64. Bản build native cài các package trước khi Metro đóng gói các cầu nối, và một Metro server khởi động trước bản build đầu tiên đó sẽ nhận chúng khi chúng đã vào chỗ.',
    'A [Node.js addon](/guide/node/#addon) for macOS, Linux or Windows links the packages for its target, with the system libraries their recipes ask for. Their symbols stay inside the addon, so they never clash with the zlib and OpenSSL that Node.js exports.':
        'Một [addon Node.js](/guide/node/#addon) cho macOS, Linux hoặc Windows link các package cho target của nó, cùng các thư viện hệ thống mà recipe của chúng yêu cầu. Các symbol của chúng nằm trong addon, nên không bao giờ xung đột với zlib và OpenSSL mà Node.js export.',
    'What a build does': 'Một bản build làm gì',
    "Packages install as a build starts: Vite's and Rollup's `buildStart`, Webpack's and Rspack's `beforeRun` and `watchRun`, `crossbind build`, and a React Native app's Gradle or Xcode build each run `conan install` for every release target they need, with a profile crossbind writes from its own toolchain:":
        'Package được cài khi một bản build bắt đầu: `buildStart` của Vite và Rollup, `beforeRun` và `watchRun` của Webpack và Rspack, `crossbind build` và bản build Gradle hoặc Xcode của ứng dụng React Native đều chạy `conan install` cho mọi target release mà chúng cần, với một profile mà crossbind ghi từ toolchain của chính nó:',
    Target: 'Target',
    Built: 'Nơi build',
    With: 'Bằng',
    wasm: 'wasm',
    'in the web image': 'trong image web',
    "the image's `emcc`, `-fwasm-exceptions -msimd128`, `-pthread` on `mt`, `-sMEMORY64=1` on wasm64":
        '`emcc` của image, `-fwasm-exceptions -msimd128`, `-pthread` với `mt`, `-sMEMORY64=1` với wasm64',
    Android: 'Android',
    'in the android image': 'trong image android',
    "its NDK through the NDK's own CMake toolchain, API level 31 and `c++_static`":
        'NDK của image qua toolchain CMake riêng của NDK, API level 31 và `c++_static`',
    iOS: 'iOS',
    'on your Mac': 'trên máy Mac của bạn',
    'the clang and archive tools of `/Applications/Xcode.app`, arm64, iOS 15.1 and `libc++`':
        'clang và các công cụ archive của `/Applications/Xcode.app`, arm64, iOS 15.1 và `libc++`',
    'Linux addons': 'Addon Linux',
    'in the linux image': 'trong image linux',
    'clang against the glibc 2.28 or musl sysroot, with `libc++`, `-fPIC` and `-pthread`':
        'clang với sysroot glibc 2.28 hoặc musl, cùng `libc++`, `-fPIC` và `-pthread`',
    'macOS addons': 'Addon macOS',
    'the clang `xcode-select` picks, for macOS 11.0, with `libc++` and `-pthread`':
        'clang mà `xcode-select` chọn, cho macOS 11.0, với `libc++` và `-pthread`',
    'Windows addons': 'Addon Windows',
    'in the windows image': 'trong image windows',
    'llvm-mingw clang, with `libc++` and `-pthread`': 'clang của llvm-mingw, với `libc++` và `-pthread`',
    "Each matches the archives of crossbind's own libraries, and every package links in statically. On a Mac, Conan finds Xcode's `ar`, `nm`, `ranlib` and `strip` ahead of any on your `PATH`, such as Homebrew's binutils, whose archives Apple's linker cannot read, and CMake and pkg-config leave out what Homebrew and MacPorts installed.":
        'Mỗi cấu hình khớp với các archive của chính các thư viện crossbind, và mọi package đều được link tĩnh. Trên máy Mac, Conan tìm `ar`, `nm`, `ranlib` và `strip` của Xcode trước mọi công cụ cùng tên trong `PATH` của bạn, như binutils của Homebrew, có archive mà linker của Apple không đọc được, và CMake cùng pkg-config bỏ qua những gì Homebrew và MacPorts đã cài.',
    'ConanCenter publishes no binaries for these toolchains, so the first build of a package compiles it from source, slower in the android image, which runs emulated on Apple silicon. crossbind copies each package to `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, the layout of a prebuilt library, and links it like one. Built packages stay in `~/.crossbind/cache/conan/store`, shared by every project (`~/.crossbind/cache/conan-local/store` for iOS, macOS and `RUNNER=local`). A target installs again only when the packages declared to conan, the toolchain or `conan.lock` change. A debug build links the release archives. Where the headers of a package change with `NDEBUG`, as those of joltphysics do, that build compiles your code with `NDEBUG` too and says so. `assert()` is off then: a file that needs it puts `#undef NDEBUG` and `#include <cassert>` after the headers of the package.':
        'ConanCenter không phát hành binary cho các toolchain này, nên bản build đầu tiên của một package biên dịch nó từ mã nguồn, chậm hơn trong image android, vốn chạy giả lập trên Apple silicon. crossbind sao chép mỗi package vào `.crossbind/conan/packages/<package>/dist/prebuilt/<target>/`, bố cục của một thư viện build sẵn, và link nó như một thư viện build sẵn. Các package đã build được giữ trong `~/.crossbind/cache/conan/store`, dùng chung cho mọi dự án (`~/.crossbind/cache/conan-local/store` cho iOS, macOS và `RUNNER=local`). Một target chỉ cài lại khi các package khai báo cho conan, toolchain hoặc `conan.lock` thay đổi. Một bản build debug link các archive bản release. Khi các header của một package thay đổi theo `NDEBUG`, như của joltphysics, bản build đó cũng biên dịch mã của bạn với `NDEBUG` và thông báo điều này. Khi đó `assert()` bị tắt: tệp nào cần nó thì đặt `#undef NDEBUG` và `#include <cassert>` sau các header của package.',
    "Each install writes Conan's whole log to `.crossbind/conan/logs/<target>.log`; a failed one also prints its end.":
        'Mỗi lần cài ghi toàn bộ log của Conan vào `.crossbind/conan/logs/<target>.log`; một lần cài thất bại còn in ra phần cuối của nó.',
    'What a recipe can reach': 'Một recipe có thể chạm tới những gì',
    "A recipe is Python that runs the package's own build system, so crossbind fences it in as far as the runner allows:":
        'Một recipe là code Python chạy hệ thống build riêng của package, nên crossbind rào nó lại trong phạm vi runner cho phép:',
    'Each `conan install` gets a work directory and a Conan home of its own, deleted when it ends: plugins, hooks, remotes or settings a recipe writes never reach the next install.':
        'Mỗi lần `conan install` có thư mục làm việc và Conan home riêng, bị xóa khi kết thúc: plugin, hook, remote hay thiết lập mà một recipe ghi ra không bao giờ đến được lần cài tiếp theo.',
    'In the default Docker runner the container sees the package store and that work directory, not your project, and every path it reports back is checked before anything is copied. A [remote runner](/guide/remote-builds/) sends back only the built packages.':
        'Trong runner Docker mặc định, container thấy kho package và thư mục làm việc đó, không thấy dự án của bạn, và mọi đường dẫn nó báo lại đều được kiểm tra trước khi sao chép bất cứ thứ gì. Một [runner từ xa](/guide/remote-builds/) chỉ gửi lại các package đã build.',
    'The store is shared and writable, so a recipe built for one project can change what another later takes from it. Delete `~/.crossbind/cache/conan/store` to build every package again.':
        'Kho package được dùng chung và ghi được, nên một recipe được build cho một dự án có thể thay đổi những gì dự án khác lấy từ đó về sau. Hãy xóa `~/.crossbind/cache/conan/store` để build lại mọi package.',
    'Under `RUNNER=local`, and for iOS and macOS on any runner, recipes run on your machine with your permissions.':
        'Dưới `RUNNER=local`, và cho iOS và macOS với mọi runner, các recipe chạy trên máy của bạn với quyền của bạn.',
    'The lockfile': 'Lockfile',
    'The first install writes `conan.lock` next to `crossbind.config.js`. It pins the version and recipe revision of every package: commit it. Later installs follow it; delete it to resolve every version again.':
        'Lần cài đầu tiên ghi `conan.lock` bên cạnh `crossbind.config.js`. Nó ghim phiên bản và bản sửa đổi recipe của mọi package: hãy commit nó. Các lần cài sau tuân theo nó; xóa nó để resolve lại mọi phiên bản.',
    TypeScript: 'TypeScript',
    'Each `conan:` import is typed by a declaration in `.crossbind/conan/types/`, which `@crossbind/typescript-config` includes; a tsconfig with its own `include` needs `.crossbind/conan/types/**/*.d.ts` in it. The types list every function of the header, but only the ones you import are compiled in.':
        'Mỗi import `conan:` có kiểu dữ liệu nhờ một khai báo trong `.crossbind/conan/types/`, thư mục mà `@crossbind/typescript-config` bao gồm; một tsconfig có `include` riêng cần có `.crossbind/conan/types/**/*.d.ts` trong đó. Các kiểu liệt kê mọi hàm của file header, nhưng chỉ những hàm bạn import mới được biên dịch vào.',
    Licenses: 'Giấy phép',
    '`crossbind licenses` lists every Conan package of the build with its license, source and license texts. It reads what the last build installed, so on a fresh checkout build first ([CLI](/reference/cli/licenses/)).':
        '`crossbind licenses` liệt kê mọi package Conan của bản build cùng giấy phép, mã nguồn và văn bản giấy phép của nó. Nó đọc những gì bản build gần nhất đã cài, nên với một bản checkout mới hãy build trước ([CLI](/reference/cli/licenses/)).',
    Limits: 'Giới hạn',
    'No WASI: Conan has no WASI target, so `crossbind build -p wasi` stops while conan is listed.':
        'Không có WASI: Conan không có target WASI, nên `crossbind build -p wasi` dừng lại khi conan còn được khai báo.',
    "A recipe that does not build for Emscripten, the NDK, iOS, macOS, a Linux sysroot or llvm-mingw fails with Conan's own error; its options can often switch the failing part off.":
        'Một recipe không build được cho Emscripten, NDK, iOS, macOS, một sysroot Linux hoặc llvm-mingw sẽ lỗi với chính thông báo lỗi của Conan; các tùy chọn của nó thường có thể tắt phần bị lỗi.',
    "Web and React Native builds link a package's own archives only: the system libraries and Apple frameworks its recipe asks for are not added.":
        'Bản build web và React Native chỉ link chính các archive của package: các thư viện hệ thống và framework Apple mà recipe của nó yêu cầu không được thêm vào.',
    "A header binds as far as a prebuilt library's does: C APIs bind, variadic functions when imported by name, templates do not.":
        'Một file header tạo binding đến mức một thư viện build sẵn làm được: C API có binding, hàm variadic có binding khi được import theo tên, template thì không.',
    'Packages come from ConanCenter only; another remote, or a login to one, is not supported.':
        'Package chỉ đến từ ConanCenter; một remote khác, hoặc đăng nhập vào một remote, không được hỗ trợ.',
};
