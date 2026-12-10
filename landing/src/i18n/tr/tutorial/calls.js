// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Turkish, keyed by its English.
export default {
    Runtime: 'Çalışma zamanı',
    'The cost of a call': 'Bir çağrının maliyeti',
    '{description} Lesson {number} of the crossbind tutorial.':
        '{description} crossbind öğreticisinin {number}. dersi.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Native koda yapılan bir çağrının ölçülmüş maliyeti ve tek bir çağrının neden birçok çağrıdan iyi olduğu.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Native koda yapılan bir çağrı, onun içindeki bir çağrıdan daha pahalıdır. Her öğe için bir kez değil, işin tamamıyla bir kez geçin.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        "`main.js` dosyasının iki yarısı da 1'den 50.000'e kadar sayıları toplar. İlki her sayı için `add` çağırır; ikincisi döngüyü tek bir `sumTo` çağrısıyla C++'a bırakır. İş aynıdır; iki süre arasındaki fark 50.000 geçişin maliyetidir.",
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        "Bir Web Worker'da her geçiş aynı zamanda başka bir iş parçacığına giden bir mesajdır; bu yüzden fark kat kat büyür. Native kod da doğası gereği daha hızlı değildir: küçük bir iş için geçiş, kazandırdığından fazlasına mal olabilir; bu yüzden bu örneğin yaptığı gibi ölçün.",
    'Try it': 'Deneyin',
    'Halve and double `count`, and watch how each timing follows.':
        '`count` değerini yarıya indirip iki katına çıkarın ve her sürenin nasıl değiştiğini izleyin.',
    'Your project': 'Kendi projeniz',
    '`{create}` starts a project of your own. From there:': '`{create}` kendi projenizi başlatır. Buradan sonra:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Hızlı başlangıç](/guide/quick-start/): yeni ya da var olan bir projede crossbind.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        "[C++ binding'leri](/guide/cpp/): her tip, işaretçiler ve bellek blokları, sabitler ve bellek yönetimi.",
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        "[Rust](/guide/rust/) ve [crates.io](/guide/crates-io/): Rust dosyaları ve crate'ler.",
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        "[Kütüphaneler](/extensions/#libraries): SQLite'tan GDAL'a hazır C ve C++ kütüphaneleri.",
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Uygulamalar](/guide/apps/): aynı sayfa ve native kod, masaüstü ve telefon uygulaması olarak.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Yapılandırma](/reference/config/crossbind-config/) ve [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` ve komut satırı.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Deneme alanı](/playground/): tüm örnekler, değiştirmeye açık ve daha fazla paketle.',
    'Tutorial: {title}': 'Öğretici: {title}',
};
