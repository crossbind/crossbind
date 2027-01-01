#include "invoker_words.h"
#include <cassert>
#include <cstring>
#include <initializer_list>

using namespace crossbind;

void expectWords(const char* kinds, std::initializer_list<uint64_t> slots, std::initializer_list<uint32_t> expected) {
    uint32_t words[INVOKER_WORDS] = {};
    invokerWords(kinds, slots.begin(), static_cast<int>(slots.size()), words);
    int i = 0;
    for (uint32_t word : expected) assert(words[i++] == word);
    for (; i < INVOKER_WORDS; ++i) assert(words[i] == 0);
}

int main() {
    expectWords("", {}, {});
    expectWords("ppi", {11, 22, 6}, {11, 22, 6});
    expectWords("pii", {11, static_cast<uint64_t>(-50), 8}, {11, 0xFFFFFFCE, 8});
    expectWords("ppu", {11, 22, 0x123456789ABCDEF0}, {11, 22, 0x9ABCDEF0, 0x12345678});
    expectWords("pj", {11, static_cast<uint64_t>(-1)}, {11, 0, 0xFFFFFFFF, 0xFFFFFFFF});
    expectWords("pppdi", {11, 22, 33, 0x4004000000000000, 9}, {11, 22, 33, 0, 0, 0x40040000, 9});
    expectWords("puuuuuuu", {1, 2, 3, 4, 5, 6, 7, 8}, {1, 0, 2, 0, 3, 0, 4, 0, 5, 0, 6, 0, 7, 0, 8, 0});
}
