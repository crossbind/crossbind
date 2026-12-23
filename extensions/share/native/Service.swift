import Foundation
import UIKit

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
        presenter.present(sheet, animated: true)
        return nil
    }
}
