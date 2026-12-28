// Time stands still: nothing falls or flies, and only what a hand moves moves. The physics engine keeps running in the
// player's own time with every piece asleep, so a push still travels from piece to piece.
#include "world_impl.hpp"

#include <Jolt/Physics/Body/BodyLock.h>
#include <Jolt/Physics/Body/MotionProperties.h>
#include <Jolt/Physics/Collision/CastResult.h>
#include <Jolt/Physics/Collision/CollisionCollectorImpl.h>
#include <Jolt/Physics/Collision/NarrowPhaseQuery.h>
#include <Jolt/Physics/Collision/Shape/SphereShape.h>
#include <Jolt/Physics/Collision/ShapeCast.h>

#include <algorithm>

namespace lab {
namespace {

using namespace JPH;

constexpr float FROZEN_DAMPING = 5;
constexpr float FLYING_DAMPING = 0.04f;
constexpr float FROZEN_SPEED = 5; // m/s, so that a hard hit does not shoot a piece through the room
constexpr float FLYING_SPEED = 500;
constexpr float BULLET_REACH = 0.2f;
constexpr float PIECE_REACH = 0.07f;
constexpr float TOUCH_PAUSE = 0.06f;
constexpr float LOOK_AHEAD = 1.4f; // seconds of flight a threat is looked for in
constexpr float LOOK_STEP = 1.f / 40;
constexpr float PATH_STEP = 0.05f;
constexpr float TURNED = 0.9986f; // cos of 3 degrees: the player has aimed this bullet
constexpr float FARTHEST = 13; // from one corner of the room to the other
constexpr float BULLET_ROOM = 0.03f; // more than a bullet's 0.016, so that a path with a post beside it keeps its word
constexpr int THREAT_TURNS = 4; // frames that share one look at every piece

// Jolt counts references to a shape; this one is never deleted.
const SphereShape& bulletFront() {
    static const Ref<SphereShape> shape = new SphereShape(BULLET_ROOM);
    return *shape;
}

Quat conjugate(Quat q) { return {-q.x, -q.y, -q.z, q.w}; }
Quat operator*(Quat a, Quat b) { return fromJolt(toJolt(a) * toJolt(b)); }

} // namespace

void World::Impl::freeze() {
    isFrozen = true;
    const float t = clamp01(accumulator / STEP);
    accumulator = 0;
    system.SetGravity(JPH::Vec3::sZero());
    auto& bodies = system.GetBodyInterfaceNoLock();
    eachMover([&](Mover& mover) {
        mover.savedLinear = fromJolt(bodies.GetLinearVelocity(mover.body));
        mover.savedAngular = fromJolt(bodies.GetAngularVelocity(mover.body));
        // Where it was last drawn, which is between two steps.
        mover.current = mover.previous = mover.frozen = mix(mover.previous, mover.current, t);
        bodies.SetPositionAndRotation(mover.body, RVec3(toJolt(mover.current.position)), toJolt(mover.current.rotation), EActivation::DontActivate);
        bodies.SetLinearAndAngularVelocity(mover.body, JPH::Vec3::sZero(), JPH::Vec3::sZero());
        bodies.DeactivateBody(mover.body);
        BodyLockWrite lock(system.GetBodyLockInterfaceNoLock(), mover.body);
        auto* motion = lock.GetBody().GetMotionProperties();
        motion->SetLinearDamping(FROZEN_DAMPING);
        motion->SetAngularDamping(FROZEN_DAMPING);
        motion->SetMaxLinearVelocity(FROZEN_SPEED);
    });
    for (const auto& bullet : bullets) bodies.SetObjectLayer(bullet.body, layer::Hanging);
    contacts.clear();
}

void World::Impl::resume() {
    isFrozen = false;
    auto& bodies = system.GetBodyInterfaceNoLock();
    for (int side = 0; side < 2; ++side) {
        if (grips[side].mover) bodies.SetObjectLayer(grips[side].mover->body, layer::Loose);
        grips[side].mover = nullptr;
        for (const auto id : handBodies[side]) if (isHandIn[side]) bodies.RemoveBody(id);
        isHandIn[side] = false;
    }
    for (const auto& bullet : bullets) bodies.SetObjectLayer(bullet.body, bullet.plate >= 0 ? layer::OnTarget : layer::Bullet);
    system.SetGravity(JPH::Vec3(0, -GRAVITY, 0));
    eachMover([&](Mover& mover) {
        const Vec3 linear = leavingVelocity(mover);
        {
            BodyLockWrite lock(system.GetBodyLockInterfaceNoLock(), mover.body);
            auto* motion = lock.GetBody().GetMotionProperties();
            motion->SetLinearDamping(FLYING_DAMPING);
            motion->SetAngularDamping(FLYING_DAMPING);
            motion->SetMaxLinearVelocity(FLYING_SPEED);
        }
        mover.previous = mover.current;
        const bool isResting = length(mover.savedLinear) < 0.05f && length(linear) < 0.05f && length(mover.current.position - mover.frozen.position) < 0.01f;
        if (isResting) return;
        bodies.SetLinearAndAngularVelocity(mover.body, toJolt(linear), toJolt(mover.savedAngular));
        bodies.ActivateBody(mover.body);
    });
    for (auto& bullet : bullets) {
        if (bullet.isSpent) continue;
        const auto along = toJolt(normalized(leavingVelocity(bullet)));
        bullet.current.rotation = bullet.previous.rotation = fromJolt(JPH::Quat::sFromTo(JPH::Vec3::sAxisY(), along));
        bodies.SetRotation(bullet.body, toJolt(bullet.current.rotation), EActivation::Activate);
        bodies.SetAngularVelocity(bullet.body, JPH::Vec3::sZero());
    }
    for (auto& piece : pieces) {
        piece.isHarmless = piece.isLoose && piece.threat <= 0.5f;
        piece.threat = 0;
    }
    threats = 0;
    contacts.clear();
}

// A piece the player moved leaves the way it was moved, slower than it came. One left alone flies on.
Vec3 World::Impl::leavingVelocity(const Mover& mover) const {
    if (!bullets.empty() && &mover >= static_cast<const Mover*>(&bullets.front()) && &mover <= static_cast<const Mover*>(&bullets.back())) {
        const auto& bullet = static_cast<const Bullet&>(mover);
        return bullet.isSpent ? bullet.savedLinear : aimed(bullet) * bullet.speed;
    }
    const Vec3 moved = mover.current.position - mover.frozen.position;
    const float share = smoothstep(0.03f, 0.1f, length(moved));
    return mix(mover.savedLinear, normalized(moved) * std::max(1.f, length(mover.savedLinear) * 0.6f), share);
}

// Where the bullet's nose points, bent a little to a plate it would nearly hit once the player has turned it.
Vec3 World::Impl::aimed(const Bullet& bullet) const {
    const Vec3 nose = rotate(bullet.current.rotation, {0, 1, 0});
    if (dot(nose, rotate(bullet.frozen.rotation, {0, 1, 0})) > TURNED) return nose;
    float best = PLATE_ASSIST;
    Vec3 along = nose;
    for (const auto& plate : plates) {
        const Vec3 to = plate.pose.position - bullet.current.position;
        const float off = std::acos(std::clamp(dot(nose, normalized(to)), -1.f, 1.f)) - std::atan2(plate.radius * 0.8f, length(to));
        if (plate.isHit || off >= best) continue;
        best = off;
        along = off <= 0 ? nose : normalized(to);
    }
    return along;
}

World::Impl::Mover* World::Impl::nearest(Vec3 to) {
    Mover* found = nullptr;
    float best = 0;
    const auto consider = [&](Mover& mover, float distance, float reach) {
        if (distance - reach >= best) return;
        best = distance - reach;
        found = &mover;
    };
    for (auto& bullet : bullets) if (!bullet.isSpent) consider(bullet, length(bullet.current.position - to), BULLET_REACH);
    // A bullet comes before the concrete around it.
    if (!found) for (auto& piece : pieces) if (piece.isLoose) consider(piece, length(piece.current.position - to) - piece.radius, PIECE_REACH);
    return found == grips[0].mover || found == grips[1].mover ? nullptr : found;
}

void World::Impl::moveGrip(int side, float seconds) {
    const Hand& hand = hands[side];
    Grip& grip = grips[side];
    auto& bodies = system.GetBodyInterfaceNoLock();
    const bool isBullet = grip.mover && grip.mover->radius == 0.05f && bodies.GetUserData(grip.mover->body) >> 32 == static_cast<JPH::uint64>(Owner::Bullet);
    if (grip.mover && !(hand.isTracked && hand.isGrabbing)) {
        const auto index = static_cast<uint32_t>(bodies.GetUserData(grip.mover->body));
        bodies.SetObjectLayer(grip.mover->body, isBullet ? layer::Hanging : pieces[index].isLight ? layer::Light : layer::Loose);
        bodies.SetLinearAndAngularVelocity(grip.mover->body, JPH::Vec3::sZero(), JPH::Vec3::sZero());
        grip.mover = nullptr;
    }
    if (!hand.isTracked || !hand.isGrabbing) { grip.turn.w = 0; return; }
    if (!grip.mover) {
        // Only a fresh grab takes a piece: a closed hand passing by does not.
        if (grip.turn.w != 0) return;
        grip.turn.w = 1;
        grip.mover = nearest(mix(hand.points[6], hand.points[7], 0.5f));
        if (!grip.mover) return;
        grip.offset = rotate(conjugate(hand.palm.rotation), grip.mover->current.position - hand.palm.position);
        grip.turn = conjugate(hand.palm.rotation) * grip.mover->current.rotation;
        bodies.SetObjectLayer(grip.mover->body, layer::Held);
        events.push_back({Event::HandTouch, grip.mover->current.position, 1, side});
    }
    const Vec3 to = hand.palm.position + rotate(hand.palm.rotation, grip.offset);
    bodies.MoveKinematic(grip.mover->body, RVec3(toJolt(to)), toJolt(hand.palm.rotation * grip.turn), seconds);
}

void World::Impl::moveHands(float seconds) {
    auto& bodies = system.GetBodyInterfaceNoLock();
    for (int side = 0; side < 2; ++side) {
        touchRest[side] = std::max(0.f, touchRest[side] - seconds);
        const Hand& hand = hands[side];
        const bool isEntering = hand.isTracked && !isHandIn[side];
        const float size = std::round(hand.size * 4) / 4;
        if (hand.isTracked && size != handSizes[side]) {
            for (int i = 0; i < Hand::POINTS; ++i) bodies.SetShape(handBodies[side][i], new SphereShape(handRadius(i) * size), false, EActivation::DontActivate);
            handSizes[side] = size;
        }
        for (int i = 0; i < Hand::POINTS; ++i) {
            const RVec3 at(toJolt(hand.points[i]));
            const auto id = handBodies[side][i];
            if (isEntering) {
                // Where the hand is now, without sweeping there from where it last was.
                bodies.SetPosition(id, at, EActivation::DontActivate);
                bodies.AddBody(id, EActivation::Activate);
            } else if (hand.isTracked) {
                bodies.MoveKinematic(id, at, JPH::Quat::sIdentity(), seconds);
            } else if (isHandIn[side]) {
                bodies.RemoveBody(id);
            }
        }
        isHandIn[side] = hand.isTracked;
        if (hand.isTracked) crumbs.push(hand.points[0], 0.09f * hand.size);
        moveGrip(side, seconds);
    }
}

void World::Impl::runFrozen(float seconds) {
    if (seconds <= 0) return;
    moveHands(seconds);
    system.Update(seconds, 1, &memory, &jobs);
    const auto& bodies = system.GetBodyInterfaceNoLock();
    eachMover([&](Mover& mover) {
        if (!bodies.IsActive(mover.body)) return;
        RVec3 position;
        JPH::Quat rotation;
        bodies.GetPositionAndRotation(mover.body, position, rotation);
        mover.current = mover.previous = {fromJolt(JPH::Vec3(position)), fromJolt(rotation)};
    });
    for (const auto& contact : contacts) {
        for (const auto user : {contact.one, contact.two}) {
            const auto side = static_cast<uint32_t>(user) & 1;
            if (static_cast<Owner>(user >> 32) != Owner::Hand || touchRest[side] > 0) continue;
            touchRest[side] = TOUCH_PAUSE;
            events.push_back({Event::HandTouch, contact.position, clamp01(0.25f + contact.speed / 2), static_cast<int>(side)});
        }
    }
    contacts.clear();
    findThreats();
}

float World::Impl::missDistance(const Placed& goal, Vec3 from, Vec3 velocity) const {
    float best = 1e9f;
    for (float time = 0; time < LOOK_AHEAD; time += LOOK_STEP) {
        const Vec3 at = from + velocity * time + Vec3{0, -0.5f * GRAVITY * time * time, 0};
        if (at.y < 0) break;
        const Vec3 off = at - goal.center;
        const float above = std::max(0.f, std::abs(off.y) - goal.halfHeight);
        best = std::min(best, std::sqrt(off.x * off.x + off.z * off.z + above * above) - goal.radius);
    }
    return best;
}

void World::Impl::findThreats() {
    threatTurn = (threatTurn + 1) % THREAT_TURNS;
    for (size_t i = threatTurn; i < pieces.size(); i += THREAT_TURNS) {
        Piece& piece = pieces[i];
        piece.threat = 0;
        if (!piece.isLoose || piece.shape->material == Material::Ceramic) continue;
        const Vec3 velocity = leavingVelocity(piece);
        if (length(velocity) < 0.3f) continue;
        for (const auto& goal : structures) {
            if (goal.isFragile && !goal.isBroken) piece.threat = std::max(piece.threat, 1 - smoothstep(0, 0.05f, missDistance(goal, piece.current.position, velocity) - piece.radius));
        }
    }
    threats = static_cast<int>(std::count_if(pieces.begin(), pieces.end(), [](const Piece& piece) { return piece.threat > 0.5f; }));
    for (auto& bullet : bullets) {
        lookAhead(bullet);
        threats += bullet.isThreat;
    }
}

void World::Impl::lookAhead(Bullet& bullet) const {
    bullet.isThreat = false;
    if (bullet.isSpent) return;
    const Vec3 along = aimed(bullet);
    const Vec3 from = bullet.current.position;
    const RShapeCast cast = RShapeCast::sFromWorldTransform(&bulletFront(), JPH::Vec3::sOne(), RMat44::sTranslation(RVec3(toJolt(from))), toJolt(along * FARTHEST));
    // What stands and stops a bullet: the room, steel and concrete. Glass does not, and the vase is looked at below.
    struct Solid final : BodyFilter {
        const Impl& world;
        explicit Solid(const Impl& of) : world(of) {}
        bool ShouldCollideLocked(const Body& body) const override {
            if (static_cast<Owner>(body.GetUserData() >> 32) != Owner::Piece) return true;
            const auto& piece = world.pieces[static_cast<uint32_t>(body.GetUserData())];
            return piece.shape->material == Material::Concrete && !piece.isLoose;
        }
    };
    struct Standing final : ObjectLayerFilter {
        bool ShouldCollide(ObjectLayer which) const override { return which == layer::Room || which == layer::Anchored; }
    };
    ClosestHitCollisionCollector<CastShapeCollector> stop;
    system.GetNarrowPhaseQueryNoLock().CastShape(cast, {}, RVec3::sZero(), stop, {}, Standing(), Solid(*this));
    bullet.reach = stop.HadHit() ? stop.mHit.mFraction * FARTHEST : FARTHEST;
    const auto met = stop.HadHit() ? system.GetBodyInterfaceNoLock().GetUserData(stop.mHit.mBodyID2) : 0;
    bullet.plate = static_cast<Owner>(met >> 32) == Owner::Plate && !plates[static_cast<uint32_t>(met)].isHit ? static_cast<int>(static_cast<uint32_t>(met)) : -1;
    for (const auto& goal : structures) {
        if (!goal.isFragile || goal.isBroken) continue;
        const float ahead = dot(goal.center - from, along), around = goal.radius + goal.halfHeight;
        for (float at = std::max(0.f, ahead - around); at <= std::min(bullet.reach, ahead + around); at += BULLET_ROOM / 2) {
            const Vec3 off = from + along * at - goal.center;
            const float above = std::max(0.f, std::abs(off.y) - goal.halfHeight);
            if (std::sqrt(off.x * off.x + off.z * off.z + above * above) > goal.radius + BULLET_ROOM) continue;
            bullet.isThreat = true;
            bullet.reach = at;
            bullet.plate = -1;
            break;
        }
    }
}

void World::writePaths(std::vector<float>& out) const {
    out.clear();
    if (!impl_->isFrozen) return;
    const auto dot4 = [&](Vec3 at, float kind) { out.insert(out.end(), {at.x, at.y, at.z, kind}); };
    for (const auto& bullet : impl_->bullets) {
        if (bullet.isSpent) continue;
        const Vec3 along = impl_->aimed(bullet);
        for (float at = 0.12f; at < bullet.reach; at += 0.14f) dot4(bullet.current.position + along * at, bullet.plate >= 0 ? 2.f : bullet.isThreat ? 0.f : 1.f);
    }
    for (const auto& piece : impl_->pieces) {
        if (piece.threat <= 0.5f) continue;
        const Vec3 velocity = impl_->leavingVelocity(piece);
        for (float time = PATH_STEP; time < LOOK_AHEAD / 2; time += PATH_STEP) {
            const Vec3 at = piece.current.position + velocity * time + Vec3{0, -0.5f * GRAVITY * time * time, 0};
            if (at.y < 0) break;
            dot4(at, 0);
        }
    }
}

} // namespace lab
