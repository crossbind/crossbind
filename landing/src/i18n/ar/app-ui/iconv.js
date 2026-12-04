// The iconv demo apps (src/apps/iconv.jsx) in Arabic, keyed by the English.
export default {
    'French saved as UTF-8, opened as Windows-1252': 'نص فرنسي حُفظ بترميز UTF-8 وفُتح بترميز Windows-1252',
    'Russian saved as UTF-8, opened as Windows-1252': 'نص روسي حُفظ بترميز UTF-8 وفُتح بترميز Windows-1252',
    'Turkish saved as UTF-8, opened as Windows-1252': 'نص تركي حُفظ بترميز UTF-8 وفُتح بترميز Windows-1252',
    'the same mistake made twice': 'الخطأ نفسه مرتين',
    'Japanese saved as UTF-8, opened as Windows-1252': 'نص ياباني حُفظ بترميز UTF-8 وفُتح بترميز Windows-1252',
    'Japanese saved as UTF-8, opened as Shift_JIS': 'نص ياباني حُفظ بترميز UTF-8 وفُتح بترميز Shift_JIS',
    'Japanese saved as Shift_JIS, opened as Windows-1252': 'نص ياباني حُفظ بترميز Shift_JIS وفُتح بترميز Windows-1252',
    'Russian saved as Windows-1251, opened as Windows-1252':
        'نص روسي حُفظ بترميز Windows-1251 وفُتح بترميز Windows-1252',
    'Korean saved as EUC-KR, opened as Windows-1252': 'نص كوري حُفظ بترميز EUC-KR وفُتح بترميز Windows-1252',
    '{saved} bytes opened as {opened}': 'بايتات بترميز {saved} فُتحت بترميز {opened}',
    '{reading}, twice': '{reading}، مرتين',
    '{reading}, {count} times': {
        zero: '{reading}، {count} مرة',
        one: '{reading}، مرة واحدة ({count})',
        two: '{reading}، مرتين ({count})',
        few: '{reading}، {count} مرات',
        many: '{reading}، {count} مرة',
        other: '{reading}، {count} مرة',
    },
    'Ã©tÃ© is été whose UTF-8 bytes were read as Windows-1252. The doctor turns garbled text back into the bytes it came from, which takes a legacy encoder browsers do not have, then reads those bytes in every likely encoding and ranks what comes out. Repairs through UTF-8 are close to certain; for older code pages it shows the three likeliest readings.':
        'النص Ã©tÃ©\u200e هو الكلمة été التي قُرئت بايتاتها في UTF-8 بترميز Windows-1252. وتعيد أداة الإصلاح هذه النص المشوَّه إلى البايتات التي جاء منها، وهو ما يتطلب أداة ترميز قديمة لا تملكها المتصفحات، ثم تقرأ تلك البايتات بكل ترميز محتمل وترتّب النتائج. والإصلاحات عبر UTF-8 شبه مؤكدة؛ أما مع صفحات الترميز الأقدم فتعرض القراءات الثلاث الأرجح.',
    'GARBLED TEXT': 'النص المشوَّه',
    Repair: 'الإصلاح',
    'Garble your own text first': 'تشويه نص خاص بك أولًا',
    'SAVED AS': 'حُفظ بترميز',
    'OPENED AS': 'فُتح بترميز',
    'Garble it': 'تشويهه',
    REPAIRED: 'بعد الإصلاح',
    'the bytes behind it: {bytes}': 'البايتات التي يقوم عليها: {bytes}',
    'OTHER READINGS': 'قراءات أخرى',
    '{ms} ms in this tab': '{ms}\u00a0ms في علامة التبويب هذه',
    'No repair found: every likely reading of these characters looks at least as odd as the text itself.':
        'لم يُعثر على إصلاح: فكل قراءة محتملة لهذه المحارف تبدو غريبة على الأقل بقدر غرابة النص نفسه.',
    'Pick a sample or paste garbled text, then repair it.': 'يمكن اختيار مثال أو لصق نص مشوَّه، ثم إصلاحه.',
    'Korean, Windows (CP949)': 'الكورية، CP949 في Windows',
    'no form in this encoding': 'لا مقابل له في هذا الترميز',
    'ends in 0x5C, the backslash byte': 'ينتهي بالبايت \u200e0x5C، بايت الخط المائل العكسي',
    'Banks, ERPs and government systems still import Shift_JIS, GB18030, Big5, EUC-KR or Windows-125x files, and TextEncoder only writes UTF-8. This exporter writes them byte for byte in this tab, names every character the target cannot hold, and pads fixed-width fields by bytes without splitting a character.':
        'ما زالت البنوك وأنظمة ERP والأنظمة الحكومية تستورد ملفات بترميز Shift_JIS أو GB18030 أو Big5 أو EUC-KR أو Windows-125x، بينما لا يكتب TextEncoder إلا UTF-8. وتكتب أداة التصدير هذه تلك الملفات بايتًا ببايت في علامة التبويب هذه، وتسمّي كل محرف لا يستوعبه الترميز الهدف، وتملأ الحقول ذات العرض الثابت بالبايتات دون تقسيم أي محرف.',
    'ROWS, ONE PER LINE': 'الصفوف، صف في كل سطر',
    ENCODING: 'الترميز',
    'CHARACTERS IT LACKS': 'المحارف غير المتوفرة فيه',
    'Stop and list them': 'التوقف وسردها',
    'Approximate (//TRANSLIT)': 'التقريب (\u200e//TRANSLIT)',
    'Drop (//IGNORE)': 'الحذف (\u200e//IGNORE)',
    LAYOUT: 'التخطيط',
    'As typed, CRLF': 'كما كُتبت، CRLF',
    'Fixed-width fields': 'حقول بعرض ثابت',
    'FIELD WIDTHS, BYTES': 'عرض الحقول، بالبايت',
    'For Windows software in Japan pick CP932: JIS Shift_JIS has no ① and reads byte 5C as ¥, not a backslash.':
        'لبرامج Windows في اليابان يُفضَّل اختيار CP932: فليس في Shift_JIS الخاص بمعيار JIS المحرف ①، وهو يقرأ البايت \u200e5C على أنه ¥، لا خطًا مائلًا عكسيًا.',
    'in {encoding}': 'بترميز {encoding}',
    '{count} records': {
        zero: '{count} سجل',
        one: 'سجل واحد ({count})',
        two: 'سجلان ({count})',
        few: '{count} سجلات',
        many: '{count} سجلًا',
        other: '{count} سجل',
    },
    'the same rows in UTF-8': 'الصفوف نفسها بترميز UTF-8',
    '{count} characters with no {encoding} form:': {
        zero: '{count} محرف لا مقابل له في {encoding}:',
        one: 'محرف واحد ({count}) لا مقابل له في {encoding}:',
        two: 'محرفان ({count}) لا مقابل لهما في {encoding}:',
        few: '{count} محارف لا مقابل لها في {encoding}:',
        many: '{count} محرفًا لا مقابل لها في {encoding}:',
        other: '{count} محرف لا مقابل لها في {encoding}:',
    },
    '{character} ({code}) at line {line}, column {column}': '{character} ({code}) في السطر {line}، العمود {column}',
    'Approximate or drop them, or edit the rows, to download.': 'للتنزيل، يُرجى تقريبها أو حذفها، أو تعديل الصفوف.',
    '{count} characters dropped.': {
        zero: 'حُذف {count} محرف.',
        one: 'حُذف محرف واحد ({count}).',
        two: 'حُذف محرفان ({count}).',
        few: 'حُذفت {count} محارف.',
        many: 'حُذف {count} محرفًا.',
        other: 'حُذف {count} محرف.',
    },
    '{count} characters approximated.': {
        zero: 'قُرِّب {count} محرف.',
        one: 'قُرِّب محرف واحد ({count}).',
        two: 'قُرِّب محرفان ({count}).',
        few: 'قُرِّبت {count} محارف.',
        many: 'قُرِّب {count} محرفًا.',
        other: 'قُرِّب {count} محرف.',
    },
    '{characters} end in byte 5C, the backslash: code that escapes or splits on "\\" breaks them.': {
        zero:
            'المحارف {characters} تنتهي بالبايت \u200e5C، أي الخط المائل العكسي: فالكود الذي يستخدم «\\» كحرف إلغاء (escape) أو يقسّم النص عنده يُفسدها.',
        one:
            'المحرف {characters} ينتهي بالبايت \u200e5C، أي الخط المائل العكسي: فالكود الذي يستخدم «\\» كحرف إلغاء (escape) أو يقسّم النص عنده يُفسده.',
        two:
            'المحرفان {characters} ينتهيان بالبايت \u200e5C، أي الخط المائل العكسي: فالكود الذي يستخدم «\\» كحرف إلغاء (escape) أو يقسّم النص عنده يُفسدهما.',
        few:
            'المحارف {characters} تنتهي بالبايت \u200e5C، أي الخط المائل العكسي: فالكود الذي يستخدم «\\» كحرف إلغاء (escape) أو يقسّم النص عنده يُفسدها.',
        many:
            'المحارف {characters} تنتهي بالبايت \u200e5C، أي الخط المائل العكسي: فالكود الذي يستخدم «\\» كحرف إلغاء (escape) أو يقسّم النص عنده يُفسدها.',
        other:
            'المحارف {characters} تنتهي بالبايت \u200e5C، أي الخط المائل العكسي: فالكود الذي يستخدم «\\» كحرف إلغاء (escape) أو يقسّم النص عنده يُفسدها.',
    },
    '{fields} cut to fit, between characters.': 'قُصّت محتويات {fields} لتتسع، عند الحدود بين المحارف.',
    'field {field} of line {line}': 'الحقل {field} من السطر {line}',
    'LINE 1, BYTE BY BYTE': 'السطر 1، بايتًا ببايت',
    'Download the file': 'تنزيل الملف',
    'Export the rows to see their bytes, what the encoding cannot hold, and the file.':
        'يمكن تصدير الصفوف لرؤية بايتاتها، وما لا يستوعبه الترميز، والملف.',
    "TextDecoder reads the Encoding Standard's list and throws a RangeError for anything else, including ISO-2022-KR, ISO-2022-CN and HZ, which the standard maps to its replacement encoding on purpose. libiconv reads those too, plus UTF-7, UTF-32, EUC-TW and old DOS and Mac code pages, strictly, with the byte where decoding stops.":
        'يقرأ TextDecoder القائمة الواردة في Encoding Standard ويرمي RangeError لأي ترميز آخر، بما في ذلك ISO-2022-KR و ISO-2022-CN و HZ، التي يربطها المعيار عمدًا بترميز «replacement» الخاص به. أما libiconv فتقرأ هذه أيضًا، إلى جانب UTF-7 و UTF-32 و EUC-TW وصفحات الترميز القديمة لأنظمة DOS و Mac، بصرامة، مع تحديد البايت الذي يتوقف عنده فك الترميز.',
    'Read nine samples': 'قراءة تسعة أمثلة',
    'Try every encoding on a sample file': 'تجربة كل ترميز على ملف مثال',
    'Open your own file': 'فتح ملف خاص بك',
    "A file stays in this tab: it is mounted into the module's in-memory filesystem, never uploaded. Only its first 64 KB are tried; a single-byte encoding accepts almost any bytes, so read the previews.":
        'يبقى الملف في علامة التبويب هذه: إذ يُركَّب في نظام الملفات في ذاكرة الوحدة، ولا يُرفع أبدًا. ولا تُجرَّب إلا أول 64\u00a0KB منه؛ ولأن الترميز أحادي البايت يقبل أي بايتات تقريبًا، تجدر قراءة المعاينات.',
    'the label maps to "replacement"': 'تشير هذه التسمية إلى «replacement»',
    'no such label': 'لا توجد تسمية كهذه',
    '{count} of {total} encodings read it without an error; UTF-8 stops at byte {at}.':
        'عدد الترميزات التي قرأته دون خطأ: {count} من أصل {total}؛ ويتوقف UTF-8 عند البايت {at}.',
    '{count} of {total} encodings read it without an error.':
        'عدد الترميزات التي قرأته دون خطأ: {count} من أصل {total}.',
    'AS {encoding}, STOPS AT BYTE {at} (LINE {line}, COLUMN {column})':
        'بترميز {encoding}، يتوقف عند البايت {at} (السطر {line}، العمود {column})',
    'AS {encoding}': 'بترميز {encoding}',
    'Pick an encoding to read the file with it.': 'يمكن اختيار ترميز لقراءة الملف به.',
    "Read the samples to compare this tab's TextDecoder with libiconv, or open a file to see which encodings can read it.":
        'يمكن قراءة الأمثلة لمقارنة TextDecoder في علامة التبويب هذه بمكتبة libiconv، أو فتح ملف لرؤية الترميزات القادرة على قراءته.',
};
