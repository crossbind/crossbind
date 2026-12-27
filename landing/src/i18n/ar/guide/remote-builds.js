// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Arabic, keyed by its English.
export default {
    'Use HTTPS for `CROSSBIND_REMOTE_URL`. HTTP is allowed only on `localhost`, `127.0.0.1` and `[::1]`.':
        'استخدم HTTPS مع `CROSSBIND_REMOTE_URL`. يُسمح باستخدام HTTP فقط على `localhost` و`127.0.0.1` و`[::1]`.',
    'Remote builds': 'عمليات البناء البعيدة',
    'Run toolchain commands on crossbind cloud or on a server you operate.':
        'تشغيل أوامر سلسلة الأدوات على crossbind cloud أو على خادمك الخاص.',
    'Run toolchain commands on crossbind cloud or on a server you operate. Crossbind cloud includes 60 build minutes a month per account. Select a runner in the environment or in [machine settings](/reference/cli/config/).':
        'تشغيل أوامر سلسلة الأدوات على crossbind cloud أو على خادمك الخاص. ويتضمن crossbind cloud لكل حساب 60 دقيقة بناء شهريًا. ويُختار المشغّل في البيئة أو في [إعدادات الجهاز](/reference/cli/config/).',
    'Where compilation runs': 'أين يجري التحويل البرمجي',
    'Docker runs container steps by default. macOS and iOS steps that use Xcode still run on your Mac. A runner changes where a tool runs and leaves the project’s outputs in the usual folder.':
        'يشغّل Docker خطوات الحاوية افتراضيًا. أما خطوات macOS و iOS التي تستخدم Xcode فتظل تعمل على جهاز Mac لديك. ويغيّر المشغّل مكان تشغيل الأداة، ويترك نواتج المشروع في المجلد المعتاد.',
    'Crossbind cloud': 'Crossbind cloud',
    'Use `CROSSBIND_CLOUD_TOKEN` for a cloud token in CI. Keep it in the job’s secret settings.':
        'يُستخدم `CROSSBIND_CLOUD_TOKEN` لرمز السحابة المميز في CI، ويُحفظ في إعدادات الأسرار الخاصة بالمهمة.',
    'Your own server': 'خادمك الخاص',
    'Keep the token generated at startup. For a hosted service, [crossbind remote init](/reference/cli/runner/) writes deployment files. Set `CROSSBIND_REMOTE_URL` to the server address and `CROSSBIND_REMOTE_TOKEN` to its token. For several servers, supply comma-separated addresses and tokens in matching order. Give each server its own token.':
        'يُحتفظ بالرمز المميز الذي يُولَّد عند البدء. وللخدمة المستضافة، يكتب [crossbind remote init](/reference/cli/runner/) ملفات النشر. ويُعيَّن `CROSSBIND_REMOTE_URL` إلى عنوان الخادم و `CROSSBIND_REMOTE_TOKEN` إلى رمزه المميز. ولعدة خوادم، تُقدَّم العناوين والرموز المميزة مفصولة بفواصل وبالترتيب نفسه. ولكل خادم رمزه المميز الخاص.',
    'Reuse a local container': 'إعادة استخدام حاوية محلية',
    '[docker-exec](/reference/cli/docker/) reuses a container in the workspace. Deleting it also interrupts any other projects currently using it.':
        'يعيد [docker-exec](/reference/cli/docker/) استخدام حاوية في مساحة العمل. وحذفها يقطع أيضًا أي مشاريع أخرى تستخدمها حاليًا.',
    'What travels': 'ما ينتقل',
    'A remote build sends what its steps read: from the workspace, the source, header, build and output folders of the project and its dependencies, and the package that holds each file a command names; from outside the workspace, each package linked in, whole. JavaScript and TypeScript files, `node_modules`, `.git` and credential files such as `.env`, `.npmrc` and `.netrc` stay on the machine. Keep other private files out of those folders, and use a runner you trust.':
        'يرسل البناء البعيد ما تقرؤه خطواته: من مساحة العمل، مجلدات المصدر وملفات الرأس والبناء والناتج الخاصة بالمشروع وتبعياته، والحزمة التي تضم كل ملف يسمّيه أمر ما؛ ومن خارج مساحة العمل، كل حزمة مربوطة بكاملها. وتبقى على الجهاز ملفات JavaScript و TypeScript، و `node_modules` و `.git`، وملفات بيانات الاعتماد مثل `.env` و `.npmrc` و `.netrc`. لذا تُبقى الملفات الخاصة الأخرى خارج تلك المجلدات، ويُستخدم مشغّل موثوق.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'وتوضح [حدود المشغّل](/reference/cli/runner/#limits) إصدارات الصور والتزامن ونقل الملفات.',
};
