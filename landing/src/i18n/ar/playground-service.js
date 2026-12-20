// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Arabic, keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': 'يُرجى إرسال JSON.',
    'The body is not JSON.': 'المحتوى ليس JSON.',
    'The compiler is restarting; try again in a moment.':
        'يُعاد تشغيل المحوّل البرمجي؛ يُرجى المحاولة مرة أخرى بعد لحظة.',
    'The compiler is busy; try again in a moment.': 'المحوّل البرمجي مشغول؛ يُرجى المحاولة مرة أخرى بعد لحظة.',
    'The compiler failed; try again later.': 'فشل المحوّل البرمجي؛ يُرجى المحاولة مرة أخرى لاحقًا.',
    'The playground has run out of compiles for today; it opens again tomorrow.':
        'نفدت عمليات التحويل البرمجي في حقل التجارب لهذا اليوم؛ ويُفتح مرة أخرى غدًا.',
    'The playground is paused; the examples on this page still run.':
        'حقل التجارب متوقف مؤقتًا؛ ولا تزال الأمثلة في هذه الصفحة تعمل.',
    'Compiles are accepted from the playground page only.': 'لا تُقبل عمليات التحويل البرمجي إلا من صفحة حقل التجارب.',
    'This account was deleted; sign in again to make a new one.':
        'حُذف هذا الحساب؛ يمكنك تسجيل الدخول مرة أخرى لإنشاء حساب جديد.',
    'This account or network may not compile here.': 'لا يُسمح لهذا الحساب أو لهذه الشبكة بالتحويل البرمجي هنا.',
    'This account was signed out everywhere; sign in again.':
        'سُجّل خروج هذا الحساب من كل مكان؛ يُرجى تسجيل الدخول مرة أخرى.',
    'The browser check did not pass; reload the page and try again.':
        'لم يجتز فحص المتصفح؛ يُرجى إعادة تحميل الصفحة والمحاولة مرة أخرى.',
    'Sign out from the playground page.': 'يُرجى تسجيل الخروج من صفحة حقل التجارب.',
    'crossbind cloud answers over https alone.': 'لا يجيب crossbind cloud إلا عبر https.',
    'Too many requests from this network; try again in a minute.':
        'طلبات كثيرة جدًا من هذه الشبكة؛ يُرجى المحاولة مرة أخرى بعد دقيقة.',
    'Not found.': 'غير موجود.',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        'يُرجى إرسال \u200e{"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}\u200e.',
    'Each file must be text.': 'يجب أن يكون كل ملف نصًا.',
    'Send "packages" as a list of package ids.': 'يُرجى إرسال \u200e"packages"\u200e كقائمة من معرّفات الحزم.',
    'Send {"files": {...}, "packages": [...]} and nothing else.':
        'يُرجى إرسال \u200e{"files": {...}, "packages": [...]}\u200e دون أي شيء آخر.',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        'لا يوجد ما يُتاح في JavaScript: يُرجى إضافة ملف رأس أو ملف Rust في native/\u200e، أو حزمة يستوردها main.js.',
};
