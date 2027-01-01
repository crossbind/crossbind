// The reference's "login, logout, usage and account" page (src/reference/pages/cli/account.js) in Arabic, keyed by its English.
export default {
    'login, logout, usage and account': 'login و logout و usage و account',
    account: 'account',
    'The commands of your crossbind cloud account.': 'أوامر حسابك في crossbind cloud.',
    'Sign in to crossbind cloud, see what you used, sign out, and delete the account.':
        'تسجيل الدخول إلى crossbind cloud، والاطلاع على ما استُخدم، وتسجيل الخروج، وحذف الحساب.',
    'Signs in to crossbind cloud: enter the printed code on crossbind.dev/device, signed in there with Apple, Google or GitHub, then type the number the page shows, so it needs a terminal. The token is kept in `~/.crossbind/credentials.json`.':
        'يسجّل الدخول إلى crossbind cloud: يُدخل الرمز المطبوع في crossbind.dev/device، بعد تسجيل الدخول هناك عبر Apple أو Google أو GitHub، ثم يُكتب الرقم الذي تعرضه الصفحة، لذا يحتاج إلى طرفية. ويُحفظ الرمز المميز في `~/.crossbind/credentials.json`.',
    "Forgets and revokes this machine's token. `--all` revokes the tokens of every machine signed in to the account.":
        'ينسى الرمز المميز لهذا الجهاز ويلغيه. ويلغي `--all` الرموز المميزة لكل جهاز مسجّل الدخول إلى الحساب.',
    "This month's cloud build time by image and what is left, and today's playground compiles left.":
        'وقت البناء السحابي لهذا الشهر حسب الصورة وما تبقى منه، وعدد عمليات التحويل البرمجي المتبقية اليوم في حقل التجارب.',
    'Deletes the account and signs out every machine. Without `--yes` it deletes nothing.':
        'يحذف الحساب ويسجّل خروج كل جهاز. ودون `--yes` لا يحذف شيئًا.',
    'They talk to `CLOUD_URL`: `https://api.crossbind.dev` unless `~/.crossbind/config.json` or `CROSSBIND_CLOUD_URL` names another. Limits, and what the cloud keeps: [Remote builds](/guide/remote-builds/#cloud).':
        'تتصل هذه الأوامر بعنوان `CLOUD_URL`: وهو `https://api.crossbind.dev` ما لم يحدد `~/.crossbind/config.json` أو `CROSSBIND_CLOUD_URL` عنوانًا آخر. والحدود، وما تحتفظ به السحابة: [عمليات البناء البعيدة](/guide/remote-builds/#cloud).',
    "List workspaces, view usage and list or create projects.":
        "اعرض مساحات العمل والاستهلاك واسرد المشاريع أو أنشئ مشروعًا.",
    "Build a Playground JSON file, list builds and read logs or results. Reuse the same key for retries.":
        "ابنِ ملف JSON من Playground واعرض عمليات البناء واقرأ السجلات أو النتائج. استخدم المفتاح نفسه عند إعادة المحاولة.",
    "List shared previews or upload a web build for project members.":
        "اعرض المعاينات المشتركة أو ارفع بناء ويب لأعضاء المشروع.",
    "Select the workspace and project. For CI, set `CROSSBIND_API_KEY` or grant a GitHub Actions workflow `id-token: write` and set `CROSSBIND_OIDC_GRANT`.":
        "اختر مساحة العمل والمشروع. للتكامل المستمر اضبط `CROSSBIND_API_KEY` أو امنح سير عمل GitHub Actions إذن `id-token: write` واضبط `CROSSBIND_OIDC_GRANT`.",
    'Limits of an upload': 'حدود الرفع',
    'At most 50 MB and 500 files, with `index.html` at the root.':
        '50\u00a0MB و 500 ملف على الأكثر، مع وجود `index.html` في الجذر.',
    'Each upload stays for 30 days. Your next upload to the same project replaces it.':
        'يُحفظ كل رفع 30 يومًا. ويحلّ محله رفعك التالي إلى المشروع نفسه.',
    'An account keeps ten uploads at a time, those of `crossbind app preview --cloud` included.':
        'يحتفظ الحساب بعشر عمليات رفع في الوقت نفسه، ومنها ما يُرفع عبر `crossbind app preview --cloud`.',
    'Every member of the workspace can open them. A viewer cannot upload.':
        'يمكن لجميع أعضاء مساحة العمل فتحها. ولا يمكن الرفع لمن لديهم صلاحية العرض فقط (viewer).',
};
