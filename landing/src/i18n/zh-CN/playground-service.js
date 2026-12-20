// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Chinese (China), keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': '请发送 JSON。',
    'The body is not JSON.': '请求体不是 JSON。',
    'The compiler is restarting; try again in a moment.': '编译器正在重启，请稍后再试。',
    'The compiler is busy; try again in a moment.': '编译器正忙，请稍后再试。',
    'The compiler failed; try again later.': '编译器出错，请稍后再试。',
    'The playground has run out of compiles for today; it opens again tomorrow.': '演练场今天的编译次数已用完，明天会重新开放。',
    'The playground is paused; the examples on this page still run.': '演练场已暂停，本页的示例仍可运行。',
    'Compiles are accepted from the playground page only.': '只接受来自演练场页面的编译请求。',
    'This account was deleted; sign in again to make a new one.': '此账号已被删除，请重新登录以创建新账号。',
    'This account or network may not compile here.': '此账号或网络不能在这里编译。',
    'This account was signed out everywhere; sign in again.': '此账号已在所有设备上退出登录，请重新登录。',
    'The browser check did not pass; reload the page and try again.': '浏览器检查未通过，请刷新页面后重试。',
    'Sign out from the playground page.': '请在演练场页面退出登录。',
    'crossbind cloud answers over https alone.': 'crossbind cloud 只通过 https 响应。',
    'Too many requests from this network; try again in a minute.': '来自此网络的请求过多，请一分钟后再试。',
    'Not found.': '未找到。',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        '请发送 {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}。',
    'Each file must be text.': '每个文件都必须是文本。',
    'Send "packages" as a list of package ids.': '请将 "packages" 作为包 id 的列表发送。',
    'Send {"files": {...}, "packages": [...]} and nothing else.': '只发送 {"files": {...}, "packages": [...]}，不要包含其他内容。',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        '没有可绑定的内容：请在 native/ 下添加头文件或 Rust 文件，或者添加一个 main.js 导入的包。',
};
