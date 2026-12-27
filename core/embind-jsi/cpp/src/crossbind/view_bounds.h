#pragma once

#include <cmath>
#include <cstddef>
#include <cstdint>
#include <stdexcept>

namespace crossbind {

// Check before casting. On 64-bit hosts double(SIZE_MAX) rounds up to 2^64.
inline size_t viewSize(double value) {
    if (!(value >= 0 && value <= 9007199254740991.0 && value <= static_cast<double>(SIZE_MAX))
        || std::trunc(value) != value) {
        throw std::range_error("crossbind: invalid typed array size or offset");
    }
    return static_cast<size_t>(value);
}

inline size_t viewBytes(size_t count, size_t width) {
    if (width == 0 || count > SIZE_MAX / width) throw std::range_error("crossbind: typed array size overflow");
    return count * width;
}

inline void checkViewRange(size_t capacity, size_t offset, size_t length, size_t bytes) {
    if (offset > capacity || length > capacity - offset || bytes > length) {
        throw std::range_error("crossbind: typed array range exceeds the view or its buffer");
    }
}

} // namespace crossbind
