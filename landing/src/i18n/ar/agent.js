// The /agent/ page (src/pages/agent.js) in Arabic, keyed by its English. Its code blocks, the prompt and AGENTS.md included, stay as written.
export default {
    'Set up a coding agent with one line, or install the crossbind skill yourself and verify it, or use the zero-install rule when a client cannot install skills.':
        'يمكنك إعداد وكيل برمجة بسطر واحد، أو تثبيت مهارة crossbind بنفسك والتحقق منها، أو استخدام قاعدة «بلا تثبيت» حين لا يستطيع العميل تثبيت المهارات.',
    "crossbind ships one portable skill for coding agents. It teaches the agent to check whether crossbind fits, inspect the project, pick the right integration or API reference, package native libraries and validate the build - using the agent's normal filesystem and terminal access.":
        'يوفّر crossbind مهارة واحدة قابلة للنقل لوكلاء البرمجة. تُعلّم الوكيل أن يتحقق مما إذا كان crossbind مناسبًا، وأن يفحص المشروع، ويختار التكامل أو مرجع API المناسب، ويحزم المكتبات الأصلية، ويتحقق من البناء، مستخدمًا وصوله المعتاد إلى نظام الملفات والطرفية.',
    'Install the skill': 'تثبيت المهارة',
    'Paste this line into the agent: it installs the skill, adds crossbind to the project and checks one call from JavaScript, following [these instructions](/agent/prompt.md).':
        'يمكنك لصق هذا السطر في الوكيل: فهو يثبّت المهارة، ويضيف crossbind إلى المشروع، ويتحقق من استدعاء واحد من JavaScript، باتباع [هذه التعليمات](/agent/prompt.md).',
    'Or install the skill yourself with the Skills CLI:': 'أو يمكنك تثبيت المهارة بنفسك باستخدام Skills CLI:',
    'Drop `--global` to install it into the current project only:':
        'ولتثبيتها في المشروع الحالي وحده، يمكنك حذف `--global`:',
    'The installation contains no background server, client-specific plugin, slash-command layer or tool protocol. The agent reads files, edits the project and runs ordinary package-manager and `crossbind` commands within its existing permissions.':
        'لا يتضمن التثبيت خادمًا في الخلفية، ولا مكوّنًا إضافيًا خاصًا بعميل، ولا طبقة أوامر مائلة، ولا بروتوكول أدوات. يقرأ الوكيل الملفات، ويعدّل المشروع، ويشغّل أوامر مدير الحزم المعتادة وأوامر `crossbind` ضمن صلاحياته الحالية.',
    'What the skill does': 'ما تفعله المهارة',
    'Decides whether crossbind is a good fit instead of recommending it unconditionally; it names simpler alternatives for Node-only addons, small Rust-only browser modules and problems that do not justify a native toolchain.':
        'تحدد ما إذا كان crossbind مناسبًا بدلًا من التوصية به دون شروط؛ وتقترح بدائل أبسط لإضافات Node وحدها، ولوحدات المتصفح الصغيرة المكتوبة بلغة Rust وحدها، وللمشكلات التي لا تستدعي سلسلة أدوات أصلية.',
    'Inspects the package manager, framework, target runtime, native sources and any existing crossbind configuration with a read-only inspector.':
        'تفحص مدير الحزم وإطار العمل وبيئة التشغيل المستهدفة والمصادر الأصلية وأي إعدادات crossbind موجودة، بأداة فحص للقراءة فقط.',
    'Checks the generated library catalog before proposing a new wrapper - the same data as [Libraries](/extensions/#libraries).':
        'تراجع فهرس المكتبات المولَّد قبل اقتراح غلاف جديد، وهو البيانات نفسها في [المكتبات](/extensions/#libraries).',
    'Loads exactly the integration playbook or API reference the question needs.':
        'تحمّل دليل التكامل أو مرجع API الذي يحتاجه السؤال بالضبط.',
    "Applies an idempotent change and validates it with the project's normal build and test commands when you ask for implementation.":
        'تطبّق تغييرًا متساوي الأثر وتتحقق منه بأوامر البناء والاختبار المعتادة في المشروع عند طلب التنفيذ.',
    'Verify the installation': 'التحقق من التثبيت',
    'List installed skills and confirm `crossbind` appears:':
        'يمكنك عرض المهارات المثبَّتة والتأكد من ظهور `crossbind`:',
    'Then ask a read-only question:': 'ثم يمكنك طرح سؤال للقراءة فقط:',
    'Inspect this project and tell me how you would add GDAL with crossbind. Do not edit anything yet.':
        'افحص هذا المشروع وأخبرني كيف ستضيف GDAL باستخدام crossbind. لا تعدّل أي شيء بعد.',
    'The agent inspects the project and identifies the framework, package manager, target runtime and native sources, citing evidence rather than guessing.':
        'يفحص الوكيل المشروع ويحدد إطار العمل ومدير الحزم وبيئة التشغيل المستهدفة والمصادر الأصلية، مستشهدًا بالأدلة بدلًا من التخمين.',
    'It finds `@crossbind/extension-gdal` in the catalog and loads the matching integration reference.':
        'يجد `@crossbind/extension-gdal` في الفهرس ويحمّل مرجع التكامل المطابق.',
    'It mentions production COOP/COEP headers only if a browser multithread build is relevant.':
        'لا يذكر ترويسات COOP/COEP في بيئة الإنتاج إلا إذا كان بناء متعدد سلاسل التنفيذ للمتصفح ذا صلة.',
    'No dependency, config or source file changes.': 'لا تغييرات في التبعيات أو الإعدادات أو ملفات المصدر.',
    'Three questions, each in a new session, show that it reaches the right reference:':
        'تُظهر ثلاثة أسئلة، كلٌّ منها في جلسة جديدة، أن الوكيل يصل إلى المرجع الصحيح:',
    'You ask': 'السؤال',
    'It reaches': 'ما يصل إليه',
    'Add GDAL to my Vite application.': 'أضف GDAL إلى تطبيق Vite الخاص بي.',
    'The Vite integration and `@crossbind/extension-gdal`': 'تكامل Vite و `@crossbind/extension-gdal`',
    'How does OPFS persistence work?': 'كيف يعمل الحفظ الدائم في OPFS؟',
    'The files reference and `useWorker: true`': 'مرجع الملفات و `useWorker: true`',
    'I only need a Node native addon.': 'أحتاج فقط إلى إضافة Node أصلية.',
    'crossbind weighed against a plain Node-API addon': 'مقارنة crossbind بإضافة Node-API عادية',
    'If `npx skills list` does not show `crossbind`, install it again without `--global`, for a copy in the project, and restart the agent. If the skill lacks its references, update it: never write them by hand.':
        'إذا لم يعرض `npx skills list` المهارة `crossbind`، فيُرجى تثبيتها من جديد دون `--global` للحصول على نسخة داخل المشروع، ثم إعادة تشغيل الوكيل. وإذا كانت المهارة تفتقد مراجعها، فيُرجى تحديثها: ولا تُكتب المراجع يدويًا أبدًا.',
    'Without skill installation': 'دون تثبيت المهارة',
    "For clients that cannot install portable skills, add this rule to the project's `AGENTS.md`, `GEMINI.md`, Copilot instructions or equivalent file. It gives recognition and the essential constraints; the installable skill additionally carries the offline references, the library catalog and the inspector.":
        'للعملاء الذين لا يستطيعون تثبيت المهارات القابلة للنقل، يمكنك إضافة هذه القاعدة إلى الملف `AGENTS.md` أو `GEMINI.md` أو تعليمات Copilot أو أي ملف مماثل في المشروع. تعرّف القاعدة الوكيلَ على crossbind وتمنحه القيود الأساسية؛ أما المهارة القابلة للتثبيت فتحمل أيضًا المراجع المتاحة دون اتصال وفهرس المكتبات وأداة الفحص.',
    'What it runs': 'ما يشغّله',
    '`crossbind build` and `crossbind licenses` - see [CLI](/reference/cli/).':
        '`crossbind build` و `crossbind licenses`، والتفاصيل في [CLI](/reference/cli/).',
    '`{create}` for applications and standalone libraries.': '`{create}` للتطبيقات والمكتبات المستقلة.',
    "The project's own install, build and test commands.": 'أوامر التثبيت والبناء والاختبار الخاصة بالمشروع.',
    'Inside the crossbind repository, `pnpm scaffold:port`, `pnpm doctor` and `pnpm check:native`.':
        'وداخل مستودع crossbind: `pnpm scaffold:port` و `pnpm doctor` و `pnpm check:native`.',
    Sources: 'المصادر',
    "[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md) - routing, product-fit and safety rules; the skill's entry point.":
        '[SKILL.md](https://github.com/crossbind/crossbind/blob/main/agents/skills/crossbind/SKILL.md): قواعد التوجيه وملاءمة المنتج والسلامة؛ نقطة دخول المهارة.',
    '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md) - layout of the skill and how the reference bundle is generated.':
        '[agents/README.md](https://github.com/crossbind/crossbind/blob/main/agents/README.md): بنية المهارة وطريقة توليد حزمة المراجع.',
    '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md) - execution model and sources of truth.':
        '[docs/agent-overview.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-overview.md): نموذج التنفيذ والمصادر المعتمدة.',
    '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md) - the zero-install rule above.':
        '[docs/agent-snippet.md](https://github.com/crossbind/crossbind/blob/main/docs/agent-snippet.md): قاعدة «بلا تثبيت» أعلاه.',
    '[Quick start](/guide/quick-start/) - the same setup done by hand.':
        '[البدء السريع](/guide/quick-start/): الإعداد نفسه يدويًا.',
    'Agent setup': 'إعداد الوكيل',
};
