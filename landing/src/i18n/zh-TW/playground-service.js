// What the playground service answers with (tooling/cloud-contracts/playground.js) and what its compiler says of a project it
// will not take (tooling/playground/compiler/validate.js), in Chinese (Taiwan), keyed by the English they send. A message that names
// a number stays English.
export default {
    'Send JSON.': '請傳送 JSON。',
    'The body is not JSON.': '請求本文不是 JSON。',
    'The compiler is restarting; try again in a moment.': '編譯器正在重新啟動，請稍後再試。',
    'The compiler is busy; try again in a moment.': '編譯器忙碌中，請稍後再試。',
    'The compiler failed; try again later.': '編譯器發生錯誤，請稍後再試。',
    'The playground has run out of compiles for today; it opens again tomorrow.': 'Playground 今天的編譯次數已經用完，明天會再開放。',
    'The playground is paused; the examples on this page still run.': 'Playground 目前已暫停，本頁的範例仍可執行。',
    'Compiles are accepted from the playground page only.': '只接受來自 Playground 頁面的編譯請求。',
    'This account was deleted; sign in again to make a new one.': '這個帳號已被刪除，請重新登入以建立新帳號。',
    'This account or network may not compile here.': '這個帳號或網路不能在這裡編譯。',
    'This account was signed out everywhere; sign in again.': '這個帳號已在所有裝置上登出，請重新登入。',
    'The browser check did not pass; reload the page and try again.': '瀏覽器檢查未通過，請重新整理頁面後再試一次。',
    'Sign out from the playground page.': '請在 Playground 頁面登出。',
    'crossbind cloud answers over https alone.': 'crossbind cloud 只透過 https 回應。',
    'Too many requests from this network; try again in a minute.': '來自這個網路的請求過多，請一分鐘後再試。',
    'Not found.': '找不到。',
    'Send {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}.':
        '請傳送 {"files": {"main.js": "...", "native/<name>.h": "..."}, "packages": ["..."]}。',
    'Each file must be text.': '每個檔案都必須是文字。',
    'Send "packages" as a list of package ids.': '請把 "packages" 以套件 id 清單的形式傳送。',
    'Send {"files": {...}, "packages": [...]} and nothing else.': '只傳送 {"files": {...}, "packages": [...]}，不要包含其他內容。',
    'Nothing to bind: add a header or a Rust file under native/, or a package main.js imports.':
        '沒有可綁定的內容：請在 native/ 下加入標頭檔或 Rust 檔案，或加入一個 main.js 會匯入的套件。',
};
