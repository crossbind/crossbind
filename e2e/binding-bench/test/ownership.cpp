// Standalone host ownership check. No Hermes or generated bindings required.
#include "../../../extensions/app/cpp/src/access.h"
#include <cassert>

int main() {
    using crossbind::Value;
    using crossbind::app::RegistryAccess;

    Value::Bytes single(8192, 37);
    const auto original = single.data();
    Value result(std::move(single));
    auto output = RegistryAccess::takeBytes(std::move(result));
    assert(output.data() == original && output.size() == 8192);

    Value::Bytes shared(4096, 12);
    const auto retained = shared.data();
    Value reply(std::move(shared));
    Value copy = reply;
    auto first = RegistryAccess::takeBytes(std::move(reply));
    assert(first.data() != retained && first.size() == 4096);
    first.front() = 1;
    auto second = RegistryAccess::takeBytes(std::move(copy));
    assert(second.data() == retained && second.front() == 12);

    assert(RegistryAccess::takeBytes(Value::Bytes{}).empty());
}
