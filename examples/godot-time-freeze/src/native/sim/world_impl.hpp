#pragma once

#include "layers.hpp"
#include "world.hpp"

#include <Jolt/Core/JobSystemThreadPool.h>
#include <Jolt/Core/TempAllocator.h>
#include <Jolt/Physics/Body/BodyInterface.h>
#include <Jolt/Physics/Collision/ContactListener.h>
#include <Jolt/Physics/PhysicsSystem.h>

#include <mutex>

namespace lab {

inline JPH::Vec3 toJolt(Vec3 v) { return {v.x, v.y, v.z}; }
inline JPH::Quat toJolt(Quat q) { return JPH::Quat(q.x, q.y, q.z, q.w).Normalized(); }
inline Vec3 fromJolt(JPH::Vec3 v) { return {v.GetX(), v.GetY(), v.GetZ()}; }
inline Quat fromJolt(JPH::Quat q) { return {q.GetX(), q.GetY(), q.GetZ(), q.GetW()}; }

enum class Owner : uint32_t { Room, Piece, Bullet, Plate, Drum, Hand };
constexpr JPH::uint64 tag(Owner owner, uint32_t index) { return static_cast<JPH::uint64>(owner) << 32 | index; }

struct World::Impl final : JPH::ContactListener {
    // Anything that can fly: a piece of a structure, or a bullet.
    struct Mover {
        JPH::BodyID body;
        Pose previous, current;
        Vec3 savedLinear, savedAngular;
        Pose frozen;       // where time stopped it
        float radius = 0;
        bool isTouched = false;
    };
    struct Piece : Mover {
        const Structure::Piece* shape = nullptr;
        int structure = 0;
        float threat = 0;
        bool isLoose = false;
        bool isLight = false;
        bool isHarmless = false; // the player was told that this one misses
    };
    struct Bullet : Mover {
        float speed = 0;
        int plate = -1;
        float reach = 0; // how far it flies before it meets steel or the room
        bool isThreat = false;
        bool isSpent = false;
    };
    struct Placed {
        std::shared_ptr<const Structure> structure;
        int first;
        Pose pose;
        bool isFragile, isBroken = false;
        float radius, halfHeight; // its bounds as an upright capsule
        Vec3 center;
    };
    struct Plate { Pose pose; float radius; bool isHit = false; };
    struct Drum { JPH::BodyID body; Vec3 center; bool isWhole = true; };
    struct Pending { float time; int piece; Vec3 linear, angular; };
    struct Contact { JPH::uint64 one, two; Vec3 position; float speed; Vec3 velocity; };
    struct Grip { Mover* mover = nullptr; Vec3 offset; Quat turn; };

    explicit Impl(const Config& config);
    ~Impl() override;

    // world.cpp
    void clear();
    JPH::BodyID makeBody(const JPH::BodyCreationSettings& settings);
    void loosen(int piece, Vec3 linear, Vec3 angular);
    void loosenLater(float delay, int piece, Vec3 linear, Vec3 angular) { pending.push_back({clock + delay, piece, linear, angular}); }
    void dropUnsupported();
    void breakPane(int structure, Vec3 from, Vec3 push);
    void breakGoal(int structure, Vec3 push);
    void explode(Vec3 center, float radius, float speed);
    void run(float seconds);
    void step();
    void handleContacts();
    void hitByBullet(uint32_t bullet, const Contact& contact, JPH::uint64 other);
    template <class F> void eachMover(F&& visit) {
        for (auto& piece : pieces) if (piece.isLoose) visit(piece);
        for (auto& bullet : bullets) visit(bullet);
    }

    // frozen.cpp
    void freeze();
    void resume();
    void runFrozen(float seconds);
    void moveHands(float seconds);
    void moveGrip(int side, float seconds);
    Mover* nearest(Vec3 to);
    Vec3 leavingVelocity(const Mover& mover) const;
    Vec3 aimed(const Bullet& bullet) const;
    void findThreats();
    void lookAhead(Bullet& bullet) const;
    float missDistance(const Placed& goal, Vec3 from, Vec3 velocity) const;

    void OnContactAdded(const JPH::Body& a, const JPH::Body& b, const JPH::ContactManifold& manifold, JPH::ContactSettings& settings) override;
    void OnContactPersisted(const JPH::Body& a, const JPH::Body& b, const JPH::ContactManifold& manifold, JPH::ContactSettings& settings) override;
    bool isBulletInGlass(JPH::uint64 one, JPH::uint64 two) const;

    Config config;
    JPH::TempAllocatorImplWithMallocFallback memory{24 * 1024 * 1024};
    JPH::JobSystemThreadPool jobs;
    layer::Broad broad;
    layer::BroadPairs broadPairs;
    layer::Pairs pairs;
    JPH::PhysicsSystem system;
    std::vector<JPH::BodyID> owned;
    std::vector<Piece> pieces;
    std::vector<Bullet> bullets;
    std::vector<Placed> structures;
    std::vector<Plate> plates;
    std::vector<Drum> drums;
    std::vector<Pending> pending;
    std::vector<Event> events;
    std::mutex contactLock;
    std::vector<Contact> contacts;
    Crumbs crumbs;
    Random random{2027};

    std::array<Hand, 2> hands;
    std::array<Grip, 2> grips;
    std::array<std::array<JPH::BodyID, Hand::POINTS>, 2> handBodies;
    std::array<float, 2> handSizes{1, 1};
    std::array<bool, 2> isHandIn{};
    std::array<float, 2> touchRest{};

    float flow = 1, target = 1, accumulator = 0, clock = 0, stepMs = 0;
    int solidLimit = 100000, solidCount = 0, threats = 0, threatTurn = 0;
    bool isFrozen = false;
};

inline constexpr float STEP = 1.f / 72;
inline constexpr float GRAVITY = 9.81f;
inline constexpr float handRadius(int point) { return point == 0 ? 0.045f : 0.014f; }
inline constexpr float PLATE_ASSIST = 0.12f; // radians a bullet's path bends to a plate it nearly hits

} // namespace lab
