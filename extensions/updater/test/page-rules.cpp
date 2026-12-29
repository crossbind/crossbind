// Walks every order of events up to a depth, over the rules the app follows, and checks what must always hold. The same
// walk over rules broken on purpose has to find each fault.
#include "../native/page_rules.h"
#include "../native/version.h"

#include <algorithm>
#include <cstdio>
#include <functional>
#include <map>
#include <set>
#include <sstream>
#include <string>
#include <vector>

using namespace crossbind::updater;

namespace {

constexpr int DEPTH = 9;
// In semver's order, which is not the order of their text. The app starts as the first.
const std::vector<std::string> VERSIONS = {"1.9.0", "1.10.0-beta.2", "1.10.0-beta.10", "1.10.0"};

struct Rules {
    std::function<Shown(const State &, const App &)> start = crossbind::updater::start;
    std::function<State(const State &, const std::string &)> ready = crossbind::updater::ready;
    std::function<Shown(const State &, const std::string &, const App &)> failed = crossbind::updater::failed;
    std::function<bool(const State &, const App &, const std::string &)> isOffered = crossbind::updater::isOffered;
    std::function<std::vector<std::string>(const State &)> kept = crossbind::updater::kept;
};

struct World {
    State state;
    App app;
    std::string shown;
    bool isRunning = false;
    bool isReady = false;
    std::map<std::string, int> shows;
    std::set<std::string> files;
    std::set<std::string> takenBack;
};

std::string keyOf(const World &world) {
    std::ostringstream key;
    key << textOf(world.state) << world.app.version << world.app.native << '/' << world.shown << '/' << world.isRunning << world.isReady;
    for (const auto &[page, times] : world.shows) key << '/' << page << times;
    for (const auto &file : world.files) key << '/' << file;
    return key.str();
}

struct Walk {
    size_t count = 0;
    std::set<std::string> problems;
};

Walk walk(const Rules &rules, const std::set<std::string> &broken) {
    Walk result;
    const auto appear = [&](World world, const Shown &shown) {
        world.state = shown.state;
        world.shown = shown.version;
        world.isRunning = true;
        world.isReady = false;
        if (broken.contains(shown.version)) world.shows[world.app.native + shown.version] += 1;
        if (!shown.takenBack.empty()) world.takenBack.insert(shown.takenBack);
        return world;
    };
    const auto next = [&](const World &world) {
        std::vector<World> after;
        if (!world.isRunning) {
            World begun = appear(world, rules.start(world.state, world.app));
            const std::vector<std::string> kept = rules.kept(begun.state);
            std::erase_if(begun.files, [&](const auto &file) { return std::find(kept.begin(), kept.end(), file) == kept.end(); });
            after.push_back(begun);
            for (const auto &version : VERSIONS) {
                if (!isNewer(version, world.app.version)) continue;
                for (const char *native : {"a", "b"}) {
                    World updated = world;
                    updated.app = {version, native};
                    after.push_back(updated);
                }
            }
            return after;
        }
        World ended = world;
        ended.isRunning = false;
        after.push_back(ended);
        if (!world.isReady && !broken.contains(world.shown)) {
            World said = world;
            said.state = rules.ready(world.state, world.shown);
            said.isReady = true;
            after.push_back(said);
        }
        if (!world.isReady) {
            const Shown shown = rules.failed(world.state, world.shown, world.app);
            World same = world;
            same.state = shown.state;
            after.push_back(shown.version == world.shown && shown.takenBack.empty() ? same : appear(world, shown));
        }
        for (const auto &version : VERSIONS) {
            if (!rules.isOffered(world.state, world.app, version)) continue;
            World has = world;
            has.state = installed(world.state, version);
            has.files.insert(version);
            after.push_back(has);
            after.push_back(appear(has, rules.start(has.state, has.app)));
        }
        return after;
    };
    const auto check = [&](const World &world, const World &from) {
        const auto wrong = [&](bool is, const char *problem) {
            if (is) result.problems.insert(problem);
        };
        const std::vector<std::string> kept = rules.kept(world.state);
        const auto isGone = [&](const std::string &version) { return !version.empty() && !world.files.contains(version); };
        wrong(world.isRunning && world.state.native != world.app.native, "a page of another native part");
        wrong(world.isRunning && !world.shown.empty() && !isNewer(world.shown, world.app.version), "a page no newer than the one inside the app");
        wrong(world.isRunning && (isGone(world.shown) || std::any_of(kept.begin(), kept.end(), isGone)), "a page whose files are gone");
        wrong(std::any_of(world.shows.begin(), world.shows.end(), [](const auto &shown) { return shown.second > MAX_STARTS; }), "a broken page shown too often");
        wrong(broken.contains(world.state.good), "a broken page kept as good");
        wrong(from.isRunning && world.isRunning && from.app.version == world.app.version && from.app.native == world.app.native &&
                  !from.state.good.empty() && world.state.good.empty(), "a good page lost");
        wrong(world.takenBack.contains(world.shown), "a page shown again after it was taken back");
        wrong(!(stateOf(textOf(world.state)) == world.state), "a state its file does not give back");
    };
    std::set<std::string> seen;
    std::vector<World> edge = {World{.app = {VERSIONS[0], "a"}}};
    for (int depth = 0; depth <= DEPTH; depth += 1) {
        std::vector<World> following;
        for (const World &world : edge) {
            for (const World &one : next(world)) {
                check(one, world);
                if (!seen.insert(keyOf(one)).second) continue;
                following.push_back(one);
            }
        }
        edge = std::move(following);
    }
    result.count = seen.size();
    return result;
}

bool isFine = true;

void expect(bool is, const std::string &what) {
    if (is) return;
    isFine = false;
    std::printf("FAIL: %s\n", what.c_str());
}

std::string joined(const std::set<std::string> &all) {
    std::string text;
    for (const auto &one : all) text += (text.empty() ? "" : "; ") + one;
    return text;
}

void versions() {
    // semver.org's own order of prereleases.
    const std::vector<std::string> ordered = {"0.9.10", "1.0.0-alpha", "1.0.0-alpha.1", "1.0.0-alpha.beta", "1.0.0-beta", "1.0.0-beta.2",
        "1.0.0-beta.11", "1.0.0-rc.1", "1.0.0", "1.0.1", "1.2.0", "1.10.0", "2.0.0", "10.0.0", "99999999999999999999.0.0"};
    for (size_t a = 0; a < ordered.size(); a += 1) {
        for (size_t b = 0; b < ordered.size(); b += 1) expect(isNewer(ordered[a], ordered[b]) == (a > b), ordered[a] + " against " + ordered[b]);
    }
    expect(!isNewer("1.0.0+2", "1.0.0+1") && !isNewer("1.0.0+1", "1.0.0+2"), "build metadata does not count");
    for (const char *text : {"", "1", "1.2", "1.2.3.4", "1.2.x", "v1.2.3", "1.2.3-", "1.2.3+", "1.2.3-a..b", "1.2.3 ", "1.2.3/../x"}) {
        expect(!isVersion(text), std::string("no version: ") + text);
    }
}

void states() {
    const State state{"3fa9", "1.2.0", "1.3.0-beta.1", 2, "1.3.0-beta.1"};
    const std::string text = textOf(state);
    expect(stateOf(text) == state, "a state's text gives it back");
    // A file cut short at any byte is no other state.
    for (size_t size = 0; size + 1 < text.size(); size += 1) expect(stateOf(text.substr(0, size)) == State{}, "a text cut at " + std::to_string(size));
    for (const char *damaged : {"good ../../x\nstarts 0\nend\n", "starts 9\nend\n", "starts -1\nend\n", "native a\nend\n"}) {
        expect(stateOf(damaged) == State{}, std::string("a damaged text: ") + damaged);
    }
}

}  // namespace

int main() {
    versions();
    states();
    const std::vector<std::set<std::string>> cases = {{}, {VERSIONS[1]}, {VERSIONS[2]}, {VERSIONS[1], VERSIONS[2]}, {VERSIONS[1], VERSIONS[2], VERSIONS[3]}};
    for (const auto &broken : cases) {
        const Walk walked = walk({}, broken);
        std::printf("broken [%s]: %zu worlds\n", joined(broken).c_str(), walked.count);
        expect(walked.problems.empty(), joined(walked.problems));
        expect(walked.count > 1000, "a walk that went nowhere");
    }
    std::vector<std::pair<const char *, Rules>> faults(8);
    faults[0].first = "starts never counted";
    faults[0].second.start = [](const State &state, const App &app) {
        Shown shown = start(state, app);
        shown.state.starts = 0;
        return shown;
    };
    faults[1].first = "native part ignored";
    faults[1].second.start = [](const State &state, const App &app) {
        return state.native.empty() ? start(state, app) : start(state, {app.version, state.native});
    };
    faults[2].first = "older update kept";
    faults[2].second.start = [](const State &state, const App &app) {
        return state.native == app.native && !state.good.empty() ? Shown{state, state.good, ""} : start(state, app);
    };
    faults[3].first = "a version taken twice";
    faults[3].second.isOffered = [](const State &state, const App &app, const std::string &version) {
        return isNewer(version, app.version) && (state.good.empty() || isNewer(version, state.good));
    };
    faults[4].first = "ready without a word";
    faults[4].second.failed = [](const State &state, const std::string &shown, const App &) { return Shown{ready(state, shown), shown, ""}; };
    faults[5].first = "files gone early";
    faults[5].second.kept = [](const State &state) { return state.next.empty() ? std::vector<std::string>() : std::vector{state.next}; };
    faults[6].first = "good forgotten on ready";
    faults[6].second.failed = [](const State &state, const std::string &shown, const App &app) {
        Shown now = failed(state, shown, app);
        now.state.good.clear();
        return now;
    };
    faults[7].first = "shown again once taken back";
    faults[7].second.failed = [](const State &state, const std::string &shown, const App &app) {
        Shown now = start(state, app);
        now.takenBack = shown;
        return now;
    };
    for (const auto &[name, rules] : faults) {
        const Walk walked = walk(rules, {VERSIONS[1], VERSIONS[2]});
        std::printf("fault \"%s\": %s\n", name, joined(walked.problems).c_str());
        expect(!walked.problems.empty(), std::string("the walk misses the fault: ") + name);
    }
    return isFine ? 0 : 1;
}
