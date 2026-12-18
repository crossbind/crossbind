// The reference's "crossbind runner" page (src/reference/pages/cli/runner.js) in Arabic, keyed by its English.
export default {
    'crossbind remote': 'crossbind remote',
    remote: 'remote',
    'Starts, removes or scaffolds a build runner; its versions, limits and protocol.':
        'يبدأ مشغّل بناء أو يزيله أو ينشئ هيكله؛ وإصداراته وقيوده وبروتوكوله.',
    'Run your own build service with Docker or prepare a deployment for a hosting provider. Select it with `CROSSBIND_RUNNER=remote`.':
        'تشغيل خدمة بناء خاصة عبر Docker أو إعداد نشر لدى مزوّد استضافة. ويُختار عبر `CROSSBIND_RUNNER=remote`.',
    Commands: 'الأوامر',
    'Show the build server commands.': 'عرض أوامر خادم البناء.',
    'Start the build server in local Docker. Keep the token crossbind generates for it.':
        'تشغيل خادم البناء في Docker المحلي. ويُحتفظ بالرمز المميز الذي يولّده crossbind له.',
    'Stop and remove the local server for this platform.': 'إيقاف الخادم المحلي لهذه المنصة وإزالته.',
    'Write deployment files for azure, cloudflare, cloudrun or fly.':
        'كتابة ملفات النشر لمنصة azure أو cloudflare أو cloudrun أو fly.',
    Options: 'الخيارات',
    'Choose a platform image. Defaults to wasm.': 'اختيار صورة المنصة. والقيمة الافتراضية wasm.',
    'Address to listen on. Defaults to 127.0.0.1.': 'العنوان الذي يُستمع عليه. والقيمة الافتراضية 127.0.0.1.',
    'Local port.': 'المنفذ المحلي.',
    'Omit the named tools.': 'حذف الأدوات المسمّاة.',
    'Directory to create for deployment.': 'المجلد الذي يُنشأ للنشر.',
    'CPU count on Cloudflare.': 'عدد وحدات CPU على Cloudflare.',
    'A runner serves the image digest pinned by the crossbind that started or generated it. A build whose crossbind pins another digest stops with `toolchain mismatch: runner has <image>, build pins <image>`: after upgrading crossbind, `runner delete` and `runner start` again, or rerun `runner init` and redeploy. Images are compared by digest, so a runner pulled through a registry mirror serves builds that pin the release digest.':
        'يقدّم المشغّل ملخص الصورة (digest) الذي ثبّته crossbind الذي بدأه أو أنشأه. والبناء الذي يثبّت فيه crossbind ملخصًا آخر يتوقف مع `toolchain mismatch: runner has <image>, build pins <image>`: وبعد ترقية crossbind، يُشغَّل `runner delete` ثم `runner start` من جديد، أو يُعاد تشغيل `runner init` ثم يُعاد النشر. وتُقارَن الصور بملخصها، لذا يقدّم المشغّل الذي سُحبت صورته عبر نسخة مطابقة (mirror) من سجل الحزم عمليات البناء التي تثبّت ملخص الإصدار.',
    Limits: 'القيود',
    'A runner runs one step at a time; concurrent builds queue.':
        'يشغّل المشغّل خطوة واحدة في كل مرة؛ وتنتظر عمليات البناء المتزامنة دورها.',
    "A step's `make -jN` and `cmake --build -j N` run as many jobs as the runner has cores: the runner replaces the count the client computed for its own machine. On Cloud Run the container sees more cores than the service has (9 on 4 vCPU).":
        'يشغّل `make -jN` و `cmake --build -j N` في الخطوة عددًا من المهام يساوي عدد أنوية المشغّل: إذ يستبدل المشغّل العدد الذي حسبه العميل لجهازه. وعلى Cloud Run ترى الحاوية أنوية أكثر مما لدى الخدمة (9 على 4 vCPU).',
    "Its disk is a cache. When the platform starts the container fresh from its image, the next step uploads its inputs again. Cloud Run keeps that disk in memory, so it counts against the service's `--memory`.":
        'قرصه ذاكرة تخزين مؤقت. فحين تبدأ المنصة الحاوية من جديد من صورتها، ترفع الخطوة التالية مدخلاتها مرة أخرى. ويحفظ Cloud Run ذلك القرص في الذاكرة، لذا يُحتسب من `--memory` الخاص بالخدمة.',
    'Cloudflare Workers accept request bodies up to 100 MB on the Free and Pro plans, and Cloud Run 32 MiB per HTTP/1 request, so a large file travels in parts, which resume after a dropped connection. A runner deployed before parts existed (protocol 1) refuses such a file: the build stops naming it, and deploying the runner again with the current crossbind fixes it. Results are not limited.':
        'يقبل Cloudflare Workers أجسام طلبات حتى 100\u00a0MB في خطتي Free و Pro، ويقبل Cloud Run حتى 32\u00a0MiB لكل طلب HTTP/1، لذا ينتقل الملف الكبير على أجزاء، تُستأنف بعد انقطاع الاتصال. والمشغّل المنشور قبل وجود الأجزاء (البروتوكول 1) يرفض ملفًا كهذا: فيتوقف البناء مسمّيًا إياه، ويُصلح ذلك نشر المشغّل من جديد مع crossbind الحالي. ولا حدود للنتائج.',
    'A step answers at once, and heartbeats every 15 seconds while it waits behind another one or runs quietly, so proxies keep the response open.':
        'تُجيب الخطوة فورًا، وترسل نبضة كل 15 ثانية بينما تنتظر خلف خطوة أخرى أو تعمل دون إخراج، لذا يُبقي الوكلاء (proxies) الاستجابة مفتوحة.',
    'A request that never reached the runner, such as one whose name lookup failed for a moment, goes again up to twice, a second and then two seconds later. Once a connection opened, a failure stops the build, since the step may have started.':
        'الطلب الذي لم يصل إلى المشغّل قط، كطلب فشل فيه البحث عن اسم الخادم للحظة، يُرسل من جديد حتى مرتين، بعد ثانية ثم بعد ثانيتين. وبعد فتح الاتصال، يوقف أي فشل البناء، إذ ربما بدأت الخطوة.',
    'Cloudflare stops a container whose Durable Object is idle, and the work inside a container does not count as activity. The generated Worker therefore keeps both up with an alarm while a step streams, and lets the container sleep a minute after the last one. The first start after `wrangler deploy` can take minutes while the image spreads, so the first step may fail; the next one finds the runner up.':
        'يوقف Cloudflare الحاوية التي يكون Durable Object الخاص بها خاملًا، ولا يُحتسب العمل داخل الحاوية نشاطًا. لذلك يُبقي Worker المولَّد كليهما قيد التشغيل بمنبّه (alarm) بينما تبث خطوة ما مخرجاتها، ويترك الحاوية تنام بعد دقيقة من آخر خطوة. وقد يستغرق أول بدء بعد `wrangler deploy` دقائق بينما تنتشر الصورة، لذا قد تفشل الخطوة الأولى؛ وتجد الخطوة التالية المشغّل قيد التشغيل.',
    "Rust archives built on an amd64 runner (Cloudflare, Fly, Cloud Run, Azure) differ in bytes from ones built on arm64 (Docker on an Apple-silicon Mac), because a crate's metadata hash includes the machine that compiled it. C and C++ outputs match byte for byte.":
        'تختلف أرشيفات Rust المبنية على مشغّل amd64 (مثل Cloudflare و Fly و Cloud Run و Azure) في بايتاتها عن المبنية على arm64 (مثل Docker على جهاز Mac بمعالج Apple silicon)، لأن قيمة تجزئة بيانات التعريف لحزمة crate تتضمن الجهاز الذي حوّلها برمجيًا. أما نواتج C و C++\u200e فتتطابق بايتًا ببايت.',
    'Protocol (v2)': 'البروتوكول (v2)',
    'Every route but `/v1/health` needs `authorization: Bearer <token>`.':
        'يحتاج كل مسار عدا `/v1/health` إلى `authorization: Bearer <token>`.',
    '`GET /v1/health` answers `{ ok, protocol, role, image }`.':
        'يُجيب `GET /v1/health` بالقيمة `{ ok, protocol, role, image }`.',
    '`POST /v1/missing` takes `{ hashes }` and answers `{ missing }`, the hashes the runner lacks.':
        'يأخذ `POST /v1/missing` القيمة `{ hashes }` ويُجيب بالقيمة `{ missing }`، أي قيم التجزئة التي تنقص المشغّل.',
    '`POST /v1/blobs` takes JSON lines of `{ sha256, data }`, base64, and answers `{ stored }`, how many it stored.':
        'يأخذ `POST /v1/blobs` أسطر JSON من `{ sha256, data }`، بترميز base64، ويُجيب بالقيمة `{ stored }`، أي عدد ما خزّنه.',
    "`PUT /v1/blobs/<sha256>` takes one file's bytes, or, with `content-range: bytes <start>-<end>/<total>` and `x-crossbind-upload: <id>`, the next part of one (v2). It answers `{ stored }` once the file is whole, or at once for a file the runner holds; `202 { received }` after an earlier part; and `409 { received }` for a part that does not start where its upload stands.":
        'يأخذ `PUT /v1/blobs/<sha256>` بايتات ملف واحد، أو، مع `content-range: bytes <start>-<end>/<total>` و `x-crossbind-upload: <id>`، الجزء التالي من ملف (v2). ويُجيب بالقيمة `{ stored }` حين يكتمل الملف، أو فورًا لملف يحمله المشغّل؛ وبالقيمة `202 { received }` بعد جزء سابق؛ وبالقيمة `409 { received }` لجزء لا يبدأ حيث وصل رفعه.',
    "`GET /v1/blobs/<sha256>` answers the file's bytes.": 'يُجيب `GET /v1/blobs/<sha256>` ببايتات الملف.',
    '`POST /v1/exec` takes `{ role, image, rules, mounts, cwd, argv, env }`, where each mount lists its roots, output roots, manifest, folders and present store units. It answers JSON lines: `stdout`, `stderr`, `heartbeat`, `file` (outputs up to 8 MB inline), then `{ exit, outputs, removed }`.':
        'يأخذ `POST /v1/exec` القيمة `{ role, image, rules, mounts, cwd, argv, env }`، حيث يسرد كل تركيب (mount) جذوره، وجذور مخرجاته، وبيانه (manifest)، ومجلداته، ووحدات المخزن الموجودة فيه. ويُجيب بأسطر JSON: `stdout` و `stderr` و `heartbeat` و `file` (للمخرجات حتى 8\u00a0MB ضمن الاستجابة)، ثم `{ exit, outputs, removed }`.',
    'The server is `core/crossbind/src/runner/` and uses only Node.js built-ins, so the Node.js every crossbind image carries runs it.':
        'الخادم هو `core/crossbind/src/runner/`، ولا يستخدم إلا الوحدات المضمّنة في Node.js، لذا يشغّله Node.js الذي تحمله كل صورة من صور crossbind.',
};
