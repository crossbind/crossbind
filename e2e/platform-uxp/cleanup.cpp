#include "boundary.hpp"
#include <cassert>

template<const Producer &producer>
void check() {
    static int releases = 0;
    const Producer observed{producer.add, producer.copy, [](Buffer *slot) {
        if (slot->data) ++releases;
        producer.release(slot);
        assert(!slot->data && !slot->len);
    }};
    auto collect = [](const std::string &message) { return message; };
    try {
        withMessage(observed, nullptr, 1, collect);
        assert(false);
    } catch (const std::runtime_error &error) {
        assert(std::string(error.what()) == "Native copy failed" && releases == 0);
    }
    try {
        withMessage(observed, "first", 5, [](const std::string &) { throw std::logic_error("host conversion failed"); });
        assert(false);
    } catch (const std::logic_error &) {
        assert(releases == 1);
    }
    assert(withMessage(observed, "next", 4, collect) == "42 next");
    assert(releases == 2);
}

int main() {
    check<cpp>();
    check<rust>();
}
