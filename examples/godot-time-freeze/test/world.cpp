// The game's rules on the physics core alone, without an engine or a headset.
#include "../src/native/sim/world.hpp"

#include <algorithm>
#include <cstdio>
#include <ctime>
#include <cstdlib>
#include <cstring>
#include <fstream>
#include <functional>
#include <stdexcept>
#include <string>

using namespace lab;

namespace {

std::string assets;

#define CHECK(condition) \
    do { \
        if (!(condition)) throw std::runtime_error(std::string(#condition) + " at line " + std::to_string(__LINE__)); \
    } while (0)

std::vector<std::byte> bytesOf(const std::string& name) {
    std::ifstream file(assets + "/" + name + ".tfs", std::ios::binary);
    const std::string text{std::istreambuf_iterator<char>(file), {}};
    std::vector<std::byte> bytes(text.size());
    std::memcpy(bytes.data(), text.data(), text.size());
    return bytes;
}

std::shared_ptr<const Structure> load(const std::string& name) { return parseStructure(bytesOf(name)); }

struct Lab {
    World world{World::Config{}};
    int wall = -1, vase = -1;
    std::vector<Event> events;

    explicit Lab(bool hasWall = true, bool hasVase = true) {
        world.addBox({0, -0.5f, -3}, {5, 0.5f, 7});
        world.addBox({0, 4.5f, -3}, {5, 0.5f, 7});
        world.addBox({0, 2, -9.5f}, {5, 3, 0.5f});
        world.addBox({0, 2, 3.5f}, {5, 3, 0.5f});
        world.addBox({-4.5f, 2, -3}, {0.5f, 3, 7});
        world.addBox({4.5f, 2, -3}, {0.5f, 3, 7});
        if (hasWall) wall = world.addStructure(load("wall"), {{0, 0, -5.2f}, {}}, false);
        world.addBox({0, 0.5f, -2.2f}, {0.16f, 0.5f, 0.16f});
        if (hasVase) vase = world.addStructure(load("vase"), {{0, 1, -2.2f}, {}}, true);
    }
    void run(float seconds, const std::function<void()>& each = [] {}) {
        for (float t = 0; t < seconds; t += 1.f / 72) {
            each();
            world.advance(1.f / 72);
            const auto now = world.takeEvents();
            events.insert(events.end(), now.begin(), now.end());
        }
    }
    int count(Event::Kind kind) const { return static_cast<int>(std::count_if(events.begin(), events.end(), [&](const Event& e) { return e.kind == kind; })); }
    std::vector<float> pieces() const {
        std::vector<float> out(world.pieceCount() * 8);
        world.writePieces(out.data());
        return out;
    }
    void blast() { world.explode({0, 1.3f, -5.9f}, 2.1f, 13); }
    // Slow from the first moment, as in the game.
    void freezeAfter(float slowSeconds) {
        world.setFlow(0.25f);
        blast();
        run(slowSeconds);
        world.setFlow(0);
        run(1);
    }
};

Hand handAt(Vec3 palm, bool isGrabbing = false, Quat turn = {}) {
    Hand hand;
    hand.isTracked = true;
    hand.isGrabbing = isGrabbing;
    hand.palm = {palm, turn};
    hand.points.fill(palm);
    return hand;
}

void standsUntilTheBlast() {
    Lab lab;
    const auto before = lab.pieces();
    lab.run(2);
    CHECK(lab.pieces() == before);
    // -1 tells the shaders to hide the cracks of what is whole.
    CHECK(before[3] == -1);
    lab.blast();
    lab.run(0.1f);
    CHECK(lab.pieces()[3] >= 0);
    const auto vase = lab.pieces();
    CHECK(vase[vase.size() - 5] == -1);
}

void nothingFallsByItself() {
    Lab lab;
    lab.run(1);
    CHECK(lab.world.stats().loose == 0);
    CHECK(lab.count(Event::GoalBreaks) == 0);
}

void theBlastBreaksTheVase() {
    Lab lab;
    lab.world.setFlow(0.25f);
    lab.blast();
    lab.run(1.5f);
    lab.world.setFlow(1);
    lab.run(5);
    CHECK(lab.world.stats().loose > 250);
    CHECK(lab.count(Event::GoalBreaks) == 1);
    // Everything stayed in the room and came to rest.
    const auto pieces = lab.pieces();
    for (size_t i = 0; i < pieces.size(); i += 8) {
        CHECK(std::abs(pieces[i]) < 4.2f && pieces[i + 1] > -0.2f && pieces[i + 1] < 4.2f && pieces[i + 2] > -9.2f && pieces[i + 2] < 3.2f);
    }
    std::printf("    loose %d, awake at the end %d\n", lab.world.stats().loose, lab.world.stats().awake);
}

void frozenTimeStandsStill() {
    Lab lab;
    lab.freezeAfter(0.6f);
    CHECK(lab.world.stats().isFrozen);
    const auto before = lab.pieces();
    lab.run(3);
    const auto after = lab.pieces();
    float moved = 0;
    for (size_t i = 0; i < before.size(); i += 8) moved = std::max(moved, length({after[i] - before[i], after[i + 1] - before[i + 1], after[i + 2] - before[i + 2]}));
    std::printf("    moved %.5f m in 3 s, threats %d, awake %d\n", moved, lab.world.stats().threats, lab.world.stats().awake);
    CHECK(moved < 1e-4f);
    CHECK(lab.world.stats().awake == 0);
    CHECK(lab.world.stats().threats > 0);
    CHECK(lab.world.stats().threats < 40);
    // And runs on from there.
    lab.world.setFlow(1);
    lab.run(3);
    CHECK(lab.count(Event::GoalBreaks) == 1);
}

// Sweeps a palm sideways through each threat, as a player does. Returns how many it moved.
int clearThreats(Lab& lab) {
    int pushes = 0;
    for (int round = 0; round < 60 && lab.world.stats().threats > 0; ++round) {
        const auto pieces = lab.pieces();
        for (size_t i = 0; i < pieces.size(); i += 8) {
            if (pieces[i + 3] <= 0.5f) continue;
            const Vec3 at{pieces[i], pieces[i + 1], pieces[i + 2]};
            const float side = at.x < 0 ? -1.f : 1.f;
            float t = 0;
            lab.run(0.45f, [&] {
                lab.world.setHand(1, handAt(at + Vec3{side * (-0.22f + t * 1.4f), 0, 0}));
                t += 1.f / 72;
            });
            lab.world.setHand(1, {});
            lab.run(0.1f);
            ++pushes;
            break;
        }
    }
    return pushes;
}

void pushedPiecesMissTheVase() {
    Lab lab;
    lab.freezeAfter(0.6f);
    const int before = lab.world.stats().threats;
    const int pushes = clearThreats(lab);
    std::printf("    threats %d, pushes %d, left %d, touches felt %d\n", before, pushes, lab.world.stats().threats, lab.count(Event::HandTouch));
    CHECK(lab.world.stats().threats == 0);
    CHECK(lab.count(Event::HandTouch) > 0);
    lab.world.setFlow(1);
    lab.run(4);
    CHECK(lab.count(Event::GoalBreaks) == 0);
}

void aTurnedBulletHitsThePlate() {
    Lab lab(false);
    lab.world.addPlate({{3, 1.6f, -4}, {0, 0, 0.7071068f, 0.7071068f}}, 0.25f);
    lab.world.setFlow(0.25f);
    lab.world.fire({0, 1.25f, -7}, {0, 0, 1}, 22);
    lab.run(0.5f);
    lab.world.setFlow(0);
    lab.run(1);
    const auto at = lab.world.bullets()[0].pose.position;
    std::printf("    bullet stopped at z %.2f\n", at.z);
    CHECK(at.z > -6.5f && at.z < -2.5f);
    // Grab it, turn the wrist until its nose points at the plate, let go.
    const Vec3 to = normalized(Vec3{3, 1.6f, -4} - at);
    const float angle = std::atan2(to.x, to.z);
    float t = 0;
    lab.run(1, [&] {
        t = std::min(1.f, t + 1.f / 60);
        lab.world.setHand(1, handAt(at + Vec3{0, 0.02f, 0}, t > 0.05f, {0, std::sin(angle * t / 2), 0, std::cos(angle * t / 2)}));
    });
    CHECK(lab.world.bullets()[0].isHeld);
    CHECK(lab.world.bullets()[0].plate == 0);
    lab.world.setHand(1, {});
    lab.run(0.2f);
    std::vector<float> paths;
    lab.world.writePaths(paths);
    CHECK(!paths.empty() && paths[3] == 2);
    lab.world.setFlow(1);
    lab.run(2);
    CHECK(lab.count(Event::PlateHit) == 1);
    CHECK(lab.count(Event::GoalBreaks) == 0);
}

void steelInTheWayHidesAPlate() {
    Lab lab(false, false);
    lab.world.addPlate({{3, 1.6f, -4}, {0, 0, 0.7071068f, 0.7071068f}}, 0.25f);
    lab.world.addBox({1.5f, 1.6f, -3.3f}, {0.03f, 1.6f, 0.6f});
    lab.world.setFlow(0.25f);
    lab.world.fire({0, 1.25f, -7}, {0, 0, 1}, 22);
    lab.run(0.5f);
    lab.world.setFlow(0);
    lab.run(1);
    const auto at = lab.world.bullets()[0].pose.position;
    const Vec3 to = normalized(Vec3{3, 1.6f, -4} - at);
    const float angle = std::atan2(to.x, to.z);
    float t = 0;
    lab.run(1, [&] {
        t = std::min(1.f, t + 1.f / 60);
        lab.world.setHand(1, handAt(at, t > 0.05f, {0, std::sin(angle * t / 2), 0, std::cos(angle * t / 2)}));
    });
    CHECK(lab.world.bullets()[0].isHeld);
    CHECK(lab.world.bullets()[0].plate == -1);
    std::vector<float> paths;
    lab.world.writePaths(paths);
    float farthest = 0;
    for (size_t i = 0; i < paths.size(); i += 4) farthest = std::max(farthest, paths[i]);
    CHECK(farthest > 1 && farthest < 1.5f);
}

void aBulletAtTheVaseIsAThreat() {
    Lab lab(false);
    lab.world.setFlow(0.25f);
    lab.world.fire({0, 1.25f, -7}, {0, 0, 1}, 22);
    lab.run(0.5f);
    lab.world.setFlow(0);
    lab.run(1);
    CHECK(lab.world.stats().threats == 1);
    // Its path ends at the vase.
    std::vector<float> paths;
    lab.world.writePaths(paths);
    for (size_t i = 0; i < paths.size(); i += 4) CHECK(paths[i + 2] < -2.1f && paths[i + 3] == 0);
}

void fingersDoNotKnockABulletAway() {
    Lab lab(false);
    lab.world.setFlow(0.25f);
    lab.world.fire({0, 1.25f, -7}, {0, 0, 1}, 22);
    lab.run(0.5f);
    lab.world.setFlow(0);
    lab.run(1);
    const auto at = lab.world.bullets()[0].pose.position;
    float t = 0;
    lab.run(0.5f, [&] { lab.world.setHand(1, handAt(at, (t += 1.f / 60) > 0.05f, {0, 0, 0, 1})); });
    CHECK(lab.world.bullets()[0].isHeld);
    const auto held = lab.world.bullets()[0].pose.position;
    // The fingers open through the bullet and the hand goes away.
    t = 0;
    lab.run(1, [&] {
        t += 1.f / 60;
        Hand hand = handAt(at + Vec3{0, 0, std::max(0.f, t - 0.3f)}, false, {0, 0, 0, 1});
        for (int i = 6; i < Hand::POINTS; ++i) hand.points[i] = hand.points[i] + Vec3{0.03f * std::min(1.f, t * 8), 0, 0};
        lab.world.setHand(1, hand);
    });
    CHECK(!lab.world.bullets()[0].isHeld);
    CHECK(length(lab.world.bullets()[0].pose.position - held) < 0.001f);
}

// A bullet that hangs beside a piece of the wall.
void hangABulletInDebris(Lab& lab) {
    lab.world.addPlate({{3.6f, 1.5f, -3.4f}, {0, 0, 0.7071068f, 0.7071068f}}, 0.25f);
    lab.world.setFlow(0.25f);
    lab.blast();
    lab.run(0.5f);
    Vec3 nearest{99, 99, 99};
    const auto pieces = lab.pieces();
    for (size_t i = 0; i < pieces.size(); i += 8) {
        const Vec3 at{pieces[i], pieces[i + 1], pieces[i + 2]};
        if (length(at - Vec3{0, 1.3f, -4}) < length(nearest - Vec3{0, 1.3f, -4})) nearest = at;
    }
    lab.world.fire(nearest + Vec3{0.2f, 0, -0.1f}, {0, 0, 1}, 22);
    lab.run(0.014f);
    lab.world.setFlow(0);
    lab.run(1);
}

void debrisDoesNotKnockABulletAway() {
    Lab lab(true, false);
    hangABulletInDebris(lab);
    const auto before = lab.pieces();
    const auto at = lab.world.bullets()[0].pose;
    Vec3 piece{99, 99, 99};
    for (size_t i = 0; i < before.size(); i += 8) {
        const Vec3 one{before[i], before[i + 1], before[i + 2]};
        if (length(one - at.position) < length(piece - at.position)) piece = one;
    }
    const Vec3 along = normalized(at.position - piece);
    float t = 0;
    lab.run(2, [&] { lab.world.setHand(1, handAt(piece + along * (-0.3f + (t += 1.f / 72) * 0.4f))); });
    CHECK(lab.pieces() != before);
    CHECK(length(lab.world.bullets()[0].pose.position - at.position) < 0.001f);
    CHECK(std::abs(lab.world.bullets()[0].pose.rotation.w - at.rotation.w) < 0.001f);
}

void debrisDoesNotStopABulletOnTarget() {
    Lab lab(true, false);
    hangABulletInDebris(lab);
    const auto at = lab.world.bullets()[0].pose.position;
    const Vec3 to = normalized(Vec3{3.6f, 1.5f, -3.4f} - at);
    const float angle = std::atan2(to.x, to.z);
    float t = 0;
    lab.run(1, [&] {
        t = std::min(1.f, t + 1.f / 60);
        lab.world.setHand(1, handAt(at, t > 0.05f, {0, std::sin(angle * t / 2), 0, std::cos(angle * t / 2)}));
    });
    CHECK(lab.world.bullets()[0].plate == 0);
    lab.world.setHand(1, {});
    lab.run(0.1f);
    lab.world.setFlow(1);
    lab.run(1);
    CHECK(lab.count(Event::PlateHit) == 1);
}

void anUntouchedBulletBreaksGlassAndTheVase() {
    Lab lab(false);
    lab.world.addStructure(load("pane"), {{0, 0, -4}, {}}, false);
    lab.world.fire({0, 1.2f, -7}, {0, 0, 1}, 22);
    lab.run(3);
    CHECK(lab.count(Event::GlassBreaks) == 1);
    CHECK(lab.count(Event::GoalBreaks) == 1);
    CHECK(lab.world.stats().loose > 120);
}

void aLevelStartsOverTheSame() {
    Lab lab;
    lab.blast();
    lab.run(1);
    const auto first = lab.pieces();
    lab.world.clear();
    CHECK(lab.world.pieceCount() == 0);
    lab.world.addBox({0, -0.5f, -3}, {5, 0.5f, 7});
    lab.world.addStructure(load("wall"), {{0, 0, -5.2f}, {}}, false);
    lab.run(0.5f);
    CHECK(lab.world.stats().loose == 0);
    CHECK(first.size() > 0);
}

void aSolidLimitKeepsFiveHundred() {
    Lab lab;
    for (const float x : {-2.9f, 2.9f}) lab.world.addStructure(load("pillar"), {{x, 0, -4.6f}, {}}, false);
    lab.world.setSolidLimit(10);
    lab.world.explode({0, 1.3f, -5.9f}, 6, 13);
    lab.run(3);
    CHECK(lab.world.stats().loose > 600);
    const auto pieces = lab.pieces();
    for (size_t i = 0; i < pieces.size(); i += 8) CHECK(pieces[i + 1] > -0.3f);
}

void aDamagedFileIsRefused() {
    auto bytes = bytesOf("vase");
    const auto isRefused = [](std::span<const std::byte> file) {
        try { parseStructure(file); } catch (const std::runtime_error&) { return true; }
        return false;
    };
    CHECK(isRefused(std::span(bytes).first(bytes.size() / 2)));
    CHECK(isRefused(std::span(bytes).first(3)));
    auto wrong = bytes;
    std::fill(wrong.end() - 4, wrong.end(), std::byte{0xff});
    CHECK(isRefused(wrong));
}

// The worst level at full speed. Its times say nothing about a headset by themselves.
// Processor time of every thread, which a busy machine does not stretch as it does the clock.
float processorMs() {
    timespec now;
    clock_gettime(CLOCK_PROCESS_CPUTIME_ID, &now);
    return static_cast<float>(now.tv_sec % 1000) * 1000 + static_cast<float>(now.tv_nsec) / 1e6f;
}

void measure() {
    for (const int threads : {1, 2, 3}) {
        World world({threads, 6000});
        world.addBox({0, -0.5f, -3}, {5, 0.5f, 7});
        for (const float x : {-4.5f, 4.5f}) world.addBox({x, 2, -3}, {0.5f, 3, 7});
        world.addBox({0, 2, -9.5f}, {5, 3, 0.5f});
        world.addStructure(load("wall"), {{0, 0, -5.2f}, {}}, false);
        for (const float x : {-2.9f, 2.9f}) world.addStructure(load("pillar"), {{x, 0, -4.6f}, {}}, false);
        for (const float x : {-2.1f, 2.1f}) world.addStructure(load("pane"), {{x, 0, -3.8f}, {}}, false);
        world.explode({0, 1.3f, -5.9f}, 4.5f, 13);
        std::vector<float> times, work;
        for (int i = 0; i < 72 * 10; ++i) {
            const float before = processorMs();
            world.advance(1.f / 72);
            work.push_back(processorMs() - before);
            times.push_back(world.stats().stepMs);
        }
        std::sort(times.begin(), times.end());
        std::sort(work.begin(), work.end());
        std::printf("threads %d: %d of %d pieces loose, step median %.2f ms, 95%% %.2f ms, worst %.2f ms; processor median %.2f ms, 95%% %.2f ms, worst %.2f ms\n", threads, world.stats().loose, world.stats().pieces,
            times[times.size() / 2], times[times.size() * 95 / 100], times.back(), work[work.size() / 2], work[work.size() * 95 / 100], work.back());
    }
}

} // namespace

int main(int count, char** arguments) {
    assets = arguments[1];
    if (count > 2 && std::string(arguments[2]) == "measure") return measure(), 0;
    int failed = 0;
#define RUN(test) \
    try { test(); std::printf("ok %s\n", #test); } \
    catch (const std::exception& error) { std::printf("FAILED %s: %s\n", #test, error.what()); ++failed; }
    RUN(standsUntilTheBlast)
    RUN(nothingFallsByItself)
    RUN(theBlastBreaksTheVase)
    RUN(frozenTimeStandsStill)
    RUN(pushedPiecesMissTheVase)
    RUN(aTurnedBulletHitsThePlate)
    RUN(steelInTheWayHidesAPlate)
    RUN(aBulletAtTheVaseIsAThreat)
    RUN(fingersDoNotKnockABulletAway)
    RUN(debrisDoesNotKnockABulletAway)
    RUN(debrisDoesNotStopABulletOnTarget)
    RUN(anUntouchedBulletBreaksGlassAndTheVase)
    RUN(aLevelStartsOverTheSame)
    RUN(aSolidLimitKeepsFiveHundred)
    RUN(aDamagedFileIsRefused)
    return failed ? 1 : 0;
}
