#pragma once

#include <cstddef>
#include <cstdint>

// How many pixels of a picture, four bytes each (red, green, blue and alpha), are brighter than level.
int countBright(const uint8_t *rgba, size_t length, int level);
