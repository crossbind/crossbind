#if targetEnvironment(simulator)
import Foundation

@MainActor
enum SimulatorReport {
    static let enabled = ProcessInfo.processInfo.arguments.contains("--verify-probe")
    private static var sequence = 0

    static func write(_ values: [String: Any]) {
        guard enabled else { return }
        sequence += 1
        let report: [String: Any] = [
            "pid": ProcessInfo.processInfo.processIdentifier,
            "sequence": sequence,
            "values": values
        ]
        #if os(tvOS)
        let directory = URL.cachesDirectory
        #else
        let directory = URL.documentsDirectory
        #endif
        let path = directory.appendingPathComponent("crossbind-probe.json")
        do {
            #if os(tvOS)
            try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
            #endif
            try JSONSerialization.data(withJSONObject: report).write(to: path, options: .atomic)
        } catch {
            fatalError("Simulator probe could not write its result: \(error)")
        }
    }
}
#endif
