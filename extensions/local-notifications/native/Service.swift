import Foundation
import UserNotifications

@_cdecl("CBLocalNotifications")
public func CBLocalNotifications(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        let center = UNUserNotificationCenter.current()
        if method == "requestPermission" {
            return try await center.requestAuthorization(options: [.alert, .badge, .sound])
        }
        let id = try "crossbind." + options.text("id")
        if method == "cancel" {
            center.removePendingNotificationRequests(withIdentifiers: [id])
            center.removeDeliveredNotifications(withIdentifiers: [id])
            return nil
        }
        guard let at = options["at"] as? NSNumber else { throw MobileError.invalid("Missing timestamp") }
        let delay = at.doubleValue / 1000 - Date().timeIntervalSince1970
        guard delay > 0 else { throw MobileError.invalid("Notification must be scheduled in the future") }
        let permission = await center.notificationSettings().authorizationStatus
        guard permission == .authorized || permission == .provisional || permission == .ephemeral else {
            throw MobileError.invalid("Notification permission required")
        }
        let content = UNMutableNotificationContent()
        content.title = try options.text("title")
        content.body = try options.text("body")
        content.sound = .default
        let trigger = UNTimeIntervalNotificationTrigger(timeInterval: delay, repeats: false)
        try await center.add(UNNotificationRequest(identifier: id, content: content, trigger: trigger))
        return nil
    }
}
