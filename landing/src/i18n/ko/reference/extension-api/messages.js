// The reference's "Messages, cancels and bytes" page (src/reference/pages/extension-api/messages.js) in Korean, keyed by its English.
export default {
    'Messages, cancels and bytes': '메시지, 취소, 바이트',
    'How a call reaches native code and returns: messages, cancels and bytes.':
        '호출이 네이티브 코드에 닿고 돌아오는 방식: 메시지, 취소, 바이트.',
    "How a call from the page reaches an extension's native code and returns, how it is cancelled, and how bytes travel.":
        '페이지의 호출이 확장의 네이티브 코드에 닿고 돌아오는 방식, 호출이 취소되는 방식, 그리고 바이트가 전달되는 방식입니다.',
    "A function sends the page messages before its answer with `call.send()`, from any thread: the page's `onMessage` gets them in the order they were sent, all of them before `invoke()` resolves, so progress, a stream of values or a subscription goes to the call that asked for it alone. The page cancels a call through the `signal` it passed: `invoke()` rejects with the signal's reason, and the call's `onCancel` runs on the module's thread, as it does for each call of a page another replaces, as a reload does. A call answers nothing once it is cancelled.":
        '함수는 어느 스레드에서든 `call.send()`로 응답 전에 페이지에 메시지를 보냅니다. 페이지의 `onMessage`는 보낸 순서대로, `invoke()`가 이행되기 전에 모든 메시지를 받으므로, 진행 상황, 값의 스트림, 구독은 그것을 요청한 호출에만 갑니다. 페이지는 넘긴 `signal`로 호출을 취소합니다. `invoke()`는 시그널의 이유와 함께 거부되고, 호출의 `onCancel`은 모듈의 스레드에서 실행됩니다. 새로 고침처럼 다른 페이지로 대체되는 페이지의 각 호출에도 마찬가지입니다. 취소된 호출은 아무것도 응답하지 않습니다.',
    "Options, messages and results carry bytes beside JSON: a typed array, a `DataView` or an `ArrayBuffer` of the page's is a `Value::Bytes` in native code, anywhere in the options, and native code's bytes are a `Uint8Array` on the page. The page's bytes from 16 KiB up, and a result that is bytes from 4 KiB up, travel apart from the message's text, as the module's do; those in a message or in a result's object go in its text, in base64, so a large file is better served by a route.":
        '옵션, 메시지, 결과는 JSON과 함께 바이트를 전달합니다. 페이지의 형식화 배열, `DataView`, `ArrayBuffer`는 옵션의 어디에 있든 네이티브 코드에서 `Value::Bytes`이고, 네이티브 코드의 바이트는 페이지에서 `Uint8Array`입니다. 16 KiB 이상인 페이지의 바이트와 4 KiB 이상의 바이트 결과는 모듈의 바이트처럼 메시지 텍스트와 따로 전달됩니다. 메시지나 결과 객체 안의 바이트는 base64로 텍스트에 들어가므로, 큰 파일은 라우트로 제공하는 편이 낫습니다.',
};
