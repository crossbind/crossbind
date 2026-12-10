// The reference's "Rust types" page (src/reference/pages/bindings/rust.js) in Arabic, keyed by its English.
export default {
    'Rust types': 'أنواع Rust',
    'What plain Rust maps to in JavaScript.': 'ما يتحول إليه كود Rust العادي في JavaScript.',
    'What plain Rust becomes in JavaScript: classes, methods, free functions and the types they take and return.':
        'ما يصبحه كود Rust العادي في JavaScript: الفئات ودوالها، والدوال الحرة (free functions)، والأنواع التي تأخذها وتعيدها.',
    '`struct` + `impl` methods: class with methods (`Type::new` → constructor).':
        '`struct` ودوال `impl` الخاصة به: فئة بدوالها (يصبح `Type::new` الدالة الإنشائية).',
    'a struct with `Default` (derived or `impl Default`) and no `new`: a constructor with no arguments.':
        'بنية لها `Default` (عبر derive أو `impl Default`) وليس لها `new`: دالة إنشائية بلا وسائط.',
    'an associated fn that does not return `Self`: a static function on the class (`Class.name(..)`).':
        'دالة مرتبطة (associated fn) لا تعيد `Self`: دالة ثابتة (static) في الفئة (`Class.name(..)`).',
    'a method that takes `self` on a `Clone` or `Copy` struct: runs on a copy, so the JS instance keeps its value; a builder chain returns a new instance at each step.':
        'دالة عضو تأخذ `self` في بنية `Clone` أو `Copy`: تعمل على نسخة، لذا يحتفظ مثيل JS بقيمته؛ وتعيد سلسلة الاستدعاءات بنمط الباني (builder) مثيلًا جديدًا عند كل خطوة.',
    'a struct passed by value (`fn new(params: Params)`): pass the instance; it is copied, so the struct must be `Clone` or `Copy`.':
        'بنية تُمرَّر بالقيمة (`fn new(params: Params)`): يُمرَّر المثيل؛ ويُنسخ، لذا يجب أن تكون البنية `Clone` أو `Copy`.',
    'a struct generic over one `W: Write` or `R: Read` (`XzWriter<W>`, `XzReader<R>`): a stream class over bytes in memory (see below).':
        'بنية عامة (generic) على `W: Write` أو `R: Read` واحد، مثل `XzWriter<W>` و `XzReader<R>`: فئة دفق على بايتات في الذاكرة (والتفاصيل أدناه).',
    '`pub` fields on a class: JS properties (read and write).': 'حقول `pub` في فئة: خصائص JS (للقراءة والكتابة).',
    'a method returning `Self` or another class: a new JS instance the caller owns.':
        'دالة عضو تعيد `Self` أو فئة أخرى: مثيل JS جديد يملكه المستدعي.',
    'a method returning `&mut Self`: the same instance back, for chaining.':
        'دالة عضو تعيد `&mut Self`: المثيل نفسه، لربط الاستدعاءات في سلسلة.',
    '`fn x(&self) -> T` next to `fn set_x(&mut self, v: T)`: one JS property `x` (the setter must return nothing).':
        '`fn x(&self) -> T` إلى جانب `fn set_x(&mut self, v: T)`: خاصية JS واحدة `x` (ويجب ألا تعيد دالة الضبط شيئًا).',
    '`pub const` / `pub static` of i32, f64, bool or `&str`: module constant.':
        '`pub const` / `pub static` من نوع i32 أو f64 أو bool أو `&str`: ثابت في الوحدة.',
    '`&str` / `&String` params, `String` returns: JS strings.':
        'مُعامِلات `&str` / `&String`، وإرجاع `String`: سلاسل نصية في JS.',
    "`&'static str` and `Cow<'_, str>` returns: JS strings (owned on the way out).":
        "إرجاع `&'static str` و `Cow<'_, str>`: سلاسل نصية في JS (مملوكة عند الخروج).",
    '`i32` / `f64` / `bool`: number / boolean.': '`i32` / `f64` / `bool`: عدد / قيمة منطقية.',
    '`i64` / `u64`: `BigInt` (both directions).': '`i64` / `u64`: `BigInt` (في الاتجاهين).',
    '`Option<T>` params and returns: `null`/`undefined` → `None` on the way in; `None` → `null` on the way out.':
        'مُعامِلات `Option<T>` وإرجاعه: `null`/`undefined` ← `None` عند الدخول؛ و `None` ← `null` عند الخروج.',
    '`Option<i64>` / `Option<u64>`, `Option<&[u8]>` / `Option<&[f64]>` params: a `BigInt` (or safe-integer number) or typed array, or `null`/`undefined` for `None`; parameters only.':
        'مُعامِلات `Option<i64>` / `Option<u64>` و `Option<&[u8]>` / `Option<&[f64]>`: قيمة `BigInt` (أو عدد صحيح آمن) أو مصفوفة ذات نوع (typed array)، أو `null`/`undefined` لقيمة `None`؛ للمُعامِلات فقط.',
    "`NonZeroU32`, `NonZeroU64` and the other `NonZero` integers as params, also inside `Option` where the plain integer's `Option` crosses: the integer (a `BigInt` for 64 bits); `0` throws before the call.":
        '`NonZeroU32` و `NonZeroU64` وأعداد `NonZero` الصحيحة الأخرى كمُعامِلات، وكذلك داخل `Option` حيث يعبر `Option` الخاص بالعدد الصحيح العادي: العدد الصحيح (قيمة `BigInt` في حالة 64 بت)؛ ويرمي `0` خطأً قبل الاستدعاء.',
    '`Result<T, E>` returns: throws a JS `Error` on `Err`; an error type that is also `AsRef<str>` puts that string on `error.code`.':
        'إرجاع `Result<T, E>`: يرمي `Error` في JS عند `Err`؛ ونوع الخطأ الذي يكون `AsRef<str>` أيضًا يضع تلك السلسلة النصية في `error.code`.',
    '`impl Display`: `toString()`.': '`impl Display`: `toString()`.',
    'free `pub fn`: plain exported function.': 'دالة `pub fn` حرة: دالة مصدَّرة عادية.',
    "`&OtherClass` params: pass the other class's instance.": 'مُعامِلات `&OtherClass`: يُمرَّر مثيل الفئة الأخرى.',
    '`&[u8]` / `&[f64]` params: `Uint8Array` / `Float64Array`, read in place on native runtimes and copied once into wasm memory; a subarray keeps its offset, another typed array or a plain array is converted, anything else throws.':
        'مُعامِلات `&[u8]` / `&[f64]`: `Uint8Array` / `Float64Array`، تُقرأ في مكانها في بيئات التشغيل الأصلية، وتُنسخ مرة واحدة إلى ذاكرة wasm؛ وتحتفظ المصفوفة الفرعية (subarray) بإزاحتها، وتُحوَّل أي مصفوفة ذات نوع أخرى أو مصفوفة عادية، وأي شيء آخر يرمي خطأً.',
    '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (one copy each way).':
        '`Vec<u8>` / `Vec<f64>`: `Uint8Array` / `Float64Array` (نسخة واحدة في كل اتجاه).',
    "`Vec<T>`, `&[T]`, `[T; N]`, `&[T; N]`, tuples: JS array (deep copy); a fixed array needs a literal length of at most 32 (serde's limit), so `[u8; 64]` or `[u8; SIZE]` leaves the function out.":
        '`Vec<T>` و `&[T]` و `[T; N]` و `&[T; N]` والصفوف (tuples): مصفوفة JS (نسخة شاملة)؛ وتحتاج المصفوفة الثابتة إلى طول مكتوب كقيمة حرفية لا يتجاوز 32 (حد serde)، لذا يؤدي `[u8; 64]` أو `[u8; SIZE]` إلى استبعاد الدالة.',
    '`HashMap`/`BTreeMap` with string keys: JS object (deep copy).':
        '`HashMap`/`BTreeMap` بمفاتيح نصية: كائن JS (نسخة شاملة).',
    '`HashSet`/`BTreeSet`: a JS `Set` is accepted; returns come back as an array.':
        '`HashSet`/`BTreeSet`: يُقبل `Set` من JS؛ وتعود القيم المعادة كمصفوفة.',
    '`impl Iterator<Item = T>` return: the collected array.': 'إرجاع `impl Iterator<Item = T>`: المصفوفة المجمّعة.',
    '`Option<collection>`: the array/object, or `null`.': '`Option<collection>`: المصفوفة أو الكائن، أو `null`.',
    'a struct that derives `Serialize` + `Deserialize`: plain JS object (data, not a class - its methods stay native).':
        'بنية تشتق `Serialize` + `Deserialize`: كائن JS عادي (بيانات لا فئة، وتبقى دوالها أصلية).',
    "a data-carrying `enum` that derives them: serde's own representation (`{ Variant: value }`), reshaped by serde attributes.":
        'تعداد `enum` يحمل بيانات ويشتقهما: تمثيل serde نفسه (`{ Variant: value }`)، وتعيد سمات (attributes) مكتبة serde تشكيله.',
    '`Option<record>` / `Option<value object>`: the object, or `null`.':
        '`Option<record>` / `Option<value object>`: الكائن، أو `null`.',
    'a struct inside a collection: needs `#[derive(Serialize, Deserialize)]`; it travels as JSON.':
        'بنية داخل مجموعة: تحتاج إلى `#[derive(Serialize, Deserialize)]`؛ وتنتقل بصيغة JSON.',
    '`serde_json::Value` params and returns: real JS values (objects/arrays/primitives), deep-copied at the boundary.':
        'مُعامِلات `serde_json::Value` وإرجاعه: قيم JS حقيقية (كائنات/مصفوفات/قيم أولية)، تُنسخ نسخًا شاملًا عند الحدود.',
    '`Arc<Class>` factories, params and returns: shared ownership: several JS handles co-own one instance, the last `delete()` frees it (shared classes use `&self` methods and Arc factories).':
        '`Arc<Class>` في دوال المصنع (factories) والمُعامِلات والإرجاع: ملكية مشتركة: إذ تتشارك عدة مقابض (handles) في JS ملكية مثيل واحد، ويحرّره آخر استدعاء `delete()` (تستخدم الفئات المشتركة دوال `&self` ودوال مصنع Arc).',
    '`impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>` parameter: a JS function; the Rust side calls it back during the call (arguments and result: numbers, booleans, strings).':
        'مُعامِل `impl Fn(..) -> R` / `Box<dyn Fn(..) -> R>`: دالة JS؛ يستدعيها جانب Rust أثناء الاستدعاء (الوسائط والنتيجة: أعداد وقيم منطقية وسلاسل نصية).',
    '`embind_rs::JsValue` / `JsFunction` params and returns: live JS values by identity (no copy) and callbacks into JS; a JS throw surfaces as `Err` (import them from `embind_rs`, the one engine import in user code).':
        'مُعامِلات `embind_rs::JsValue` / `JsFunction` وإرجاعها: قيم JS حية بهويتها (دون نسخ)، ودوال رد نداء (callbacks) إلى JS؛ ويظهر الخطأ الذي يرميه JS كقيمة `Err` (ويُستوردان من `embind_rs`، وهو الاستيراد الوحيد من المحرك في كود المستخدم).',
    "`#[cfg]` attributes are read against the crate's enabled features: an item behind a feature you enabled is bound, one behind a disabled feature is not, and one that only some targets compile (`target_arch`, `target_os` and the like) is left out on every target, so one bridge builds everywhere. An enum whose implicit discriminants would shift with such a variant is left out as a whole.":
        'تُقرأ سمات `#[cfg]` وفقًا للميزات المفعّلة في حزمة crate: فالعنصر المشروط بميزة مفعّلة يُتاح، والمشروط بميزة معطّلة لا يُتاح، والعنصر الذي لا تحوّله برمجيًا إلا بعض الأهداف (`target_arch` و `target_os` وما شابههما) يُستبعد على كل هدف، ليُبنى جسر واحد في كل مكان. والتعداد الذي ستتغير قيم تمييزه الضمنية (discriminants) مع متغيّر (variant) كهذا يُستبعد كاملًا.',
    "A struct generic over a single `std::io::Write` or `std::io::Read` parameter becomes a stream class over bytes held in memory. Its constructor takes the arguments of `new` other than the stream. A writer's `write(bytes)` and `flush()` return the output that call produced, which can be empty while the encoder buffers; a method that consumes the writer and hands the `W` back, such as `finish()`, returns the rest and ends the stream. A reader is built from the whole input as a `Uint8Array` and offers `read(max)`, which returns fewer than `max` bytes only at the end, and `readAll()`. The type's other `&self` and `&mut self` methods stay callable, and a call on an ended stream throws `<Name> is finished`:":
        'البنية العامة على مُعامِل واحد من نوع `std::io::Write` أو `std::io::Read` تصبح فئة دفق على بايتات محفوظة في الذاكرة. وتأخذ دالتها الإنشائية وسائط `new` عدا الدفق. وفي الكاتب (writer)، تعيد `write(bytes)` و `flush()` الناتج الذي أنتجه ذلك الاستدعاء، والذي قد يكون فارغًا ما دام المرمِّز يخزّن البيانات مؤقتًا؛ أما الدالة العضو التي تستهلك الكاتب وتعيد `W`، مثل `finish()`، فتعيد الباقي وتنهي الدفق. ويُبنى القارئ (reader) من المدخلات كاملةً كقيمة `Uint8Array`، ويوفّر `read(max)`، التي لا تعيد أقل من `max` بايت إلا عند النهاية، و `readAll()`. وتبقى دوال `&self` و `&mut self` الأخرى للنوع قابلة للاستدعاء، والاستدعاء على دفق منتهٍ يرمي `<Name> is finished`:',
    "The in-memory input also satisfies a reader's `BufRead` and `Seek` bounds. A writer bound beyond `Write`, `Send`, `Sync` and `'static` (a writer that must also `Seek`, for one) has no in-memory stand-in, so that type is left out.":
        "وتفي المدخلات المحفوظة في الذاكرة أيضًا بقيود (bounds) `BufRead` و `Seek` على القارئ. أما الكاتب المقيَّد بما يتجاوز `Write` و `Send` و `Sync` و `'static` (ككاتب يجب أن يدعم `Seek` أيضًا) فليس له بديل في الذاكرة، لذا يُستبعد ذلك النوع.",
    "On a native runtime a `&[u8]` or `&[f64]` parameter is the caller's own buffer for the length of the call: a callback the call makes must not write to, transfer or shrink that buffer.":
        'في بيئة التشغيل الأصلية، يكون مُعامِل `&[u8]` أو `&[f64]` هو المخزن المؤقت الخاص بالمستدعي نفسه طوال الاستدعاء: لذا يجب ألا تكتب دالة رد النداء التي يجريها الاستدعاء في ذلك المخزن المؤقت، أو تنقله، أو تقلّص حجمه.',
    '`JsValue`/`JsFunction` need a synchronous runtime: native JSI, or wasm `st` on the main thread. Behind a worker (`useWorker: true`, the browser default), functions cannot cross the boundary and identity does not survive structured cloning, so use `serde_json::Value` there.':
        'يحتاج `JsValue`/`JsFunction` إلى بيئة تشغيل متزامنة: JSI الأصلية، أو wasm من نوع `st` على سلسلة التنفيذ الرئيسية. وخلف العامل (worker)، أي مع `useWorker: true`، وهو الافتراضي في المتصفح، لا تستطيع الدوال عبور الحدود، ولا تبقى الهوية بعد الاستنساخ المنظَّم (structured cloning)، لذا يُستخدم `serde_json::Value` هناك.',
    'The full grammar, wire contract and builder API live in `extensions/rust/crate/README.md`.':
        'توجد القواعد الكاملة، وعقد النقل (wire contract)، وواجهة API الخاصة بالباني في `extensions/rust/crate/README.md`.',
    'A Rust panic inside a binding reaches JavaScript as an `Error` with the panic message. On wasm the instance is unusable afterwards: report the error and start a fresh module. Treat the error as a crash report, not a recoverable failure, as state is whatever the panic left behind.':
        'يصل الذعر (panic) في Rust داخل طبقة ربط إلى JavaScript كخطأ `Error` يحمل رسالة الذعر. وعلى wasm يصبح المثيل غير قابل للاستخدام بعده: لذا يُبلَّغ عن الخطأ وتُبدأ وحدة جديدة. ويُعامَل الخطأ كتقرير عطل، لا كفشل يمكن التعافي منه، لأن الحالة هي ما تركه الذعر خلفه.',
    "A wasm build that links Rust gets a 1 MiB stack, the size rustc's own wasm targets reserve; emscripten's default of 64 KiB is too small for crates that move large structs by value, and a wasm stack overflow overwrites memory instead of trapping. Debug builds also add `-sSTACK_OVERFLOW_CHECK=1`, so an overflow reports itself. A size in the config wins:":
        'يحصل بناء wasm الذي يربط Rust على مكدّس بحجم 1\u00a0MiB، وهو الحجم الذي تحجزه أهداف wasm في rustc نفسه؛ فالقيمة الافتراضية في emscripten، 64\u00a0KiB، صغيرة جدًا على حزم crate التي تنقل بنى كبيرة بالقيمة، وفيضان المكدّس في wasm يكتب فوق الذاكرة بدلًا من أن يتوقف باعتراض (trap). وتضيف أبنية debug أيضًا `-sSTACK_OVERFLOW_CHECK=1`، ليبلّغ الفيضان عن نفسه. والحجم المحدد في الإعدادات هو الذي يُعتمد:',
};
