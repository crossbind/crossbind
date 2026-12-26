// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Russian, keyed by its English.
export default {
    Runtime: 'Среда выполнения',
    'The cost of a call': 'Цена вызова',
    '{description} Lesson {number} of the crossbind tutorial.': '{description} Урок {number} учебника crossbind.',
    'What a call into native code costs, measured, and why one call beats many.':
        'Сколько стоит вызов нативного кода, в измерениях, и почему один вызов лучше многих.',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        'Вызов нативного кода стоит больше, чем вызов внутри него. Пересекайте границу один раз со всей работой, а не по разу на каждый элемент.',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        'Обе половины `main.js` складывают числа от 1 до 50 000. Первая вызывает `add` для каждого числа; вторая передаёт цикл в C++ одним вызовом `sumTo`. Работа одна и та же, а разница между двумя замерами\u00a0— это цена 50 000 пересечений.',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        'В Web Worker каждое пересечение\u00a0— это ещё и сообщение в другой поток, поэтому разница вырастает многократно. И нативный код не быстрее по своей природе: для маленькой работы пересечение может стоить больше, чем экономит, поэтому измеряйте, как этот пример.',
    'Try it': 'Попробуйте',
    'Halve and double `count`, and watch how each timing follows.':
        'Уменьшите `count` вдвое и увеличьте вдвое и посмотрите, как меняется каждый замер.',
    'Your project': 'Ваш проект',
    '`{create}` starts a project of your own. From there:': '`{create}` создаёт ваш собственный проект. Дальше:',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[Быстрый старт](/guide/quick-start/): crossbind в новом или существующем проекте.',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++](/guide/cpp/): все типы, указатели и буферы, константы и память.',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) и [crates.io](/guide/crates-io/): файлы Rust и крейты.',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[Библиотеки](/extensions/#libraries): готовые библиотеки C и C++, от SQLite до GDAL.',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[Приложения](/guide/apps/): та же страница и нативный код как приложение для десктопа и телефона.',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/), [Конфигурация](/reference/config/crossbind-config/) и [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` и командная строка.',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[Песочница](/playground/): все примеры, которые можно свободно менять, и больше пакетов.',
    'Tutorial: {title}': 'Учебник: {title}',
};
