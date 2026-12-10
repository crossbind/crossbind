// The guide's "Data files" page (src/guide/pages/data-files.js) in Vietnamese, keyed by its English.
export default {
    'Data files': 'File dữ liệu',
    'Ship the data files a native library needs, and point it at them on every platform.':
        'Phát hành các file dữ liệu mà một thư viện native cần, và chỉ cho nó biết chúng ở đâu trên mọi nền tảng.',
    'Many C++ libraries need data files: PROJ its coordinate database, GDAL its format tables, OpenSSL a CA bundle. Declare them once in `targetSpecs`, and they are copied to the right place on every platform, with matching environment variables.':
        'Nhiều thư viện C++ cần file dữ liệu: PROJ cần cơ sở dữ liệu tọa độ, GDAL cần các bảng định dạng, OpenSSL cần một bộ CA. Khai báo chúng một lần trong `targetSpecs`, và chúng được sao chép đến đúng nơi trên mọi nền tảng, kèm các biến môi trường tương ứng.',
    'The shape': 'Cấu trúc',
    'In a `targetSpecs` entry ([how entries match](/reference/config/crossbind-config/#target-specs)), `specs.data` copies files and `specs.env` sets environment variables in the running module:':
        'Trong một mục `targetSpecs` ([cách các mục được khớp](/reference/config/crossbind-config/#target-specs)), `specs.data` sao chép file và `specs.env` đặt biến môi trường trong module đang chạy:',
    'How data paths resolve': 'Cách đường dẫn dữ liệu được resolve',
    'In `data`, the **key** is where the files are in the build (`share/proj`), and the **value** is where they land on the target platform.':
        'Trong `data`, **key** là nơi các file nằm trong bản build (`share/proj`), và **value** là nơi chúng được đặt trên nền tảng đích.',
    "A value starting with `/` is an absolute path in the module's virtual filesystem, as `/usr/share/proj` in the browser entry.":
        'Một value bắt đầu bằng `/` là đường dẫn tuyệt đối trong hệ thống file ảo của module, như `/usr/share/proj` trong mục dành cho trình duyệt.',
    "A value without a leading slash is relative to the platform's data folder, which `_CROSSBIND_DATA_PATH_` expands to.":
        'Một value không có dấu gạch chéo ở đầu là tương đối so với thư mục dữ liệu của nền tảng, thứ mà `_CROSSBIND_DATA_PATH_` được mở rộng thành.',
    'So the browser entry differs: in the browser everything lives in the virtual filesystem, while Node.js and mobile apps have a real data folder on disk.':
        'Vì vậy mục dành cho trình duyệt khác biệt: trong trình duyệt mọi thứ nằm trong hệ thống file ảo, còn Node.js và ứng dụng di động có một thư mục dữ liệu thật trên ổ đĩa.',
    'Environment variables': 'Biến môi trường',
    '`specs.env` values reach the running module, with `_CROSSBIND_DATA_PATH_` replaced by the data folder. A value can also be a function of `(state, target)` that returns a string, for a path known only at build time.':
        'Các giá trị `specs.env` đến được module đang chạy, với `_CROSSBIND_DATA_PATH_` được thay bằng thư mục dữ liệu. Một giá trị cũng có thể là một hàm của `(state, target)` trả về chuỗi, cho đường dẫn chỉ biết được lúc build.',
    '`initNative()` takes `env` as well, for values not known at build time ([Runtime API](/reference/js/init-native/#logging)).':
        '`initNative()` cũng nhận `env`, cho các giá trị không biết được lúc build ([Runtime API](/reference/js/init-native/#logging)).',
    'Assets that come with a package': 'Tài nguyên đi kèm package',
    "A prebuilt package declares its own data, so installing `@crossbind/extension-proj` brings the coordinate database and its `PROJ_LIB` setting along. Write `targetSpecs` only for data of your own, or to change where a dependency's data goes.":
        'Một package build sẵn tự khai báo dữ liệu của nó, nên cài `@crossbind/extension-proj` sẽ mang theo cơ sở dữ liệu tọa độ và thiết lập `PROJ_LIB` của nó. Chỉ viết `targetSpecs` cho dữ liệu của riêng bạn, hoặc để thay đổi nơi đặt dữ liệu của một dependency.',
    WASI: 'WASI',
    'A WASI command of your own gets a `data/` folder beside it: pass `--dir` and `--env` to `wasmtime run` yourself ([Executables](/guide/executables/#wasi)). The prebuilt command-line tools set both up for you.':
        'Một lệnh WASI của riêng bạn có một thư mục `data/` bên cạnh: hãy tự truyền `--dir` và `--env` cho `wasmtime run` ([File thực thi](/guide/executables/#wasi)). Các công cụ dòng lệnh build sẵn thiết lập cả hai giúp bạn.',
    'What else targetSpecs carries': 'targetSpecs còn chứa gì khác',
    'The same entries hold the build settings of each target:': 'Cùng các mục đó chứa thiết lập build của từng target:',
    Key: 'Key',
    Effect: 'Tác dụng',
    'extra compiler flags for the sources crossbind compiles itself':
        'flag trình biên dịch bổ sung cho các file nguồn mà crossbind tự biên dịch',
    'extra flags for the emscripten link (wasm only)': 'flag bổ sung cho bước link emscripten (chỉ wasm)',
    'extra flags for the wasi command link': 'flag bổ sung cho bước link lệnh wasi',
    'environment variables for the build and the running module': 'biến môi trường cho bản build và module đang chạy',
    'data files to ship, as described above': 'các file dữ liệu cần phát hành, như mô tả ở trên',
    'drop a specific `.a` from the link line': 'bỏ một file `.a` cụ thể khỏi dòng lệnh link',
    'More in [Configuration](/reference/config/crossbind-config/#target-specs).':
        'Xem thêm ở [Cấu hình](/reference/config/crossbind-config/#target-specs).',
};
