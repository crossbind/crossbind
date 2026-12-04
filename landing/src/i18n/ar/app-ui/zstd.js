// The zstd demo apps (src/apps/zstd.jsx) in Arabic, keyed by the English.
export default {
    file: 'ملف',
    directory: 'دليل',
    symlink: 'ارتباط رمزي',
    hardlink: 'ارتباط ثابت',
    other: 'غير ذلك',
    'Per-record compressed sizes': 'الأحجام المضغوطة لكل سجل',
    'The first {count} held-out records: raw size (outline), zstd alone (grey), zstd with the dictionary (green).':
        'أول {count} من السجلات المحجوزة خارج التدريب: الحجم الخام (الإطار الخارجي)، و zstd وحده (رمادي)، و zstd مع القاموس (أخضر).',
    'A single JSON record barely compresses: there is too little of it to learn from. Train a dictionary on a thousand records and every new record compresses about four times further. The training runs here, in this tab; none of the JavaScript zstd packages we checked can train one.':
        'بالكاد يُضغط سجل JSON واحد: فهو أقصر من أن يُتعلَّم منه. ومع قاموس مدرَّب على ألف سجل، يُضغط كل سجل جديد أكثر بنحو أربع مرات. ويجري التدريب هنا، في علامة التبويب هذه؛ ولا تستطيع أي من حزم zstd المكتوبة بلغة JavaScript التي فحصناها تدريب قاموس.',
    'TRAIN ON': 'التدريب على',
    DICTIONARY: 'القاموس',
    LEVEL: 'المستوى',
    'Drop the content size and dictionary ID from each frame': 'حذف حجم المحتوى ومعرّف القاموس من كل إطار',
    'Train and compress': 'التدريب والضغط',
    "The records look like a public API's user objects and are generated in the module, so the numbers are the same on every machine.":
        'تشبه السجلات كائنات المستخدمين في واجهة برمجية عامة، وتُولَّد في الوحدة، لذا تتطابق الأرقام على كل جهاز.',
    'smaller, with the dictionary': 'أصغر، مع القاموس',
    'smaller, zstd alone': 'أصغر، مع zstd وحده',
    '{count} records, raw': {
        zero: '{count} سجل، دون ضغط',
        one: 'سجل واحد ({count})، دون ضغط',
        two: 'سجلان ({count})، دون ضغط',
        few: '{count} سجلات، دون ضغط',
        many: '{count} سجلًا، دون ضغط',
        other: '{count} سجل، دون ضغط',
    },
    'zstd, one frame per record': 'zstd، إطار لكل سجل',
    'zstd + the {size}-byte dictionary': 'zstd + قاموس بحجم {size} بايت',
    'WHAT THE TRAINER KEPT': 'ما احتفظ به المدرِّب',
    'Download the .zdict': 'تنزيل ملف \u200e.zdict',
    'Works with `zstd -D` and every zstd binding.': 'يعمل مع `zstd -D` ومع كل طبقات الربط الخاصة بمكتبة zstd.',
    'dictionary ID {id}': 'معرّف القاموس {id}',
    'trained in {ms} ms': 'دُرّب في {ms}\u00a0ms',
    'every record decoded back byte for byte': 'فُك ترميز كل سجل وعاد كما كان بايتًا ببايت',
    'ROUND TRIP FAILED': 'فشلت المطابقة بعد فك الترميز',
    'Train a dictionary to compare zstd with and without it, record by record.':
        'يمكن تدريب قاموس لمقارنة zstd معه ودونه، سجلًا بسجل.',
    'Version two of a 1 MB dataset changes a few numbers and adds twenty records. zstd compresses it with version one as its dictionary, and the page wraps the result in RFC 9842 dcz framing: the Compression Dictionary Transport format Chrome decodes natively over HTTP.':
        'يغيّر الإصدار الثاني من مجموعة بيانات بحجم 1\u00a0MB بضعة أرقام ويضيف عشرين سجلًا. ويضغطه zstd مستخدمًا الإصدار الأول قاموسًا، وتغلّف الصفحة النتيجة بتأطير dcz من RFC 9842: صيغة Compression Dictionary Transport التي يفك Chrome ترميزها أصلًا عبر HTTP.',
    '{value} (fast)': '{value} (سريع)',
    '{value} (smallest)': '{value} (الأصغر)',
    'Long-distance matching': 'مطابقة المسافات الطويلة',
    'Build the update': 'بناء التحديث',
    'Both versions are generated in the module: v1 is 2,000 records, and v2 raises every fiftieth follower count and appends 20 records.':
        'يُولَّد الإصداران كلاهما في الوحدة: يضم v1 ما مجموعه 2,000 سجل، ويرفع v2 عدد المتابعين في سجل واحد من كل خمسين، ويُلحق 20 سجلًا.',
    'to ship {size} B of v2': 'لنقل {size}\u00a0B من v2',
    'smaller than zstd alone': 'أصغر من zstd وحده',
    "v2 with this browser's gzip": 'v2 مع gzip في هذا المتصفح',
    'v2 with zstd -{level}': 'v2 مع zstd -{level}\u200e',
    'v2 with zstd -{level}, v1 as the dictionary': 'v2 مع zstd -{level}\u200e، والإصدار v1 قاموسًا',
    'dcz = 40-byte header (v1 sha-256 {sha}…) + {size}-byte zstd frame':
        'dcz = ترويسة من 40 بايت (بصمة sha-256 للإصدار v1: {sha}…) + إطار zstd من {size} بايت',
    'decoded back to v2 byte for byte': 'فُك ترميزه وعاد إلى v2 بايتًا ببايت',
    'VERIFY FAILED': 'فشل التحقق',
    'Build the update to compare gzip, zstd, and zstd with the previous version as its dictionary.':
        'يمكن بناء التحديث لمقارنة gzip، و zstd، و zstd مع الإصدار السابق قاموسًا له.',
    'Open a Linux package, a backup or a dataset archive and list what is inside. zstd streams the file in 128 KB steps while the tar headers are read as they pass, so nothing is unpacked, and windows up to 1 GiB decode, far past the 32 MB that fzstd, the popular pure-JavaScript decoder, supports.':
        'يمكن فتح حزمة Linux، أو نسخة احتياطية، أو أرشيف مجموعة بيانات وسرد ما بداخله. ويفك zstd ضغط الملف على شكل دفق بخطوات من 128\u00a0KB بينما تُقرأ ترويسات tar أثناء مرورها، فلا يُستخرج أي شيء، ويُفك ترميز النوافذ حتى 1\u00a0GiB، أبعد بكثير من 32\u00a0MB التي يدعمها fzstd، أداة فك الترميز الشائعة المكتوبة بلغة JavaScript الخالصة.',
    'Open your own .zst': 'فتح ملف \u200e.zst خاص بك',
    "The sample is a three-file .tar.zst the module writes itself. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'المثال ملف \u200e.tar.zst من ثلاثة ملفات تكتبه الوحدة بنفسها. أما ملفك فيبقى في علامة التبويب هذه: إذ يُركَّب في نظام الملفات في ذاكرة الوحدة، ولا يُرفع أبدًا.',
    window: 'النافذة',
    'not stored': 'غير مخزّن',
    'content size': 'حجم المحتوى',
    checksum: 'المجموع الاختباري',
    plain: 'ملف عادي',
    'files inside': 'الملفات بداخله',
    'not a tar archive': 'ليس أرشيف tar',
    'Show the first 2 KB': 'عرض أول 2\u00a0KB',
    'FIRST 2 KB OF {name}': 'أول 2\u00a0KB من {name}',
    'FIRST 2 KB': 'أول 2\u00a0KB',
    '{size} B decoded in a stream': 'فُك ترميز {size}\u00a0B على شكل دفق',
    'Open the sample, or a .zst or .tar.zst of your own, to see its frame header and what is inside.':
        'يمكن فتح المثال، أو ملف \u200e.zst أو \u200e.tar.zst خاص بك، لرؤية ترويسة الإطار وما بداخله.',
};
