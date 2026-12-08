// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Arabic, keyed by its English.
export default {
    'Remote builds': 'عمليات البناء البعيدة',
    'Run the toolchain steps on crossbind cloud or on a runner of your own instead of the local Docker.':
        'تشغيل خطوات سلسلة الأدوات على crossbind cloud أو على مشغّل خاص بك بدلًا من Docker المحلي.',
    'Each toolchain step of a build (compile, link, bindings, cargo, Conan) normally runs in a pinned Docker image on your machine. With `RUNNER=REMOTE` those steps run on a runner instead, crossbind cloud or one of your own, and your machine needs no Docker.':
        'تعمل كل خطوة من خطوات سلسلة الأدوات في البناء (التحويل البرمجي، والربط، وطبقات الربط، و cargo، و Conan) عادةً في صورة Docker مثبَّتة الإصدار على جهازك. ومع `RUNNER=REMOTE` تعمل تلك الخطوات على مشغّل بدلًا من ذلك، crossbind cloud أو مشغّل خاص بك، ولا يحتاج جهازك إلى Docker.',
    'When it helps': 'متى يفيد',
    '**A machine without Docker.** The build runs as usual; only its toolchain steps run elsewhere.':
        '**جهاز دون Docker.** يجري البناء كالمعتاد؛ ولا تعمل في مكان آخر إلا خطوات سلسلة الأدوات.',
    '**One build machine for several people.** `crossbind runner start --host 0.0.0.0` serves the other machines on a network you trust.':
        '**جهاز بناء واحد لعدة أشخاص.** يخدم `crossbind runner start --host 0.0.0.0` الأجهزة الأخرى على شبكة موثوقة.',
    '**CI.** Environment variables choose the runner per job, with nothing written to `~/.crossbind/config.json`.':
        '**CI.** تختار متغيرات البيئة المشغّل لكل مهمة، دون كتابة أي شيء في `~/.crossbind/config.json`.',
    'iOS and macOS builds still compile with Xcode on the Mac under every runner; only their bridge steps go to the web runner. Your JavaScript never leaves the machine.':
        'تبقى عمليات بناء iOS و macOS تُحوَّل برمجيًا باستخدام Xcode على جهاز Mac مع كل مشغّل؛ ولا تذهب إلى مشغّل web إلا خطوات الجسور الخاصة بها. ولا يغادر كود JavaScript لديك الجهاز أبدًا.',
    'Apps for Android, Linux and Windows are the exception: `crossbind app` builds them only in the local Docker, under `RUNNER=DOCKER_RUN` or `DOCKER_EXEC`.':
        'والاستثناء هو تطبيقات Android و Linux و Windows: فلا يبنيها `crossbind app` إلا في Docker المحلي، مع `RUNNER=DOCKER_RUN` أو `DOCKER_EXEC`.',
    'crossbind cloud': 'crossbind cloud',
    'Sign in with Apple, Google or GitHub, and every toolchain image (web, android, linux and windows) builds on crossbind cloud:':
        'بعد تسجيل الدخول عبر Apple أو Google أو GitHub، تُبنى كل صور سلسلة الأدوات (web و android و linux و windows) على crossbind cloud:',
    "`crossbind login` shows a code to enter on crossbind cloud's device page, [crossbind.dev/device](https://crossbind.dev/device/), where you sign in with Apple, Google or GitHub. Once you approve the code, the page shows a number to type at the terminal, which gets one try, so `crossbind login` needs a terminal. None of them is asked for a permission, and a GitHub account younger than 30 days signs in as a new account, with no build minutes until it is 30 days old. The token is kept in `~/.crossbind/credentials.json`, readable only by you, and stops working after 90 days unused. The cloud is used only while no runner address is set: setting one, for any image, keeps every image off the cloud.":
        'يعرض `crossbind login` رمزًا يُدخل في صفحة الأجهزة في crossbind cloud، [crossbind.dev/device](https://crossbind.dev/device/)، حيث يُسجَّل الدخول عبر Apple أو Google أو GitHub. وبعد الموافقة على الرمز، تعرض الصفحة رقمًا يُكتب في الطرفية، ولا يُتاح له إلا محاولة واحدة، لذا يحتاج `crossbind login` إلى طرفية. ولا يُطلب أي إذن من أيٍّ منها، وحساب GitHub الذي يقل عمره عن 30 يومًا يسجّل الدخول كحساب جديد، بلا دقائق بناء حتى يبلغ عمره 30 يومًا. ويُحفظ الرمز المميز في `~/.crossbind/credentials.json`، ولا يقرؤه أحد سواك، ويتوقف عن العمل بعد 90 يومًا دون استخدام. ولا تُستخدم السحابة إلا ما دام لم يُعيَّن عنوان أي مشغّل: فتعيين عنوان، لأي صورة، يُبعد كل الصور عن السحابة.',
    "**Time.** 60 build minutes a month per account, counted from a build's first step until a minute after its last. They reset on the 1st (UTC); `crossbind usage` shows them by image. An account made by signing in with Apple or Google gets them 30 days after it was made, or as soon as it links a GitHub account on its page.":
        '**الوقت.** 60 دقيقة بناء شهريًا لكل حساب، تُحتسب من أول خطوة في البناء حتى دقيقة بعد آخر خطوة. وتُعاد إلى قيمتها في اليوم الأول من كل شهر (UTC)؛ ويعرضها `crossbind usage` حسب الصورة. والحساب الذي أُنشئ بتسجيل الدخول عبر Apple أو Google يحصل عليها بعد 30 يومًا من إنشائه، أو فور ربطه حساب GitHub في صفحته.',
    "**Shared caps.** Everyone's build time together is capped per day and per month. When your minutes or a cap run out, steps stop with a message; `CROSSBIND_RUNNER=DOCKER_RUN` builds in the local Docker instead.":
        '**حدود مشتركة.** لوقت البناء لدى الجميع معًا حد يومي وحد شهري. وحين تنفد دقائقك أو يُبلغ أحد الحدود، تتوقف الخطوات برسالة؛ ويبني `CROSSBIND_RUNNER=DOCKER_RUN` في Docker المحلي بدلًا من ذلك.',
    '**Isolation.** Each account gets a microVM of its own per image, stopped and wiped a minute after its last step.':
        '**العزل.** يحصل كل حساب على آلة افتراضية مصغّرة (microVM) خاصة به لكل صورة، تُوقف وتُمسح بعد دقيقة من آخر خطوة فيها.',
    '**Network.** A cloud runner downloads from crates.io, ConanCenter and GitHub and reaches nothing else, so a Conan recipe whose sources live on another host, or a step that uploads, fails there.':
        '**الشبكة.** ينزّل المشغّل السحابي من crates.io و ConanCenter و GitHub ولا يصل إلى غيرها، لذا تفشل هناك وصفة Conan التي توجد مصادرها على مضيف آخر، أو الخطوة التي ترفع ملفات.',
    '**Versions.** The cloud runs the toolchain images of the current crossbind release; a crossbind that pins other images stops with `toolchain mismatch` until you upgrade.':
        '**الإصدارات.** تشغّل السحابة صور سلسلة الأدوات الخاصة بإصدار crossbind الحالي؛ وأي نسخة من crossbind تثبّت صورًا أخرى تتوقف بالخطأ `toolchain mismatch` حتى الترقية.',
    "The cloud keeps your GitHub id and name, or Apple's or Google's id for you, when you signed in, your tokens' hashes and how long your runners were up: no email, and none of your sources once a runner stops. `crossbind logout` revokes this machine's token (`--all` every machine's), and `crossbind account delete --yes` deletes the account; see [Privacy](/privacy/).":
        'تحتفظ السحابة بمعرّفك واسمك في GitHub أو بالمعرّف الذي يعطيه لك Apple أو Google، وبوقت تسجيل دخولك، وبقيم التجزئة لرموزك المميزة، وبالمدة التي عملت فيها مشغّلاتك: لا بريد إلكتروني، ولا شيء من مصادرك بعد توقف المشغّل. ويلغي `crossbind logout` الرمز المميز لهذا الجهاز (و `--all` لكل الأجهزة)، ويحذف `crossbind account delete --yes` الحساب؛ والتفاصيل في [الخصوصية](/privacy/).',
    'A runner of your own': 'مشغّل خاص بك',
    'A runner is the toolchain image your crossbind pins, plus a small server that ships inside the CLI. Start one in the local Docker to try it, or to build for other machines:':
        'المشغّل هو صورة سلسلة الأدوات التي يثبّتها crossbind لديك، إضافةً إلى خادم صغير مضمّن في CLI. ويمكن بدء مشغّل في Docker المحلي لتجربته، أو للبناء من أجل أجهزة أخرى:',
    '`runner start` prints the next three commands, with its token. It listens on `127.0.0.1`; `--host 0.0.0.0` opens it to other machines over plain HTTP, so keep it on a network you trust or put TLS in front of it. `--role android`, `linux` or `windows` starts the other images, on ports 8788 to 8790; `runner delete` removes a runner.':
        'يطبع `runner start` الأوامر الثلاثة التالية، مع رمزه المميز. ويستمع على `127.0.0.1`؛ ويفتحه `--host 0.0.0.0` للأجهزة الأخرى عبر HTTP العادي، لذا يُبقى على شبكة موثوقة أو يوضع TLS أمامه. ويبدأ `--role android` أو `linux` أو `windows` الصور الأخرى، على المنافذ من 8788 إلى 8790؛ ويزيل `runner delete` المشغّل.',
    'To run one elsewhere, `crossbind runner init <platform>` writes a deploy folder and prints its steps with a new token:':
        'ولتشغيل مشغّل في مكان آخر، يكتب `crossbind runner init <platform>` مجلد نشر ويطبع خطواته مع رمز مميز جديد:',
    'Writes `Dockerfile` and `fly.toml`. One `performance-4x` machine with 16 GB, stopped when idle.':
        'يكتب `Dockerfile` و `fly.toml`. آلة واحدة من نوع `performance-4x` بذاكرة 16\u00a0GB، تُوقف عند الخمول.',
    'Writes `Dockerfile`, `wrangler.jsonc` and `src/worker.js`. A `standard-4` container, or 1 to 4 vCPUs with `--vcpu`; it sleeps a minute after the last step.':
        'يكتب `Dockerfile` و `wrangler.jsonc` و `src/worker.js`. حاوية من نوع `standard-4`، أو من 1 إلى 4 وحدات vCPU مع `--vcpu`؛ وتخلد إلى السكون بعد دقيقة من آخر خطوة.',
    'Writes `env.yaml`. 4 vCPU and 8 GiB, one instance, scaled to zero when idle.':
        'يكتب `env.yaml`. أربع وحدات vCPU و 8\u00a0GiB، ومثيل واحد، يُخفَّض إلى الصفر عند الخمول.',
    'Writes `containerapp.yaml`. 4 vCPU and 8 GiB, one replica, scaled to zero about five minutes after the last request; it wakes slower than the others.':
        'يكتب `containerapp.yaml`. أربع وحدات vCPU و 8\u00a0GiB، ونسخة متماثلة (replica) واحدة، تُخفَّض إلى الصفر بعد نحو خمس دقائق من آخر طلب؛ وتستيقظ أبطأ من غيرها.',
    'Only the Cloudflare deploy needs the local Docker: `wrangler deploy` builds the image there. Fly, Cloud Run and Azure start a machine for any request, even one without the token, so keep the address private; the Cloudflare Worker refuses such a request before the container wakes.':
        'لا يحتاج إلى Docker المحلي إلا النشر على Cloudflare: إذ يبني `wrangler deploy` الصورة هناك. أما Fly و Cloud Run و Azure فتبدأ آلة لأي طلب، حتى الطلب الذي لا يحمل الرمز المميز، لذا يُبقى العنوان خاصًا؛ ويرفض Cloudflare Worker مثل هذا الطلب قبل أن تستيقظ الحاوية.',
    'How a build picks its runner': 'كيف يختار البناء مشغّله',
    '`RUNNER` in `~/.crossbind/config.json` decides where every toolchain step runs, and the `CROSSBIND_RUNNER` environment variable overrides it for one shell or CI job. `crossbind.config.js` has no runner setting; a project that should always build remotely sets the variables in the script that runs the build.':
        'يحدد `RUNNER` في `~/.crossbind/config.json` مكان تشغيل كل خطوة من خطوات سلسلة الأدوات، ويتجاوزه متغير البيئة `CROSSBIND_RUNNER` لجلسة طرفية واحدة أو لمهمة CI واحدة. وليس في `crossbind.config.js` إعداد للمشغّل؛ والمشروع الذي يجب أن يُبنى دائمًا عن بُعد يعيّن المتغيرات في النص البرمجي الذي يشغّل البناء.',
    'The default: a fresh container of the pinned image for each step.':
        'الافتراضي: حاوية جديدة من الصورة المثبَّتة الإصدار لكل خطوة.',
    'In the long-lived container `crossbind docker create` made.':
        'في الحاوية طويلة العمر التي أنشأها `crossbind docker create`.',
    'With the toolchain installed on the machine.': 'مع سلسلة الأدوات المثبَّتة على الجهاز.',
    "On a runner: the image's own address, else the shared one; with no address set at all, crossbind cloud.":
        'على مشغّل: عنوان الصورة نفسها، وإلا فالعنوان المشترك؛ وإذا لم يُعيَّن أي عنوان على الإطلاق، crossbind cloud.',
    "Under `REMOTE` each toolchain image has its own address: a key of `~/.crossbind/config.json`, overridden by the environment variable of the same name with a `CROSSBIND_` prefix (`CROSSBIND_REMOTE_URL_WEB`). Tokens are secrets and never live in the file: each comes only from the variable paired with its address, so one image's token never reaches another image's runner.":
        'مع `REMOTE` يكون لكل صورة من صور سلسلة الأدوات عنوانها الخاص: مفتاح في `~/.crossbind/config.json`، يتجاوزه متغير البيئة الذي يحمل الاسم نفسه مع البادئة `CROSSBIND_` (`CROSSBIND_REMOTE_URL_WEB`). والرموز المميزة أسرار ولا توضع في الملف أبدًا: إذ لا يأتي كل منها إلا من المتغير المقترن بعنوانه، فلا يصل الرمز المميز لصورة ما إلى مشغّل صورة أخرى أبدًا.',
    Address: 'العنوان',
    Token: 'الرمز المميز',
    'Steps it takes': 'الخطوات التي يتولاها',
    'wasm and wasi builds, and the bridge steps of every platform but android':
        'عمليات بناء wasm و wasi، وخطوات الجسور لكل المنصات عدا android',
    'android builds and their bridge steps': 'عمليات بناء android وخطوات الجسور الخاصة بها',
    'linux and linuxmusl builds': 'عمليات بناء linux و linuxmusl',
    'win32 builds': 'عمليات بناء win32',
    'every image without an address of its own': 'كل صورة ليس لها عنوان خاص بها',
    'A step whose image has no address stops before anything is sent; it never falls back to the local Docker or to the cloud.':
        'الخطوة التي ليس لصورتها عنوان تتوقف قبل إرسال أي شيء؛ ولا تعود أبدًا إلى Docker المحلي أو إلى السحابة.',
    'A desktop build takes its bridges from the web image, so `-p linux` needs a web runner and a linux runner.':
        'يأخذ بناء سطح المكتب جسوره من صورة web، لذا يحتاج `-p linux` إلى مشغّل web ومشغّل linux.',
    'Once per image, the build prints which runner its steps go to and which settings chose it.':
        'ويطبع البناء، مرة لكل صورة، المشغّل الذي تذهب إليه خطواته والإعدادات التي اختارته.',
    'For a single build, the environment does the same without touching `~/.crossbind/config.json`:':
        'ولبناء واحد، تفعل البيئة الشيء نفسه دون تغيير `~/.crossbind/config.json`:',
    'What travels': 'ما ينتقل',
    'Each step is its own request, made only when the build runs that step; a step skipped because nothing changed sends nothing.':
        'كل خطوة طلب مستقل، لا يُرسل إلا حين يشغّل البناء تلك الخطوة؛ والخطوة التي تُتخطى لأن شيئًا لم يتغير لا ترسل شيئًا.',
    "**Up:** the folders the step reads under `paths.base`: native sources and headers, the `.crossbind` cache, the output folder, the dependencies' prebuilt and header folders, crossbind's assets, and any file the command line names. JavaScript and TypeScript files, `.env` and `.env.*`, `.npmrc`, `.yarnrc`, `.yarnrc.yml`, `.netrc`, `node_modules` and `.git` never leave.":
        '**صعودًا:** المجلدات التي تقرؤها الخطوة تحت `paths.base`: المصادر الأصلية وملفات الرأس، وذاكرة التخزين المؤقت `.crossbind`، ومجلد الناتج، والمجلدات المبنية مسبقًا ومجلدات ملفات الرأس للتبعيات، وموارد crossbind، وأي ملف يسمّيه سطر الأوامر. ولا تغادر أبدًا ملفات JavaScript و TypeScript، ولا `.env` و `.env.*`، ولا `.npmrc` و `.yarnrc` و `.yarnrc.yml` و `.netrc`، ولا `node_modules` و `.git`.',
    '**Once:** the runner keeps files by their hash and asks only for what it lacks, so an unchanged file never travels twice, and a cut-off upload resumes.':
        '**مرة واحدة:** يحتفظ المشغّل بالملفات حسب قيم تجزئتها ولا يطلب إلا ما ينقصه، فلا ينتقل الملف الذي لم يتغير مرتين أبدًا، ويُستأنف الرفع المنقطع.',
    '**Down:** what the step created or changed in the cache and output folders, checked by hash; files it deleted are deleted locally too. Cargo `target` folders stay on the runner; only the release static libraries come back.':
        '**نزولًا:** ما أنشأته الخطوة أو غيّرته في مجلدي ذاكرة التخزين المؤقت والناتج، بعد التحقق منه بقيمة التجزئة؛ والملفات التي حذفتها تُحذف محليًا أيضًا. وتبقى مجلدات `target` الخاصة بأداة Cargo على المشغّل؛ ولا تعود إلا المكتبات الثابتة لبناء release.',
    'Versions, security and limits': 'الإصدارات والأمان والقيود',
    'A runner serves the toolchain of the crossbind that started or generated it. After upgrading crossbind, run `runner delete` and `runner start` again, or rerun `runner init` and redeploy; until then builds stop with `toolchain mismatch`.':
        'يخدم المشغّل سلسلة الأدوات الخاصة بنسخة crossbind التي بدأته أو أنشأته. وبعد ترقية crossbind، يُشغَّل `runner delete` ثم `runner start` من جديد، أو يُعاد تشغيل `runner init` ويُعاد النشر؛ وحتى ذلك الحين تتوقف عمليات البناء بالخطأ `toolchain mismatch`.',
    'A runner runs any command a token holder sends, with internet access, and keeps what earlier builds left: treat the token like a deploy key, and restart the runner after building something you do not trust.':
        'يشغّل المشغّل أي أمر يرسله حامل الرمز المميز، مع الوصول إلى الإنترنت، ويحتفظ بما تركته عمليات البناء السابقة: لذا يُعامَل الرمز المميز كمفتاح نشر، ويُعاد تشغيل المشغّل بعد بناء أي شيء غير موثوق.',
    'A runner token has at least 16 characters. The client follows no redirect and warns when an address is plain http to another machine.':
        'يتكون الرمز المميز للمشغّل من 16 محرفًا على الأقل. ولا يتبع العميل أي إعادة توجيه، وينبّه حين يكون العنوان http عاديًا إلى جهاز آخر.',
    'A runner runs one step at a time, so concurrent builds queue. Its disk is a cache: a container started fresh takes its inputs again.':
        'يشغّل المشغّل خطوة واحدة في كل مرة، لذا تنتظر عمليات البناء المتزامنة دورها. وقرصه ذاكرة تخزين مؤقت: فالحاوية التي تبدأ من جديد تأخذ مدخلاتها مرة أخرى.',
    "C and C++ outputs match a local build byte for byte. Rust archives built on an amd64 runner differ from ones built on arm64: a crate's metadata hash includes the machine that compiled it.":
        'تطابق نواتج C و C++\u200e البناء المحلي بايتًا ببايت. أما أرشيفات Rust المبنية على مشغّل amd64 فتختلف عن المبنية على arm64: إذ تتضمن قيمة تجزئة بيانات التعريف لحزمة crate الجهاز الذي حوّلها برمجيًا.',
    'Full reference, with the protocol: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).':
        'المرجع الكامل، مع البروتوكول: [remote-runner.md](https://github.com/crossbind/crossbind/blob/main/docs/api/remote-runner.md).',
};
