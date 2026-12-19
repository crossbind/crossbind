#pragma once

// A second independent translation unit with the pointer runtime. Linking
// both must only install one copy of the synchronous output binding.
inline bool benchHasStorage(const unsigned char *bytes) { return bytes != nullptr; }
