import Foundation
import FirebaseAppCheck
import FirebaseCore

@MainActor private var appCheckInstalled = false

@_cdecl("CBFirebaseAppCheck")
public func CBFirebaseAppCheck(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "initialize" {
            if !appCheckInstalled {
                guard FirebaseApp.app() == nil else { throw MobileError.invalid("Initialize App Check before Firebase") }
                AppCheck.setAppCheckProviderFactory(AppAttestProviderFactory())
                appCheckInstalled = true
            }
            try initializeFirebase(options)
            return nil
        }
        guard appCheckInstalled else { throw MobileError.invalid("Initialize App Check first") }
        try requireFirebase()
        let force = options["forceRefresh"] as? Bool ?? false
        return try await AppCheck.appCheck().token(forcingRefresh: force).token
    }
}
