#pragma once

// Which page the app shows: the one inside the app, or an update of it that its store has no part in. An update stays
// once its page said it is ready, and one that never does goes, to come no more. Here are the rules alone, without a
// file, a clock or the app; page_keeper has those.
#include <string>
#include <vector>

namespace crossbind::updater {

// How often an update's page may start without a word that it is ready.
constexpr int MAX_STARTS = 3;

// The app as installed: its version, which its own page has, and its native part, which an update is built for.
struct App {
    std::string version;
    std::string native;
};

// What the app remembers. An update is its version, and an empty one is none.
struct State {
    std::string native;
    // The update whose page said it is ready.
    std::string good;
    // One that has not yet, and how often it was shown.
    std::string next;
    int starts = 0;
    // The highest version ever installed, so that none is installed twice.
    std::string newest;
    bool operator==(const State &) const = default;
};

// The state from now on, the update to show, empty for the page inside the app, and the one given up for it, if any.
struct Shown {
    State state;
    std::string version;
    std::string takenBack;
};

// As the app starts, and as an update is shown at once.
Shown start(const State &state, const App &app);
// The shown page said it is ready.
State ready(const State &state, const std::string &shown);
// The shown page did not say so in time.
Shown failed(const State &state, const std::string &shown, const App &app);
bool isOffered(const State &state, const App &app, const std::string &version);
State installed(const State &state, const std::string &version);
// The updates whose files stay as the app starts. The rest go then alone, as a page that runs still reads its own.
std::vector<std::string> kept(const State &state);

// The state as its file has it. A text that is no state gives an empty one.
std::string textOf(const State &state);
State stateOf(const std::string &text);

}  // namespace crossbind::updater
