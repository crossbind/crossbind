// The guide's "Prebuilt libraries" page (src/guide/pages/prebuilt-libraries.js) in Vietnamese, keyed by its English.
export default {
    'Prebuilt libraries': 'Thư viện build sẵn',
    'Use a prebuilt C or C++ library from npm: add it, import its headers.':
        'Dùng một thư viện C hoặc C++ build sẵn từ npm: thêm nó, import các file header của nó.',
    "18 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. `crossbind add` installs one with its package for each platform you build and lists it in `crossbind.config.js`; then import the library's own headers.":
        '18 thư viện native được phát hành dưới dạng package npm build sẵn: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF và nhiều thư viện khác. `crossbind add` cài một thư viện cùng package của nó cho từng nền tảng bạn build và khai báo nó trong `crossbind.config.js`; sau đó import chính các file header của thư viện.',
    'Add, import': 'Thêm, import',
    '`crossbind add` installs the library with its packages for the platforms the project builds, the web, Android and iOS unless `-p` names others, and lists it in `extensions`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        '`crossbind add` cài thư viện cùng các package của nó cho những nền tảng mà dự án build, gồm web, Android và iOS trừ khi `-p` nêu nền tảng khác, và khai báo nó trong `extensions`. Bản build của bạn chỉ biên dịch binding cho các file header bạn import, và link thư viện build sẵn.',
    "The path after `@crossbind/extension-gdal/` is relative to the library's include folder: `@crossbind/extension-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/cpp/#imports).":
        'Đường dẫn sau `@crossbind/extension-gdal/` là tương đối so với thư mục include của thư viện: `@crossbind/extension-gdal/gdal.h` chính là `gdal.h` của GDAL. Chỉ những gì bạn import mới có binding; xem [file header của thư viện tạo binding cho những gì](/guide/cpp/#imports).',
    'Meta package and platform variants': 'Meta package và các biến thể nền tảng',
    'Each library is a family. The meta package, `@crossbind/extension-gdal`, holds the recipe and the license metadata, gives the name you import headers by and is what your config lists; every platform package depends on it. Each build links the platform package of its target: `-p` installs those of other platforms, and a build for a platform whose package is missing stops, naming it.':
        'Mỗi thư viện là một họ. Package meta, `@crossbind/extension-gdal`, chứa recipe và metadata giấy phép, cung cấp tên mà bạn dùng để import file header và là thứ cấu hình của bạn khai báo; mọi package nền tảng đều phụ thuộc vào nó. Mỗi bản build link package nền tảng của target của nó: `-p` cài package của các nền tảng khác, và một bản build cho nền tảng thiếu package sẽ dừng lại và nêu tên package đó.',
    'The recipe, the license metadata, the header name and what your config lists. Installed with every variant.':
        'Recipe, metadata giấy phép, tên file header và những gì cấu hình của bạn khai báo. Được cài cùng mọi biến thể.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Thư viện wasm32, `st` và `mt`, cho trình duyệt, Node.js và edge.',
    'arm64-v8a and x86_64 libraries, and armeabi-v7a ones for TVs, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Thư viện arm64-v8a và x86_64, cùng thư viện armeabi-v7a cho TV, cho [Ứng dụng](/guide/apps/) và [React Native](/guide/react-native/).',
    'Device and simulator libraries, for [Apps](/guide/apps/) and [React Native](/guide/react-native/).':
        'Thư viện cho thiết bị và simulator, cho [Ứng dụng](/guide/apps/) và [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Apps](/guide/apps/) (all but `-linuxmusl`), [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Thư viện arm64 và x64, cho [Ứng dụng](/guide/apps/) (trừ `-linuxmusl`), [addon Node.js](/guide/node/#addon), [Electron](/guide/electron/) và [file thực thi native](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Thư viện `wasm32-wasip3`, cho các lệnh và component [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addon Node-API build sẵn: Node.js mà không cần build gì.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Các công cụ dòng lệnh của dự án gốc, dưới dạng lệnh npm chạy trên wasmtime.',
    Licenses: 'Giấy phép',
    "A library's npm `license` field is its upstream license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/reference/cli/licenses/)).":
        'Trường `license` trên npm của một thư viện là giấy phép gốc của nó, và mỗi package nền tảng phát hành văn bản giấy phép dưới dạng `LICENSE` (của GDAL còn có giấy phép của các thư viện mà nó biên dịch kèm, trong `dist/licenses/`). Package không kèm file thông báo hay SBOM: hãy tạo chúng cho những gì bản build của bạn link bằng `crossbind licenses --notices --sbom`, lệnh này cũng đánh dấu các giấy phép copyleft như LGPL của GEOS và libiconv ([CLI](/reference/cli/licenses/)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing-a-library/).':
        'Thư viện của bạn cũng có thể được phát hành theo cùng cách: xem [Phát hành package](/guide/publishing-a-library/).',
    'The catalog': 'Danh mục',
    "[The catalog](/extensions/#libraries) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Danh mục](/extensions/#libraries) liệt kê mọi thư viện cùng phiên bản gốc và giấy phép. Trang của mỗi thư viện có các lệnh cài đặt cho mọi nền tảng và, nếu có, các ứng dụng chạy trực tiếp trong trình duyệt, ví dụ minh họa và công cụ dòng lệnh.',
    'Nothing to build': 'Không cần build',
    'Two kinds of package need no crossbind build. Every library but Apache Arrow has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} libraries, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Hai loại package không cần bản build crossbind nào. Mỗi thư viện, trừ Apache Arrow, có một package `-standalone-napi` cho Node.js: npm cài addon build sẵn cho máy của bạn, và package export mọi hàm, class và hằng số trong các file header công khai ([Node.js](/guide/node/#addon)). Với {count} thư viện, một package `-standalone-wasi` phát hành các công cụ dòng lệnh của dự án gốc dưới dạng lệnh npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) chạy trên wasmtime ([File thực thi](/guide/executables/#tools)). Cả hai đều kèm SBOM và một trường `license` bao trùm mọi thứ được link vào.',
    'Rebuilding from source': 'Build lại từ mã nguồn',
    "A library's features turn on what its prebuilt leaves out, or off what it has: `gdal({ features: { jpeg2000: true, curl: false } })`. A library asked for features other than its prebuilt's, or named in `overrides` to change its version, a flag or a patch, is rebuilt from source into `.crossbind/deps/` for each platform you build, and linked instead.":
        'Feature của một thư viện bật những gì bản build sẵn của nó bỏ ra, hoặc tắt những gì nó có: `gdal({ features: { jpeg2000: true, curl: false } })`. Một thư viện được yêu cầu feature khác với bản build sẵn, hoặc được nêu trong `overrides` để đổi phiên bản, một flag hay một patch, sẽ được build lại từ mã nguồn vào `.crossbind/deps/` cho mỗi nền tảng bạn build, và được link thay thế.',
    "A feature can bring a library of its own, whose platform packages your project installs: GDAL's `parquet` takes `@crossbind/extension-arrow-wasm` on the web. A build that misses one stops and names it.":
        'Một feature có thể kéo theo thư viện riêng, và dự án của bạn cài các package nền tảng của thư viện đó: `parquet` của GDAL cần `@crossbind/extension-arrow-wasm` trên web. Bản build thiếu một package sẽ dừng lại và nêu tên package đó.',
    '`without` leaves a library out wherever the graph links it. `overrides` and `without` are read in the project being built alone, and stop the publish of a library that has them. `crossbind build --rebuild-deps <names>` rebuilds once without an override. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`without` bỏ một thư viện ở mọi nơi mà đồ thị link nó. `overrides` và `without` chỉ được đọc trong dự án đang build, và làm dừng việc phát hành một thư viện có chúng. `crossbind build --rebuild-deps <names>` build lại một lần mà không cần override. iOS nhận override lúc `pod install`, nên hãy chạy lại lệnh này sau khi bạn thay đổi chúng.',
};
