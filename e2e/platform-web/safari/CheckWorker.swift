import Foundation
import JavaScriptCore

// Exercise each .appex's worker twice in macOS JavaScriptCore. Safari's
// extension message port and getURL are modeled locally, with no network.
let resources = URL(fileURLWithPath: CommandLine.arguments[1])
let worker = try String(contentsOf: resources.appendingPathComponent(CommandLine.arguments[2]), encoding: .utf8)
let module = CommandLine.arguments[3]
let bytes = try Data(contentsOf: resources.appendingPathComponent(module))
let payload = bytes.map { String($0) }.joined(separator: ",")

for _ in 0..<2 {
    let context = JSContext()!
    context.exceptionHandler = { _, error in fatalError(error?.toString() ?? "JavaScript error") }
    context.evaluateScript("""
        let receive;
        globalThis.browser = { runtime: {
            getURL: name => 'safari-web-extension://offline/' + name,
            onMessage: { addListener(listener) { receive = listener; } }
        } };
        globalThis.fetch = async url => ({
            ok: url === 'safari-web-extension://offline/\(module)',
            arrayBuffer: async () => new Uint8Array([\(payload)]).buffer
        });
        """)
    context.evaluateScript(worker)
    context.evaluateScript("""
        globalThis.result = 'waiting';
        const send = a => new Promise(reply => receive({ type: 'add', a, b: 23 }, {}, reply));
        Promise.all([send(19), send(-1)]).then(([sum, invalid]) => {
            globalThis.result = sum.value === 42 && invalid.error?.includes('integers') ? 'ok' : JSON.stringify([sum, invalid]);
        });
        """)
    let until = Date().addingTimeInterval(5)
    while context.objectForKeyedSubscript("result")?.toString() == "waiting", Date() < until {
        RunLoop.current.run(until: Date().addingTimeInterval(0.01))
    }
    let result = context.objectForKeyedSubscript("result")?.toString()
    precondition(result == "ok", result ?? "Missing worker result")
}
print("PASS macOS JavaScriptCore, two isolated worker contexts")
