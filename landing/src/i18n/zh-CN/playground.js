// The playground's page (src/pages/playground.js) in Chinese (China), keyed by its English; its controls are in ui.js.
export default {
    Playground: '演练场',
    'Write C++ and Rust, add packages and import them from JavaScript: crossbind compiles the project to WebAssembly, and the module runs in your browser.':
        '编写 C++ 和 Rust，添加包，再从 JavaScript 导入：crossbind 会把项目编译成 WebAssembly，模块就在你的浏览器中运行。',
    "A project is `main.js` and the C, C++ or Rust files under `native/`, plus packages: crossbind's libraries, crates and ConanCenter packages. `main.js` imports what a header or a Rust file declares; crossbind generates the bindings, so there is nothing else to write. New to it? The [tutorial](/tutorial/) walks through the samples one step at a time.":
        '一个项目由 `main.js` 和 `native/` 下的 C、C++ 或 Rust 文件组成，外加包：crossbind 的库、crate 和 ConanCenter 包。`main.js` 导入头文件或 Rust 文件中声明的内容；绑定由 crossbind 生成，无需再写其他代码。刚接触？[教程](/tutorial/)会一步步带你过一遍这些示例。',
    'An unedited sample runs at once, from a module built with this site. Change its C++, Rust, packages or imports and Run compiles the project in a sandbox without network access: 45 seconds and 2 GB of memory at most, a few compiles a day per network, more once you sign in.':
        '未修改的示例会立即运行，使用的是随本站一起构建的模块。修改它的 C++、Rust、包或导入后，“运行”会在没有网络访问的沙盒中编译项目：最多 45 秒、2 GB 内存，每个网络每天可编译几次，登录后次数更多。',
    'Your sources are deleted after the build.': '构建完成后，你的源码会被删除。',
    '[Tutorial](/tutorial/) · [Privacy](/privacy/)': '[教程](/tutorial/) · [隐私](/privacy/)',
    '**How it works.** Every sample comes with a module built along with this site, so Run starts at once while its native files, packages and imports stay as they are. Once one of them changes, Run sends the project to the playground compiler, which builds it with `crossbind build --bind-imports` for the browser. Either way the module runs in a sandboxed frame on this page, where the imports in `main.js` resolve to it.':
        '**工作原理。**每个示例都带有一个随本站一起构建的模块，所以只要它的原生文件、包和导入保持不变，“运行”就会立即开始。一旦其中任何一项发生变化，“运行”会把项目发送给演练场编译器，由它用 `crossbind build --bind-imports` 为浏览器构建。无论哪种方式，模块都在本页的沙盒框架中运行，`main.js` 中的导入会解析到它。',
    '**Packages.** A compile has no network, so packages come from a list the compiler carries already built. **+ Add** picks them: one that `main.js` imports gets its import written at the top of `main.js`, and one your C++ includes shows the `#include` to add. The generated `crossbind.config.js` declares them as a project of your own would.':
        '**包。**编译时没有网络，所以包来自编译器预先构建好的列表。用 **+ 添加** 选择包：`main.js` 导入的包，其导入语句会写在 `main.js` 顶部；你的 C++ 包含的包，会显示需要添加的 `#include`。生成的 `crossbind.config.js` 会像你自己的项目那样声明它们。',
    '**Limits.** Each network gets a few compiles a day; signing in, with Apple, Google or GitHub, raises your own limit. An unedited sample needs no compile at all, and code that compiled before comes back from the cache without counting. A compile stops after 45 seconds and 2 GB of memory.':
        '**限制。**每个网络每天可以编译几次；使用 Apple、Google 或 GitHub 登录后，你自己的上限会提高。未修改的示例完全不需要编译，之前编译过的代码会直接从缓存返回，不计入次数。编译在 45 秒后或用满 2 GB 内存时停止。',
    "**What happens to your code.** Your sources are compiled in a sandbox without network access and deleted afterwards. The result, with the build log, is cached for up to a week under a hash of the sources, so the same code compiles once. Signing in stores your email address, your GitHub user id and name, or Apple's or Google's id for you, and how much you compile. [Privacy](/privacy/) has the details and how to delete your account.":
        '**你的代码会怎样。**你的源码在没有网络访问的沙盒中编译，之后即被删除。编译结果和构建日志以源码的哈希为键缓存最多一周，因此相同的代码只编译一次。登录会保存你的电子邮件地址、GitHub 用户 id 和用户名，或 Apple 或 Google 为你提供的 id，以及你的编译量。详情以及如何删除账号，请参见[隐私](/privacy/)。',
};
