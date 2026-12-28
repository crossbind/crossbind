#include "world_impl.hpp"

#include <Jolt/Core/Factory.h>
#include <Jolt/Physics/Body/BodyCreationSettings.h>
#include <Jolt/Physics/Collision/Shape/BoxShape.h>
#include <Jolt/Physics/Collision/Shape/CapsuleShape.h>
#include <Jolt/Physics/Collision/Shape/ConvexHullShape.h>
#include <Jolt/Physics/Collision/Shape/CylinderShape.h>
#include <Jolt/Physics/Collision/Shape/SphereShape.h>
#include <Jolt/RegisterTypes.h>

#include <algorithm>
#include <chrono>

namespace lab {
namespace {

using namespace JPH;

constexpr int MAX_PIECES = 4096;
constexpr int MAX_BULLETS = 32;
constexpr int MAX_STEPS = 2; // for each frame: a slow frame slows the scene rather than the next frame
constexpr float MAX_FRAME = 0.05f;
constexpr float SHRINK = 0.985f; // neighbors start with a hair between them
constexpr float BLAST_WAVE = 60; // m/s
constexpr float CRACK_WAVE = 14;
constexpr float MIN_CONTACT_SPEED = 1.2f;
constexpr float GOAL_LIMIT = 0.4f; // kg m/s a goal survives
constexpr float PANE_LIMIT = 1.5f;
constexpr float LOOSE_DAMPING = 0.04f;

float densityOf(Material material) {
    switch (material) {
    case Material::Concrete: return 2300;
    case Material::Glass: return 2500;
    case Material::Ceramic: return 2000;
    default: return 7800;
    }
}

void startJolt() {
    static const bool isStarted = [] {
        RegisterDefaultAllocator();
        Factory::sInstance = new Factory();
        RegisterTypes();
        return true;
    }();
    (void)isStarted;
}

// Before the members that allocate through Jolt.
World::Config started(const World::Config& config) {
    startJolt();
    return config;
}

ShapeRefC shapeOf(const Structure& structure, const Structure::Piece& piece) {
    Array<JPH::Vec3> points;
    points.reserve(piece.hullCount);
    float radius = 0;
    for (uint32_t i = 0; i < piece.hullCount; ++i) {
        const Vec3 point = structure.hull[piece.hullStart + i] * SHRINK;
        radius = std::max(radius, length(point));
        points.push_back(toJolt(point));
    }
    ConvexHullShapeSettings settings(points, piece.material == Material::Concrete ? 0.008f : 0.0015f);
    settings.SetDensity(densityOf(piece.material));
    const auto made = settings.Create();
    if (made.IsValid()) return made.Get();
    // A sliver has no hull: a ball of its volume falls the same way.
    auto* ball = new SphereShape(std::clamp(std::cbrt(piece.volume * 0.24f), 0.004f, std::max(0.005f, radius)));
    ball->SetDensity(densityOf(piece.material));
    return ball;
}

const std::vector<ShapeRefC>& shapesOf(const std::shared_ptr<const Structure>& structure) {
    // Kept for the program's life, as levels start over with the same few structures.
    static std::vector<std::pair<std::shared_ptr<const Structure>, std::vector<ShapeRefC>>> known;
    for (const auto& [of, shapes] : known) if (of == structure) return shapes;
    std::vector<ShapeRefC> shapes;
    for (const auto& piece : structure->pieces) shapes.push_back(shapeOf(*structure, piece));
    return known.emplace_back(structure, std::move(shapes)).second;
}

float radiusOf(const Structure::Piece& piece) { return std::cbrt(piece.volume * 0.24f) + 0.01f; }

} // namespace

World::Impl::Impl(const Config& requested)
    : config(started(requested)), jobs(cMaxPhysicsJobs, cMaxPhysicsBarriers, requested.threads), crumbs(requested.crumbs, requested.room) {
    system.Init(8192, 0, 32768, 12288, broad, broadPairs, pairs);
    system.SetContactListener(this);
    PhysicsSettings settings = system.GetPhysicsSettings();
    settings.mNumVelocitySteps = 6;
    settings.mNumPositionSteps = 1;
    system.SetPhysicsSettings(settings);
    pieces.reserve(MAX_PIECES);
    bullets.reserve(MAX_BULLETS);
    auto& bodies = system.GetBodyInterfaceNoLock();
    for (int side = 0; side < 2; ++side) {
        for (int i = 0; i < Hand::POINTS; ++i) {
            BodyCreationSettings hand(new SphereShape(i == 0 ? 0.045f : 0.014f), RVec3(0, -10, 0), JPH::Quat::sIdentity(), EMotionType::Kinematic, layer::Hand);
            hand.mUserData = tag(Owner::Hand, side);
            handBodies[side][i] = bodies.CreateBody(hand)->GetID();
        }
    }
}

World::Impl::~Impl() {
    clear();
    auto& bodies = system.GetBodyInterfaceNoLock();
    for (const auto& hand : handBodies) for (const auto id : hand) bodies.DestroyBody(id);
}

void World::Impl::clear() {
    if (isFrozen) resume();
    auto& bodies = system.GetBodyInterfaceNoLock();
    for (const auto id : owned) {
        if (bodies.IsAdded(id)) bodies.RemoveBody(id);
        bodies.DestroyBody(id);
    }
    owned.clear();
    pieces.clear();
    bullets.clear();
    structures.clear();
    plates.clear();
    drums.clear();
    pending.clear();
    events.clear();
    contacts.clear();
    crumbs.clear();
    random = Random{2027};
    flow = target = 1;
    accumulator = clock = 0;
    solidCount = threats = 0;
}

BodyID World::Impl::makeBody(const BodyCreationSettings& settings) {
    auto& bodies = system.GetBodyInterfaceNoLock();
    const BodyID id = bodies.CreateAndAddBody(settings, settings.mMotionType == EMotionType::Dynamic ? EActivation::Activate : EActivation::DontActivate);
    if (!id.IsInvalid()) owned.push_back(id);
    return id;
}

void World::Impl::loosen(int index, Vec3 linear, Vec3 angular) {
    Piece& piece = pieces[index];
    if (piece.isLoose) return;
    piece.isLoose = true;
    piece.isLight = solidCount >= solidLimit;
    if (!piece.isLight) ++solidCount;
    auto& bodies = system.GetBodyInterfaceNoLock();
    bodies.SetObjectLayer(piece.body, piece.isLight ? layer::Light : layer::Loose);
    bodies.SetMotionType(piece.body, EMotionType::Dynamic, EActivation::Activate);
    bodies.SetLinearAndAngularVelocity(piece.body, toJolt(linear), toJolt(angular));
    if (piece.shape->material == Material::Concrete && length(linear) > 1) crumbs.emit(piece.current.position, linear, 9, 0.08f, 1.6f);
    if (piece.shape->material == Material::Glass) crumbs.emit(piece.current.position, linear, 5, 0.05f, 1.2f);
}

// What no longer hangs on the room falls.
void World::Impl::dropUnsupported() {
    for (const auto& placed : structures) {
        const int count = static_cast<int>(placed.structure->pieces.size());
        std::vector<bool> isHeld(count);
        std::vector<int> open;
        for (int i = 0; i < count; ++i) {
            if (!pieces[placed.first + i].isLoose && pieces[placed.first + i].shape->anchored) {
                isHeld[i] = true;
                open.push_back(i);
            }
        }
        while (!open.empty()) {
            const auto& shape = placed.structure->pieces[open.back()];
            open.pop_back();
            for (uint32_t n = 0; n < shape.neighborCount; ++n) {
                const int next = static_cast<int>(placed.structure->neighbors[shape.neighborStart + n]);
                if (isHeld[next] || pieces[placed.first + next].isLoose) continue;
                isHeld[next] = true;
                open.push_back(next);
            }
        }
        for (int i = 0; i < count; ++i) if (!isHeld[i] && !pieces[placed.first + i].isLoose) loosen(placed.first + i, {}, random.inBox(0.5f));
    }
}

// The crack runs through the pane from where it was hit.
void World::Impl::breakPane(int index, Vec3 from, Vec3 push) {
    Placed& pane = structures[index];
    if (pane.isBroken) return;
    pane.isBroken = true;
    events.push_back({Event::GlassBreaks, from, 1, index});
    for (size_t i = 0; i < pane.structure->pieces.size(); ++i) {
        const Vec3 away = pieces[pane.first + i].current.position - from;
        const float distance = length(away);
        const float near = 1 / (1 + distance * distance * 6);
        const Vec3 linear = push * near + normalized(away) * (1.6f * near) + random.inBox(0.25f);
        loosenLater(distance / CRACK_WAVE, pane.first + static_cast<int>(i), linear, random.inBox(2 + 6 * near));
    }
}

void World::Impl::breakGoal(int index, Vec3 push) {
    Placed& goal = structures[index];
    if (goal.isBroken) return;
    goal.isBroken = true;
    events.push_back({Event::GoalBreaks, goal.center, 1, index});
    for (size_t i = 0; i < goal.structure->pieces.size(); ++i) {
        const Vec3 away = normalized(pieces[goal.first + i].current.position - goal.center);
        loosen(goal.first + static_cast<int>(i), push + away * random.between(0.8f, 2.2f), random.inBox(9));
    }
    crumbs.emit(goal.center, push, 120, 0.1f, 2.2f);
}

void World::Impl::explode(Vec3 center, float radius, float speed) {
    // The largest pieces first, so that a limit on solid ones leaves out the smallest.
    std::vector<int> order;
    for (size_t s = 0; s < structures.size(); ++s) {
        const auto& placed = structures[s];
        if (placed.isFragile) continue;
        const bool isGlass = placed.structure->pieces.front().material == Material::Glass;
        for (size_t i = 0; i < placed.structure->pieces.size(); ++i) {
            const int index = placed.first + static_cast<int>(i);
            const float distance = length(pieces[index].current.position - center);
            if (pieces[index].isLoose || distance > radius) continue;
            if (isGlass) {
                breakPane(static_cast<int>(s), pieces[index].current.position, normalized(pieces[index].current.position - center) * (speed * 0.4f));
                break;
            }
            order.push_back(index);
        }
    }
    std::stable_sort(order.begin(), order.end(), [&](int a, int b) { return pieces[a].shape->volume > pieces[b].shape->volume; });
    for (const int index : order) {
        const Vec3 away = pieces[index].current.position - center;
        const float falloff = 1 - 0.75f * smoothstep(0, radius, length(away));
        const Vec3 linear = normalized(away) * (speed * falloff * random.between(0.8f, 1.2f)) + Vec3{0, 1.2f * falloff, 0} + random.inBox(0.6f);
        loosenLater(length(away) / BLAST_WAVE, index, linear, random.inBox(7 * falloff));
    }
    // Pieces already in the air ride the blast too, and may hit what they would have missed.
    for (auto& piece : pieces) if (length(piece.current.position - center) < radius) piece.isHarmless = false;
    auto& bodies = system.GetBodyInterfaceNoLock();
    eachMover([&](Mover& mover) {
        const Vec3 away = mover.current.position - center;
        if (length(away) < radius) bodies.AddLinearVelocity(mover.body, toJolt(normalized(away) * (speed * 0.4f * (1 - length(away) / radius))));
    });
    crumbs.emit(center, {}, 160, 0.3f, speed * 0.8f);
}

void World::Impl::step() {
    clock += STEP;
    bool isChanged = false;
    for (size_t i = 0; i < pending.size();) {
        if (pending[i].time > clock) { ++i; continue; }
        const Pending due = pending[i];
        pending[i] = pending.back();
        pending.pop_back();
        loosen(due.piece, due.linear, due.angular);
        isChanged = true;
    }
    if (isChanged && pending.empty()) dropUnsupported();
    eachMover([](Mover& mover) { mover.previous = mover.current; });
    system.Update(STEP, 1, &memory, &jobs);
    const auto& bodies = system.GetBodyInterfaceNoLock();
    eachMover([&](Mover& mover) {
        if (!bodies.IsActive(mover.body)) return;
        RVec3 position;
        JPH::Quat rotation;
        bodies.GetPositionAndRotation(mover.body, position, rotation);
        mover.current = {fromJolt(JPH::Vec3(position)), fromJolt(rotation)};
    });
    handleContacts();
}

void World::Impl::run(float seconds) {
    const auto start = std::chrono::steady_clock::now();
    seconds = std::min(seconds, MAX_FRAME);
    flow += (target - flow) * (1 - std::exp(-seconds / (target < flow ? 0.1f : 0.16f)));
    if (std::abs(target - flow) < 0.004f) flow = target;
    if (target <= 0 && flow < 0.015f && !isFrozen) freeze();
    if (target > 0 && isFrozen) resume();
    if (isFrozen) {
        runFrozen(seconds);
    } else {
        accumulator += seconds * flow;
        int steps = 0;
        for (; accumulator >= STEP && steps < MAX_STEPS; ++steps) {
            step();
            accumulator -= STEP;
        }
        accumulator = std::min(accumulator, STEP);
        crumbs.advance(seconds * flow);
    }
    stepMs = std::chrono::duration<float, std::milli>(std::chrono::steady_clock::now() - start).count();
}

// A bullet goes through glass; the glass breaks around it.
bool World::Impl::isBulletInGlass(JPH::uint64 one, JPH::uint64 two) const {
    const auto isBullet = [](JPH::uint64 user) { return static_cast<Owner>(user >> 32) == Owner::Bullet; };
    const auto isGlass = [&](JPH::uint64 user) { return static_cast<Owner>(user >> 32) == Owner::Piece && pieces[static_cast<uint32_t>(user)].shape->material == Material::Glass; };
    return (isBullet(one) && isGlass(two)) || (isBullet(two) && isGlass(one));
}

void World::Impl::OnContactPersisted(const Body& a, const Body& b, const ContactManifold&, ContactSettings& settings) {
    if (isBulletInGlass(a.GetUserData(), b.GetUserData())) settings.mIsSensor = true;
}

void World::Impl::OnContactAdded(const Body& a, const Body& b, const ContactManifold& manifold, ContactSettings& settings) {
    const auto one = a.GetUserData(), two = b.GetUserData();
    const auto ownerOf = [](JPH::uint64 user) { return static_cast<Owner>(user >> 32); };
    if (isBulletInGlass(one, two)) settings.mIsSensor = true;
    const auto point = manifold.GetWorldSpaceContactPointOn1(0);
    const JPH::Vec3 velocity = a.GetPointVelocity(point) - b.GetPointVelocity(point);
    const float speed = std::abs(velocity.Dot(manifold.mWorldSpaceNormal));
    const bool isHand = ownerOf(one) == Owner::Hand || ownerOf(two) == Owner::Hand;
    const bool isBullet = ownerOf(one) == Owner::Bullet || ownerOf(two) == Owner::Bullet;
    if (speed < MIN_CONTACT_SPEED && !isHand && !isBullet) return;
    std::lock_guard guard(contactLock);
    contacts.push_back({one, two, fromJolt(JPH::Vec3(point)), speed, fromJolt(velocity)});
}

void World::Impl::hitByBullet(uint32_t index, const Contact& contact, JPH::uint64 other) {
    Bullet& bullet = bullets[index];
    const auto owner = static_cast<Owner>(other >> 32);
    const auto at = static_cast<uint32_t>(other);
    const Vec3 along = rotate(bullet.previous.rotation, {0, 1, 0});
    if (bullet.isSpent) return;
    if (owner == Owner::Piece) {
        Piece& piece = pieces[at];
        if (structures[piece.structure].isFragile) return breakGoal(piece.structure, along * 2.5f);
        if (piece.shape->material == Material::Glass) return breakPane(piece.structure, contact.position, along * 3.5f);
        for (size_t i = 0; i < pieces.size(); ++i) {
            if (pieces[i].isLoose || pieces[i].structure != piece.structure || length(pieces[i].current.position - contact.position) > 0.2f) continue;
            loosenLater(0, static_cast<int>(i), along * random.between(1.5f, 3), random.inBox(4));
        }
        events.push_back({Event::ConcreteHit, contact.position, 1, 0});
    } else if (owner == Owner::Plate && !plates[at].isHit) {
        plates[at].isHit = true;
        events.push_back({Event::PlateHit, contact.position, 1, static_cast<int>(at)});
    } else if (owner == Owner::Drum && drums[at].isWhole) {
        drums[at].isWhole = false;
        system.GetBodyInterfaceNoLock().RemoveBody(drums[at].body);
        events.push_back({Event::DrumBlast, drums[at].center, 1, static_cast<int>(at)});
        explode(drums[at].center, 2.4f, 9);
    } else {
        events.push_back({Event::MetalHit, contact.position, 0.8f, 0});
    }
    bullet.isSpent = true;
    system.GetBodyInterfaceNoLock().SetGravityFactor(bullet.body, 1);
    crumbs.emit(contact.position, along * -1.5f, 24, 0.02f, 1.8f);
}

void World::Impl::handleContacts() {
    // The threads report in any order; the scene must not depend on it.
    std::sort(contacts.begin(), contacts.end(), [](const Contact& a, const Contact& b) { return a.one != b.one ? a.one < b.one : a.two < b.two; });
    for (const auto& contact : contacts) {
        for (const auto& [self, other, side] : {std::tuple{contact.one, contact.two, 1.f}, std::tuple{contact.two, contact.one, -1.f}}) {
            const auto owner = static_cast<Owner>(self >> 32);
            const auto index = static_cast<uint32_t>(self);
            if (owner == Owner::Bullet) { hitByBullet(index, contact, other); continue; }
            if (owner != Owner::Piece || !pieces[index].isLoose || static_cast<Owner>(other >> 32) == Owner::Bullet) continue;
            const Structure::Piece& shape = *pieces[index].shape;
            const float push = contact.speed * shape.volume * densityOf(shape.material);
            if (static_cast<Owner>(other >> 32) == Owner::Piece) {
                const Piece& still = pieces[static_cast<uint32_t>(other)];
                if (!still.isLoose && structures[still.structure].isFragile && push > GOAL_LIMIT && !pieces[index].isHarmless) breakGoal(still.structure, contact.velocity * (0.25f * side));
                else if (!still.isLoose && still.shape->material == Material::Glass && push > PANE_LIMIT) breakPane(still.structure, contact.position, contact.velocity * (0.35f * side));
            }
            if (contact.speed > 2 && events.size() < 64) {
                events.push_back({shape.material == Material::Concrete ? Event::ConcreteHit : Event::GlassHit, contact.position, clamp01(push / 60), 0});
                if (shape.material == Material::Concrete && contact.speed > 4) crumbs.emit(contact.position, contact.velocity * (0.15f * side), 3, 0.03f, 0.9f);
            }
        }
    }
    contacts.clear();
}

World::World(const Config& config) : impl_(std::make_unique<Impl>(config)) {}
World::~World() = default;
void World::clear() { impl_->clear(); }
void World::setFlow(float target) { impl_->target = clamp01(target); }
void World::setHand(int side, const Hand& hand) { impl_->hands[side & 1] = hand; }
bool World::isHolding(int side) const { return impl_->grips[side & 1].mover != nullptr; }
void World::setSolidLimit(int pieces) { impl_->solidLimit = std::max(500, pieces); }
Crumbs& World::crumbs() { return impl_->crumbs; }
void World::advance(float seconds) { impl_->run(seconds); }
void World::explode(Vec3 center, float radius, float speed) { impl_->explode(center, radius, speed); }
int World::pieceCount() const { return static_cast<int>(impl_->pieces.size()); }
std::vector<Event> World::takeEvents() { return std::exchange(impl_->events, {}); }
bool World::isDrumWhole(int drum) const { return impl_->drums.at(drum).isWhole; }

void World::addBox(Vec3 center, Vec3 half) {
    BodyCreationSettings box(new BoxShape(toJolt(half), 0.01f), RVec3(toJolt(center)), JPH::Quat::sIdentity(), EMotionType::Static, layer::Room);
    box.mFriction = 0.7f;
    box.mUserData = tag(Owner::Room, 0);
    impl_->makeBody(box);
}

int World::addStructure(std::shared_ptr<const Structure> structure, const Pose& pose, bool isFragile) {
    const int first = pieceCount();
    if (first + structure->pieces.size() > MAX_PIECES) throw std::length_error("world: too many pieces");
    const auto& shapes = shapesOf(structure);
    Vec3 low{1e9f, 1e9f, 1e9f}, high{-1e9f, -1e9f, -1e9f};
    for (size_t i = 0; i < structure->pieces.size(); ++i) {
        const auto& shape = structure->pieces[i];
        Impl::Piece piece;
        piece.shape = &shape;
        piece.structure = static_cast<int>(impl_->structures.size());
        piece.radius = radiusOf(shape);
        piece.current = piece.previous = {pose.position + rotate(pose.rotation, shape.center), pose.rotation};
        BodyCreationSettings body(shapes[i], RVec3(toJolt(piece.current.position)), toJolt(pose.rotation), EMotionType::Static, layer::Anchored);
        body.mAllowDynamicOrKinematic = true;
        body.mFriction = 0.6f;
        body.mRestitution = shape.material == Material::Concrete ? 0.08f : 0.2f;
        body.mLinearDamping = body.mAngularDamping = LOOSE_DAMPING;
        body.mUserData = tag(Owner::Piece, static_cast<uint32_t>(first + i));
        piece.body = impl_->makeBody(body);
        const Vec3 at = piece.current.position;
        low = {std::min(low.x, at.x), std::min(low.y, at.y), std::min(low.z, at.z)};
        high = {std::max(high.x, at.x), std::max(high.y, at.y), std::max(high.z, at.z)};
        impl_->pieces.push_back(piece);
    }
    const Vec3 size = high - low;
    const float radius = std::max(size.x, size.z) / 2 + 0.02f;
    impl_->structures.push_back({structure, first, pose, isFragile, false, radius, std::max(0.f, size.y / 2 - radius), mix(low, high, 0.5f)});
    return first;
}

int World::addPlate(const Pose& pose, float radius) {
    const int index = static_cast<int>(impl_->plates.size());
    BodyCreationSettings plate(new CylinderShape(0.03f, radius, 0.01f), RVec3(toJolt(pose.position)), toJolt(pose.rotation), EMotionType::Static, layer::Room);
    plate.mUserData = tag(Owner::Plate, index);
    impl_->makeBody(plate);
    impl_->plates.push_back({pose, radius});
    return index;
}

int World::addDrum(const Pose& pose, float radius, float halfHeight) {
    const int index = static_cast<int>(impl_->drums.size());
    BodyCreationSettings drum(new CylinderShape(halfHeight, radius, 0.01f), RVec3(toJolt(pose.position)), toJolt(pose.rotation), EMotionType::Static, layer::Room);
    drum.mUserData = tag(Owner::Drum, index);
    impl_->drums.push_back({impl_->makeBody(drum), pose.position});
    return index;
}

void World::fire(Vec3 from, Vec3 direction, float speed) {
    if (impl_->bullets.size() >= MAX_BULLETS) return;
    const auto along = toJolt(normalized(direction));
    Impl::Bullet bullet;
    bullet.speed = speed;
    bullet.radius = 0.05f;
    bullet.current = bullet.previous = {from, fromJolt(JPH::Quat::sFromTo(JPH::Vec3::sAxisY(), along))};
    BodyCreationSettings body(new CapsuleShape(0.03f, 0.016f), RVec3(toJolt(from)), toJolt(bullet.current.rotation), EMotionType::Dynamic, layer::Bullet);
    body.mMotionQuality = EMotionQuality::LinearCast;
    body.mGravityFactor = 0; // a straight path is one a player can aim
    body.mLinearDamping = body.mAngularDamping = 0;
    body.mOverrideMassProperties = EOverrideMassProperties::CalculateInertia;
    body.mMassPropertiesOverride.mMass = 0.5f;
    body.mLinearVelocity = along * speed;
    body.mUserData = tag(Owner::Bullet, static_cast<uint32_t>(impl_->bullets.size()));
    bullet.body = impl_->makeBody(body);
    impl_->bullets.push_back(bullet);
    impl_->events.push_back({Event::Shot, from, 1, 0});
}

void World::writePieces(float* out) const {
    const float t = impl_->isFrozen ? 1 : clamp01(impl_->accumulator / STEP);
    for (const auto& placed : impl_->structures) {
        const auto first = impl_->pieces.begin() + placed.first, last = first + placed.structure->pieces.size();
        const bool isWhole = std::none_of(first, last, [](const auto& piece) { return piece.isLoose; });
        for (auto piece = first; piece != last; ++piece) {
            const Pose pose = piece->isLoose ? mix(piece->previous, piece->current, t) : piece->current;
            const float values[8] = {pose.position.x, pose.position.y, pose.position.z, isWhole ? -1 : piece->threat, pose.rotation.x, pose.rotation.y, pose.rotation.z, pose.rotation.w};
            out = std::copy(std::begin(values), std::end(values), out);
        }
    }
}

std::vector<BulletView> World::bullets() const {
    const float t = impl_->isFrozen ? 1 : clamp01(impl_->accumulator / STEP);
    std::vector<BulletView> views;
    for (const auto& bullet : impl_->bullets) {
        const bool isHeld = impl_->grips[0].mover == &bullet || impl_->grips[1].mover == &bullet;
        views.push_back({mix(bullet.previous, bullet.current, t), bullet.speed, bullet.plate, isHeld, bullet.isSpent});
    }
    return views;
}

Stats World::stats() const {
    int loose = 0;
    for (const auto& piece : impl_->pieces) loose += piece.isLoose;
    return {pieceCount(), loose, static_cast<int>(impl_->system.GetNumActiveBodies(EBodyType::RigidBody)), impl_->crumbs.alive(), impl_->threats, impl_->stepMs, impl_->flow, impl_->isFrozen};
}

} // namespace lab
