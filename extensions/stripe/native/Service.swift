import UIKit
import StripePaymentSheet

@_cdecl("CBStripe")
public func CBStripe(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            let key = try options.text("publishableKey")
            guard key.hasPrefix("pk_test_") || key.hasPrefix("pk_live_") else { throw MobileError.invalid("Expected publishable key") }
            StripeAPI.defaultPublishableKey = key
            return nil
        }
        var config = PaymentSheet.Configuration()
        config.merchantDisplayName = try options.text("merchantName")
        let sheet = try PaymentSheet(paymentIntentClientSecret: options.text("clientSecret"), configuration: config)
        let view = try mobilePresenter()
        return try await withCheckedThrowingContinuation { (continuation: CheckedContinuation<String, Error>) in
            sheet.present(from: view) { result in
                switch result {
                case .completed: continuation.resume(returning: "completed")
                case .canceled: continuation.resume(returning: "canceled")
                case .failed(let error): continuation.resume(throwing: error)
                }
            }
        }
    }
}
