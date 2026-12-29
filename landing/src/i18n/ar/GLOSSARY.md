# Arabic glossary

How the site speaks Arabic. Every Arabic string follows it, and a new term is added here before a page uses it.

## Voice

Sources opened for these decisions, 4 Dec 2026: Microsoft's Arabic localization style guide (aka.ms/arabic-styleguide,
the Saudi edition, ara-sau, 42 pages), the Microsoft Terminology Collection's Arabic file (ARABIC.tbx, the reference
glossary here: a term marked "(Microsoft)" below is its entry), Android's own Arabic strings (AOSP
`core/res/res/values-ar/strings.xml`), Android Developers in Arabic (developer.android.com/studio/intro?hl=ar),
ar.react.dev (Learn), ar.vuejs.org (Quick Start) with its translation glossary (vuejs-translations/docs-ar
`.github/contributing/glossary.md`, every entry still marked "not agreed yet"), Hsoub's wiki (wiki.hsoub.com,
JavaScript) and Arabic Wikipedia (جافا سكريبت). Mozilla's Arabic style guide turned out to be a copy of its Swahili
one ("KiArabic"), and nodejs.org/ar and learn.microsoft.com/ar-sa served English: none of the three is used.

- Modern Standard Arabic (الفصحى), which every Arabic-reading country reads, with the locale `ar` (Node 26.14, ICU
  78.3, CLDR 48): Latin digits, 12,345.6, 65% (Intl writes left-to-right marks around the sign) and "30 نوفمبر 2026",
  the same as `ar-AE`. Chosen by the maintainer on 4 Dec 2026 over `ar-EG` and `ar-SA` (١٢٬٣٤٥٫٦ in Arabic-Indic
  digits) and the Maghreb's `ar-MA`, `ar-DZ` and `ar-TN` (12.345,6): the site's code, versions and commands are in
  Latin digits, so a page's numbers match them, and Microsoft's guide (4.1.12) asks for "the Western Arabic Numbers
  (1, 2, 3, 4, 5, etc.) which are becoming standard almost all over the Arab World". Of the Arab League's 7.6 million
  developers on GitHub (Innovation Graph, 2026 Q2), the Gulf has 30% (Saudi Arabia 1.1M, the UAE 0.7M), the Maghreb
  29%, Egypt 24% and the Levant and Iraq 15%. The months are `ar`'s (نوفمبر), never the Levant's (تشرين الثاني, as
  `ar-IQ`, `ar-JO`, `ar-LB`, `ar-SY` and `ar-PS` write them) nor Morocco's (نونبر).
- The reader is never addressed with a gendered verb: Arabic marks gender in the second person, and Microsoft's guide
  (3.1, Avoid gender bias) asks that "gender-neutral language should be used in new products and content going
  forward", with "the form of يُرجى/يمكنك/يجب ... followed by a gerund rather than the imperative". Chosen by the
  maintainer on 4 Dec 2026 over the masculine singular that ar.react.dev and ar.vuejs.org write ("كيف تقوم بإنشاء",
  "تأكد", "اطلع على"). Prose writes يمكنك، لديك، عليك and يُرجى with a verbal noun, which read for both genders
  unvocalized ("يمكنك إضافة C++ و Rust عند الحاجة"), or the passive and the impersonal ("يُضاف"، "تُكتب"، "يمكن"), never an imperative (أضف، أضيفي) nor a
  second-person verb (تريد، تريدين).
- A button, a link and a menu item are verbal nouns, as Android's own Arabic strings label them (نسخ، لصق، مشاركة،
  حذف، بحث، إلغاء) and Microsoft's guide (3.1) has tooltips: تشغيل، نسخ، إغلاق، إعادة التعيين، تسجيل الدخول، البدء،
  «قراءة الدليل». Prose names a control in guillemets, as it reads: "يمكنك النقر على «تشغيل» مرة أخرى". A demo's title
  is a verbal noun too: "قراءة الترميزات التي يرفضها TextDecoder".
- The words a reader pastes into their coding agent are the reader's own and speak to the agent in the imperative, as
  Microsoft's guide (5.3) writes Copilot prompts ("اسرد الأفكار"، "اقترح مقدمة"): "اقرأ … ونفّذ …". The page around
  them stays gender-neutral.
- People are named in the plural, which Arabic reads as generic, as Microsoft's guide (3.1) does (المطورون،
  الأشخاص، المستخدمون), or by who they are and what they do ("من يختبرون التطبيق" for testers, "من يستخدمون التطبيق"
  for its users). Never a slash or a doublet (المطور/المطورة).
- Code is never translated, its comments and strings included. Commands, file names, package names, API names and
  config keys stay as they are, and so does the hero's terminal. A product's own label stays as the product shows it,
  in guillemets: «Settings» › «Accounts».
- English terms follow the Microsoft Terminology Collection where it has a developer entry (حزمة، مكتبة، مستودع،
  ملحق، مكوّن إضافي، ملف الرأس، التحميل الزائد، المحوّل البرمجي، وقت التشغيل), ar.vuejs.org's glossary where Microsoft
  has none (خطاف for hook, بيئة الإنتاج for production), and developer usage elsewhere (دالة رد النداء for callback,
  أداة التجميع for bundler), with the English in parentheses on a page's first use where a reader may know only it:
  "أداة التجميع (bundler)". The parentheses go in the first body sentence that uses the term, never in a heading, a
  table cell or the page's description. Product, package, library, API and tool names stay Latin, as do a few terms
  with no Arabic in use (blob, crate, slice, tarball, union, legacy provider).
- A prefix never joins a Latin word, inline code, a number or a placeholder: Arabic writes ال، و، ب and ل on the word
  they belong to, and a placeholder's value, a name or a number takes no letter of the sentence's. و stands apart,
  followed by a space, as Hsoub's wiki and ar.vuejs.org write it ("HTML و CSS"): "Vite و Rollup"، "{name} و {other}"
  (Android Developers joins it, "Kotlin وJava"; the site does not). ب and ل take an Arabic word between: "باستخدام
  Vite"، "عبر npm"، "لمكتبة {name}"، "في JavaScript". ال never stands before one: a Latin term follows an Arabic noun
  that says what it is, "حزمة npm"، "أداة Vite"، "الملف `crossbind.config.js`"، "الدالة `initNative`"، "مكتبة
  {name}", and Microsoft's guide (4.1.8) puts the English after the Arabic in a genitive the same way ("الجداول
  البيانية لبرنامج Excel").
- A term in Latin letters that ends in a sign takes a left-to-right mark (U+200E) after it, so the sign stays at its
  end in a right-to-left line: C++ and Node.js 24.20+ are written with U+200E after the plus (`scripts/site/i18n.mjs
  write` shows it as its escape). One that begins with a sign takes the mark before it: a file's extension written
  outside code, as .p12 or .tar.zst, has U+200E before its point, which a right-to-left line would otherwise move to
  its end.
- Wherever a right-to-left line would move a sign or a number out of its Latin run, the text carries U+200E too,
  and never the right-to-left mark (U+200F): after a Latin term in parentheses that follows a Latin word ("Vite
  (dev)"), after a call with its arguments ("canvas.toBlob('image/jpeg', quality)") and after `://`; before a token
  that starts with a sign or a point (--watch, @crossbind, .p12, -2087887018) and before a number that runs into
  letters (musl 1.2.5-r24, 2.0.0-beta.85); before a dimension pair (1024 × 768), and before and after a placeholder
  pair or a placeholder followed by ° or × ({width} × {height}, {value}°); after a placeholder that ends a Latin run
  (crossbind vs {tool}, crossbind {version}) and before one that starts it ({value} MB). Inline code is left as it is. A version
  with a plus inside follows a Latin word, never an Arabic one: "إلى الإصدار brotli 1.1.0-2+deb13u1". A parenthetical
  that holds Arabic after a Latin word starts with an Arabic word ("(وهو zlib …)"), and where a Latin parenthetical
  would stand between an Arabic word and a Latin word or a number, the sentence is reworded so that Arabic follows
  the ")".
- Punctuation is Arabic's: the comma ، and the semicolon ؛ with no space before and one after, the question mark ؟,
  the colon and the full stop as in English (Microsoft's guide 4.1.14). A dash between clauses becomes ، or a colon;
  a range keeps the en dash (2024–2026). Microsoft's guide would draw a dash with the kashida (ـ), which in running
  text reads as a stretched letter, so the site does not. Where the code joins what it shows, Arabic writes "، "
  between a list's items and a description's parts, "؛ " where English puts a semicolon, ": " between a label and its
  value, ". " after a sentence and a space between words (`SEPARATORS.ar` in `src/i18n/index.js`).
- Quotation marks are guillemets, « », as Arabic Wikipedia and Hsoub's wiki write them, for a control, a page's title
  and a quoted word alike; Microsoft's guide and Android Developers use straight quotes for a control, which in a
  right-to-left line can read as either end: "يمكنك النقر على «تشغيل»"، «كما هو».
- Arrows point the way the page reads: ← where the English has → ("كل المكتبات ←").
- Numbers and units: the `ar` locale's digits and marks (1,234 and 1.2), a size or a time in the units the demos print,
  MB, KB, B, ms and s, after a no-break space, as Microsoft's guide (4.1.15) keeps a number and its unit together:
  "19.6 KB إجمالًا"، "1.2 s". A version keeps its points (2.0.0-beta.85), a year, a port or an EPSG code is not
  grouped, and a percent sign takes no space (65%). Hours, minutes, metres and kilometres take the `ar` locale's
  narrow units, as Intl writes them (Node 26.14, ICU 78.3, CLDR 48: "1 س و5 د"، "12 م"، "12 كم"), with و apart and a
  no-break space: "{hours} س و {minutes} د"، "64 كم".
- A count's noun takes the form CLDR's Arabic rule picks: zero (0), one (1), two (2), few (3 to 10, and 103),
  many (11 to 99, and 111) and other (100, 1000, 1.5), each form keeping `{count}`. One and two are written in words,
  as Microsoft's guide (4.1.12) asks and Android's own strings write them (ملف واحد، ملفان), with the count kept in
  parentheses, as Android's `pinpuk_attempts` keeps it ("محاولتان (%d)"); zero writes the noun's singular after the
  digit, as Android's zero form does ("# ملف"): "0 ملف"، "ملف واحد (1)"، "ملفان (2)"، "3 ملفات"، "11 ملفًا"،
  "100 ملف"، "1.5 ملف". A count the page does not mark, a constant or one beside another count, is worded so that no
  noun agrees with it: "عدد الحزم: {count}"، "مكتبات عددها {count}"، "كل الطبقات ({count})".
- A heading capitalizes nothing, as Arabic has no letter case; an English label in capitals (THE DOCUMENT) is
  Arabic in its own letters (المستند).
- The headline reads "سلسلة أدوات JavaScript\nلمختلف المنصات".
- The three claims are "احتفظ بأدواتك", "C++‎ وRust دون شيفرة ربط" and "انشر في المتاجر".
- A comparison's title keeps "crossbind vs <tool>", as developers write and search it, and a reason to pick a tool
  begins with "عند الحاجة إلى …", "عند وجود …" or "إذا كان …".
- Place names in sample data take their Arabic names where they have one (بكين، طوكيو، إسطنبول، القاهرة), every
  other as written.
- Privacy, Terms and License: translated for information, the English being binding, which the page says:
  "هذه الترجمة للعلم فقط، والنص الملزِم هو [النص الإنجليزي](/privacy/)."

## Terms

Every term Turkish decided, with its Arabic. A term marked (Microsoft) is the Microsoft Terminology Collection's entry;
the English in parentheses goes in a page's first body sentence that uses the term.

| English | Arabic |
|---|---|
| access key (a storage's) | مفتاح الوصول |
| action sheet (Apple) | ورقة إجراءات، والجمع أوراق إجراءات |
| addon (Node-API) | إضافة Node-API، و«إضافة (addon)» عند أول ذكر |
| agent (coding) | وكيل البرمجة؛ الوكيل، والجمع الوكلاء |
| amplification (XML entities) | التضخيم: «حد التضخيم» |
| app | تطبيق، والجمع تطبيقات |
| area of use (a CRS's) | نطاق الاستخدام |
| as is (a license's) | «كما هو»: «يُقدَّم البرنامج «كما هو»» |
| attack names (billion laughs, quadratic blowup) | كما تُكتب: «هجوم billion laughs» |
| attribute (Rust; a GIS feature's; XML) | سمة؛ وفي Rust: «سمة (attribute)» عند أول ذكر |
| Back (Android's) | زر «رجوع» في Android؛ تتولّاه الصفحة: «تتولى الصفحة زر الرجوع» |
| band (a raster's) | نطاق (band) عند أول ذكر: «النطاق 1» |
| bind, bound (a C++ or Rust name) | الإتاحة في JavaScript: «تُتاح الأعضاء العامة في JavaScript» |
| binding | طبقة الربط (binding) عند أول ذكر، والجمع طبقات الربط |
| blob | blob كما يُكتب |
| bridge (generated) | جسر: «الجسر المولَّد» |
| browser engine, web engine | محرك المتصفح، محرك الويب |
| budget (an error budget) | هامش الخطأ |
| buffer (memory) | مخزن مؤقت (Microsoft)؛ في عنوان: الذاكرة: «المؤشرات والذاكرة» |
| build (verb) | بناء، بالمصدر: «بناء التطبيق» |
| build (noun) | البناء: «هذا البناء»، «نتيجة البناء» |
| bundle (a bundler's output), bundle id (Apple) | الحزمة المجمّعة (bundle)؛ معرّف الحزمة (bundle ID) |
| bundler | أداة التجميع (bundler) عند أول ذكر |
| cache | ذاكرة التخزين المؤقت (Microsoft)؛ الفعل: التخزين المؤقت |
| callback | دالة رد النداء (callback) عند أول ذكر |
| Changelog | سجل التغييرات |
| certificate, certificate signing request (CSR) | شهادة (Microsoft)، طلب توقيع الشهادة (CSR) |
| channel (an extension's: `app:part`, opened by the app) | قناة: «القناة `app:part`» |
| check (one `crossbind doctor` runs); it passes | فحص؛ «عند النجاح» (Android Developers) |
| checksum | المجموع الاختباري (Microsoft) |
| chroma subsampling | الاختزال اللوني (chroma subsampling) عند أول ذكر |
| client component (React) | مكوّن العميل (client component) |
| code | الكود، كما يكتبه ar.react.dev (Learn: «طريقة بناء وكتابة الكود في JavaScript»)، لا «التعليمات البرمجية» التي لا يحملها سطر قصير: «الكود الأصلي»، «كود JavaScript» |
| compile (noun), compiler | التحويل البرمجي، المحوّل البرمجي (Microsoft) |
| config (a tool's) | الإعدادات: «إعدادات الأداة» |
| conformal, equal-area (projections) | متشابه الزوايا، متساوي المساحات |
| console | وحدة التحكم (Microsoft) |
| constructor | الدالة الإنشائية (Microsoft) |
| consumer (a project that uses a library) | المشروع الذي يستخدم المكتبة |
| container | حاوية (Microsoft) |
| contour lines | خطوط الكنتور |
| contribution (to a channel) | مساهمة: «المساهمات في قناة» |
| copyright notice, permission notice | إشعار حقوق النشر (Microsoft)، إشعار الإذن |
| coverage (GEOS, polygons that share borders) | التغطية (coverage) عند أول ذكر |
| crate | crate كما تُكتب، بعد اسم يصفها: «حزمة crate» |
| data files (assets) | ملفات البيانات |
| decompress | فك الضغط: «الضغط ثم فك الضغط» |
| destructor | الدالة الهادمة |
| dev server | خادم التطوير |
| digest (a hash function's output) | الملخص (digest)؛ الدالة باسمها: خوارزمية الملخص |
| dictionary (compression) | قاموس (Microsoft) |
| Docs | التوثيق |
| effect (React) | التأثير (effect) |
| element (XML) | عنصر (Microsoft) |
| encoding (text), code page | ترميز (Microsoft)، صفحة الترميز |
| entity (XML) | كيان: كيان خارجي، كيان معلمة |
| enum | التعداد (enum): «التعداد `GEOSBufCapStyles`» |
| exception | استثناء (Microsoft) |
| executable | ملف تنفيذي، والجمع ملفات تنفيذية |
| exit code | رمز: «ينتهي برمز 1»، as the page says of `licenses --check` |
| extension | ملحق (Microsoft)، والجمع ملحقات |
| feature (a GIS vector record) | معلم، والجمع معالم |
| flag (compiler) | علامة (flag) عند أول ذكر (Microsoft: علامة) |
| frame (zstd) | إطار |
| framework | إطار عمل (Microsoft)، والجمع أُطر عمل |
| free (a license's: "free under the MIT license") | مجاني وحر معًا، كما يمنحهما ترخيص MIT: «مجاني وحر الاستخدام بموجب ترخيص MIT»؛ بجوار «مفتوح المصدر» مجاني وحده: «مجاني ومفتوح المصدر» |
| free (a price: a Free plan, a free Personal Team) | مجاني |
| free (memory) | تحرير الذاكرة |
| garbage collector | جامع المهملات (Microsoft) |
| geodesic, rhumb line | الخط الجيوديسي، خط الاتجاه الثابت |
| global shortcut | اختصار لوحة مفاتيح عام، والجمع اختصارات لوحة مفاتيح عامة |
| glue code | الكود اللاصق (glue code) عند أول ذكر |
| graticule | شبكة خطوط الطول والعرض |
| Guide | الدليل |
| handle (a native object's) | مقبض (handle) عند أول ذكر |
| handler (a parser's callback) | معالج: «معالج البداية» |
| handshake (TLS) | تأكيد الاتصال (Microsoft) |
| hash | التجزئة (Microsoft)؛ قيمة التجزئة |
| header (a file format's: JPEG, gzip, a blob's) | ترويسة: «ترويسة JPEG» |
| header (C, C++) | ملف الرأس (Microsoft)، دائمًا مع «ملف» |
| header (HTTP) | ترويسة HTTP؛ باسمها: ترويسات COOP و COEP |
| heap (memory) | الكومة (heap)؛ و stack: المكدّس |
| hillshade | التظليل التضاريسي |
| hook | الخطاف (hook)، والجمع خطافات (مسرد ar.vuejs.org) |
| idempotent | متساوي الأثر (idempotent) |
| image (a container's) | صورة: «صورة سلسلة الأدوات» |
| host (the app's native side) | المضيف (Microsoft) |
| host (a server that serves the site) | خادم |
| hot reload | إعادة التحميل الفوري (hot reload) |
| import (verb) | استيراد |
| installer | مثبِّت (Microsoft)؛ و setup program: برنامج الإعداد |
| issue (GitHub) | مشكلة (issue)، كما يسميها Microsoft: «فتح مشكلة (issue)» |
| keychain | سلسلة المفاتيح |
| launcher (a program that starts another) | برنامج إطلاق (launcher) عند أول ذكر؛ never المشغّل, which is the runner |
| layer (GIS) | طبقة |
| legacy provider (OpenSSL) | legacy provider كما يسميه OpenSSL |
| lesson, step (the tutorial's) | درس، خطوة |
| liability, liable | المسؤولية القانونية (Microsoft)، مسؤول قانونيًا |
| library | مكتبة، والجمع مكتبات |
| link (native code), linker | الربط، برنامج الربط (Microsoft): «يُربط الكود» |
| listing (a store's) | صفحة المتجر |
| loader (JavaScript) | أداة التحميل (Microsoft): «أداة تحميل JavaScript» |
| log (what a program writes) | السجل: «سجل الأخطاء»؛ دالة رد نداء السجل |
| macro | ماكرو (Microsoft) |
| main export (a package's) | التصدير الرئيسي؛ التصدير الافتراضي is the default export |
| main process (a desktop app's) | العملية الرئيسية |
| metadata | بيانات التعريف (Microsoft) |
| mount | تركيب: «تركيب نظام الملفات» |
| multithreaded, single-threaded | متعدد سلاسل التنفيذ، أحادي سلسلة التنفيذ |
| mutex | القفل (mutex) |
| namespace (XML) | مساحة الاسم (Microsoft) |
| native | أصلي (Microsoft): «الكود الأصلي» |
| native view | عنصر واجهة أصلي، والجمع عناصر واجهة أصلية |
| notarize (Apple) | التصديق لدى Apple (notarization) |
| optional (`std::optional`) | قيمة اختيارية؛ في عنوان المثال: optional |
| out-parameter | مُعامِل الإخراج |
| output (a run's) | الناتج |
| overlay (GEOS: intersection, union, difference) | التراكب |
| overload | التحميل الزائد (Microsoft) |
| overview (a raster's) | صورة مصغّرة (overview) عند أول ذكر |
| package | حزمة (Microsoft)، والجمع حزم |
| packager (an extension's: it makes a form, as a `.dmg` or an MSIX package, from an output) | أداة التحزيم (packager) عند أول ذكر |
| page thread | سلسلة تنفيذ الصفحة |
| page update, update of the page | تحديث الصفحة |
| parse, parser | التحليل، المحلل (Microsoft) |
| part (an app's, `app:part`) | جزء, as the descriptor page names it: «جزء أصلي من التطبيق» |
| plain Rust | Rust العادي: «كود Rust عادي» |
| playground | حقل التجارب (ar.vuejs.org)، واسم الصفحة كذلك؛ عنوانها يبقى /ar/playground/ |
| playbook (docs/playbooks) | دليل العمل (playbook) |
| plugin | مكوّن إضافي (Microsoft)، والجمع مكوّنات إضافية |
| pointer | مؤشر (pointer) عند أول ذكر؛ ملف مؤشر Git LFS |
| port (a crossbind port) | Not used since ADR-0021 (8 Dec 2026): a crossbind library is مكتبة, plural مكتبات, «مكتبات crossbind» where it must be told from another's. The guide page "Prebuilt libraries" is «المكتبات المبنية مسبقًا», and the home row and the playground's tab "crossbind libraries" are «مكتبات crossbind». |
| post-quantum | ما بعد الكم: «تشفير ما بعد الكم» |
| prebuilt | مبني مسبقًا |
| predictor (compression) | المتنبئ (predictor) عند أول ذكر |
| prerelease | إصدار تمهيدي (prerelease) |
| private key, public key | مفتاح خاص، مفتاح عام (Microsoft) |
| production | بيئة الإنتاج (مسرد ar.vuejs.org) |
| progressive, baseline (JPEG) | تدريجي، أساسي |
| projection, projected CRS | إسقاط، نظام إحداثيات مُسقَط |
| promise | وعد (promise)، والجمع وعود |
| prompt (the line a reader pastes into their agent) | كلمات القارئ لوكيله، بصيغة الأمر: «اقرأ … ونفّذ …»؛ الصفحة حولها تبقى محايدة; the word itself: المطالبات |
| publish (to an app store) | النشر: «النشر في متاجر التطبيقات» |
| public (a package's headers or API) | عام: «الواجهة العامة»؛ public و private كلمتان محجوزتان في C++ للأعضاء |
| recipe | وصفة |
| registry (npm, crates.io, container images) | سجل الحزم: «سجل npm» |
| release (a version) | إصدار، والجمع إصدارات |
| release (putting one out), GitHub release | طرح الإصدار؛ و GitHub release: «إصدار GitHub» |
| release train | قطار الإصدارات |
| relief, shaded relief | التضاريس، التضاريس المظللة |
| repository | مستودع (Microsoft) |
| reproject, reprojection | إعادة الإسقاط |
| rollout, staged rollout | الطرح، الطرح المرحلي |
| round trip (to the worker) | رحلة الذهاب والإياب |
| runner | المشغّل (runner) |
| runtime (where code runs: a browser, Node.js) | بيئة التشغيل |
| runtime (the layer, run time) | وقت التشغيل (Microsoft) |
| Runtime API (the page) | Runtime API، اسم الصفحة |
| sample (the playground's) | مثال، والجمع أمثلة؛ قائمة الأمثلة «أمثلة» |
| sandbox | بيئة معزولة (sandbox)؛ App Sandbox كما تسميها Apple |
| SBOM | قائمة SBOM |
| secret (CI) | سر (secret)، والجمع أسرار |
| second (a run's time) | s، رمز النظام الدولي: «المدة 1.2 s» |
| self-signed | موقّع ذاتيًا |
| service account | حساب الخدمة (Microsoft) |
| ship | الطرح والنشر؛ تضمين للملفات التي تحملها الحزمة |
| sign in, sign out | تسجيل الدخول، تسجيل الخروج (Microsoft) |
| sign-in (a way to sign in: GitHub, Apple) | طريقة تسجيل الدخول |
| skill | مهارة (skill) |
| slice (Rust) | slice كما تُكتب |
| sliver (a thin gap or overlap) | شريط رفيع |
| slot (a pointer's, a module's) | خانة: «خانة المؤشر» |
| snapshot (a preview's web build) | لقطة (Microsoft) |
| spatial index, spatial filter | فهرس مكاني، مرشِّح مكاني |
| spec (a Nitro Module's) | مواصفة: «مواصفة TypeScript» |
| specifier (an import's) | مسار الاستيراد |
| stack (memory) | المكدّس |
| start at login | التشغيل عند تسجيل الدخول |
| static export (Next.js) | التصدير الثابت |
| store review | مراجعة المتجر |
| stream (data) | دفق (Microsoft): «على شكل دفق» |
| streaming compile (wasm) | التحويل البرمجي المتدفق (streaming compile) |
| string | سلسلة نصية (Microsoft: سلسلة) |
| struct (C, C++) | بنية (struct): «بنية C»؛ و class: الفئة (Microsoft) |
| sublicense | الترخيص من الباطن (Microsoft) |
| submission (a store's) | الإرسال (Microsoft) |
| tarball | tarball كما يُكتب: «أرشيف tarball» |
| target | هدف (Microsoft) |
| template (C++) | القالب (template) عند أول ذكر |
| template (create-crossbind) | قالب: «البدء من قالب» |
| tester | المختبِرون؛ «من يختبرون التطبيق» |
| third-party | جهة خارجية: «أدوات الجهات الخارجية» |
| thread, main thread | سلسلة التنفيذ، سلسلة التنفيذ الرئيسية |
| tiepoint (GeoTIFF) | نقطة الإسناد (tiepoint) |
| tile (an image's, a map's) | بلاطة، والجمع بلاطات |
| token | رمز مميز (Microsoft) |
| tool (a project's: Vite, Rsbuild, webpack…) | أداة: «أداة المشروع» |
| toolchain | سلسلة الأدوات |
| track (Google Play) | مسار: «مسار الاختبار»، «مسار الإنتاج» |
| track (GPS, GPX) | المسار؛ و route: الطريق، و waypoint: نقطة الطريق |
| transliterate | النقل الحرفي |
| Try it (the tutorial's) | «التجربة» |
| Tutorial | البرنامج التعليمي (Microsoft) |
| union (C) | union كما تُكتب: «`PJ_COORD` من نوع union» |
| upload, upload key | الرفع، مفتاح الرفع |
| updater | أداة التحديث |
| upstream | المشروع الأصلي (upstream) |
| variadic | متغيّر عدد الوسائط |
| variant (a library's) | متغيّر (variant) |
| viewshed | نطاق الرؤية |
| warning; problem (what a check finds) | تحذير؛ مشكلة (Android Developers) |
| warranty | ضمان (Microsoft) |
| well-formed (XML) | سليم البنية |
| worker, worker mode | العامل (worker)، وضع العامل |
| workflow, job (GitHub Actions) | سير العمل (Microsoft)، المهمة (job) |
| workspace (npm, pnpm) | مساحة العمل (workspace) |
| workspace root | جذر مساحة العمل |

## Terms the Arabic pages add

Terms Turkish keeps in English or never needed, decided for Arabic. (Microsoft) marks the Microsoft Terminology
Collection's entry; where the site writes otherwise, the row says why.

| English | Arabic |
|---|---|
| about panel (macOS's) | لوحة «حول» (About) عند أول ذكر |
| accelerator (a menu item's) | اختصار لوحة المفاتيح (accelerator) عند أول ذكر (Microsoft: shortcut key, مفتاح الاختصار) |
| access point (a zran index's) | نقطة وصول (Microsoft: نقطة الوصول, a network's) |
| age rating (a store's) | الفئة العمرية (Microsoft) |
| alpha (a pixel's) | قناة ألفا (alpha) عند أول ذكر |
| APNs sandbox | بيئة APNs التجريبية (sandbox) عند أول ذكر |
| app delegate | مفوَّض التطبيق (app delegate) عند أول ذكر |
| app extension (Apple's) | ملحق تطبيق (app extension) عند أول ذكر: «ملحقات تطبيقات iOS» |
| App Review (Apple's) | App Review كما تسميه Apple |
| array | مصفوفة، كما يكتبها ar.react.dev («تصيير البيانات من مصفوفات»)؛ Microsoft's «صفيف» |
| asset catalog | كتالوج الأصول (asset catalog) عند أول ذكر |
| authorities (an Android provider's) | الصلاحيات (authorities) عند أول ذكر |
| backoff (retries) | تراجع (backoff) عند أول ذكر (Microsoft) |
| banner (a notification's) | لافتة |
| base class, derived class | فئة أساسية، فئة مشتقة (Microsoft) |
| bind (an SQL parameter) | ربط (Microsoft): «المُعامِلات المربوطة» |
| bootstrap (generated code) | كود بدء التشغيل |
| bootstrapper (WebView2's) | برنامج WebView2 التمهيدي (bootstrapper) عند أول ذكر (Microsoft: أداة تحميل bootstrap) |
| bounding box | مربع إحاطة (Microsoft) |
| bucket (S3's) | حاوية (bucket) عند أول ذكر |
| build dependency, dev dependency (Cargo's) | تبعية البناء، تبعية التطوير |
| build number | رقم البناء (Microsoft) |
| build script (Cargo's) | نص البناء البرمجي (build script) عند أول ذكر |
| bundle identifier | معرّف الحزمة (bundle identifier) عند أول ذكر |
| byte string | سلسلة بايتات |
| cache hit | الوصول إلى ذاكرة التخزين المؤقت (Microsoft) |
| caret (a Cargo requirement's) | نطاق الإقحام (caret) عند أول ذكر |
| caret range (npm's) | نطاق caret، والجمع نطاقات caret |
| cast (a type's) | تحويل النوع (cast) عند أول ذكر (Microsoft: تحويل) |
| certificate authority | هيئة الشهادات (CA) |
| chunk (a PNG's) | مقطع (chunk) عند أول ذكر؛ Microsoft's «مجموعة» reads as a group |
| class | فئة، والجمع فئات: «الفئة الرئيسية (principal class)»؛ و«صنف» للنوع العام (kind) |
| clipboard | الحافظة (Microsoft) |
| closure | إغلاق (closure) عند أول ذكر، والجمع الإغلاقات |
| codec | برنامج الترميز (codec) عند أول ذكر؛ باسمه: «ترميز CCITT Group 4». Microsoft's «برنامج ضغط الوسائط وفكها» names a media player's |
| commit (git) | إيداع (commit) عند أول ذكر، و«يُودَع في المستودع» for committing a file. Microsoft's «تثبيت» is a transaction's, and the site's «مثبَّت» is pinned |
| common name (a certificate's) | الاسم الشائع (common name) عند أول ذكر (Microsoft: اسم شائع) |
| compaction (SQLite's VACUUM) | نسخة مضغوطة |
| compass letters (N, S, E, W) | ش، ج، ق، غ |
| compression level, window, context (zstd, PROJ) | مستوى الضغط، النافذة، السياق (Microsoft) |
| conformance kit | حزمة اختبارات المطابقة (conformance kit) عند أول ذكر |
| connection (a database's) | اتصال (Microsoft) |
| const reference (C++) | مرجع ثابت (const reference) عند أول ذكر |
| consumer (a package's) | مستخدم الحزمة، والجمع مستخدمو الحزم |
| content-addressed | معنون بمحتواه (content-addressed) عند أول ذكر |
| convex hull, concave hull | الغلاف المحدب، الغلاف المقعر |
| cookies | ملفات تعريف الارتباط (cookies) عند أول ذكر |
| credentials | بيانات الاعتماد |
| custom domain | مجال مخصص (Microsoft) |
| daemon (Gradle's) | عملية خلفية (daemon) عند أول ذكر |
| datum, ellipsoid | المرجع (datum) عند أول ذكر، الإهليلج |
| debug host (an app's) | مضيف التصحيح (debug host) عند أول ذكر |
| debug symbols | رموز تصحيح الأخطاء (Microsoft: debugging, تصحيح الأخطاء) |
| declaration (code's) | تصريح، والجمع تصريحات؛ والفعل declare: يعلن، والمصدر لحزمة: إعلان |
| deep copy | نسخة شاملة (Microsoft) |
| define (a preprocessor's) | التعريف (define) عند أول ذكر |
| deploy, redeploy | النشر، إعادة النشر (Microsoft's «يوزع» is a DAC package's) |
| dereference | عدم مرجعية (Microsoft)، with the English after it: «عدم مرجعية مؤشر غير صالح (invalid pointer dereference)» |
| descriptor (an extension's) | الواصف |
| designated requirement (Apple's) | المتطلب المعيَّن (designated requirement) عند أول ذكر |
| development profile | ملف تعريف تطوير (development profile) عند أول ذكر |
| device flow (OAuth's) | مسار تفويض الجهاز (device flow) عند أول ذكر |
| dialect (SQL's) | لهجة: «لهجة SQLite» |
| directory (a TIFF page's) | دليل (directory) عند أول ذكر (Microsoft: دليل) |
| double free | تحرير مزدوج للذاكرة (double free) عند أول ذكر |
| draft (a release's) | مسودة (Microsoft): «مسودة إصدار GitHub» |
| driver (GDAL's) | برنامج التشغيل (driver) عند أول ذكر، والجمع برامج التشغيل (Microsoft: برنامج تشغيل الجهاز) |
| editor (a code editor) | محرر الكود |
| encoder, decoder | أداة الترميز (Microsoft)، أداة فك الترميز |
| entitlements (Apple's) | الاستحقاقات (entitlements) عند أول ذكر (Microsoft: الاستحقاق) |
| entry, offset (an archive's) | إدخال، إزاحة (Microsoft) |
| escape (a character) | حرف إلغاء (escape) عند أول ذكر (Microsoft) |
| escape (text for markup) | تهريب المحارف الخاصة |
| export compliance (App Store Connect's) | الامتثال لقيود التصدير |
| facade (a typed wrapper) | واجهة محددة الأنواع (facade) عند أول ذكر |
| file input (a page's) | حقل إدخال الملفات |
| filter (a dialog's) | المرشّح |
| fingerprint (a certificate's) | بصمة: «بصمة SHA-256» |
| flag (a CLI's) | علامة (flag) عند أول ذكر، كما في flag (compiler) |
| flat binding ABI | واجهة ABI المسطّحة للربط (flat binding ABI) عند أول ذكر |
| floating point | فاصلة عائمة |
| fork (a project's own line, as crossbind's SWIG) | النسخة المشتقة (fork) عند أول ذكر |
| fork (a repository's) | نسخة مستودع (fork) عند أول ذكر (Microsoft: نسخة المستودع) |
| frame, top frame (a page's) | إطار (frame)، الإطار العلوي (top frame) عند أول ذكر |
| free function (C++) | دالة حرة (free function) عند أول ذكر |
| full screen | ملء الشاشة |
| full-text index | فهرس نص كامل (Microsoft: فهرس النص الكامل) |
| function-like macro, mutable global | الماكرو الشبيه بالدالة، المتغير العام القابل للتغيير (Microsoft: global variable, متغيّر عمومي) |
| generic (Rust's) | عامة (generic) عند أول ذكر: «الدوال العامة» (Microsoft: generics, عام) |
| geocoding | الترميز الجغرافي (Microsoft) |
| gesture (a user's) | إيماءة (Microsoft) |
| grayscale, palette | تدرج الرمادي، لوح الألوان (Microsoft) |
| ground control point, tiepoint, pixel scale | نقطة تحكم أرضية، نقطة الربط (tiepoint) عند أول ذكر، مقياس البكسل |
| guest (WASI's) | الضيف (guest) عند أول ذكر |
| heap buffer overflow | تجاوز سعة المخزن المؤقت في الكومة (heap buffer overflow) عند أول ذكر |
| held event | الحدث المحتفَظ به |
| inheritance | الوراثة؛ Microsoft's «توريث» and «اكتساب خصائص» name an access-control entry's and a process's |
| instance (a module's, a class's, a template's) | مثيل (Microsoft) |
| integrity, schema, read-only | التكامل (Microsoft: تكامل البيانات)، مخطط (Microsoft)، للقراءة فقط (Microsoft) |
| intent (Android's) | كائن intent |
| interlaced | متداخل |
| iterator | المكرِّر (iterator) عند أول ذكر (Microsoft: المكرر) |
| journal (SQLite's) | journal كما يُكتب: «وضع journal»؛ Microsoft's «دفتر اليومية» is a diary's and an account book's |
| key exchange, key share | تبادل المفاتيح، حصة المفتاح |
| keystore | مخزن المفاتيح (keystore) عند أول ذكر (Microsoft) |
| latency, percentile | زمن الانتقال، القيمة المئوية (Microsoft) |
| layer (a container image's) | طبقة (Microsoft) |
| license notice | الإشعار؛ notices: إشعارات التراخيص |
| lifetime (an object's) | مدة البقاء (Microsoft): «مدة بقاء الكائن» |
| literal | قيمة حرفية (Microsoft) |
| locale (C's) | الإعدادات المحلية (locale) عند أول ذكر (Microsoft: إعدادات محلية) |
| lockfile | ملف القفل (lockfile) عند أول ذكر |
| loopback | عنوان الاسترجاع (loopback) عند أول ذكر |
| lossy, lossless | مع فقدان، دون فقدان: «الضغط دون فقدان» (Microsoft: ضغط مع فقدان البيانات، ضغط بدون فقدان بيانات) |
| manifest (Android's, Cargo's) | ملف البيان (manifest) عند أول ذكر |
| map (a collection) | خريطة (map) عند أول ذكر (Microsoft) |
| marker, segment (JPEG) | علامة (marker) عند أول ذكر، مقطع (Microsoft) |
| markup | لغة الترميز (markup) عند أول ذكر |
| memory leak | تسرّب ذاكرة (memory leak) عند أول ذكر (Microsoft: تسرب للذاكرة) |
| menu bar (macOS's) | شريط القوائم (Microsoft) |
| method | دالة، كما يكتبها ar.react.dev («الدالتين الآتيتين: filter() و map()»)؛ beside «function»: الدالة العضو («الدالة أو الدالة العضو أو الدالة الإنشائية»). Microsoft's «أسلوب» |
| middlebox | جهاز وسيط |
| middleware | برمجية وسيطة |
| mirror (an image's, a download's) | يُنسخ إلى: «يُنسخ إلى Docker Hub»؛ getMirrors: «عناوين أخرى تقدّم أرشيف المصدر نفسه» (Microsoft: mirror site, موقع النسخة المطابقة) |
| mirror store | متجر مرآة |
| mixed content | محتوى مختلط (mixed content) عند أول ذكر |
| modal (a dialog), modal loop | مشروط (modal)، الحلقة المشروطة (modal loop) عند أول ذكر |
| name lookup (DNS) | تحليل الاسم |
| near-lossless | شبه خالٍ من الفقدان |
| network security config | إعدادات أمان الشبكة (network security config) عند أول ذكر |
| nightly (Rust's) | nightly كما يُكتب: «إصدار nightly من Rust» |
| no-data, NoData (a raster's) | NoData كما يكتبه GDAL |
| non-blocking | غير حاجب (non-blocking) عند أول ذكر: «في الوضع غير الحاجب» |
| notarization | التصديق لدى Apple (notarization) عند أول ذكر |
| notice (a license's, a module's) | إشعار، والجمع إشعارات |
| notification (the system's), notification area (Windows') | إشعار (Microsoft)، منطقة الإعلام (Microsoft) |
| notification center | مركز الإشعارات |
| open panel, save panel | لوحة الفتح (open panel)، لوحة الحفظ (save panel) عند أول ذكر |
| override (crossbind.overrides.js, npm's) | التجاوز (override) عند أول ذكر: «تسلسل التجاوز»، «تجاوزات npm (overrides)» |
| padding | حشو (padding) عند أول ذكر (Microsoft: ترك مساحة) |
| parameter (a function's) | مُعامِل، والجمع مُعامِلات، بالتشكيل كما في «مُعامِل الإخراج»، فلا يُقرأ «معاملة» (transaction) ولا «معامَل» (coefficient). Microsoft writes معلمة |
| patch (a fix to a source) | تصحيح، والجمع تصحيحات (Microsoft: يصحح) |
| peer dependency | تبعية نظيرة (peer) عند أول ذكر |
| picker | منتقٍ: «منتقي المستندات» |
| pinned, installed (a version, an image, an app) | مثبَّت، بالفتحة التي تميّزه من المثبِّت (installer) |
| pipe (a process's output) | الأنبوب (pipe) عند أول ذكر؛ Microsoft's «شريط عمودي» is the vertical bar |
| plaintext, friendly name | نص غير مشفّر، الاسم المألوف (Microsoft: نص غير مشفر، اسم مألوف) |
| polygon, geometry | مضلع، هندسة (Microsoft) |
| preopen (WASI's) | تُفتح مسبقًا |
| prepared statement, statement (SQL) | عبارة مُعدّة مسبقًا، عبارة (Microsoft) |
| principal class | الفئة الرئيسية (principal class) عند أول ذكر |
| privacy manifest (Apple's) | بيان الخصوصية (privacy manifest) عند أول ذكر (Microsoft: manifest, بيان) |
| procedural macro | الماكرو الإجرائي |
| process (an operating system's) | عملية (Microsoft) |
| profile (WebView2's; a provisioning profile) | ملف تعريف (Microsoft) |
| proxy | وكيل (proxy) عند أول ذكر |
| publisher (an extension's role) | الناشر |
| pull request | طلب سحب (pull request) عند أول ذكر (Microsoft) |
| purl | معرّف purl، والجمع معرّفات purl |
| push (a notification) | إشعار فوري (push) عند أول ذكر؛ silent push: الإشعار الفوري الصامت |
| race condition | حالة تسابق (race condition) عند أول ذكر |
| React Native (in the platform map's note) | React Native, its two words held together with a no-break space, as the Turkish, Spanish and Portuguese notes do, and the dot before it too: «تطبيقات crossbind · React Native» takes 195 px of its 190 px box at 13 px and wraps, and no wording measured fits (with «،» 192.7 px, «و» 199.4 px), so the note takes three lines, as the Turkish and Spanish do, «تطبيقات crossbind» whole on one and «· React Native» on the next |
| record | سجل (Microsoft) |
| redirect | إعادة التوجيه |
| registry (an extension entry's) | كائن registry |
| remote (Conan's) | مستودع بعيد؛ Conan home: مجلد Conan الرئيسي |
| render | تصيير، يُصيَّر، كما يكتبها ar.react.dev («تصيير القوائم»)؛ Microsoft's «يعرض» is the site's show |
| required reason API (Apple's) | الواجهات البرمجية ذات السبب المطلوب (required reason API) عند أول ذكر |
| resolve (a promise) | يُحَل: «يُحَل الوعد بالوحدة» |
| resolver (a bundler's) | أداة حل الوحدات (resolver) عند أول ذكر |
| revision (a recipe's) | مراجعة |
| revocation (a certificate's) | إبطال الشهادة (Microsoft: الإبطال) |
| roaming (a folder) | متجوّل (roaming) عند أول ذكر (Microsoft: تجوال) |
| route | مسار (route) عند أول ذكر |
| runtime library | مكتبة وقت التشغيل |
| rvalue | قيمة يمنى (rvalue) عند أول ذكر |
| sample (a pixel's value) | عينة (Microsoft) |
| scale to zero | يُخفَّض إلى الصفر |
| scene (iOS's) | المشهد (scene) عند أول ذكر |
| scene delegate (iOS) | مفوَّض المشهد (scene delegate) عند أول ذكر (Microsoft: delegate, مفوّض) |
| screenshot | لقطة شاشة، والجمع لقطات الشاشة (Microsoft) |
| secure context (the web's) | سياق آمن (secure context) عند أول ذكر |
| self-contained (headers) | مكتفية ذاتيًا: «لا تكون ملفات رأسها مكتفية ذاتيًا» |
| separator (a menu's) | فاصل |
| service worker | عامل الخدمة (service worker) عند أول ذكر |
| share sheet | ورقة مشاركة (share sheet) عند أول ذكر |
| sheet (macOS's) | ورقة (sheet) عند أول ذكر |
| shell, hole, ring, sliver (a polygon's) | الحلقة الخارجية، ثقب، حلقة، شريط رفيع |
| signed, unsigned (an integer); complex | ذو إشارة (Microsoft: عدد صحيح ذو إشارة)، بلا إشارة: «عدد صحيح بلا إشارة»؛ عدد مركّب (Microsoft) |
| Simulator (iOS's) | محاكي iOS؛ Apple's app by its name: Simulator |
| smart pointer | مؤشر ذكي (smart pointer) عند أول ذكر |
| snippet (a full-text match's) | مقتطف |
| socket | مأخذ توصيل (Microsoft)، والجمع مآخذ توصيل (sockets) عند أول ذكر |
| stack (TLS's) | مكدّس: «مكدّس TLS» |
| standalone package | الحزمة المستقلة |
| staple (a notarization ticket) | يُلصق البناء التذكرة (staple) عند أول ذكر |
| static initializer | مُهيِّئ ثابت (static initializer) عند أول ذكر |
| stemming | البحث بأصل الكلمة (stemming) عند أول ذكر (Microsoft: أصل الكلمة) |
| strip (a library's symbols) | مجرَّد من الرموز |
| strip (a TIFF's rows) | شريط (strip) عند أول ذكر |
| stub (a launcher) | ملف تمهيدي (stub) عند أول ذكر |
| subpath | مسار فرعي |
| symbolic link, hard link | ارتباط رمزي، ارتباط ثابت (Microsoft) |
| symlink | رابط رمزي |
| sysroot | sysroot كما يُكتب: «مجلدات sysroot لمكتبة musl» |
| system bus | ناقل النظام (system bus) عند أول ذكر |
| tag (HTML, git, npm, TIFF; an AEAD cipher's) | وسم، والجمع وسوم، كما يكتب ar.react.dev («وسم <img>») و ar.vuejs.org («وسم <script type="module">»). Microsoft's علامة («علامة HTML») is the site's flag, marker and tab |
| terminal | الطرفية (Microsoft: الوحدة الطرفية) |
| thread pool | مجمّع سلاسل التنفيذ (thread pool) عند أول ذكر |
| thumbnail | صورة مصغّرة (Microsoft) |
| tolerance | التفاوت المسموح |
| tooltip | تلميح الشاشة (Microsoft) |
| topology | الطوبولوجيا؛ Microsoft's «مخطط» is a network's |
| trailers (HTTP's) | الترويسات اللاحقة (trailers) عند أول ذكر |
| trait (Rust's) | سمة (trait) عند أول ذكر (Microsoft: سمة, an attribute) |
| transaction (a database's) | معاملة |
| transformer (Metro's) | المحوِّل (transformer) عند أول ذكر |
| trap (WebAssembly) | اعتراض (trap) عند أول ذكر |
| trash (the system's) | سلة المحذوفات (Microsoft) |
| tray (the system's) | علبة النظام (Microsoft: system tray) |
| triangulation, Delaunay, Voronoi | تثليث، ديلوني، مخطط فورونوي |
| trigger, view (SQL) | مشغّل، طريقة عرض (Microsoft) |
| triple (a target's) | ثلاثية الهدف (triple) عند أول ذكر |
| tuple | صف (tuple) عند أول ذكر، والجمع صفوف؛ Microsoft's «مجموعة» is a cube's |
| typed array | مصفوفة ذات نوع (typed array) عند أول ذكر |
| UI thread | سلسلة تنفيذ واجهة المستخدم (UI thread) عند أول ذكر |
| umbrella package | الحزمة الجامعة |
| uninstaller | برنامج إلغاء التثبيت (Microsoft: uninstall, إلغاء تثبيت) |
| value object | كائن قيمة (value object) عند أول ذكر |
| vendored copy | النسخة المضمَّنة في المصدر |
| vertex (a geometry's) | رأس، والجمع رؤوس؛ Microsoft's «الذروة» names a curve's highest point |
| view (a buffer's) | عرض (view) عند أول ذكر |
| view controller | متحكم العرض (view controller) عند أول ذكر |
| virtual (C++) | `virtual` كما يُكتب: «الدوال `virtual`» (Microsoft: ظاهري) |
| virtual table | جدول افتراضي |
| volume (a disk's) | وحدة التخزين (Microsoft) |
| watcher | المراقِب (watcher) عند أول ذكر |
| webview | عارض الويب (webview) عند أول ذكر |
| widget (GTK's) | عنصر الواجهة (widget) عند أول ذكر |
| workbook, deck | مصنف، مجموعة الشرائح (Microsoft) |
| world (WIT's) | العالم (world) عند أول ذكر |

## Release notes

| English | Arabic |
|---|---|
| Highlights | أبرز التغييرات |
| Breaking changes | تغييرات غير متوافقة مع الإصدارات السابقة |
| Migration notes | ملاحظات الترحيل |
| Fixes | الإصلاحات |
| Known limitations | القيود المعروفة |
| None. / None known. | لا يوجد. / لا توجد قيود معروفة. |
| What is in it, Upgrading (entries before the notes) | محتوى الإصدار، الترقية |
| Patch changes | تغييرات التصحيح |
| Note on versions | ملاحظة عن الإصدارات |
