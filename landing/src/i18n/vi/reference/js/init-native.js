// The reference's "Runtime API" page (src/reference/pages/js/init-native.js) in Vietnamese, keyed by its English.
export default {
    'initNative()': 'initNative()',
    'initNative(opts) in full: where it comes from, every option it takes, and the module it resolves to.':
        'initNative(opts) đầy đủ: nó đến từ đâu, mọi tùy chọn nó nhận, và module mà nó resolve thành.',
    "`initNative()` starts the native runtime and resolves to the module. Every generated module exports it, and one call serves every native import of the app. Its options are runtime choices: `crossbind.config.js` does not reach it, apart from the build's `env`.":
        '`initNative()` khởi động runtime native và resolve thành module. Mọi module được tạo ra đều export nó, và một lời gọi phục vụ mọi import native của ứng dụng. Các tùy chọn của nó là lựa chọn lúc chạy: `crossbind.config.js` không chạm tới nó, ngoại trừ `env` của bản build.',
    'The 30-second model': 'Mô hình trong 30 giây',
    'At build time, `crossbind build` (or your bundler plugin) compiles the native code as `crossbind.config.js` says. At run time, your app calls `initNative()` once; when it resolves, every binding is ready.':
        'Lúc build, `crossbind build` (hoặc plugin bundler của bạn) biên dịch code native theo những gì `crossbind.config.js` nêu. Lúc chạy, ứng dụng của bạn gọi `initNative()` một lần; khi nó resolve, mọi binding đều sẵn sàng.',
    'Named imports are `null` until the promise resolves. A module imported after the runtime started is bound as soon as it loads.':
        'Các import theo tên là `null` cho đến khi promise resolve. Một module được import sau khi runtime đã khởi động sẽ có binding ngay khi nó được tải.',
    'Where it comes from': 'Nó đến từ đâu',
    'With a bundler plugin, import it from any header, `.rs` file, `cargo:` crate or `conan:` header you already import: they all export the same function. The first call starts the runtime and binds every imported module. Later calls resolve to the same module and ignore their options.':
        'Với một plugin bundler, hãy import nó từ bất kỳ file header, file `.rs`, crate `cargo:` hay file header `conan:` nào bạn đã import: tất cả đều export cùng một hàm. Lời gọi đầu tiên khởi động runtime và tạo binding cho mọi module đã import. Các lời gọi sau resolve thành cùng module đó và bỏ qua tùy chọn của chúng.',
    'Without a bundler, import the built loader from the output folder (`outDir`, `dist` here) and call its default export. Node.js and edge builds also write an ES module per runtime that exports `initNative` and every bound name: `node/wasm.mjs`, `node/napi.mjs` and `edge/wasm.mjs`. On a plain page, a `<script>` tag with the browser loader defines a global `initNative`.':
        'Không có bundler, hãy import trình tải đã build từ thư mục đầu ra (`outDir`, ở đây là `dist`) và gọi default export của nó. Bản build Node.js và edge cũng ghi một ES module cho mỗi runtime, export `initNative` và mọi tên có binding: `node/wasm.mjs`, `node/napi.mjs` và `edge/wasm.mjs`. Trên một trang thuần, một thẻ `<script>` với trình tải cho trình duyệt định nghĩa một `initNative` toàn cục.',
    'A package publishes them under paths of its own, and a standalone package as its root:':
        'Một package phát hành chúng dưới các đường dẫn riêng, còn một package standalone thì ở root của nó:',
    Options: 'Tùy chọn',
    'The wasm runtimes (browser, Node.js and edge) take the same options with different defaults. A runtime ignores an option it has no use for.':
        'Các runtime wasm (trình duyệt, Node.js và edge) nhận cùng các tùy chọn với giá trị mặc định khác nhau. Một runtime bỏ qua tùy chọn mà nó không dùng đến.',
    'Browser: runs the module in a Web Worker, so every call returns a promise ([worker mode](#worker)). OPFS needs it.':
        'Trình duyệt: chạy module trong một Web Worker, nên mọi lời gọi đều trả về promise ([chế độ worker](#worker)). OPFS cần nó.',
    '`true` where `Worker` exists, as in every browser': '`true` ở nơi có `Worker`, như trên mọi trình duyệt',
    'Browser, worker mode: the script the worker starts from.':
        'Trình duyệt, chế độ worker: script mà worker khởi động từ đó.',
    'the loader script': 'script trình tải',
    'Browser: mounts the Origin Private File System at `/opfs`, inside the worker only. See [Files](/guide/files/). It works in Chrome 86, Firefox 111 and Safari 15.2 and later. An `st` build needs [`-sJSPI`](/reference/bindings/cpp/#jspi) for it.':
        'Trình duyệt: mount Origin Private File System tại `/opfs`, chỉ bên trong worker. Xem [File](/guide/files/). Nó hoạt động trên Chrome 86, Firefox 111 và Safari 15.2 trở lên. Bản build `st` cần [`-sJSPI`](/reference/bindings/cpp/#jspi) cho việc này.',
    '`true` in an `mt` browser build, `false` in an `st` one':
        '`true` trong bản build `mt` cho trình duyệt, `false` trong bản build `st`',
    "Environment variables of the native process, merged over the build's. `_CROSSBIND_DATA_PATH_` in a value becomes the data folder.":
        'Biến môi trường của process native, được gộp đè lên của bản build. `_CROSSBIND_DATA_PATH_` trong một giá trị trở thành thư mục dữ liệu.',
    "the build's `env`": '`env` của bản build',
    'Receives each line the C++ writes to stdout.': 'Nhận từng dòng mà C++ ghi ra stdout.',
    '`console.debug` with a `wasm stdout:` prefix': '`console.debug` với tiền tố `wasm stdout:`',
    'Receives each line written to stderr.': 'Nhận từng dòng được ghi ra stderr.',
    '`console.error` with a `wasm stderr:` prefix': '`console.error` với tiền tố `wasm stderr:`',
    'Runs once the runtime is ready, before the promise resolves.':
        'Chạy một lần khi runtime sẵn sàng, trước khi promise resolve.',
    'Instantiates a module you already hold instead of fetching the `.wasm`. Edge runtimes need it; `dist/edge/wasm.mjs` passes it for you.':
        'Khởi tạo một module bạn đã có thay vì tải file `.wasm` về. Runtime edge cần nó; `dist/edge/wasm.mjs` truyền nó giúp bạn.',
    'Where the loader finds its `.wasm`, data and worker files: a URL, a root path or a path relative to the page.':
        'Nơi trình tải tìm file `.wasm`, dữ liệu và file worker của nó: một URL, một đường dẫn gốc hoặc một đường dẫn tương đối so với trang.',
    "the bundler's base; `/` on a plain page; the loader's folder in Node.js":
        'base của bundler; `/` trên trang thuần; thư mục của trình tải trong Node.js',
    'File names under `path`. A bundler plugin sets them itself and ignores yours. A full address, `https:` or `blob:`, or a root path is used as it is, so a file can come from another host or from `URL.createObjectURL()`.':
        'Tên file dưới `path`. Plugin bundler tự đặt chúng và bỏ qua giá trị của bạn. Một địa chỉ đầy đủ, `https:` hoặc `blob:`, hoặc một đường dẫn tính từ gốc được dùng nguyên trạng, nên một file có thể đến từ host khác hoặc từ `URL.createObjectURL()`.',
    "the build's file names": 'tên file của bản build',
    'Function options do not cross into a worker': 'Tùy chọn dạng hàm không đi vào worker được',
    'With `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` and `getWasmFunction` are ignored: a function cannot be sent to a worker, so the worker logs with the default prefixes. Pass `useWorker: false` when you need them.':
        'Với `useWorker: true`, `logHandler`, `errorHandler`, `onRuntimeInitialized` và `getWasmFunction` bị bỏ qua: một hàm không gửi được tới worker, nên worker ghi log với các tiền tố mặc định. Hãy truyền `useWorker: false` khi bạn cần chúng.',
    'A Node-API addon (`-o node-addon` on a desktop platform) takes three options:':
        'Một addon Node-API (`-o node-addon` trên nền tảng desktop) nhận ba tùy chọn:',
    "Environment variables. A value passed here replaces the process's own; a value from the build never does.":
        'Biến môi trường. Một giá trị truyền ở đây thay thế giá trị của chính process; một giá trị từ bản build thì không bao giờ thay thế.',
    'Where the addon is.': 'Addon nằm ở đâu.',
    'next to the loader, or in its platform package': 'bên cạnh trình tải, hoặc trong package nền tảng của nó',
    'The data folder. It cannot change once the addon has started.':
        'Thư mục dữ liệu. Nó không thay đổi được sau khi addon đã khởi động.',
    '`data/` next to the loader': '`data/` bên cạnh trình tải',
    'It has no Emscripten runtime: no worker, virtual file system or log redirection. Its module holds the bound classes and functions, with `toArray` and `toVector`.':
        'Nó không có runtime Emscripten: không có worker, hệ thống file ảo hay chuyển hướng log. Module của nó chứa các class và hàm có binding, cùng `toArray` và `toVector`.',
    "On React Native, `initNative()` takes no options; the build's `env` applies.":
        'Trên React Native, `initNative()` không nhận tùy chọn nào; `env` của bản build được áp dụng.',
    'The module': 'Module',
    'The promise resolves to the module: the bound classes, functions, enums and constants, the same values the named imports get, with the helpers of [Module](/reference/js/module/).':
        'Promise resolve thành module: các class, hàm, enum và hằng số có binding, cùng các giá trị mà import theo tên nhận được, kèm các hàm hỗ trợ của [Module](/reference/js/module/).',
    'Worker mode': 'Chế độ worker',
    'In a browser the module runs in a Web Worker unless you pass `useWorker: false`. Every call, every `new` and every value you read, constants and fields included, then returns a promise:':
        'Trong trình duyệt, module chạy trong một Web Worker trừ khi bạn truyền `useWorker: false`. Khi đó mọi lời gọi, mọi `new` và mọi giá trị bạn đọc, kể cả hằng số và trường, đều trả về promise:',
    'useWorker: false': 'useWorker: false',
    'useWorker: true': 'useWorker: true',
    'A call returns': 'Một lời gọi trả về',
    'the value': 'giá trị',
    'a promise of it': 'một promise của giá trị đó',
    '`new X(...)` returns': '`new X(...)` trả về',
    'the instance': 'instance',
    'a promise: write `await new X(...)`': 'một promise: hãy viết `await new X(...)`',
    'A returned `std::vector`': 'Một `std::vector` được trả về',
    'a vector object': 'một object vector',
    'a plain array': 'một mảng thông thường',
    'A JavaScript function passed to C++': 'Một hàm JavaScript được truyền cho C++',
    works: 'hoạt động',
    'cannot cross into the worker': 'không đi vào worker được',
    'Function options of `initNative`': 'Tùy chọn dạng hàm của `initNative`',
    apply: 'được áp dụng',
    ignored: 'bị bỏ qua',
    'A path under `/opfs`': 'Một đường dẫn dưới `/opfs`',
    throws: 'throw lỗi',
    'works while `fs.opfs` is on and the browser supports OPFS':
        'hoạt động khi `fs.opfs` được bật và trình duyệt hỗ trợ OPFS',
    "Set `dts: 'promise'` in `crossbind.config.js` so the generated types return promises too. With [`-sJSPI`](/reference/bindings/cpp/#jspi), every call returns a promise without a worker as well, and the types say so by themselves.":
        "Đặt `dts: 'promise'` trong `crossbind.config.js` để các kiểu được tạo ra cũng trả về promise. Với [`-sJSPI`](/reference/bindings/cpp/#jspi), mọi lời gọi đều trả về promise kể cả khi không có worker, và các kiểu tự thể hiện điều đó.",
    'Stopping the module': 'Dừng module',
    'In browser and Node.js wasm builds, `initNative.terminate()` drops the module (and stops the worker in worker mode), so the next `initNative()` starts a new one. A Node-API addon cannot be unloaded: the next call resolves the same module, its native state intact.':
        'Trong bản build wasm cho trình duyệt và Node.js, `initNative.terminate()` bỏ module (và dừng worker ở chế độ worker), nên lần `initNative()` tiếp theo khởi động một module mới. Một addon Node-API không gỡ tải được: lời gọi tiếp theo resolve thành cùng module đó, với trạng thái native còn nguyên vẹn.',
    'In worker mode it stops the worker. Every call the worker has not answered rejects with an `AbortError`, and so does an `initNative()` that is still starting; a call made later on the old module, or on an object it handed out, rejects the same way. That is how a page stops a call that is still running. Nothing of the old worker carries over: open the data again.':
        'Trong chế độ worker, nó dừng worker. Mọi lời gọi mà worker chưa trả lời đều bị reject với một `AbortError`, và một `initNative()` vẫn đang khởi động cũng vậy; một lời gọi được thực hiện sau đó trên module cũ, hoặc trên một object mà module đó đã trao ra, cũng bị reject theo cùng cách. Đó là cách một trang dừng một lời gọi vẫn đang chạy. Không có gì của worker cũ được giữ lại: hãy mở lại dữ liệu.',
    "The browser decides when the worker's code stops. Chromium lets the call the worker is in run for about two seconds more, so a shorter job still finishes and writes its output, although its call has rejected. What the stopped call wrote stays in the file system, a half-written output included: remove it before the job runs again.":
        'Trình duyệt quyết định khi nào code của worker dừng. Chromium để lời gọi mà worker đang thực hiện chạy thêm khoảng hai giây, nên một tác vụ ngắn hơn vẫn hoàn tất và ghi đầu ra, dù lời gọi của nó đã bị reject. Những gì lời gọi bị dừng đã ghi vẫn nằm trong hệ thống file, kể cả đầu ra mới ghi được một nửa: hãy xóa nó trước khi tác vụ chạy lại.',
    'Without a worker there is nothing to stop: a call holds the thread it was made on until it returns, on the page thread and in a Node-API addon alike.':
        'Khi không có worker thì không có gì để dừng: một lời gọi giữ thread mà nó được thực hiện trên đó cho tới khi trả về, trên thread của trang cũng như trong một addon Node-API.',
    'Logging and environment': 'Ghi log và môi trường',
    'By default, stdout lines go to `console.debug` and stderr lines to `console.error`, prefixed `wasm stdout:` and `wasm stderr:`. To send them to your own logger, keep the module on the page thread:':
        'Theo mặc định, các dòng stdout đi tới `console.debug` và các dòng stderr tới `console.error`, với tiền tố `wasm stdout:` và `wasm stderr:`. Để gửi chúng tới trình ghi log của riêng bạn, hãy giữ module trên thread của trang:',
    'Runtime `env` values are strings, merged over the `env` the build declares in `data` ([Data files](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` in a value becomes the data folder: `/crossbind` in the browser and on the edge, `data/` next to the loader in Node.js.':
        'Các giá trị `env` lúc chạy là chuỗi, được gộp đè lên `env` mà bản build khai báo trong `data` ([File dữ liệu](/guide/data-files/#env)). `_CROSSBIND_DATA_PATH_` trong một giá trị trở thành thư mục dữ liệu: `/crossbind` trong trình duyệt và trên edge, `data/` bên cạnh trình tải trong Node.js.',
    'Object lifetime': 'Vòng đời object',
    'When the objects a module hands out are freed, and when to call `.delete()`: see [Object lifetime](/guide/object-lifetime/).':
        'Khi nào các object mà một module trao ra được giải phóng, và khi nào cần gọi `.delete()`: xem [Vòng đời object](/guide/object-lifetime/).',
    TypeScript: 'TypeScript',
    'crossbind writes a `.d.ts` for every native import: see [TypeScript](/reference/js/typescript/).':
        'crossbind ghi một file `.d.ts` cho mọi import native: xem [TypeScript](/reference/js/typescript/).',
    'Common pitfalls': 'Những lỗi thường gặp',
    '`useWorker: true` in `crossbind.config.js` does nothing: runtime options go to `initNative()`.':
        '`useWorker: true` trong `crossbind.config.js` không có tác dụng gì: tùy chọn runtime được đưa vào `initNative()`.',
    '`x.method is not a function` in a browser usually means a `new X()` whose promise was never awaited.':
        '`x.method is not a function` trong trình duyệt thường có nghĩa là một `new X()` mà promise của nó chưa bao giờ được await.',
    "`m.GDALVersionInfo is not a function` (or `crossbind: GDALVersionInfo is not bound in the native module` in a worker): a function of a dependency's header you reach only through the module needs a named import too; see [What a library header binds](/guide/cpp/#imports).":
        '`m.GDALVersionInfo is not a function` (hoặc `crossbind: GDALVersionInfo is not bound in the native module` trong worker): một hàm của file header dependency mà bạn chỉ truy cập qua module cũng cần một import theo tên; xem [File header của thư viện tạo binding cho những gì](/guide/cpp/#imports).',
    'Mounting `/opfs/...` from the page thread throws, and so does any `/opfs` path while `fs.opfs` is off.':
        'Mount `/opfs/...` từ thread của trang sẽ throw lỗi, và mọi đường dẫn `/opfs` khi `fs.opfs` bị tắt cũng vậy.',
    "`threading: 'mt'` works in the dev server but fails in production when the host does not send the COOP/COEP headers; see [Threads and workers](/guide/threads/).":
        "`threading: 'mt'` hoạt động trên dev server nhưng lỗi trên production khi host không gửi các header COOP/COEP; xem [Thread và worker](/guide/threads/).",
    'Edge runtimes have no Web Workers: no `useWorker`, no OPFS and no `mt`.':
        'Runtime edge không có Web Worker: không có `useWorker`, không có OPFS và không có `mt`.',
};
