import SwiftUI

@main
struct Counter: App {
    @State private var count: UInt32 = 21

    private let title = Bundle.main.url(forResource: "title", withExtension: "txt")
        .flatMap { try? String(contentsOf: $0, encoding: .utf8) } ?? "Counter"

    var body: some Scene {
        WindowGroup {
            VStack {
                Text(title)
                Text("C++ \(cpp_double(count))")
                Text("Rust \(rust_double(count))")
                Button("Next") { count &+= 1 }
            }
        }
    }
}
