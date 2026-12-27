#pragma once

#include <stddef.h>
#include <stdint.h>
#include <string.h>

// The package includes platform-abi/host/probe.h verbatim. Keep its short names private.
namespace CrossbindProbeAbi
{
#include "ProbeAbi.h"

struct FProducer
{
    decltype(&probe_add) Add = nullptr;
    decltype(&probe_copy) Copy = nullptr;
    decltype(&probe_free) Free = nullptr;

    template<class Resolve>
    static FProducer Bind(Resolve Symbol)
    {
        return {
            reinterpret_cast<decltype(Add)>(Symbol("probe_add")),
            reinterpret_cast<decltype(Copy)>(Symbol("probe_copy")),
            reinterpret_cast<decltype(Free)>(Symbol("probe_free"))
        };
    }

    bool IsReady() const { return Add && Copy && Free; }

    // The destination belongs to the caller. Never pass a producer allocation to the host allocator.
    bool CopyInto(const uint8_t* Input, size_t Length, uint8_t* Destination) const
    {
        if (!IsReady() || (Length && !Destination)) return false;
        Buffer Slot{};
        if (Copy(Input, Length, &Slot) != OK) return false;
        const bool Valid = Slot.len == Length && (Length == 0 || Slot.data);
        if (Valid && Length) memcpy(Destination, Slot.data, Length);
        Free(&Slot);
        return Valid;
    }
};
}
