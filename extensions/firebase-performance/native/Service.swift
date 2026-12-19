import Foundation
import FirebasePerformance

@MainActor private var mobileTraces = [String: Trace]()

@_cdecl("CBFirebasePerformance")
public func CBFirebasePerformance(_ method: NSString, _ options: NSDictionary, _ reply: @escaping MobileReply) {
    mobileCall(reply) {
        try requireFirebase()
        if method == "setEnabled" {
            Performance.sharedInstance().isDataCollectionEnabled = options["enabled"] as? Bool == true
            return nil
        }
        let name = try options.text("name")
        if method == "startTrace" {
            guard mobileTraces[name] == nil else { throw MobileError.invalid("Trace already started") }
            guard let trace = Performance.startTrace(name: name) else { throw MobileError.invalid("Could not start trace") }
            mobileTraces[name] = trace
        } else {
            guard let trace = mobileTraces[name] else { throw MobileError.invalid("Trace not found") }
            if method == "stopTrace" {
                trace.stop()
                mobileTraces.removeValue(forKey: name)
            } else {
                guard let value = options["value"] as? NSNumber else { throw MobileError.invalid("Missing metric value") }
                try trace.incrementMetric(options.text("metric"), by: value.int64Value)
            }
        }
        return nil
    }
}
