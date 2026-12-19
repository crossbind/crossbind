import Foundation
import FirebaseRemoteConfig

@_cdecl("CBFirebaseRemoteConfig")
public func CBFirebaseRemoteConfig(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let config = RemoteConfig.remoteConfig()
        if method == "fetchAndActivate" { return try await config.fetchAndActivate() == .successFetchedFromRemote }
        let value = try config.configValue(forKey: options.text("key"))
        switch method {
        case "getNumber": return value.numberValue.doubleValue
        case "getBoolean": return value.boolValue
        default: return value.stringValue
        }
    }
}
