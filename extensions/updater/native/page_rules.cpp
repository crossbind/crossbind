#include "page_rules.h"

#include "version.h"

#include <map>
#include <sstream>

namespace crossbind::updater {
namespace {

State withoutNext(State state) {
    state.next.clear();
    state.starts = 0;
    return state;
}

// Updates of another native part, or no newer than the page inside the app, are dropped.
State current(State state, const App &app) {
    if (state.native != app.native) return State{.native = app.native};
    if (!state.good.empty() && !isNewer(state.good, app.version)) state.good.clear();
    return !state.next.empty() && isNewer(state.next, app.version) ? state : withoutNext(state);
}

}  // namespace

Shown start(const State &before, const App &app) {
    State state = current(before, app);
    if (state.next.empty()) return {state, state.good, ""};
    if (state.starts >= MAX_STARTS) return {withoutNext(state), state.good, state.next};
    state.starts += 1;
    return {state, state.next, ""};
}

State ready(const State &state, const std::string &shown) {
    if (shown.empty() || shown == state.good) return state;
    State now = shown == state.next ? withoutNext(state) : state;
    now.good = shown;
    return now;
}

Shown failed(const State &state, const std::string &shown, const App &app) {
    if (shown.empty() || shown == state.good) return {state, shown, ""};
    Shown now = start(shown == state.next ? withoutNext(state) : state, app);
    now.takenBack = shown;
    return now;
}

bool isOffered(const State &state, const App &app, const std::string &version) {
    return isNewer(version, app.version) && (state.newest.empty() || isNewer(version, state.newest));
}

State installed(const State &state, const std::string &version) {
    State now = state;
    now.next = version;
    now.starts = 0;
    now.newest = version;
    return now;
}

std::vector<std::string> kept(const State &state) {
    std::vector<std::string> versions;
    for (const std::string &version : {state.good, state.next}) {
        if (!version.empty()) versions.push_back(version);
    }
    return versions;
}

std::string textOf(const State &state) {
    std::ostringstream text;
    text << "native " << state.native << "\ngood " << state.good << "\nnext " << state.next << "\nstarts " << state.starts
         << "\nnewest " << state.newest << "\nend\n";
    return text.str();
}

State stateOf(const std::string &text) {
    std::istringstream lines(text);
    std::map<std::string, std::string> fields;
    for (std::string line; std::getline(lines, line);) {
        const size_t space = line.find(' ');
        fields[line.substr(0, space)] = space == std::string::npos ? "" : line.substr(space + 1);
    }
    for (const char *name : {"good", "next", "newest"}) {
        if (!fields[name].empty() && !isVersion(fields[name])) return {};
    }
    const std::string starts = fields["starts"];
    // The last line, which a file cut short lacks.
    if (!fields.contains("end") || starts.size() != 1 || starts[0] < '0' || starts[0] > '0' + MAX_STARTS) return {};
    return {fields["native"], fields["good"], fields["next"], starts[0] - '0', fields["newest"]};
}

}  // namespace crossbind::updater
