#pragma once
#include "boundary.hpp"

// Exercise the same allocation and cleanup code linked into the Node test addon.
template<const Producer &producer>
bool checkCleanup() {
    static thread_local int releases;
    releases = 0;
    const Producer observed{producer.add, producer.copy, [](Buffer *slot) {
        if (slot->data) ++releases;
        producer.release(slot);
        if (slot->data || slot->len) releases = -1;
    }};
    auto collect = [](const std::string &message) { return message; };
    try {
        withMessage(observed, nullptr, 1, collect);
        return false;
    } catch (const std::runtime_error &error) {
        if (std::string(error.what()) != "Native copy failed" || releases != 0) return false;
    }
    try {
        withMessage(observed, "first", 5, [](const std::string &) { throw std::logic_error("host conversion failed"); });
        return false;
    } catch (const std::logic_error &) {
        if (releases != 1) return false;
    }
    return withMessage(observed, "next", 4, collect) == "42 next" && releases == 2;
}
