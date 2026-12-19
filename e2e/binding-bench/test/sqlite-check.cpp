// Standalone boundary checks against the same library as the bindings.
#include "sqlite/rows.h"
#include <cassert>

template <typename F>
static void invalid(F operation) {
    try {
        operation();
        assert(false);
    } catch (const std::invalid_argument &) {
    }
}

int main() {
    BenchQuery query;
    invalid([&] { query.read(1); });
    for (int size : {-1, 0, 10001}) {
        invalid([&] { query.begin(size); });
        query.begin(1);
        invalid([&] { query.read(size); });
        assert(query.read(1) == "1\tGörev 🧩 1\t17\n");
    }
    query.begin(10000);
    const auto first = query.read(2);
    query.begin(3);
    assert(query.workUs() == 0);
    assert(query.read(2) == first);
    assert(query.read(2) == "3\tGörev 🧩 3\t51\n");
    invalid([&] { query.read(1); });
    query.begin(10000);
    assert(query.read(10000).find("\n10000\tGörev 🧩 10000\t") != std::string::npos);
    invalid([&] { query.read(1); });
    query.begin(3);
    query.read(1); // destruction with an active statement
}
