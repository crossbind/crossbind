import Foundation
import UIKit

@_cdecl("CBShare")
public func CBShare(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let presenter = try mobilePresenter()
        let text = try options.text("text")
        let sheet = UIActivityViewController(activityItems: [text], applicationActivities: nil)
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
