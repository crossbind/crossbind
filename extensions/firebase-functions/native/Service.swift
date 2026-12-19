import Foundation
import FirebaseFunctions

@_cdecl("CBFirebaseFunctions")
public func CBFirebaseFunctions(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let sdk = Functions.functions(region: options["region"] as? String ?? "us-central1")
        let function = try sdk.httpsCallable(options.text("name"))
        let result = try await function.call(options["data"] ?? [:])
        return try firebaseOutput(result.data)
    }
}
