import UIKit
import UserNotifications
import FirebaseMessaging

@_cdecl("CBFirebaseMessaging")
public func CBFirebaseMessaging(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        let sdk = Messaging.messaging()
        switch method {
        case "requestPermission":
            let allowed = try await UNUserNotificationCenter.current().requestAuthorization(options: [.alert, .badge, .sound])
            if allowed { UIApplication.shared.registerForRemoteNotifications() }
            return allowed
        case "getToken": return try await sdk.token()
        case "subscribe": try await sdk.subscribe(toTopic: options.text("topic"))
        default: try await sdk.unsubscribe(fromTopic: options.text("topic"))
        }
        return nil
    }
}

// All observer changes and deliveries run on the main thread. Keep the notification
// center delegate installed by the app host, including for cold-start taps.
private final class PushEvents: NSObject, MessagingDelegate {
    static let shared = PushEvents()
    private var listeners: [String: [UUID: MobileReply]] = [:]
    private var pending: [String: [Any]] = [:]

    func listen(_ event: String, send: @escaping MobileReply, onCancel: @escaping MobileOnCancel) throws {
        let id = UUID()
        if event == "onTokenRefresh" {
            try requireFirebase()
            Messaging.messaging().delegate = self
        }
        listeners[event, default: [:]][id] = send
        onCancel { [weak self] in
            self?.listeners[event]?.removeValue(forKey: id)
            if event == "onTokenRefresh", self?.listeners[event]?.isEmpty == true,
               Messaging.messaging().delegate === self {
                Messaging.messaging().delegate = nil
            }
        }
        pending.removeValue(forKey: event)?.forEach { send($0, nil) }
    }

    func publish(_ event: String, _ item: Any) {
        if let targets = listeners[event], !targets.isEmpty {
            targets.values.forEach { $0(item, nil) }
        } else {
            var queue = event == "onTokenRefresh" ? [] : pending[event] ?? []
            if queue.count >= 32 { queue.removeFirst() }
            queue.append(item)
            pending[event] = queue
        }
    }

    func messaging(_ messaging: Messaging, didReceiveRegistrationToken token: String?) {
        guard let token else { return }
        DispatchQueue.main.async { self.publish("onTokenRefresh", token) }
    }
}

@_cdecl("CBFirebaseNotice")
public func CBFirebaseNotice(_ event: NSString, _ message: NSDictionary) {
    PushEvents.shared.publish(event as String, message)
}

@_cdecl("CBFirebaseMessagingWatch")
public func CBFirebaseMessagingWatch(_ method: NSString, _ options: NSDictionary, _ send: @escaping MobileReply, _ onCancel: @escaping MobileOnCancel) {
    do { try PushEvents.shared.listen(method as String, send: send, onCancel: onCancel) }
    catch { send(nil, error.localizedDescription) }
}
