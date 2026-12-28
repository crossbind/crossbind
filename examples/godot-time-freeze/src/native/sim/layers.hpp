#pragma once

#include <Jolt/Jolt.h>
#include <Jolt/Physics/Collision/BroadPhase/BroadPhaseLayer.h>
#include <Jolt/Physics/Collision/ObjectLayer.h>

namespace lab::layer {

// Who meets whom. Hands exist only while time stands still, and a bullet hangs then: only the hand that holds it moves
// it, as fingers or debris would knock it out of the aim. One that leaves for a target goes through loose debris, since
// its path said that it would arrive.
enum : JPH::ObjectLayer { Room, Anchored, Loose, Light, Bullet, Held, Hand, Hanging, OnTarget, Count };

inline bool meets(JPH::ObjectLayer a, JPH::ObjectLayer b) {
    if (a > b) std::swap(a, b);
    switch (a) {
    case Room: return b == Loose || b == Light || b == Bullet || b == OnTarget;
    case Anchored: return b == Loose || b == Bullet || b == OnTarget;
    case Loose: return b == Loose || b == Bullet || b == Held || b == Hand;
    case Light: return b == Hand;
    default: return false;
    }
}

struct Pairs final : JPH::ObjectLayerPairFilter {
    bool ShouldCollide(JPH::ObjectLayer a, JPH::ObjectLayer b) const override { return meets(a, b); }
};

struct Broad final : JPH::BroadPhaseLayerInterface {
    JPH::uint GetNumBroadPhaseLayers() const override { return 2; }
    JPH::BroadPhaseLayer GetBroadPhaseLayer(JPH::ObjectLayer layer) const override { return JPH::BroadPhaseLayer(layer <= Anchored ? 0 : 1); }
#if defined(JPH_EXTERNAL_PROFILE) || defined(JPH_PROFILE_ENABLED)
    const char* GetBroadPhaseLayerName(JPH::BroadPhaseLayer layer) const override { return layer == JPH::BroadPhaseLayer(0) ? "still" : "moving"; }
#endif
};

struct BroadPairs final : JPH::ObjectVsBroadPhaseLayerFilter {
    bool ShouldCollide(JPH::ObjectLayer layer, JPH::BroadPhaseLayer broad) const override {
        return broad == JPH::BroadPhaseLayer(1) || layer == Loose || layer == Light || layer == Bullet || layer == OnTarget;
    }
};

} // namespace lab::layer
