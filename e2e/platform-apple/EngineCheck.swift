@main
@MainActor
struct EngineCheck {
    static func main() {
        precondition(MemoryLayout<ProbeResults>.size == 8)
        precondition(MemoryLayout<ProbeResults>.offset(of: \.rust) == 4)
        let boundaries = [Int32.min, -42, -1, 0, 1, 2, 42, Int32.max - 41, Int32.max]
        for value in boundaries {
            precondition(crossbind_probe(value) == (value ^ 42))
            precondition(crossbind_rust_probe(value) == value &+ 42)
        }
        print("Swift C ABI passed for C++ and Rust including signed overflow")
        for cycle in 1...3 {
            let engine = Engine()
            let initial = engine.heapBytes
            precondition(initial > 0)
            for bad in [1.5, Double.nan, Double.infinity, -2147483649, 2147483648] {
                guard case .failure(let failure) = engine.call(bad) else { fatalError("Accepted invalid input") }
                precondition(failure.message == "RangeError: Expected a signed 32-bit integer.")
                guard case .success(let result) = engine.call(0), result.cpp == 42, result.rust == 42
                    else { fatalError("Did not recover after an exception") }
            }
            for value in boundaries {
                guard case .success(let result) = engine.call(Double(value)) else { fatalError("Valid input rejected") }
                precondition(result.cpp == crossbind_probe(value))
                precondition(result.rust == crossbind_rust_probe(value))
            }
            for input in 0..<1000 {
                guard case .success(let value) = engine.call(Double(input)) else { fatalError("Repeated call failed") }
                precondition(value.cpp == (Int32(input) ^ 42))
                precondition(value.rust == Int32(input) + 42)
            }
            print("QuickJS context \(cycle) on macOS, reported bytes before \(initial), after \(engine.heapBytes)")
        }
    }
}
