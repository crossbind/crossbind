#ifndef APPLE_COUNTER_H
#define APPLE_COUNTER_H
#include "count.h"

#ifdef __cplusplus
extern "C" {
#endif
count_t cpp_double(count_t value);
count_t rust_double(count_t value);
#ifdef __cplusplus
}
#endif
#endif
