// The tutorial's "The cost of a call" lesson (tooling/learn/src/tutorial.js) in Chinese (China), keyed by its English.
export default {
    Runtime: '运行时',
    'The cost of a call': '调用的开销',
    '{description} Lesson {number} of the crossbind tutorial.': '{description}crossbind 教程第 {number} 课。',
    'What a call into native code costs, measured, and why one call beats many.': '调用原生代码的开销（附实测数据），以及为什么一次调用胜过多次调用。',
    'A call into native code costs more than a call inside it. Cross once with the whole job, not once for every item.':
        '调用原生代码的开销，比在原生代码内部调用要大。带着整个任务跨越一次边界，而不是每个元素都跨越一次。',
    'Both halves of `main.js` add the numbers from 1 to 50,000. The first calls `add` for each number; the second hands the loop to C++ with one call to `sumTo`. The work is the same, and the gap between the two timings is the cost of 50,000 crossings.':
        '`main.js` 的前后两半都把 1 到 50,000 的数字相加。前一半对每个数字调用一次 `add`；后一半通过一次 `sumTo` 调用把循环交给 C++。工作量相同，两次计时之间的差距就是 50,000 次跨越边界的开销。',
    'In a Web Worker each crossing is also a message to another thread, so the gap grows many times over. And native code is not faster by nature: for a small job the crossing can cost more than it saves, so measure, as this sample does.':
        '在 Web Worker 中，每次跨越边界还意味着向另一个线程发送一条消息，因此差距会成倍扩大。而且原生代码并非天生更快：对于小任务，跨越边界的开销可能超过它节省的时间，所以要像这个示例一样进行测量。',
    'Try it': '试一试',
    'Halve and double `count`, and watch how each timing follows.': '把 `count` 减半、再加倍，观察两次计时如何随之变化。',
    'Your project': '你的项目',
    '`{create}` starts a project of your own. From there:': '`{create}` 会创建一个你自己的项目。接下来：',
    '[Quick start](/guide/quick-start/): crossbind in a new or an existing project.':
        '[快速开始](/guide/quick-start/)：在新项目或现有项目中使用 crossbind。',
    '[C++ bindings](/guide/cpp/): every type, pointers and buffers, constants and memory.':
        '[C++ 绑定](/guide/cpp/)：所有类型、指针和缓冲区、常量和内存。',
    '[Rust](/guide/rust/) and [crates.io](/guide/crates-io/): Rust files and crates.':
        '[Rust](/guide/rust/) 和 [crates.io](/guide/crates-io/)：Rust 文件和 crate。',
    '[Libraries](/extensions/#libraries): ready-made C and C++ libraries, from SQLite to GDAL.':
        '[库](/extensions/#libraries)：现成的 C 和 C++ 库，从 SQLite 到 GDAL。',
    '[Apps](/guide/apps/): the same page and native code as a desktop and phone app.':
        '[应用](/guide/apps/)：把同样的页面和原生代码做成桌面应用和手机应用。',
    '[Runtime API](/reference/js/init-native/), [Configuration](/reference/config/crossbind-config/) and [CLI](/reference/cli/): `initNative()`, `crossbind.config.js` and the command line.':
        '[Runtime API](/reference/js/init-native/)、[配置](/reference/config/crossbind-config/)和 [CLI](/reference/cli/)：`initNative()`、`crossbind.config.js` 和命令行。',
    '[Playground](/playground/): every sample, free to change, with more packages.':
        '[演练场](/playground/)：所有示例都可以随意修改，还有更多的包。',
    'Tutorial: {title}': '教程：{title}',
};
