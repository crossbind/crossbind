#include "host/probe.h"
#include <cstdlib>
#include <cstring>

int64_t probe_add(int32_t left, int32_t right) {
    return int64_t(left) + right;
}

int32_t probe_copy(const uint8_t *data, size_t len, Buffer *out) {
    if (!out || out->data || out->len || (!data && len) || len > PTRDIFF_MAX) return INVALID;
    if (!len) return OK;
    auto copy = static_cast<uint8_t *>(std::malloc(len));
    if (!copy) return NO_MEMORY;
    std::memcpy(copy, data, len);
    *out = {copy, len};
    return OK;
}

void probe_free(Buffer *slot) {
    if (!slot) return;
    std::free(slot->data);
    *slot = {};
}
