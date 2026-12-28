import SwiftUI
import WebKit

@main
struct VisionProbe: App {
    var body: some Scene {
        WindowGroup { ProbePage() }
    }
}

private final class ProbeChannel: NSObject, WKScriptMessageHandlerWithReply {
    let page = Bundle.main.url(forResource: "index", withExtension: "html", subdirectory: "web")!

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage,
                               replyHandler: @escaping (Any?, String?) -> Void) {
        guard message.frameInfo.isMainFrame, message.frameInfo.request.url == page else {
            return replyHandler(nil, "Only the bundled page can call this function.")
        }
        #if targetEnvironment(simulator)
        if message.name == "verification", let report = message.body as? [String: Any] {
            SimulatorReport.write(report)
            return replyHandler(true, nil)
        }
        #endif
        guard let number = message.body as? NSNumber, CFGetTypeID(number) != CFBooleanGetTypeID(),
              let value = Int32(exactly: number.doubleValue) else {
            return replyHandler(nil, "Expected a signed 32-bit integer.")
        }
        replyHandler(["cpp": crossbind_probe(value), "rust": crossbind_rust_probe(value)], nil)
    }
}

private struct ProbePage: UIViewRepresentable {
    func makeUIView(context: Context) -> WKWebView {
        let channel = ProbeChannel()
        let configuration = WKWebViewConfiguration()
        configuration.websiteDataStore = .nonPersistent()
        configuration.userContentController.addScriptMessageHandler(channel, contentWorld: .page, name: "probe")
        #if targetEnvironment(simulator)
        if SimulatorReport.enabled {
            configuration.userContentController.addScriptMessageHandler(channel, contentWorld: .page, name: "verification")
        }
        #endif
        let view = WKWebView(frame: .zero, configuration: configuration)
        view.loadFileURL(channel.page, allowingReadAccessTo: channel.page.deletingLastPathComponent())
        return view
    }

    func updateUIView(_ view: WKWebView, context: Context) {}
}
