#pragma once

#include "crumbs.hpp"
#include "structure.hpp"

#include <array>
#include <memory>
#include <vector>

namespace lab {

// What happened since the last look, for sounds, haptics and the score.
struct Event {
    enum Kind { ConcreteHit, GlassHit, MetalHit, GlassBreaks, GoalBreaks, PlateHit, DrumBlast, HandTouch, Shot };
    Kind kind;
    Vec3 position;
    float strength;
    int index; // the plate, the goal or the hand
};

struct Hand {
    static constexpr int POINTS = 20; // the palm, five knuckles, five fingertips, nine joints between them
    bool isTracked = false;
    bool isGrabbing = false;
    Pose palm;
    std::array<Vec3, POINTS> points{};
    float size = 1; // a hand far out is larger
};

struct BulletView {
    Pose pose;
    float speed;
    int plate; // the plate its path reaches, or -1
    bool isHeld;
    bool isSpent;
};

struct Stats {
    int pieces, loose, awake, crumbs, threats;
    float stepMs; // the last advance()
    float flow;
    bool isFrozen;
};

// One room, its breakable structures and the flow of time in it. No engine types, so that it can run anywhere.
class World {
public:
    struct Config {
        int threads = 2;
        int crumbs = 6000;
        Crumbs::Room room{{-4, 0, -9}, {4, 4, 3}};
    };

    explicit World(const Config& config);
    ~World();
    World(const World&) = delete;
    World& operator=(const World&) = delete;

    void clear();
    void addBox(Vec3 center, Vec3 half);
    // Returns its first piece's number. A fragile one is a goal: any hard hit breaks all of it.
    int addStructure(std::shared_ptr<const Structure> structure, const Pose& pose, bool isFragile);
    int addPlate(const Pose& pose, float radius);
    int addDrum(const Pose& pose, float radius, float halfHeight);

    void explode(Vec3 center, float radius, float speed);
    void fire(Vec3 from, Vec3 direction, float speed);

    // 1 runs, 0 stands still; the world slides to it.
    void setFlow(float target);
    void setHand(int side, const Hand& hand);
    bool isHolding(int side) const;
    // Fewer pieces with full collisions, down to 500; the rest only meet the room.
    void setSolidLimit(int pieces);
    Crumbs& crumbs();

    void advance(float seconds);

    // Eight floats for each piece: its place, how much it threatens a goal (0 to 1, or -1 where hidden), its rotation.
    void writePieces(float* out) const;
    int pieceCount() const;
    std::vector<BulletView> bullets() const;
    // Points along the paths of bullets and threats, four floats each: a place and the path's kind (0 threat, 1 bullet, 2 on target).
    void writePaths(std::vector<float>& out) const;
    std::vector<Event> takeEvents();
    Stats stats() const;
    bool isDrumWhole(int drum) const;

private:
    struct Impl;
    std::unique_ptr<Impl> impl_;
};

} // namespace lab
