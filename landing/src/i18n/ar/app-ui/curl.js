// The curl demo apps (src/apps/curl.jsx) in Arabic, keyed by the English.
export default {
    'No request is made: these are libcurl {version} parsers running in this tab.':
        'لا يُرسل أي طلب: فهذه محللات libcurl {version} تعمل في علامة التبويب هذه.',
    'A backslash before @': 'خط مائل عكسي قبل @',
    'A port, then a backslash': 'منفذ، ثم خط مائل عكسي',
    'The same trick on ftp://': 'الحيلة نفسها مع ftp://\u200e',
    'The allowed host as a user name': 'المضيف المسموح به كاسم مستخدم',
    'The allowed host after #': 'المضيف المسموح به بعد #',
    'An @ after ?': 'علامة @ بعد ?',
    'The backslash trick the other way round': 'حيلة الخط المائل العكسي بالاتجاه المعاكس',
    'A backslash inside the host': 'خط مائل عكسي داخل اسم المضيف',
    'No slashes after the scheme': 'لا فواصل مائلة بعد المخطط',
    'The check rejects it: this browser cannot parse it': 'يرفضه التحقق: لا يستطيع هذا المتصفح تحليله',
    'The check stops it': 'يوقفه التحقق',
    'Passes the check; libcurl refuses it: {error}': 'يجتاز التحقق؛ وترفضه libcurl: {error}',
    'Passes the check; libcurl goes to {host} too': 'يجتاز التحقق؛ وتذهب libcurl إلى {host} أيضًا',
    'Passes the check, and libcurl connects to {host}': 'يجتاز التحقق، وتتصل libcurl بالمضيف {host}',
    'Enter two host names, such as example.com.': 'يُرجى إدخال اسمي مضيفين، مثل example.com.',
    'Enter two different host names.': 'يُرجى إدخال اسمي مضيفين مختلفين.',
    "A server that checks a URL with JavaScript's URL parser and then fetches it with libcurl runs two parsers. Where they disagree, a URL can pass the check and send libcurl to a host the check never saw. Enter the host your check allows and one it must keep out: each URL below is parsed by libcurl {version}, with the flags curl_easy_perform uses, beside this browser's URL.":
        'الخادم الذي يتحقق من عنوان URL بمحلل URL في JavaScript ثم يجلبه باستخدام libcurl يشغّل محللين. وحيث يختلفان، يمكن لعنوان URL أن يجتاز التحقق ويوجّه libcurl إلى مضيف لم يره التحقق قط. يُرجى إدخال المضيف الذي يسمح به التحقق لديك، ومضيف يجب أن يمنعه: فكل عنوان URL أدناه تحلله libcurl {version}، بالعلامات (flags) التي تستخدمها curl_easy_perform، بجوار URL في هذا المتصفح.',
    'THE CHECK ALLOWS': 'المضيف الذي يسمح به التحقق',
    'AND MUST KEEP OUT': 'والمضيف الذي يجب أن يمنعه',
    'Run both parsers': 'تشغيل كلا المحللين',
    'The check is the usual one: new URL(input).hostname must equal the allowed host. libcurl parses CURLOPT_URL with CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, so the host below is the one a transfer would connect to.':
        'التحقق هو المعتاد: يجب أن يساوي new URL(input)\u200e.hostname المضيف المسموح به. وتحلل libcurl قيمة CURLOPT_URL مع CURLU_GUESS_SCHEME و CURLU_NON_SUPPORT_SCHEME، لذا فالمضيف أدناه هو الذي سيتصل به النقل.',
    '{count} of {total}': '{count} من {total}',
    'pass the check and send libcurl away from {host}': 'تجتاز التحقق وتوجّه libcurl بعيدًا عن {host}',
    'stopped by the check': 'يوقفها التحقق',
    'pass the check, refused by libcurl': 'تجتاز التحقق، وترفضها libcurl',
    'no URL': 'لا يوجد عنوان URL',
    refused: 'مرفوض',
    'libcurl ends the host part at the first /, ? or # and reads what comes before its first @ as user information, so a backslash stays inside it. WHATWG URL parsers read a backslash in an http, https or ftp URL as a slash, which ends the host.':
        'تُنهي libcurl جزء المضيف عند أول / أو ? أو #، وتقرأ ما يسبق أول @ فيه كمعلومات المستخدم، لذا يبقى الخط المائل العكسي داخله. أما محللات URL وفق WHATWG فتقرأ الخط المائل العكسي في عنوان URL من نوع http أو https أو ftp كفاصلة مائلة، تُنهي المضيف.',
    'Run both parsers to see which URLs pass the check and where libcurl would go.':
        'يمكن تشغيل كلا المحللين لمعرفة عناوين URL التي تجتاز التحقق والمكان الذي ستذهب إليه libcurl.',
    'libcurl reads example.com\\ as a user name and connects to attacker.example. A WHATWG parser reads the backslash as a slash.':
        'تقرأ libcurl example.com\\\u200e كاسم مستخدم وتتصل بالمضيف attacker.example. أما محلل WHATWG فيقرأ الخط المائل العكسي كفاصلة مائلة.',
    'Capitals and the default port': 'الأحرف الكبيرة والمنفذ الافتراضي',
    'libcurl lowercases the scheme but keeps the host as written and keeps :443. A WHATWG parser lowercases the host and drops a default port.':
        'تحوّل libcurl المخطط إلى أحرف صغيرة، لكنها تُبقي المضيف كما كُتب وتُبقي \u200e:443. أما محلل WHATWG فيحوّل المضيف إلى أحرف صغيرة ويُسقط المنفذ الافتراضي.',
    'A backslash in the path': 'خط مائل عكسي في المسار',
    'libcurl keeps the backslash in the path. A WHATWG parser turns it into a second slash.':
        'تُبقي libcurl الخط المائل العكسي في المسار. أما محلل WHATWG فيحوّله إلى فاصلة مائلة ثانية.',
    'A host name in Japanese': 'اسم مضيف باليابانية',
    'This libcurl is built without IDN support, so it keeps the name in UTF-8. Browsers convert it to punycode.':
        'بُنيت libcurl هذه دون دعم IDN، لذا تُبقي الاسم بترميز UTF-8. أما المتصفحات فتحوّله إلى punycode.',
    'An IPv4 address in hex shorthand': 'عنوان IPv4 بصيغة سداسية عشرية مختصرة',
    'Both parsers read 0x7f.1 as 127.0.0.1, a loopback address that a filter on the text 127.0.0.1 would miss.':
        'يقرأ كلا المحللين \u200e0x7f.1 على أنه 127.0.0.1، وهو عنوان الاسترجاع الذي يفوته مرشِّح يبحث عن النص 127.0.0.1.',
    'A host of five numbers': 'مضيف من خمسة أرقام',
    'libcurl takes 1.2.3.4.5 as a host name. The URL standard tries it as an IPv4 address and fails.':
        'تأخذ libcurl 1.2.3.4.5 كاسم مضيف. أما معيار URL فيجربه كعنوان IPv4 ويفشل.',
    'A space in the host': 'مسافة في اسم المضيف',
    'libcurl refuses it, and so does the URL standard; Chromium accepts it as a%20b.com.':
        'ترفضه libcurl، وكذلك معيار URL؛ أما Chromium فيقبله بصيغة a%20b.com.',
    'An IPv6 address with a zone id': 'عنوان IPv6 مع معرّف المنطقة',
    'libcurl reads the zone id, eth0. WHATWG URLs have no zone ids. This build has IPv6 off, so it parses the address but cannot connect to it.':
        'تقرأ libcurl معرّف المنطقة (zone id)، وهو eth0. ولا توجد معرّفات مناطق في عناوين URL وفق WHATWG. ودعم IPv6 معطّل في هذا البناء، لذا يحلل العنوان لكنه لا يستطيع الاتصال به.',
    'Dot segments': 'مقاطع النقاط',
    'Both parsers remove them. CURLOPT_PATH_AS_IS keeps them in libcurl.':
        'يزيلها كلا المحللين. ويُبقيها CURLOPT_PATH_AS_IS في libcurl.',
    'No scheme at all': 'دون أي مخطط',
    'libcurl guesses a scheme from the host name, as it does for any URL set with CURLOPT_URL: a name starting with ftp. gets ftp://, one without a known prefix gets http://. A browser needs a scheme.':
        'تخمّن libcurl المخطط (scheme) من اسم المضيف، كما تفعل مع أي عنوان URL يُعيَّن باستخدام CURLOPT_URL: فالاسم الذي يبدأ بالبادئة ftp.\u200e يحصل على ftp://\u200e، والاسم دون بادئة معروفة يحصل على http://\u200e. أما المتصفح فيحتاج إلى مخطط.',
    'A redirect to ..\\evil': 'إعادة توجيه إلى \u200e..\\evil',
    'Following a Location header, libcurl keeps the backslash in the path. A WHATWG parser reads it as a slash and climbs a directory.':
        'عند اتباع ترويسة Location، تُبقي libcurl الخط المائل العكسي في المسار. أما محلل WHATWG فيقرؤه كفاصلة مائلة ويصعد إلى المجلد الأعلى.',
    'A reference from RFC 3986': 'مرجع من RFC 3986',
    'The example from RFC 3986, section 5.4.1: both parsers give http://a/g.':
        'المثال من RFC 3986، القسم 5.4.1: يعطي كلا المحللين http://a/g.',
    scheme: 'المخطط',
    user: 'المستخدم',
    password: 'كلمة المرور',
    host: 'المضيف',
    port: 'المنفذ',
    'connects to port': 'يتصل بالمنفذ',
    path: 'المسار',
    query: 'الاستعلام',
    fragment: 'ما بعد #',
    'zone id': 'معرّف المنطقة',
    'refused: {error}': 'مرفوض: {error}',
    'no such part': 'لا يوجد هذا الجزء',
    none: 'لا شيء',
    PART: 'الجزء',
    'THIS BROWSER': 'هذا المتصفح',
    'Enter a URL.': 'يُرجى إدخال عنوان URL.',
    "Paste a URL, and a Location header to follow if you like, to see every part libcurl reads next to what this browser's URL reads. Parts that differ are marked. The examples are known differences: backslashes, capitals and default ports, host names in other scripts, IPv4 shorthand, zone ids and redirects.":
        'يمكن لصق عنوان URL، وترويسة Location لاتباعها عند الرغبة، لرؤية كل جزء تقرؤه libcurl بجوار ما يقرؤه URL في هذا المتصفح. وتُميَّز الأجزاء المختلفة. والأمثلة اختلافات معروفة: الخطوط المائلة العكسية، والأحرف الكبيرة والمنافذ الافتراضية، وأسماء المضيفين بأنظمة كتابة أخرى، واختصارات IPv4، ومعرّفات المناطق، وإعادات التوجيه.',
    EXAMPLES: 'أمثلة',
    'LOCATION HEADER TO FOLLOW (OPTIONAL)': 'ترويسة Location لاتباعها (اختيارية)',
    'Parse with libcurl': 'التحليل باستخدام libcurl',
    'libcurl parses the URL with the flags it uses for CURLOPT_URL, CURLU_GUESS_SCHEME and CURLU_NON_SUPPORT_SCHEME, and a Location header with the ones it uses when it follows a redirect, CURLU_URLENCODE and CURLU_ALLOW_SPACE.':
        'تحلل libcurl عنوان URL بالعلامات التي تستخدمها مع CURLOPT_URL، أي CURLU_GUESS_SCHEME و CURLU_NON_SUPPORT_SCHEME، وتحلل ترويسة Location بالعلامات التي تستخدمها عند اتباع إعادة توجيه، أي CURLU_URLENCODE و CURLU_ALLOW_SPACE.',
    'LIBCURL FOLLOWS THE REDIRECT TO': 'تتبع libcurl إعادة التوجيه إلى',
    'THIS BROWSER RESOLVES IT TO': 'ويحوّلها هذا المتصفح إلى',
    'Only one parser accepts this URL.': 'لا يقبل هذا العنوان إلا محلل واحد.',
    '{count} of {total} parts differ.': 'عدد الأجزاء المختلفة: {count} من {total}.',
    'Both parsers read every part the same way.': 'يقرأ كلا المحللين كل جزء بالطريقة نفسها.',
    'Parse a URL to see each part as libcurl and this browser read it.':
        'يمكن تحليل عنوان URL لرؤية كل جزء كما تقرؤه libcurl وهذا المتصفح.',
    'The format HTTP servers send (RFC 9110)': 'الصيغة التي ترسلها خوادم HTTP (RFC 9110)\u200e',
    'The obsolete RFC 850 format, with a two-digit year': 'صيغة RFC 850 المهجورة، بسنة من رقمين',
    "C's asctime format, which has no zone: curl takes GMT":
        'صيغة asctime في C، التي لا منطقة زمنية فيها: تفترض curl توقيت GMT',
    'A date servers send to delete a cookie. curl reads a two-digit 70 as 2070, RFC 6265 as 1970':
        'تاريخ ترسله الخوادم لحذف ملف تعريف الارتباط. تقرأ curl القيمة 70 ذات الرقمين على أنها 2070، ويقرؤها RFC 6265 على أنها 1970',
    'A zone written as its name: curl knows CEST, UTC+2': 'منطقة زمنية مكتوبة باسمها: تعرف curl CEST، أي UTC+2',
    'An offset after GMT: curl reads the time as plain GMT': 'إزاحة بعد GMT: تقرأ curl الوقت بتوقيت GMT العادي',
    'ISO 8601, which curl_getdate does not read': 'صيغة ISO 8601، التي لا تقرؤها curl_getdate',
    'A day February does not have: curl rolls it over to 2 March': 'يوم لا يوجد في فبراير: تنقله curl إلى 2 مارس',
    '{count} years': {
        zero: '{count} سنة',
        one: 'سنة واحدة ({count})',
        two: 'سنتان ({count})',
        few: '{count} سنوات',
        many: '{count} سنة',
        other: '{count} سنة',
    },
    '{count} days': {
        zero: '{count} يوم',
        one: 'يوم واحد ({count})',
        two: 'يومان ({count})',
        few: '{count} أيام',
        many: '{count} يومًا',
        other: '{count} يوم',
    },
    '{count} hours': {
        zero: '{count} ساعة',
        one: 'ساعة واحدة ({count})',
        two: 'ساعتان ({count})',
        few: '{count} ساعات',
        many: '{count} ساعة',
        other: '{count} ساعة',
    },
    '{count} minutes': {
        zero: '{count} دقيقة',
        one: 'دقيقة واحدة ({count})',
        two: 'دقيقتان ({count})',
        few: '{count} دقائق',
        many: '{count} دقيقة',
        other: '{count} دقيقة',
    },
    'Neither reads it': 'لا يقرؤه أي منهما',
    'Only this browser reads it': 'لا يقرؤه إلا هذا المتصفح',
    'Only curl reads it': 'لا تقرؤه إلا curl',
    'Same instant': 'اللحظة نفسها',
    '{gap} apart': 'بفارق {gap}',
    'Enter at least one date.': 'يُرجى إدخال تاريخ واحد على الأقل.',
    'Enter at most {count} dates.': {
        zero: 'يُرجى إدخال {count} تاريخ على الأكثر.',
        one: 'يُرجى إدخال تاريخ واحد ({count}) على الأكثر.',
        two: 'يُرجى إدخال تاريخين ({count}) على الأكثر.',
        few: 'يُرجى إدخال {count} تواريخ على الأكثر.',
        many: 'يُرجى إدخال {count} تاريخًا على الأكثر.',
        other: 'يُرجى إدخال {count} تاريخ على الأكثر.',
    },
    'not a date': 'ليس تاريخًا',
    'an unknown zone': 'منطقة زمنية غير معروفة',
    "curl_getdate is how libcurl reads Last-Modified, Expires and cookie dates. Paste dates, one per line, to see what it makes of each next to this browser's Date.parse. They part ways on dates without a zone, on two-digit years such as 70, on zone names Date.parse does not know, and on ISO 8601.":
        'الدالة curl_getdate هي ما تقرأ به libcurl تواريخ Last-Modified و Expires وملفات تعريف الارتباط. ويمكن لصق التواريخ، واحدًا في كل سطر، لرؤية ما تستخلصه من كل منها بجوار Date.parse في هذا المتصفح. ويفترقان في التواريخ دون منطقة زمنية، وفي السنوات المكتوبة برقمين مثل 70، وفي أسماء المناطق الزمنية التي لا يعرفها Date.parse، وفي ISO 8601.',
    'DATES, ONE PER LINE': 'التواريخ، واحد في كل سطر',
    'Read the dates': 'قراءة التواريخ',
    "read differently by curl_getdate and this browser's Date.parse":
        'تقرؤها curl_getdate و Date.parse في هذا المتصفح بشكل مختلف',
    'Both columns are UTC. Date.parse reads a date without a zone as local time, here {zone}; curl_getdate reads it as GMT.':
        'كلا العمودين بتوقيت UTC. ويقرأ Date.parse التاريخ الذي لا منطقة زمنية فيه بالتوقيت المحلي، وهو هنا {zone}؛ أما curl_getdate فتقرؤه بتوقيت GMT.',
    'Read the dates to see each one through curl_getdate and through Date.parse.':
        'يمكن قراءة التواريخ لرؤية كل منها عبر curl_getdate وعبر Date.parse.',
};
