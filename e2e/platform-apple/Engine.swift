// Keep one QuickJS context on the app's main thread, including after a rejected call.
@MainActor
final class Engine {
    struct Failure: Error { let message: String }
    private let handle = probe_engine_create()
    deinit { probe_engine_destroy(handle) }

    var heapBytes: Int64 { probe_engine_bytes(handle) }

    func call(_ input: Double) -> Result<ProbeResults, Failure> {
        var result = ProbeResults()
        if let error = probe_engine_call(handle, input, &result) {
            return .failure(Failure(message: String(cString: error)))
        }
        return .success(result)
    }
}
