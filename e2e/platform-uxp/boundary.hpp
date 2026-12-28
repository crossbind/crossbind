#pragma once

#include "../platform-abi/host/probe.h"
#include <stdexcept>
#include <string>

// Both producers export the same C symbols. Only the C++ object is prefixed at compile time.
extern "C" {
    decltype(probe_add) cpp_add;
    decltype(probe_copy) cpp_copy;
    decltype(probe_free) cpp_free;
}

struct Producer {
    decltype(&probe_add) add;
    decltype(&probe_copy) copy;
    decltype(&probe_free) release;
};
constexpr Producer cpp{cpp_add, cpp_copy, cpp_free};
constexpr Producer rust{probe_add, probe_copy, probe_free};

template<typename Finish>
auto withMessage(const Producer &producer, const char *input, size_t length, Finish finish) {
    struct Owned {
        const Producer &owner;
        Buffer slot{};
        ~Owned() { owner.release(&slot); }
    } output{producer};
    if (producer.copy(reinterpret_cast<const uint8_t *>(input), length, &output.slot) != OK ||
        output.slot.len != length || (length && !output.slot.data))
        throw std::runtime_error("Native copy failed");
    std::string message = std::to_string(producer.add(-5, 47)) + " ";
    if (length) message.append(reinterpret_cast<const char *>(output.slot.data), length);
    return finish(message);
}
