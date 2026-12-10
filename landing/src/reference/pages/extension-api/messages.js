export default {
    slug: 'extension-api/messages',
    title: 'Messages, cancels and bytes',
    description: 'How a call reaches native code and returns: messages, cancels and bytes.',
    lede: 'How a call from the page reaches an extension\'s native code and returns, how it is cancelled, and how bytes travel.',
    blocks: [
        {
            type: 'p',
            text: 'A function sends the page messages before its answer with `call.send()`, from any thread: the page\'s `onMessage` gets them in the order they were sent, all of them before `invoke()` resolves, so progress, a stream of values or a subscription goes to the call that asked for it alone. The page cancels a call through the `signal` it passed: `invoke()` rejects with the signal\'s reason, and the call\'s `onCancel` runs on the module\'s thread, as it does for each call of a page another replaces, as a reload does. A call answers nothing once it is cancelled.',
        },
        {
            type: 'code',
            file: 'C++',
            code: `registry.function("reader.read", [](crossbind::Call call) {
    auto isStopped = std::make_shared<std::atomic<bool>>(false);
    call.onCancel([isStopped] { *isStopped = true; });
    std::thread([call, isStopped] {
        crossbind::Value::Bytes file;
        for (int part = 1; part <= 10 && !*isStopped; part += 1) {
            // A part of the file is read into file here.
            call.send(crossbind::Value::Object{{"part", part}, {"of", 10}});
        }
        call.resolve(std::move(file));
    }).detach();
});`,
        },
        {
            type: 'p',
            text: 'Options, messages and results carry bytes beside JSON: a typed array, a `DataView` or an `ArrayBuffer` of the page\'s is a `Value::Bytes` in native code, anywhere in the options, and native code\'s bytes are a `Uint8Array` on the page. The page\'s bytes from 16 KiB up, and a result that is bytes from 4 KiB up, travel apart from the message\'s text, as the module\'s do; those in a message or in a result\'s object go in its text, in base64, so a large file is better served by a route.',
        },
    ],
};
