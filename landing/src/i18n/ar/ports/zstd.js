// The Zstandard library's page (src/ports/pages.js, its examples from generated/library-examples.js) in Arabic,
// keyed by its English; the frame it shares with every library's page is in frame.js.
export default {
    Zstandard: 'Zstandard',
    'Compress and decompress a buffer': 'ضغط مخزن مؤقت وفك ضغطه',
    'The two calls most zstd code makes: ZSTD_compress, and ZSTD_decompress with the original size read back from the frame.':
        'الاستدعاءان اللذان يجريهما معظم كود zstd: ZSTD_compress، و ZSTD_decompress مع الحجم الأصلي المقروء من الإطار.',
    'The same two calls on `zstd.h` as zstd ships it. What the C++ did for you is now yours: size and allocate each buffer (`allocBuffer` memory is released with its handle), copy bytes in and out as one character per byte, and check every return with `ZSTD_isError`. `ZSTD_getFrameContentSize` returns an `unsigned long long`, so it arrives as a BigInt.':
        'الاستدعاءان نفسهما على `zstd.h` كما تطرحه zstd. وما كان كود C++\u200e يتولاه عنك صار الآن على عاتقك: تحديد حجم كل مخزن وتخصيصه (تُحرَّر ذاكرة `allocBuffer` مع مقبضها)، ونسخ البايتات إلى الداخل والخارج محرفًا واحدًا لكل بايت، والتحقق من كل قيمة معادة باستخدام `ZSTD_isError`. وتعيد `ZSTD_getFrameContentSize` قيمة `unsigned long long`، لذا تصل كقيمة BigInt.',
    'Stream a file through zstd': 'تمرير ملف عبر zstd على شكل دفق',
    'For data you should not hold in one buffer: ZSTD_compressStream2 and ZSTD_decompressStream work file to file in 128 KB steps.':
        'للبيانات التي لا ينبغي حملها في مخزن واحد: تعمل ZSTD_compressStream2 و ZSTD_decompressStream من ملف إلى ملف بخطوات حجمها 128\u00a0KB.',
    'The same two loops on `ZSTD_compressStream2` and `ZSTD_decompressStream`. `ZSTD_inBuffer` and `ZSTD_outBuffer` cross with their fields: `src` and `dst` take `allocBuffer` handles, kept while zstd uses them, and zstd moves `pos` as it reads and writes. `fread` and `fwrite` are not in `zstd.h`, so the log stays a JavaScript string: each step copies the next 128 KB slice into the input buffer and reads `pos` bytes back out of the output buffer.':
        'الحلقتان نفسهما على `ZSTD_compressStream2` و `ZSTD_decompressStream`. وتعبر `ZSTD_inBuffer` و `ZSTD_outBuffer` مع حقولهما: يأخذ `src` و `dst` مقابض `allocBuffer` يُحتفظ بها ما دامت zstd تستخدمها، وتحرّك zstd قيمة `pos` كلما قرأت وكتبت. وليست `fread` و `fwrite` في `zstd.h`، لذا يبقى السجل سلسلة نصية في JavaScript: تنسخ كل خطوة الشريحة التالية بحجم 128\u00a0KB إلى مخزن الإدخال وتقرأ من مخزن الإخراج عددًا من البايتات قدره `pos`.',
    'Choose a level, a checksum and a window': 'اختيار المستوى والمجموع الاختباري والنافذة',
    'A context set up with ZSTD_CCtx_setParameter decides what every frame it writes looks like; ZSTD_getFrameHeader reads the choices back.':
        'يحدد السياق المُعدّ باستخدام ZSTD_CCtx_setParameter شكل كل إطار يكتبه؛ وتقرأ ZSTD_getFrameHeader الخيارات من جديد.',
    'Setting parameters and compressing work the same way; enum values cross one member at a time (`await ZSTD_cParameter.ZSTD_c_windowLog`). Reading the choices back does not: `ZSTD_getFrameHeader` is behind `ZSTD_STATIC_LINKING_ONLY`, so JavaScript gets the content size but not the window or the checksum flag.':
        'يعمل تعيين المُعامِلات والضغط بالطريقة نفسها؛ وتعبر قيم التعداد عضوًا عضوًا (`await ZSTD_cParameter.ZSTD_c_windowLog`). أما قراءة الخيارات فلا: إذ تقع `ZSTD_getFrameHeader` خلف `ZSTD_STATIC_LINKING_ONLY`، لذا يحصل JavaScript على حجم المحتوى دون النافذة أو علامة المجموع الاختباري.',
    'Compress small messages with a dictionary': 'ضغط الرسائل الصغيرة باستخدام قاموس',
    'Train once with ZDICT_trainFromBuffer, digest it once with ZSTD_createCDict and ZSTD_createDDict, then compress every message against it.':
        'يُدرَّب القاموس مرة واحدة باستخدام ZDICT_trainFromBuffer، ويُعالَج مرة واحدة باستخدام ZSTD_createCDict و ZSTD_createDDict، ثم تُضغط كل رسالة بالاستناد إليه.',
    '`ZDICT_trainFromBuffer` takes the sample sizes as a `size_t` array, written here as little-endian 32-bit numbers because `size_t` is 4 bytes in wasm32 (8 on a 64-bit phone). Contexts and dictionaries are freed by hand.':
        'تأخذ `ZDICT_trainFromBuffer` أحجام العينات كمصفوفة `size_t`، مكتوبة هنا كأرقام بحجم 32 بت بترتيب little-endian لأن حجم `size_t` هو 4 بايتات في wasm32 (و 8 بايتات على هاتف بمعمارية 64 بت). وتُحرَّر السياقات والقواميس يدويًا.',
    'A zstd command-line tool': 'أداة سطر أوامر لضغط zstd',
    'WASI has no JavaScript bindings: the program is a main() that links the library, built into one .wasm and run with wasmtime. This one streams files through zstd in 128 KB steps.':
        'لا توجد في WASI طبقات ربط مع JavaScript: فالبرنامج دالة main()\u200e تربط المكتبة، مبنية في ملف \u200e.wasm واحد وتُشغَّل باستخدام wasmtime. وهذا البرنامج يمرّر الملفات عبر zstd على شكل دفق بخطوات حجمها 128\u00a0KB.',
};
