// The guide's "Remote builds" page (src/guide/pages/remote-builds.js) in Arabic, keyed by its English.
export default {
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
    'A remote build sends the files needed by the step, including the packages it uses. Keep private keys outside the project and use a runner you trust.':
        'يرسل البناء البعيد الملفات التي تحتاجها الخطوة، بما فيها الحزم التي تستخدمها. لذا تُبقى المفاتيح الخاصة خارج المشروع، ويُستخدم مشغّل موثوق.',
    'See [runner limits](/reference/cli/runner/#limits) for image versions, concurrency and file transfers.':
        'وتوضح [حدود المشغّل](/reference/cli/runner/#limits) إصدارات الصور والتزامن ونقل الملفات.',
};
