#pragma once

#include <cstdint>

namespace crossbind {

// A 32-bit ABI passes a pointer or an int in one word and a 64-bit value in two that start at an even one.
constexpr int INVOKER_WORDS = 16;

inline bool isWideWire(char kind) { return kind == 'j' || kind == 'u' || kind == 'd'; }

inline void invokerWords(const char* kinds, const uint64_t* slots, int count, uint32_t (&words)[INVOKER_WORDS]) {
    int next = 0;
    for (int i = 0; i < count; ++i) {
        const bool isWide = isWideWire(kinds[i]);
        if (isWide) next += next % 2;
        words[next++] = static_cast<uint32_t>(slots[i]);
        if (isWide) words[next++] = static_cast<uint32_t>(slots[i] >> 32);
    }
}

// The caller clears the stack, so an invoker leaves the words past its own arguments alone.
inline uint64_t callInvokerWords(void* invoker, char result, const char* kinds, const uint64_t* slots, int count) {
    uint32_t w[INVOKER_WORDS] = {};
    invokerWords(kinds, slots, count, w);
    using Word = uint32_t;
    using Invoker = uint64_t (*)(Word, Word, Word, Word, Word, Word, Word, Word, Word, Word, Word, Word, Word, Word, Word, Word);
    const uint64_t value = reinterpret_cast<Invoker>(invoker)(w[0], w[1], w[2], w[3], w[4], w[5], w[6], w[7],
        w[8], w[9], w[10], w[11], w[12], w[13], w[14], w[15]);
    return isWideWire(result) ? value : static_cast<uint32_t>(value);
}

} // namespace crossbind
