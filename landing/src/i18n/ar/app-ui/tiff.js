// The tiff demo apps (src/apps/tiff.jsx) in Arabic, keyed by the English.
export default {
    '{compression}, predictor {predictor}': '{compression}، المتنبئ {predictor}',
    '{width} × {height} tiles': 'بلاطات بحجم \u200e{width} × {height}\u200e',
    '{count}-row strips': 'شرائط، عدد صفوف كل منها {count}',
    'codec not in this build': 'برنامج الترميز غير موجود في هذا البناء',
    'Scans, faxes, 16-bit microscope images, float elevation models and camera TIFFs, every page with its tags. MDN lists Safari as the only browser that shows TIFF images by itself ([image file type guide]({url})); here libtiff decodes the file in the page, and greyscale data too deep for a screen is stretched to its own range.':
        'صور ممسوحة ضوئيًا، وفاكسات، وصور مجهر بعمق 16 بت، ونماذج ارتفاعات بأعداد فاصلة عائمة، وملفات TIFF من الكاميرات، كل صفحة مع وسومها. وتذكر MDN أن Safari هو المتصفح الوحيد الذي يعرض صور TIFF بنفسه ([دليل أنواع ملفات الصور]({url}))؛ أما هنا فتفك libtiff ترميز الملف داخل الصفحة، وتُمدّ بيانات تدرج الرمادي الأعمق من أن تعرضها الشاشة على مداها الخاص.',
    'Open your own TIFF': 'فتح ملف TIFF خاص بك',
    "The sample is a four-page TIFF the module writes itself: a CCITT Group 4 letter, a JPEG photo, 12-bit cells in 16-bit ZSTD tiles and a float elevation model with no-data. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'المثال ملف TIFF من أربع صفحات تكتبه الوحدة بنفسها: رسالة بترميز CCITT Group 4، وصورة JPEG، وخلايا بعمق 12 بت في بلاطات ZSTD بعمق 16 بت، ونموذج ارتفاعات بأعداد فاصلة عائمة مع قيم no-data. أما ملفك فيبقى في علامة التبويب هذه: إذ يُركَّب في نظام الملفات في ذاكرة الوحدة، ولا يُرفع أبدًا.',
    '{count} PAGES': {
        zero: '{count} صفحة',
        one: 'صفحة واحدة ({count})',
        two: 'صفحتان ({count})',
        few: '{count} صفحات',
        many: '{count} صفحة',
        other: '{count} صفحة',
    },
    'FIRST {count} SHOWN': 'يظهر أول {count} منها',
    'Page {number} cannot be drawn': 'تعذّر رسم الصفحة {number}',
    'Page {number}': 'الصفحة {number}',
    PAGE: 'الصفحة',
    'page {number} of {count}': 'الصفحة {number} من {count}',
    'Page {number} of {name}': 'الصفحة {number} من {name}',
    'drawing the page…': 'جارٍ رسم الصفحة…',
    'Stretch between the lowest and highest sample': 'المدّ بين أدنى عينة وأعلاها',
    'samples from {low} to {high} spread over black to white':
        'العينات من {low} إلى {high} موزّعة من الأسود إلى الأبيض',
    'no-data ({value}) is transparent': 'قيمة no-data ({value}) شفافة',
    'drawn by TIFFRGBAImage, {width} × {height} on screen':
        'مرسومة بواسطة TIFFRGBAImage، \u200e{width} × {height}\u200e على الشاشة',
    'Download this page as PNG': 'تنزيل هذه الصفحة بصيغة PNG',
    'ALL TAGS': 'كل الوسوم',
    'Open the sample, or a TIFF of your own, to see its pages and tags.':
        'يمكن فتح المثال، أو ملف TIFF خاص بك، لرؤية صفحاته ووسومه.',
    "Otsu's, per page": 'طريقة Otsu، لكل صفحة',
    Uncompressed: 'دون ضغط',
    "Photograph a few pages, or use the two sample photos, and get one multi-page TIFF: each page is turned black and white with Otsu's threshold, then stored with CCITT Group 4, the coding of Group 4 fax. The two sample A4 pages take 19.6 KB in all, and nothing leaves this tab.":
        'يمكن تصوير بضع صفحات، أو استخدام صورتي المثال، للحصول على ملف TIFF واحد متعدد الصفحات: تُحوَّل كل صفحة إلى الأبيض والأسود بعتبة Otsu، ثم تُخزَّن بترميز CCITT Group 4، وهو ترميز فاكس Group 4. وتشغل صفحتا المثال بحجم A4 مساحة 19.6\u00a0KB إجمالًا، ولا يغادر شيء علامة التبويب هذه.',
    THRESHOLD: 'العتبة',
    'RESOLUTION TAG': 'وسم الدقة',
    'Archive the sample pages': 'أرشفة صفحات المثال',
    'Use your photos': 'استخدام صورك',
    'Your photos are decoded by this browser, scaled to at most {count} pixels on the longer side and never uploaded. Flat, evenly lit pages work best: there is no perspective correction.': {
        zero:
            'يفك هذا المتصفح ترميز صورك، ويصغّرها إلى {count} بكسل على الضلع الأطول بحد أقصى، ولا يرفعها أبدًا. وتعطي الصفحات المسطحة المضاءة بالتساوي أفضل النتائج: إذ لا يوجد تصحيح للمنظور.',
        one:
            'يفك هذا المتصفح ترميز صورك، ويصغّرها إلى بكسل واحد ({count}) على الضلع الأطول بحد أقصى، ولا يرفعها أبدًا. وتعطي الصفحات المسطحة المضاءة بالتساوي أفضل النتائج: إذ لا يوجد تصحيح للمنظور.',
        two:
            'يفك هذا المتصفح ترميز صورك، ويصغّرها إلى بكسلين ({count}) على الضلع الأطول بحد أقصى، ولا يرفعها أبدًا. وتعطي الصفحات المسطحة المضاءة بالتساوي أفضل النتائج: إذ لا يوجد تصحيح للمنظور.',
        few:
            'يفك هذا المتصفح ترميز صورك، ويصغّرها إلى {count} بكسلات على الضلع الأطول بحد أقصى، ولا يرفعها أبدًا. وتعطي الصفحات المسطحة المضاءة بالتساوي أفضل النتائج: إذ لا يوجد تصحيح للمنظور.',
        many:
            'يفك هذا المتصفح ترميز صورك، ويصغّرها إلى {count} بكسلًا على الضلع الأطول بحد أقصى، ولا يرفعها أبدًا. وتعطي الصفحات المسطحة المضاءة بالتساوي أفضل النتائج: إذ لا يوجد تصحيح للمنظور.',
        other:
            'يفك هذا المتصفح ترميز صورك، ويصغّرها إلى {count} بكسل على الضلع الأطول بحد أقصى، ولا يرفعها أبدًا. وتعطي الصفحات المسطحة المضاءة بالتساوي أفضل النتائج: إذ لا يوجد تصحيح للمنظور.',
    },
    '{count} pages, CCITT Group 4': {
        zero: '{count} صفحة، CCITT Group 4',
        one: 'صفحة واحدة ({count})، CCITT Group 4',
        two: 'صفحتان ({count})، CCITT Group 4',
        few: '{count} صفحات، CCITT Group 4',
        many: '{count} صفحة، CCITT Group 4',
        other: '{count} صفحة، CCITT Group 4',
    },
    'smaller than the same pages uncompressed': 'أصغر من الصفحات نفسها دون ضغط',
    'smaller than your photo files': 'أصغر من ملفات صورك',
    'Archived page {number}': 'الصفحة المؤرشفة {number}',
    'cut {value}': 'حد القطع {value}',
    '{share} black': 'نسبة الأسود {share}',
    'PAGE 1 AS A ONE-PAGE TIFF, BY CODEC': 'الصفحة 1 كملف TIFF من صفحة واحدة، حسب برنامج الترميز',
    'Smallest for this page: {codec}. CCITT Group 3 and 4 are in the TIFF 6.0 specification; Deflate and ZSTD came later as extensions, so older TIFF readers may not open them.':
        'الأصغر لهذه الصفحة: {codec}. ويرد CCITT Group 3 و 4 في مواصفة TIFF 6.0؛ أما Deflate و ZSTD فجاءا لاحقًا كامتدادين، لذا قد لا تفتحهما برامج قراءة TIFF الأقدم.',
    "Threshold: Otsu's method, chosen per page.": 'العتبة: طريقة Otsu، تُختار لكل صفحة.',
    'Threshold: the same fixed value on every page.': 'العتبة: القيمة الثابتة نفسها على كل صفحة.',
    'Archive the sample pages, or your own photos, to see each page in black and white and what each codec makes of it.':
        'يمكن أرشفة صفحات المثال، أو صورك، لرؤية كل صفحة بالأبيض والأسود وما يصنعه كل برنامج ترميز بها.',
    'Fluorescent cells, 12-bit in 16-bit samples': 'خلايا فلورية، بعمق 12 بت في عينات بعمق 16 بت',
    'LZW + horizontal predictor': 'LZW + متنبئ أفقي',
    'Deflate + horizontal predictor': 'Deflate + متنبئ أفقي',
    'ZSTD + horizontal predictor': 'ZSTD + متنبئ أفقي',
    'LERC, exact': 'LERC، مطابق',
    'LERC, error up to 8': 'LERC، خطأ حتى 8',
    'Elevation in metres, 32-bit float': 'الارتفاع بالمتر، أعداد فاصلة عائمة 32 بت',
    'LZW + floating-point predictor': 'LZW + متنبئ الفاصلة العائمة',
    'Deflate + floating-point predictor': 'Deflate + متنبئ الفاصلة العائمة',
    'ZSTD + floating-point predictor': 'ZSTD + متنبئ الفاصلة العائمة',
    'LERC, error up to 0.1 m': 'LERC، خطأ حتى 0.1\u00a0م',
    'LERC, error up to 1 m': 'LERC، خطأ حتى 1\u00a0م',
    'max error {value}': 'أقصى خطأ {value}',
    'There is no best TIFF codec for scientific rasters, only a best one for each dataset. The module writes one raster with every codec in this build, reads each file back and compares every sample: here the floating-point predictor makes the elevation model 40% smaller with Deflate, while the horizontal predictor makes the noisy cells bigger.':
        'لا يوجد برنامج ترميز TIFF هو الأفضل للصور النقطية العلمية، بل يوجد الأفضل لكل مجموعة بيانات. وتكتب الوحدة صورة نقطية واحدة بكل برنامج ترميز في هذا البناء، ثم تقرأ كل ملف من جديد وتقارن كل عينة: وهنا يجعل متنبئ الفاصلة العائمة نموذج الارتفاعات أصغر بنسبة 40% مع Deflate، بينما يجعل المتنبئ الأفقي الخلايا المشوشة أكبر.',
    'RASTER, 512 × 512': 'صورة نقطية، \u200e512 × 512',
    'Compress it every way': 'الضغط بكل الطرق',
    "Both rasters are generated in the module, so the sizes are the same on every machine. These are this data's sizes; other data will rank the codecs differently, and the same calls measure it. LERC can keep every sample, or trade a bounded error for size.":
        'تُولَّد الصورتان النقطيتان كلتاهما في الوحدة، لذا تتطابق الأحجام على كل جهاز. وهذه أحجام هذه البيانات؛ فبيانات أخرى سترتّب برامج الترميز ترتيبًا مختلفًا، وتقيسها الاستدعاءات نفسها. ويستطيع LERC الاحتفاظ بكل عينة، أو مقايضة خطأ محدود بالحجم.',
    'smaller and exact: {codec}': 'أصغر ومطابق: {codec}',
    'raw, {bits}-bit {format}, {low} to {high}': 'الخام، {format} بعمق {bits} بت، من {low} إلى {high}',
    'Every file was read back with libtiff and compared with the original, sample by sample. Sizes include the TIFF directory.':
        'قُرئ كل ملف من جديد باستخدام libtiff وقورن بالأصل، عينة بعينة. وتشمل الأحجام دليل TIFF.',
    'Pick a raster and compress it with every codec, to see sizes and which ones keep every sample.':
        'يمكن اختيار صورة نقطية وضغطها بكل برنامج ترميز، لرؤية الأحجام وأيها يحتفظ بكل عينة.',
};
