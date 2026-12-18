// The guide's "Edge" page (src/guide/pages/edge.js) in Arabic, keyed by its English.
export default {
    Edge: 'الحافة',
    'Run C++ in Cloudflare Workers, or as a WASI HTTP component under wasmtime serve, Spin or wasmCloud.':
        'تشغيل C++\u200e في Cloudflare Workers، أو كمكوّن WASI HTTP مع wasmtime serve أو Spin أو wasmCloud.',
    'Two builds reach the edge. `-o edge` makes a single-threaded WebAssembly module and loader for a Cloudflare Worker. `-o wasi-http` makes a WASI HTTP component, a C++ request handler with no JavaScript, for `wasmtime serve`, Spin and wasmCloud.':
        'يصل بناءان إلى الحافة. يصنع `-o edge` وحدة WebAssembly أحادية سلسلة التنفيذ وأداة تحميل تعمل في Cloudflare Worker. ويصنع `-o wasi-http` مكوّن WASI HTTP، أي معالج طلبات بلغة C++\u200e دون JavaScript، لأدوات `wasmtime serve` و Spin و wasmCloud.',
    'Cloudflare Workers': 'Cloudflare Workers',
    'Workers run JavaScript in V8 isolates, with no Web Workers and no `SharedArrayBuffer`, and there is no bundler plugin: the Worker imports the build output itself. Install the CLI and name the project, which names the output files:':
        'تشغّل Workers كود JavaScript في بيئات V8 المعزولة (isolates)، دون Web Workers ودون `SharedArrayBuffer`، ولا يوجد مكوّن إضافي لأداة تجميع: إذ يستورد Worker ناتج البناء بنفسه. تُثبَّت CLI ويُسمّى المشروع، وهو ما يسمّي ملفات الناتج:',
    'Without a bundler, the build binds every `.h` file in `src/native`, so a library is reached through a header of your own. Build; the loader and its wasm land in `dist`:':
        'دون أداة تجميع، يتيح البناء كل ملف `.h` في `src/native` في JavaScript، لذا يُوصل إلى المكتبة عبر ملف رأس خاص بك. ثم يُبنى المشروع؛ فتوضع أداة التحميل وملف wasm الخاص بها في `dist`:',
    '`Native` is a class in `src/native/native.h`. Workers cannot compile WebAssembly from bytes, so the Worker imports the `.wasm` as a module and `getWasmFunction` ([Runtime API](/reference/js/init-native/#options)) hands it to the loader. `initNative()` starts once per isolate.':
        'الفئة `Native` موجودة في `src/native/native.h`. ولا تستطيع Workers تحويل WebAssembly برمجيًا من البايتات، لذا يستورد Worker ملف `.wasm` كوحدة، ويسلّمه `getWasmFunction` ([Runtime API](/reference/js/init-native/#options)) إلى أداة التحميل. ويبدأ `initNative()` مرة واحدة لكل بيئة معزولة.',
    "Start it in the handler, not with a top-level `await`: Workers forbid random numbers in global scope, and Rust's standard library asks for some as the module starts. The build also writes `dist/edge/wasm.mjs`, which does both imports and exports `initNative` and every bound name; a package publishes it as its edge entry ([Publishing packages](/guide/publishing-a-library/#package-types)).":
        'يُبدأ داخل المعالج، لا باستخدام `await` في المستوى الأعلى: إذ تمنع Workers الأعداد العشوائية في النطاق العام، وتطلب مكتبة Rust القياسية بعضها عند بدء الوحدة. ويكتب البناء أيضًا `dist/edge/wasm.mjs`، الذي يجري عمليتي الاستيراد ويصدّر `initNative` وكل اسم متاح؛ وتنشره الحزمة كمدخل الحافة الخاص بها ([نشر الحزم](/guide/publishing-a-library/#package-types)).',
    'Wrangler bundles the `.wasm` import with no extra rules, and crossbind needs no `nodejs_compat` flag:':
        'يجمّع Wrangler استيراد `.wasm` دون قواعد إضافية، ولا يحتاج crossbind إلى العلامة `nodejs_compat`:',
    'To start from a working Worker instead, `{create} -- {worker} Cloud "Cloudflare Worker"` scaffolds one.':
        'وللبدء من Worker يعمل بدلًا من ذلك، يُنشئ `{create} -- {worker} Cloud "Cloudflare Worker"` واحدًا.',
    Limits: 'القيود',
    '**Single-threaded only.** `-t mt` and `useWorker` need Web Workers, which an isolate does not have.':
        '**أحادية سلسلة التنفيذ فقط.** يحتاج `-t mt` و `useWorker` إلى Web Workers، وهي غير موجودة في البيئة المعزولة.',
    '**Files live in memory.** `m.FS` keeps them only as long as the isolate, and there is no OPFS. Keep durable data in a store such as R2 or KV and pass it in from JavaScript.':
        '**الملفات في الذاكرة.** لا يحتفظ بها `m.FS` إلا ما دامت البيئة المعزولة قائمة، ولا يوجد OPFS. وتُحفظ البيانات الدائمة في مخزن مثل R2 أو KV وتُمرَّر من JavaScript.',
    '**No header constants.** `#define` and `const` values bind only for names an app imports, and a Worker imports no header.':
        '**لا ثوابت من ملفات الرأس.** لا تُتاح قيم `#define` و `const` إلا للأسماء التي يستوردها التطبيق، ولا يستورد Worker أي ملف رأس.',
    "**Platform caps.** A free Worker gets 10 ms of CPU per request, and every plan caps a Worker's size; check your `.wasm` against yours.":
        '**حدود المنصة.** يحصل Worker المجاني على 10\u00a0ms من وقت المعالج لكل طلب، وتحدّ كل خطة حجم Worker؛ ويُنصح بمقارنة ملف `.wasm` لديك بحدود خطتك.',
    'WASI HTTP components': 'مكوّنات WASI HTTP',
    '`-o wasi-http` links your C++ into a component that exports `wasi:http/handler@0.3.0` (the `wasi:http/service` world). There is no `main()` and no JavaScript: `src/native` defines the one function `<crossbind/http.h>` declares, and the host calls it for each request.':
        'يربط `-o wasi-http` كود C++\u200e لديك في مكوّن يصدّر `wasi:http/handler@0.3.0` (عالَم `wasi:http/service`). فلا يوجد `main()` ولا JavaScript: إذ يعرّف `src/native` الدالة الوحيدة التي يعلنها `<crossbind/http.h>`، ويستدعيها المضيف لكل طلب.',
    'Spin 4 serves the same file from a manifest, with `spin up`:':
        'ويخدم Spin 4 الملف نفسه من ملف بيان (manifest)، باستخدام `spin up`:',
    "wasmCloud's `wash dev` takes it as `build.component_path` in `.wash/config.yaml`. The build compiles like a [WASI command](/guide/executables/#wasi), and libraries link from their `-wasi` packages.":
        'ويأخذه `wash dev` في wasmCloud بوصفه `build.component_path` في `.wash/config.yaml`. ويجري البناء التحويل البرمجي مثل [أمر WASI](/guide/executables/#wasi)، وتُربط المكتبات من حزم `-wasi` الخاصة بها.',
    '`Request` carries `method`, `authority` (else the `host` header), `path` and `query` as the client sent them (split at `?`, percent-encoding kept), `headers` with lowercase names, and `body`, read whole before `handle` runs, which takes it by value, so the body can move into the response. `Response` is `status` (200 unless set), `headers` and `body`.':
        'يحمل `Request` الحقول `method` و `authority` (وإلا فترويسة `host`) و `path` و `query` كما أرسلها العميل، مقسومةً عند `?` مع الإبقاء على ترميز النسبة المئوية (percent-encoding)، و `headers` بأسماء بأحرف صغيرة، و `body`، الذي يُقرأ كاملًا قبل تشغيل `handle`، وتأخذه الدالة بالقيمة، لذا يمكن نقل الجسم إلى الاستجابة. أما `Response` فيتكون من `status` (200 ما لم يُعيَّن)، و `headers` و `body`.',
    'An exception out of `handle` answers 500 and logs `crossbind: <method> <path> threw: <what>` to stderr, and so does a status outside 100 to 999. A response header the host rejects is logged and left out.':
        'الاستثناء الخارج من `handle` يُجيب بالرمز 500 ويسجّل `crossbind: <method> <path> threw: <what>` في stderr، وكذلك الحال مع رمز حالة خارج النطاق من 100 إلى 999. أما ترويسة الاستجابة التي يرفضها المضيف فتُسجَّل وتُستبعد.',
    'A body that does not fit in memory, or does not arrive whole, never reaches `handle`: the host gets `HTTP-request-body-size` or its own error instead (`wasmtime serve` answers 500).':
        'الجسم الذي لا تتسع له الذاكرة، أو لا يصل كاملًا، لا يصل أبدًا إلى `handle`: بل يتلقى المضيف `HTTP-request-body-size` أو خطأه الخاص بدلًا من ذلك (ويُجيب `wasmtime serve` بالرمز 500).',
    "A host can reuse one instance for many requests, as `wasmtime serve` and Spin do (`wash dev` starts one per request), so static state outlives a request. Calls of `handle` never overlap, but one can run while an earlier response body is still being written. While a request's body is still arriving, its instance starts no other request, so a slow upload delays the others that instance was given.":
        'يمكن للمضيف إعادة استخدام مثيل واحد لطلبات كثيرة، كما يفعل `wasmtime serve` و Spin (بينما يبدأ `wash dev` مثيلًا لكل طلب)، لذا تبقى الحالة الثابتة (static) بعد انتهاء الطلب. ولا تتداخل استدعاءات `handle` أبدًا، لكن قد يعمل أحدها بينما لا يزال جسم استجابة سابقة قيد الكتابة. وما دام جسم الطلب يصل، لا يبدأ مثيله أي طلب آخر، لذا يؤخر الرفع البطيء الطلبات الأخرى التي أُسندت إلى ذلك المثيل.',
    'Each request runs on a 1 MiB stack of its own, with no guard page below it; `-Wl,-z,stack-size=<bytes>` in `linkFlags` changes it.':
        'يعمل كل طلب على مكدّس خاص به بحجم 1\u00a0MiB، دون صفحة حماية تحته؛ ويغيّره `-Wl,-z,stack-size=<bytes>` في `linkFlags`.',
    'Not there yet: outgoing requests (`wasi:http/client`), streamed request and response bodies, trailers, threads, Rust, and the data files and environment of dependencies such as PROJ, GDAL and OpenSSL, which no host passes to a component. The component also imports the `wasi:cli` environment, exit and terminal interfaces, so a host that offers only the `wasi:http/service` imports rejects it. Tested with `wasmtime serve` 47 and Spin 4.2, and with `wash dev` 2.10 by hand.':
        'لم يتوفر بعد: الطلبات الصادرة (`wasi:http/client`)، وأجسام الطلبات والاستجابات المتدفقة، والترويسات الختامية (trailers)، وسلاسل التنفيذ، و Rust، وملفات البيانات وبيئة التبعيات مثل PROJ و GDAL و OpenSSL، التي لا يمررها أي مضيف إلى المكوّن. ويستورد المكوّن أيضًا واجهات البيئة والخروج والطرفية من `wasi:cli`، لذا يرفضه المضيف الذي لا يقدّم إلا عمليات استيراد `wasi:http/service`. واختُبر مع `wasmtime serve` 47 و Spin 4.2، ومع `wash dev` 2.10 يدويًا.',
    '[examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) is a complete Worker; [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) builds a component and tests it under `wasmtime serve` and Spin.':
        'يضم [examples/cloud-cloudflare-worker](https://github.com/crossbind/crossbind/tree/main/examples/cloud-cloudflare-worker) تطبيق Worker كاملًا؛ ويبني [e2e/cloud-wasi-http](https://github.com/crossbind/crossbind/tree/main/e2e/cloud-wasi-http) مكوّنًا ويختبره مع `wasmtime serve` و Spin.',
};
