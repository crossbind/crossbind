// Only compiled into the opt-in App bridge. Embind calls this on the owning
// Hermes thread. Never query the runtime from a native worker or UI thread.
#include <jsi/instrumentation.h>
#include <string>

namespace bench {
inline std::string hostHeap(bool collect) {
    auto *rt = emscripten::jsRuntime;
    if (!rt) throw std::runtime_error("No active host");
    if (collect) rt->instrumentation().collectGarbage("binding-bench retention checkpoint");
    const auto info = rt->instrumentation().getHeapInfo(false);
    std::string result = "{";
    for (const char *key : {"hermes_numCollections", "hermes_totalAllocatedBytes", "hermes_allocatedBytes",
            "hermes_heapSize", "hermes_peakAllocatedBytes", "hermes_externalBytes"}) {
        const auto found = info.find(key);
        if (found == info.end()) continue;
        if (result.size() > 1) result += ",";
        result += std::string("\"") + key + "\":" + std::to_string(found->second);
    }
    return result + "}";
}
}
EMSCRIPTEN_BINDINGS(BenchHostHeap) { emscripten::function("benchHostHeap", &bench::hostHeap); }
