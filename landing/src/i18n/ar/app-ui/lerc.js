// The lerc demo apps (src/apps/lerc.jsx) in Arabic, keyed by the English.
export default {
    'Mountains, 30 m cells (15 km)': 'جبال، خلايا طولها 30\u00a0م (15\u00a0كم)',
    'Lowland, 2 m cells (1 km)': 'أرض منخفضة، خلايا طولها 2\u00a0م (1\u00a0كم)',
    "LERC stores a raster so that no value moves by more than the error you choose. Here a 512 × 512 elevation model is encoded at six budgets, from lossless to 5 m, then every height is decoded and compared with the original. Esri's own lerc package on npm and loaders.gl only decode it; this is Esri's C++ library, compiled by crossbind, encoding in your tab.":
        'تخزّن LERC الصورة النقطية بحيث لا تتحرك أي قيمة بأكثر من الخطأ المختار. وهنا يُرمَّز نموذج ارتفاعات بحجم \u200e512 × 512 بستة حدود للخطأ، من دون فقدان حتى 5\u00a0م، ثم يُفك ترميز كل ارتفاع ويُقارن بالأصل. أما حزمة lerc التي تنشرها Esri على npm، و loaders.gl، فلا تفعلان سوى فك الترميز؛ وهذه مكتبة C++\u200e التي كتبتها Esri، بعد أن حوّلها crossbind برمجيًا، ترمّز في علامة التبويب هذه.',
    TERRAIN: 'التضاريس',
    'Compress at every budget': 'الضغط بكل حدود الخطأ',
    'PICK A BUDGET': 'اختيار حد الخطأ',
    'float32, as stored in memory': 'float32، كما يُخزَّن في الذاكرة',
    'gzip in this browser (lossless)': 'gzip في هذا المتصفح (دون فقدان)',
    'LERC within {budget}': 'LERC ضمن {budget}',
    'LERC, lossless': 'LERC، دون فقدان',
    'The terrain is generated in the module from integer noise, so the sizes are the same on every machine.':
        'تُولَّد التضاريس داخل الوحدة من ضوضاء بأعداد صحيحة، لذا تتطابق الأحجام على كل جهاز.',
    'smaller, within {budget}': 'أصغر، ضمن {budget}',
    'smaller, lossless': 'أصغر، دون فقدان',
    'largest error, measured': 'أكبر خطأ، مقيسًا',
    'Original relief': 'التضاريس الأصلية',
    'Relief after LERC, {budget}': 'التضاريس بعد LERC، {budget}',
    'Where heights moved': 'حيث تغيرت الارتفاعات',
    'Where heights moved: clear is 0, full colour is {budget}':
        'حيث تغيرت الارتفاعات: الشفاف يعني 0، واللون الكامل يعني {budget}',
    'Nothing moved: every bit is back': 'لم يتغير شيء: عاد كل بت كما كان',
    'Showing the original': 'يُعرض الأصل',
    'Compare with the original': 'المقارنة بالأصل',
    'Download the .lerc': 'تنزيل ملف \u200e.lerc',
    'all {count} heights decoded and compared': 'فُك ترميز كل الارتفاعات ({count}) وقورنت',
    'within the budget': 'ضمن حد الخطأ',
    'OVER THE BUDGET': 'تجاوز حد الخطأ',
    'maxZError {value} in the blob': 'قيمة maxZError في blob: {value}',
    'encoded in {encode} ms, decoded in {decode} ms': 'رُمّز خلال {encode}\u00a0ms، وفُك ترميزه خلال {decode}\u00a0ms',
    'Compress the terrain to see how size and error trade off, budget by budget.':
        'يمكن ضغط التضاريس لرؤية الموازنة بين الحجم والخطأ، حدًا بحد.',
    'none: lossless': 'لا شيء: دون فقدان',
    '0.5: exact for integers': '0.5: دقيق للأعداد الصحيحة',
    'ArcGIS elevation services send each tile as a LERC blob. Open one to read its header without decoding: size, data type, bands, how many pixels hold a value, the value range and the error it was stored with. Then decode a band and draw it. Legacy Lerc1 tiles, the kind ArcGIS Terrain 3D serves, open too.':
        'ترسل خدمات الارتفاعات في ArcGIS كل بلاطة على شكل blob بصيغة LERC. ويمكن فتح إحداها لقراءة ترويستها دون فك ترميزها: الحجم، ونوع البيانات، والنطاقات (bands)، وعدد البكسلات التي تحمل قيمة، ومدى القيم، والخطأ الذي خُزّنت به. ثم يمكن فك ترميز نطاق ورسمه. وتُفتح أيضًا بلاطات Lerc1 القديمة، من النوع الذي تقدمه ArcGIS Terrain \u200e3D.',
    'Open your own .lerc': 'فتح ملف \u200e.lerc خاص بك',
    "The sample is written by the module: the lowland from the first app as an island, the sea below 56 m left out through LERC's validity mask. Your own file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded.":
        'تكتب الوحدة المثال: الأرض المنخفضة من التطبيق الأول كجزيرة، مع استبعاد البحر تحت 56\u00a0م عبر قناع الصلاحية في LERC. ويبقى ملفك في علامة التبويب هذه: إذ يُركَّب في نظام الملفات في ذاكرة الوحدة، ولا يُرفع أبدًا.',
    BAND: 'النطاق',
    codec: 'برنامج الترميز',
    '{count} values per pixel': {
        zero: '{count} قيمة لكل بكسل',
        one: 'قيمة واحدة ({count}) لكل بكسل',
        two: 'قيمتان ({count}) لكل بكسل',
        few: '{count} قيم لكل بكسل',
        many: '{count} قيمة لكل بكسل',
        other: '{count} قيمة لكل بكسل',
    },
    pixels: 'البكسلات',
    '{count} bands': {
        zero: '{count} نطاق',
        one: 'نطاق واحد ({count})',
        two: 'نطاقان ({count})',
        few: '{count} نطاقات',
        many: '{count} نطاقًا',
        other: '{count} نطاق',
    },
    'of pixels hold a value': 'من البكسلات تحمل قيمة',
    'error it was stored with': 'الخطأ الذي خُزّنت به',
    'Band {band}: dark at {low}, light at {high}': 'النطاق {band}: داكن عند {low}، وفاتح عند {high}',
    'hatched where there is no value': 'مظلَّل بخطوط حيث لا توجد قيمة',
    'header: values {low} to {high}': 'الترويسة: القيم من {low} إلى {high}',
    'no mask': 'دون قناع',
    '{count} validity masks': {
        zero: '{count} قناع صلاحية',
        one: 'قناع صلاحية واحد ({count})',
        two: 'قناعا صلاحية ({count})',
        few: '{count} أقنعة صلاحية',
        many: '{count} قناع صلاحية',
        other: '{count} قناع صلاحية',
    },
    'blob {size} B': 'blob بحجم {size}\u00a0B',
    'band {band} decoded in {ms} ms, {count} values': {
        zero: 'فُك ترميز النطاق {band} خلال {ms}\u00a0ms، {count} قيمة',
        one: 'فُك ترميز النطاق {band} خلال {ms}\u00a0ms، قيمة واحدة ({count})',
        two: 'فُك ترميز النطاق {band} خلال {ms}\u00a0ms، قيمتان ({count})',
        few: 'فُك ترميز النطاق {band} خلال {ms}\u00a0ms، {count} قيم',
        many: 'فُك ترميز النطاق {band} خلال {ms}\u00a0ms، {count} قيمة',
        other: 'فُك ترميز النطاق {band} خلال {ms}\u00a0ms، {count} قيمة',
    },
    'Open the sample, or a .lerc tile of your own, to read its header and draw a band.':
        'يمكن فتح المثال، أو بلاطة \u200e.lerc خاصة بك، لقراءة ترويستها ورسم نطاق.',
    'Terrain heights, in metres': 'ارتفاعات التضاريس، بالمتر',
    'Air temperature, read to 0.01 °C': 'درجة حرارة الهواء، مقروءة بدقة 0.01 درجة مئوية',
    'Land-cover classes, whole numbers 0 to 8': 'فئات الغطاء الأرضي، أعداد صحيحة من 0 إلى 8',
    'Random values between 0 and 1': 'قيم عشوائية بين 0 و 1',
    'This browser has no CompressionStream, so there is no gzip to compare with.':
        'لا يتوفر CompressionStream في هذا المتصفح، لذا لا يوجد gzip للمقارنة به.',
    'Lossless, LERC is {share} smaller than gzip.': 'دون فقدان، تكون LERC أصغر من gzip بنسبة {share}.',
    'Lossless, gzip is {share} smaller than LERC: long runs of the same whole number are what gzip does best.':
        'دون فقدان، يكون gzip أصغر من LERC بنسبة {share}: فالسلاسل الطويلة من العدد الصحيح نفسه هي أكثر ما يُجيده gzip.',
    'Within {within}, the largest error measured was {error}: LERC found the {steps} steps in the data and stored those.':
        'ضمن {within}، كان أكبر خطأ مقيس {error}: إذ وجدت LERC أن القيم تقع على خطوات قدرها {steps} وخزّنتها كذلك.',
    'Within {within}, the largest error measured was {error}.': 'ضمن {within}، كان أكبر خطأ مقيس {error}.',
    "gzip sees a float32 raster as bytes; LERC sees the values. Four 512 × 512 rasters go through this browser's own gzip and through LERC, losslessly and within a stated tolerance. Terrain and measurements come out smaller with LERC; a map of whole-number classes is where gzip wins.":
        'يرى gzip الصورة النقطية بصيغة float32 كبايتات؛ أما LERC فترى القيم. وتمر أربع صور نقطية بحجم \u200e512 × 512 عبر gzip الخاص بهذا المتصفح وعبر LERC، دون فقدان وضمن تفاوت محدد. وتخرج التضاريس والقياسات أصغر مع LERC؛ أما خريطة الفئات ذات الأعداد الصحيحة فيتفوق فيها gzip.',
    'Compress all four': 'ضغط الأربع كلها',
    "Each raster is 1,048,576 bytes of float32, generated in the module. The gzip bars come from this browser's CompressionStream and can differ a little between browsers; the LERC numbers are the same everywhere.":
        'كل صورة نقطية 1,048,576 بايت من قيم float32، مولَّدة داخل الوحدة. وتأتي أشرطة gzip من CompressionStream في هذا المتصفح وقد تختلف قليلًا بين المتصفحات؛ أما أرقام LERC فهي نفسها في كل مكان.',
    'gzip, lossless': 'gzip، دون فقدان',
    'every blob was decoded again; the lossless ones came back bit for bit':
        'فُك ترميز كل blob من جديد؛ وما ضُغط منها دون فقدان عاد بتًا ببت',
    'every blob was decoded again; the lossless ones came back WITH DIFFERENCES':
        'فُك ترميز كل blob من جديد؛ وما ضُغط منها دون فقدان عاد مع اختلافات',
    'Compress the four rasters to compare gzip and LERC on each.':
        'يمكن ضغط الصور النقطية الأربع لمقارنة gzip و LERC على كل منها.',
};
