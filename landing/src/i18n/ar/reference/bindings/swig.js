// The reference's "SWIG directives" page (src/reference/pages/bindings/swig.js) in Arabic, keyed by its English.
export default {
    'SWIG directives': 'توجيهات SWIG',
    'How crossbind generates a SWIG interface for each header, and the caveats of writing one by hand.':
        'كيف يولّد crossbind واجهة SWIG لكل ملف رأس، ومحاذير كتابة واحدة يدويًا.',
    'crossbind generates a SWIG `.i` interface file for every header. This page says how, and what a hand-written one must keep.':
        'يولّد crossbind ملف واجهة SWIG بصيغة `.i` لكل ملف رأس. وتبيّن هذه الصفحة كيف يفعل ذلك، وما يجب أن يحتفظ به الملف المكتوب يدويًا.',
    'How auto-generation works': 'كيف يعمل التوليد التلقائي',
    "For each header in cpp's `paths.header` (defaults to `paths.native`, defaults to `src/native`), crossbind generates an `.i` file with:":
        'لكل ملف رأس في `paths.header` في cpp (وقيمته الافتراضية `paths.native`، وقيمة هذا الافتراضية `src/native`)، يولّد crossbind ملف `.i` فيه:',
    'The header is included as it is, `shared_ptr` support is on, and the module is named after the file. That is right for almost every header.':
        'يُضمَّن ملف الرأس كما هو، ويكون دعم `shared_ptr` مفعّلًا، وتُسمّى الوحدة باسم الملف. وهذا صحيح لكل ملف رأس تقريبًا.',
    Caveats: 'محاذير',
    '**Manual `.i` overrides the auto-gen entirely.** You\'re responsible for `%feature("shared_ptr")` and the rest. Forget them, and `shared_ptr` returns become opaque pointers in JS.':
        '**يتجاوز ملف `.i` اليدوي التوليد التلقائي كليًا.** ويقع `%feature("shared_ptr")` وما سواه على عاتق كاتبه. وإن نُسيت هذه، تصبح قيم `shared_ptr` المعادة مؤشرات معتمة في JS.',
    '**`%include "myheader.h"` is what tells SWIG about your symbols.** Without it, the `.i` is empty even with the `%{ #include ... %}` block (that one only injects into the generated wrapper, not into SWIG\'s symbol table).':
        '**`%include "myheader.h"` هو ما يعرّف SWIG بالرموز (symbols) الخاصة بك.** ودونه يكون ملف `.i` فارغًا حتى مع الكتلة `%{ #include ... %}` (فهذه لا تحقن شيئًا إلا في الغلاف المولَّد، لا في جدول رموز SWIG).',
    '**The `.i` is part of the build cache.** Edit it alone and the next build makes its bridge again; the header need not change.':
        '**ملف `.i` جزء من ذاكرة التخزين المؤقت للبناء.** فتعديله وحده يجعل البناء التالي يصنع جسره من جديد؛ ولا حاجة إلى تغيير ملف الرأس.',
};
