import Foundation
import UIKit

// iOS holds a sheet back while it loads, for 3 seconds at most, and then slides it in.
private let secondsToOpen = 5.0

@_cdecl("CBShare")
public func CBShare(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let presenter = try mobilePresenter()
        var items: [Any] = try (options["files"] as? [String] ?? []).map { path in
            var isFolder: ObjCBool = false
            guard FileManager.default.fileExists(atPath: path, isDirectory: &isFolder), !isFolder.boolValue else {
                throw MobileError.invalid("share: no file at " + path)
            }
            return URL(fileURLWithPath: path)
        }
        if let text = options["text"] as? String { items.append(text) }
        let sheet = UIActivityViewController(activityItems: items, applicationActivities: nil)
        sheet.title = options["title"] as? String
        if let popover = sheet.popoverPresentationController {
            popover.sourceView = presenter.view
            let bounds = presenter.view.bounds
            popover.sourceRect = CGRect(x: bounds.midX, y: bounds.midY, width: 1, height: 1)
            popover.permittedArrowDirections = []
        }
        return try await withCheckedThrowingContinuation { continuation in
            var waiting: CheckedContinuation<Any?, Error>? = continuation
            sheet.completionWithItemsHandler = { _, _, _, _ in
                waiting?.resume(returning: nil)
                waiting = nil
            }
            var hasOpened = false
            presenter.present(sheet, animated: true) { hasOpened = true }
            // iOS says nothing of a sheet it leaves out, as while another one opens or closes.
            DispatchQueue.main.asyncAfter(deadline: .now() + secondsToOpen) {
                guard !hasOpened else { return }
                waiting?.resume(throwing: MobileError.invalid("share: the sheet did not open, as another one was opening or closing"))
                waiting = nil
            }
        }
    }
}
