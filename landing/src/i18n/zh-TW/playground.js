// The playground's page (src/pages/playground.js) in Chinese (Taiwan), keyed by its English; its controls are in ui.js.
export default {
    Playground: 'Playground',
    'Write C++ and Rust, add packages and import them from JavaScript: crossbind compiles the project to WebAssembly, and the module runs in your browser.':
        '撰寫 C++ 和 Rust、加入套件，再從 JavaScript 匯入：crossbind 會把專案編譯成 WebAssembly，模組就在你的瀏覽器中執行。',
    "A project is `main.js` and the C, C++ or Rust files under `native/`, plus packages: crossbind's libraries, crates and ConanCenter packages. `main.js` imports what a header or a Rust file declares; crossbind generates the bindings, so there is nothing else to write. New to it? The [tutorial](/tutorial/) walks through the samples one step at a time.":
        '一個專案由 `main.js` 和 `native/` 下的 C、C++ 或 Rust 檔案組成，再加上套件：crossbind 的函式庫、crate 和 ConanCenter 套件。`main.js` 會匯入標頭檔或 Rust 檔案宣告的內容；綁定由 crossbind 產生，不需要再寫其他程式碼。第一次使用？[教學](/tutorial/)會一步一步帶你走過這些範例。',
    'An unedited sample runs at once, from a module built with this site. Change its C++, Rust, packages or imports and Run compiles the project in a sandbox without network access: 45 seconds and 2 GB of memory at most, a few compiles a day per network, more once you sign in.':
        '未經修改的範例會立即執行，使用的是和本網站一起建置的模組。修改它的 C++、Rust、套件或匯入後，「執行」會在沒有網路存取的沙箱中編譯專案：最多 45 秒和 2 GB 記憶體，每個網路每天可以編譯幾次，登入後次數更多。',
    'Your sources are deleted after the build.': '建置完成後，你的原始碼會被刪除。',
    '[Tutorial](/tutorial/) · [Privacy](/privacy/)': '[教學](/tutorial/) · [隱私權](/privacy/)',
    '**How it works.** Every sample comes with a module built along with this site, so Run starts at once while its native files, packages and imports stay as they are. Once one of them changes, Run sends the project to the playground compiler, which builds it with `crossbind build --bind-imports` for the browser. Either way the module runs in a sandboxed frame on this page, where the imports in `main.js` resolve to it.':
        '**運作原理。**每個範例都附有一個和本網站一起建置的模組，所以只要它的原生檔案、套件和匯入保持不變，「執行」就會立即開始。一旦其中任何一項有變更，「執行」就會把專案傳送給 Playground 編譯器，由它用 `crossbind build --bind-imports` 為瀏覽器建置。無論哪一種方式，模組都會在本頁的沙箱框架中執行，`main.js` 中的匯入會解析到它。',
    '**Packages.** A compile has no network, so packages come from a list the compiler carries already built. **+ Add** picks them: one that `main.js` imports gets its import written at the top of `main.js`, and one your C++ includes shows the `#include` to add. The generated `crossbind.config.js` declares them as a project of your own would.':
        '**套件。**編譯時沒有網路，所以套件來自編譯器預先建置好的清單。用 **+ 加入** 選擇套件：`main.js` 匯入的套件，它的匯入陳述式會寫在 `main.js` 的最上方；你的 C++ include 的套件，則會顯示要加入的 `#include`。產生的 `crossbind.config.js` 會像你自己的專案那樣宣告它們。',
    '**Limits.** Each network gets a few compiles a day; signing in, with Apple, Google or GitHub, raises your own limit. An unedited sample needs no compile at all, and code that compiled before comes back from the cache without counting. A compile stops after 45 seconds and 2 GB of memory.':
        '**限制。**每個網路每天可以編譯幾次；用 Apple、Google 或 GitHub 登入後，你自己的上限會提高。未經修改的範例完全不需要編譯，之前編譯過的程式碼會直接從快取傳回，不會計入次數。編譯會在 45 秒後或用滿 2 GB 記憶體時停止。',
    "**What happens to your code.** Your sources are compiled in a sandbox without network access and deleted afterwards. The result, with the build log, is cached for up to a week under a hash of the sources, so the same code compiles once. Signing in stores your email address, your GitHub user id and name, or Apple's or Google's id for you, and how much you compile. [Privacy](/privacy/) has the details and how to delete your account.":
        '**你的程式碼會怎麼處理。**你的原始碼會在沒有網路存取的沙箱中編譯，之後就會刪除。編譯結果和建置日誌會以原始碼的雜湊值為鍵快取最多一週，所以相同的程式碼只會編譯一次。登入會保存你的電子郵件地址、GitHub 使用者 id 和名稱，或 Apple 或 Google 為你提供的 id，以及你的編譯量。詳情以及如何刪除帳號，請參閱[隱私權](/privacy/)。',
};
