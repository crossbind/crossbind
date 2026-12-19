import UIKit

public typealias MobileReply = @convention(block) (Any?, String?) -> Void

public typealias MobileStop = @convention(block) () -> Void
public typealias MobileOnCancel = @convention(block) (@escaping MobileStop) -> Void

enum MobileError: LocalizedError {
    case invalid(String)
    var errorDescription: String? {
        switch self { case .invalid(let message): return message }
    }
}

extension NSDictionary {
    func text(_ key: String) throws -> String {
        guard let value = self[key] as? String, !value.isEmpty else { throw MobileError.invalid("Missing " + key) }
        return value
    }
}

@MainActor
func mobilePresenter() throws -> UIViewController {
    let scenes = UIApplication.shared.connectedScenes.compactMap { $0 as? UIWindowScene }
    guard var view = scenes.first(where: { $0.activationState == .foregroundActive })?.keyWindow?.rootViewController else {
        throw MobileError.invalid("No active app window")
    }
    while let child = view.presentedViewController { view = child }
    return view
}

func mobileCall(_ reply: @escaping MobileReply, _ run: @escaping @MainActor () async throws -> Any?) {
    Task { @MainActor in
        do { reply(try await run(), nil) }
        catch { reply(nil, error.localizedDescription) }
    }
}
