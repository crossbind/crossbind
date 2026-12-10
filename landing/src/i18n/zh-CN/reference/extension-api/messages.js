// The reference's "Messages, cancels and bytes" page (src/reference/pages/extension-api/messages.js) in Chinese (China), keyed by its English.
export default {
    'Messages, cancels and bytes': '消息、取消与字节',
    'How a call reaches native code and returns: messages, cancels and bytes.': '调用如何到达原生代码并返回：消息、取消与字节。',
    "How a call from the page reaches an extension's native code and returns, how it is cancelled, and how bytes travel.":
        '来自页面的调用如何到达扩展的原生代码并返回、如何被取消，以及字节如何传输。',
    "A function sends the page messages before its answer with `call.send()`, from any thread: the page's `onMessage` gets them in the order they were sent, all of them before `invoke()` resolves, so progress, a stream of values or a subscription goes to the call that asked for it alone. The page cancels a call through the `signal` it passed: `invoke()` rejects with the signal's reason, and the call's `onCancel` runs on the module's thread, as it does for each call of a page another replaces, as a reload does. A call answers nothing once it is cancelled.":
        '函数可以在应答之前，从任何线程用 `call.send()` 向页面发送消息：页面的 `onMessage` 会按发送顺序收到它们，并且全部在 `invoke()` 完成之前收到，因此进度、值的流或订阅只会发给请求它的那个调用。页面通过它传入的 `signal` 取消调用：`invoke()` 会以该信号的原因拒绝，调用的 `onCancel` 会在模块的线程上运行；当页面被另一个页面取代（例如重新加载）时，该页面的每个调用也会这样处理。调用被取消后不再应答任何内容。',
    "Options, messages and results carry bytes beside JSON: a typed array, a `DataView` or an `ArrayBuffer` of the page's is a `Value::Bytes` in native code, anywhere in the options, and native code's bytes are a `Uint8Array` on the page. The page's bytes from 16 KiB up, and a result that is bytes from 4 KiB up, travel apart from the message's text, as the module's do; those in a message or in a result's object go in its text, in base64, so a large file is better served by a route.":
        '选项、消息和结果除了 JSON 之外还可以携带字节：页面的类型化数组、`DataView` 或 `ArrayBuffer` 无论位于选项中的什么位置，在原生代码中都是 `Value::Bytes`，原生代码的字节在页面上则是 `Uint8Array`。页面 16 KiB 及以上的字节，以及 4 KiB 及以上的字节结果，会与消息的文本分开传输，模块的字节也是如此；消息中或结果对象中的字节则以 base64 放在文本中，因此大文件最好通过路由提供。',
};
