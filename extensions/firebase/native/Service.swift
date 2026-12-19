import Foundation
import FirebaseCore

@_cdecl("CBFirebase")
public func CBFirebase(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        if method == "isInitialized" { return FirebaseApp.app() != nil }
        try initializeFirebase(options)
        return nil
    }
}

func initializeFirebase(_ options: NSDictionary) throws {
    let id = try options.text("appId")
    if let app = FirebaseApp.app() {
        guard app.options.googleAppID == id else { throw MobileError.invalid("Firebase already initialized with a different app") }
        return
    }
    let config = try FirebaseOptions(googleAppID: id, gcmSenderID: options.text("senderId"))
    config.apiKey = try options.text("apiKey")
    config.projectID = try options.text("projectId")
    FirebaseApp.configure(options: config)
}

func requireFirebase() throws {
    guard FirebaseApp.app() != nil else { throw MobileError.invalid("Initialize Firebase first") }
}

func firebaseOutput(_ value: Any?) throws -> Any? {
    guard let value else { return nil }
    guard JSONSerialization.isValidJSONObject([value]) else {
        throw MobileError.invalid("Only JSON-compatible Firebase values are supported")
    }
    return value
}
