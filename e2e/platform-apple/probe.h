#ifndef CROSSBIND_APPLE_PROBE_H
#define CROSSBIND_APPLE_PROBE_H
#include <stdint.h>

#ifdef __cplusplus
extern "C" {
#endif
int32_t crossbind_probe(int32_t value);
int32_t crossbind_rust_probe(int32_t value);

typedef struct { int32_t cpp, rust; } ProbeResults;
typedef struct ProbeEngine ProbeEngine;
ProbeEngine *probe_engine_create(void);
void probe_engine_destroy(ProbeEngine *engine);
// NULL on success. Copy the borrowed message before the next call or destroy.
const char *probe_engine_call(ProbeEngine *engine, double value, ProbeResults *result);
int64_t probe_engine_bytes(ProbeEngine *engine);
#ifdef __cplusplus
}
#endif
#endif
