#include "native.h"

int countBright(const uint8_t *rgba, size_t length, int level) {
    int count = 0;
    for (size_t at = 0; at + 3 < length; at += 4) {
        if ((rgba[at] + rgba[at + 1] + rgba[at + 2]) / 3 > level) count += 1;
    }
    return count;
}
