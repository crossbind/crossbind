// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Arabic, keyed by its English.
export default {
    Runtime: 'وقت التشغيل',
    'The cost of a call': 'تكلفة الاستدعاء',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} الدرس {number} من برنامج crossbind التعليمي.',
    'What a call into native code costs, measured, and why one call beats many.':
        'ما يكلّفه استدعاء الكود الأصلي، مقيسًا، ولماذا يتفوق استدعاء واحد على استدعاءات كثيرة.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'استدعاء الكود الأصلي يكلّف أكثر من استدعاء داخله. لذا يكون العبور مرة واحدة بالعمل كله، لا مرة لكل عنصر.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'يجمع نصفا `main.js` الأعداد من 1 إلى 50,000. يستدعي الأول `add` لكل عدد؛ ويسلّم الثاني الحلقة إلى C++\u200e باستدعاء واحد للدالة `sumTo`. والعمل واحد، والفرق بين التوقيتين هو تكلفة 50,000 عبور.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'وفي Web Worker يكون كل عبور أيضًا رسالة إلى سلسلة تنفيذ أخرى، فيكبر الفرق أضعافًا كثيرة. والكود الأصلي ليس أسرع بطبيعته: ففي العمل الصغير قد يكلّف العبور أكثر مما يوفّر، لذا يلزم القياس، كما يفعل هذا المثال.',
    'Try it': 'تمرين',
    'Halve and double `count`, and watch how each timing follows.':
        'تنصيف `count` ثم مضاعفته، ومشاهدة كيف يتبعه كل توقيت.',
    'Your project': 'مشروعك',
    '`{create}` starts a project of your own. From there:': 'يبدأ `{create}` مشروعًا خاصًا بك. ومن هناك:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[البدء السريع](/guide/quick-start/): crossbind في مشروع جديد أو قائم.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[طبقات الربط في C++\u200e](/guide/cpp/): كل نوع، والمؤشرات والمخازن المؤقتة، والثوابت والذاكرة.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) و [crates.io](/guide/crates-io/): ملفات Rust وحزم crate.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[المكتبات](/extensions/#libraries): مكتبات C و C++\u200e جاهزة، من SQLite إلى GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[التطبيقات](/guide/apps/): الصفحة نفسها والكود الأصلي نفسه كتطبيق لسطح المكتب والهاتف.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/)، و [الإعدادات](/reference/config/crossbind-config/)، و [CLI](/reference/cli/): `initNative()`، و `crossbind.config.js`، وسطر الأوامر.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[حقل التجارب](/playground/): كل مثال، قابلًا للتغيير بحرية، مع حزم أكثر.',
    'Tutorial: {title}': 'البرنامج التعليمي: {title}',
};
