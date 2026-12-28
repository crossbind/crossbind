import SwiftUI

@main
struct Probe: App {
    private let engine = Engine()
    @State private var input: Int32 = 0
    @State private var status = ""
    @Environment(\.scenePhase) private var scenePhase

    private func run(_ value: Double) {
        switch engine.call(value) {
        case .success(let result): status = "C++  \(result.cpp)\nRust  \(result.rust)"
        case .failure(let error): status = error.message
        }
    }

    var body: some Scene {
        WindowGroup {
            VStack {
                Text(status)
                Text("QuickJS  \(engine.heapBytes) B").font(.caption)
                Button("Next") {
                    input &+= 1
                    run(Double(input))
                }
                Button("Invalid input") { run(1.5) }
            }
            .onChange(of: scenePhase, initial: true) { _, phase in
                guard phase == .active else { return }
                run(Double(input))
                #if targetEnvironment(simulator)
                if SimulatorReport.enabled {
                    let first = status
                    run(1.5)
                    let invalid = status
                    run(2)
                    let recovered = status
                    run(Double(Int32.max))
                    let boundary = status
                    run(Double(input))
                    SimulatorReport.write([
                        "first": first, "invalid": invalid, "recovered": recovered, "boundary": boundary,
                        "heapBytes": engine.heapBytes
                    ])
                }
                #endif
            }
            #if os(tvOS)
            .onExitCommand {
                input = 0
                run(0)
            }
            #endif
        }
    }
}
