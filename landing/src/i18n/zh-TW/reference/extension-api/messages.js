// The reference's "Messages, cancels and bytes" page (src/reference/pages/extension-api/messages.js) in Chinese (Taiwan), keyed by its English.
export default {
    'Messages, cancels and bytes': '訊息、取消與位元組',
    'How a call reaches native code and returns: messages, cancels and bytes.': '呼叫如何到達原生程式碼並返回：訊息、取消與位元組。',
    "How a call from the page reaches an extension's native code and returns, how it is cancelled, and how bytes travel.":
        '來自頁面的呼叫如何到達擴充功能的原生程式碼並返回、如何被取消，以及位元組如何傳輸。',
    "A function sends the page messages before its answer with `call.send()`, from any thread: the page's `onMessage` gets them in the order they were sent, all of them before `invoke()` resolves, so progress, a stream of values or a subscription goes to the call that asked for it alone. The page cancels a call through the `signal` it passed: `invoke()` rejects with the signal's reason, and the call's `onCancel` runs on the module's thread, as it does for each call of a page another replaces, as a reload does. A call answers nothing once it is cancelled.":
        '函式可以在回應之前，從任何執行緒以 `call.send()` 向頁面傳送訊息：頁面的 `onMessage` 會依傳送順序收到它們，並且全部在 `invoke()` 完成之前收到，因此進度、值的串流或訂閱只會送給要求它的那個呼叫。頁面透過它傳入的 `signal` 取消呼叫：`invoke()` 會以該訊號的原因拒絕，呼叫的 `onCancel` 會在模組的執行緒上執行；當頁面被另一個頁面取代時（例如重新載入），該頁面的每個呼叫也會如此。呼叫被取消後就不再回應任何內容。',
    "Options, messages and results carry bytes beside JSON: a typed array, a `DataView` or an `ArrayBuffer` of the page's is a `Value::Bytes` in native code, anywhere in the options, and native code's bytes are a `Uint8Array` on the page. The page's bytes from 16 KiB up, and a result that is bytes from 4 KiB up, travel apart from the message's text, as the module's do; those in a message or in a result's object go in its text, in base64, so a large file is better served by a route.":
        '選項、訊息和結果除了 JSON 之外還能攜帶位元組：頁面的型別陣列、`DataView` 或 `ArrayBuffer` 無論位於選項中的什麼位置，在原生程式碼中都是 `Value::Bytes`，原生程式碼的位元組在頁面上則是 `Uint8Array`。頁面 16 KiB 以上的位元組，以及 4 KiB 以上的位元組結果，會與訊息的文字分開傳輸，模組的位元組也是如此；訊息中或結果物件中的位元組則以 base64 放在文字中，因此大型檔案最好透過路由提供。',
};
