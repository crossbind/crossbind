#include "page_keeper.h"

#include <cstdio>
#include <fstream>
#include <iterator>
#include <stdexcept>
#include <thread>
#include <vector>

namespace crossbind::updater {
namespace {

namespace fs = std::filesystem;

constexpr const char *STATE_FILE = "state";

}  // namespace

// Upper case letters are written apart, as a disk may take 1.0.0-A and 1.0.0-a for one name.
fs::path PageKeeper::folderOf(const std::string &version) const {
    std::string name;
    for (const char c : version) {
        if (c >= 'A' && c <= 'Z') name += {'_', static_cast<char>(c - 'A' + 'a')};
        else name += c;
    }
    return root_ / name;
}

bool PageKeeper::hasPage(const std::string &version) const {
    std::error_code error;
    return fs::is_regular_file(folderOf(version) / "index.html", error);
}

// An update whose files are gone, as its user or a cleaner deleted them, is none.
State PageKeeper::saved() const {
    std::ifstream in(root_ / STATE_FILE, std::ios::binary);
    State state = stateOf(std::string(std::istreambuf_iterator<char>(in), std::istreambuf_iterator<char>()));
    for (std::string *version : {&state.good, &state.next}) {
        if (!version->empty() && !hasPage(*version)) version->clear();
    }
    return state;
}

// Another file takes the place of the last one, so that an app ended meanwhile leaves one of the two whole.
void PageKeeper::save(const State &state) {
    const fs::path file = root_ / STATE_FILE;
    const fs::path fresh = root_ / (std::string(STATE_FILE) + ".new");
    std::error_code error;
    fs::create_directories(root_, error);
    std::ofstream out(fresh, std::ios::binary | std::ios::trunc);
    out << textOf(state);
    out.close();
    if (!out.fail()) fs::rename(fresh, file, error);
    if (out.fail() || error) throw std::runtime_error("crossbind: the app cannot write which update of its page it shows" + (error ? ": " + error.message() : ""));
    state_ = state;
}

void PageKeeper::start() {
    const std::lock_guard<std::mutex> lock(mutex_);
    std::error_code ignored;
    if (!fs::exists(root_, ignored)) return;
    state_ = saved();
    const State before = state_;
    Shown shown = updater::start(state_, app_);
    try {
        if (!(shown.state == before)) save(shown.state);
    } catch (const std::exception &error) {
        // A start that cannot be counted shows no page that may be broken.
        std::fprintf(stderr, "%s\n", error.what());
        state_ = shown.state;
        shown.version = shown.state.good;
    }
    std::set<fs::path> names = {STATE_FILE, freshFolder().filename()};
    for (const std::string &version : kept(state_)) names.insert(folderOf(version).filename());
    std::vector<fs::path> gone;
    for (const auto &entry : fs::directory_iterator(root_, ignored)) {
        if (!names.contains(entry.path().filename())) gone.push_back(entry.path());
    }
    for (const fs::path &path : gone) fs::remove_all(path, ignored);
    if (!shown.version.empty() || !shown.takenBack.empty()) show(shown);
}

// With the lock held.
void PageKeeper::show(const Shown &shown) {
    if (shown.version != shown_) host_.show(shown.version.empty() ? fs::path() : folderOf(shown.version));
    shown_ = shown.version;
    pages_.clear();
    turn_ += 1;
    changed_.notify_all();
    if (!shown.takenBack.empty()) host_.tellTakenBack(shown.takenBack);
    if (shown_.empty() || shown_ == state_.good) return;
    std::thread([keeper = shared_from_this(), turn = turn_] { keeper->watch(turn); }).detach();
}

void PageKeeper::watch(uint64_t turn) {
    std::unique_lock<std::mutex> lock(mutex_);
    // Counted in ticks, so that a computer that slept meanwhile adds one at most.
    for (int ticks = 0; ticks < TICKS;) {
        if (changed_.wait_for(lock, tick_, [&] { return turn != turn_; })) return;
        if (isActive_) ticks += 1;
    }
    const Shown shown = failed(state_, shown_, app_);
    try {
        save(shown.state);
    } catch (const std::exception &error) {
        // The page goes all the same, for this run.
        std::fprintf(stderr, "%s\n", error.what());
        state_ = shown.state;
    }
    try {
        show(shown);
    } catch (const std::exception &error) {
        std::fprintf(stderr, "crossbind: cannot take back the page of %s: %s\n", shown.takenBack.c_str(), error.what());
    }
}

void PageKeeper::setActive(bool isActive) {
    const std::lock_guard<std::mutex> lock(mutex_);
    isActive_ = isActive;
}

void PageKeeper::pageStarted(uint64_t page) {
    const std::lock_guard<std::mutex> lock(mutex_);
    if (!shown_.empty() && shown_ != state_.good) pages_.insert(page);
}

void PageKeeper::ready(uint64_t page) {
    const std::lock_guard<std::mutex> lock(mutex_);
    if (!pages_.contains(page)) return;
    const State state = updater::ready(state_, shown_);
    if (state == state_) return;
    // The page works, also where that cannot be written: this run keeps it, and the next asks again.
    turn_ += 1;
    changed_.notify_all();
    save(state);
}

void PageKeeper::quit() {
    const std::lock_guard<std::mutex> lock(mutex_);
    turn_ += 1;
    changed_.notify_all();
}

bool PageKeeper::isOffered(const std::string &version) {
    const std::lock_guard<std::mutex> lock(mutex_);
    return updater::isOffered(state_, app_, version);
}

void PageKeeper::installed(const std::string &version, bool isShownNow) {
    if (!hasPage(version)) throw std::runtime_error("crossbind: the update to " + version + " has no index.html");
    const std::lock_guard<std::mutex> lock(mutex_);
    // The app's first update finds a state of no native part.
    State state = state_;
    state.native = app_.native;
    state = updater::installed(state, version);
    if (!isShownNow) return save(state);
    const Shown shown = updater::start(state, app_);
    save(shown.state);
    show(shown);
}

}  // namespace crossbind::updater
