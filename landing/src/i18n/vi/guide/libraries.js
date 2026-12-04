// The guide's "crossbind ports" page (src/guide/pages/libraries.js) in Vietnamese, keyed by its English.
export default {
    'crossbind ports': 'Port crossbind',
    'Use a prebuilt C or C++ library from npm: install it per platform, list it, import its headers.':
        'Dùng một thư viện C hoặc C++ build sẵn từ npm: cài theo từng nền tảng, khai báo nó, import các file header của nó.',
    "16 native libraries are published as prebuilt npm packages: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF and more. Install the package for each platform you target, list it in `crossbind.config.js` and import the library's own headers.":
        '16 thư viện native được phát hành dưới dạng package npm build sẵn: GDAL, OpenSSL, SQLite, GEOS, PROJ, libTIFF và nhiều thư viện khác. Cài package cho từng nền tảng bạn nhắm tới, khai báo nó trong `crossbind.config.js` và import chính các file header của thư viện.',
    'Install, list, import': 'Cài đặt, khai báo, import',
    'Install the package for your platform and list its config in `dependencies`. Your build compiles only the bindings for the headers you import, and links the prebuilt library.':
        'Cài package cho nền tảng của bạn và khai báo cấu hình của nó trong `dependencies`. Bản build của bạn chỉ biên dịch binding cho các file header bạn import, và link thư viện build sẵn.',
    "The path after `@crossbind/port-gdal/` is relative to the library's include folder: `@crossbind/port-gdal/gdal.h` is GDAL's own `gdal.h`. Only what you import binds; see [what a library header binds](/guide/bindings/#imports).":
        'Đường dẫn sau `@crossbind/port-gdal/` là tương đối so với thư mục include của thư viện: `@crossbind/port-gdal/gdal.h` chính là `gdal.h` của GDAL. Chỉ những gì bạn import mới có binding; xem [file header của thư viện tạo binding cho những gì](/guide/bindings/#imports).',
    'Meta package and platform variants': 'Meta package và các biến thể nền tảng',
    'Each library is a family. The meta package, `@crossbind/port-gdal`, holds the recipe and the license metadata and gives the name you import headers by; every platform package depends on it. Install and list the platform packages you build for: each build links the one for its target. A React Native app lists two:':
        'Mỗi thư viện là một họ package. Meta package, `@crossbind/port-gdal`, chứa công thức build và metadata giấy phép, và mang cái tên mà bạn dùng để import file header; mọi package nền tảng đều phụ thuộc vào nó. Hãy cài và khai báo các package nền tảng mà bạn build cho: mỗi bản build link package dành cho target của nó. Một ứng dụng React Native khai báo hai package:',
    'The recipe, the license metadata and the header name. Installed with every variant.':
        'Công thức build, metadata giấy phép và tên file header. Được cài cùng mọi biến thể.',
    'wasm32 libraries, `st` and `mt`, for the browser, Node.js and edge.':
        'Thư viện wasm32, `st` và `mt`, cho trình duyệt, Node.js và edge.',
    'arm64-v8a and x86_64 libraries, for [React Native](/guide/react-native/).':
        'Thư viện arm64-v8a và x86_64, cho [React Native](/guide/react-native/).',
    'Device and simulator libraries as an xcframework, for [React Native](/guide/react-native/).':
        'Thư viện cho thiết bị và simulator dưới dạng xcframework, cho [React Native](/guide/react-native/).',
    'arm64 and x64 libraries, for [Node.js addons](/guide/node/#addon), [Electron](/guide/electron/) and [native executables](/guide/executables/#native).':
        'Thư viện arm64 và x64, cho [addon Node.js](/guide/node/#addon), [Electron](/guide/electron/) và [file thực thi native](/guide/executables/#native).',
    '`wasm32-wasip3` libraries, for [WASI](/guide/executables/#wasi) commands and components.':
        'Thư viện `wasm32-wasip3`, cho các lệnh và component [WASI](/guide/executables/#wasi).',
    'Prebuilt Node-API addons: Node.js with nothing to build.':
        'Addon Node-API build sẵn: Node.js mà không cần build gì.',
    'The upstream command-line tools, as npm commands that run on wasmtime.':
        'Các công cụ dòng lệnh của dự án gốc, dưới dạng lệnh npm chạy trên wasmtime.',
    Licenses: 'Giấy phép',
    "A port's npm `license` field is the wrapped library's license, and each platform package ships its license text as `LICENSE` (GDAL's also those of the libraries it compiles in, in `dist/licenses/`). Packages carry no notices file or SBOM: write them for what your build links with `crossbind licenses --notices --sbom`, which also flags copyleft licenses such as the LGPL of GEOS and libiconv ([CLI](/guide/cli/#licenses)).":
        'Trường `license` trên npm của một port là giấy phép của thư viện được bọc, và mỗi package nền tảng phát hành văn bản giấy phép dưới dạng `LICENSE` (của GDAL còn có giấy phép của các thư viện mà nó biên dịch kèm, trong `dist/licenses/`). Package không kèm file thông báo hay SBOM: hãy tạo chúng cho những gì bản build của bạn link bằng `crossbind licenses --notices --sbom`, lệnh này cũng đánh dấu các giấy phép copyleft như LGPL của GEOS và libiconv ([CLI](/guide/cli/#licenses)).',
    'Your own library can ship the same way: see [Publishing packages](/guide/publishing/).':
        'Thư viện của bạn cũng có thể được phát hành theo cùng cách: xem [Phát hành package](/guide/publishing/).',
    'The catalog': 'Danh mục',
    "[The catalog](/ports/) lists every library with its upstream version and license. Each library's page has the install commands for every platform and, where it has them, live apps that run in the browser, worked examples and command-line tools.":
        '[Danh mục](/ports/) liệt kê mọi thư viện cùng phiên bản gốc và giấy phép. Trang của mỗi thư viện có các lệnh cài đặt cho mọi nền tảng và, nếu có, các ứng dụng chạy trực tiếp trong trình duyệt, ví dụ minh họa và công cụ dòng lệnh.',
    'Nothing to build': 'Không cần build',
    'Two kinds of package need no crossbind build. Every port has a `-standalone-napi` package for Node.js: npm installs the prebuilt addon for your machine, and the package exports every function, class and constant of the public headers ([Node.js](/guide/node/#addon)). For {count} ports, a `-standalone-wasi` package publishes the upstream command-line tools as npm commands (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) that run on wasmtime ([Executables](/guide/executables/#tools)). Both ship an SBOM and a `license` field covering everything linked in.':
        'Hai loại package không cần bản build crossbind nào. Mỗi port có một package `-standalone-napi` cho Node.js: npm cài addon build sẵn cho máy của bạn, và package export mọi hàm, class và hằng số trong các file header công khai ([Node.js](/guide/node/#addon)). Với {count} port, một package `-standalone-wasi` phát hành các công cụ dòng lệnh của dự án gốc dưới dạng lệnh npm (`gdalinfo-wasi`, `ogr2ogr-wasi`, `sqlite3-wasi`) chạy trên wasmtime ([File thực thi](/guide/executables/#tools)). Cả hai đều kèm SBOM và một trường `license` bao trùm mọi thứ được link vào.',
    'Rebuilding from source': 'Build lại từ mã nguồn',
    "To change a port's version, a flag or a patch, add `crossbind.overrides.js` next to your config. crossbind then rebuilds that dependency from source into `.crossbind/deps/` for each platform you build, and links it instead.":
        'Để thay đổi phiên bản, một flag hoặc một patch của port, hãy thêm `crossbind.overrides.js` bên cạnh file cấu hình. Khi đó crossbind build lại dependency đó từ mã nguồn vào `.crossbind/deps/` cho mỗi nền tảng bạn build, và link nó thay thế.',
    '`crossbind build --rebuild-deps <names>` rebuilds once without the file. iOS picks overrides up at `pod install`, so run it again after you change them.':
        '`crossbind build --rebuild-deps <names>` build lại một lần mà không cần file đó. iOS nhận các override khi `pod install`, nên hãy chạy lại lệnh đó sau khi bạn thay đổi chúng.',
};
