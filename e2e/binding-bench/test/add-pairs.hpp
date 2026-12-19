// Only the binding benchmark registers this explicit batch. Two signed
// 16-bit inputs always sum exactly in an int, including both extremes.
#include "bench.h"
#include <cstdint>
#include <cstring>

namespace bench {
inline void addPairs(crossbind::PointerHandle input, crossbind::PointerHandle output, int count) {
    if (count < 1 || count > 4096 || input == output)
        throw std::invalid_argument("invalid add group");
    const auto *src = crossbind::ownedBufferData(input, "benchAddPairs", 4 * count);
    auto *dst = crossbind::ownedBufferData(output, "benchAddPairs", 4 * count);
    crossbind::checkWritable(output, "benchAddPairs");
    for (int i = 0; i < count; ++i) {
        std::int16_t pair[2];
        std::memcpy(pair, src + i * 4, 4);
        const std::int32_t result = benchAdd(pair[0], pair[1]);
        std::memcpy(dst + i * 4, &result, 4);
    }
}
}
EMSCRIPTEN_BINDINGS(BenchAddPairs) { emscripten::function("benchAddPairs", &bench::addPairs); }
