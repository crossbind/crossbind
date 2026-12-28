#pragma once

#include <stddef.h>
#include <stdint.h>

// UTF-8 travels as bytes, including embedded NULs. The caller lends the input for
// one call and supplies a zeroed slot. Only the producer that filled it frees it.
typedef struct {
    uint8_t *data;
    size_t len;
} Buffer;

enum { OK = 0, INVALID = 1, NO_MEMORY = 2 };

#ifdef __cplusplus
extern "C" {
#endif
int64_t probe_add(int32_t left, int32_t right);
int32_t probe_copy(const uint8_t *data, size_t len, Buffer *out);
void probe_free(Buffer *slot);
#ifdef __cplusplus
}
#endif
