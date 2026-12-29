// The page updates on a real disk, with the app's windows and time played by the test. Its argument is an empty folder.
#include "../native/page_keeper.h"

#include <cstdio>
#include <fstream>
#include <thread>

using namespace crossbind::updater;
namespace fs = std::filesystem;
using std::chrono::milliseconds;

namespace {

constexpr milliseconds TICK(5);
constexpr milliseconds PAST_THE_LIMIT = TICK * PageKeeper::TICKS * 3;
constexpr milliseconds PATIENCE(20000);
bool isFine = true;

void expect(bool is, const std::string &what) {
    if (is) return;
    isFine = false;
    std::printf("FAIL: %s\n", what.c_str());
}

// A run of the app, which ends as it goes.
class Run {
public:
    Run(fs::path root, App app = {"1.0.0", "a"}, bool isActive = false) : root_(std::move(root)) {
        keeper = std::make_shared<PageKeeper>(root_, std::move(app),
            PageKeeper::Host{[this](const fs::path &folder) { note(folder.empty() ? "own" : folder.filename().string()); },
                [this](const std::string &version) { note("back " + version); }},
            TICK);
        keeper->start();
        keeper->setActive(isActive);
        open();
    }
    ~Run() { keeper->quit(); }
    // A page of the app's starts, as after each switch.
    uint64_t open() {
        keeper->pageStarted(++page);
        return page;
    }
    void put(const std::string &version, bool isShownNow) {
        fs::create_directories(keeper->folderOf(version));
        std::ofstream(keeper->folderOf(version) / "index.html") << version;
        keeper->installed(version, isShownNow);
    }
    std::string told() {
        const std::lock_guard<std::mutex> lock(mutex_);
        return told_;
    }
    bool tells(const std::string &text) {
        for (milliseconds waited(0); waited < PATIENCE; waited += TICK) {
            if (told() == text) return true;
            std::this_thread::sleep_for(TICK);
        }
        return false;
    }

    std::shared_ptr<PageKeeper> keeper;
    uint64_t page = 0;

private:
    void note(const std::string &text) {
        const std::lock_guard<std::mutex> lock(mutex_);
        told_ += (told_.empty() ? "" : ", ") + text;
    }
    fs::path root_;
    std::mutex mutex_;
    std::string told_;
};

void aReadyPageStays(const fs::path &root) {
    {
        Run run(root);
        expect(run.told().empty() && !fs::exists(root), "an app without an update shows its own page and writes nothing");
        expect(run.keeper->isOffered("1.1.0") && !run.keeper->isOffered("1.0.0") && !run.keeper->isOffered("0.9.0"), "a newer version alone is offered");
        run.put("1.1.0", true);
        expect(run.told() == "1.1.0", "an update shows at once");
        run.keeper->ready(run.page);
        run.keeper->setActive(true);
        expect(run.tells("1.1.0, own, back 1.1.0"), "the page of before does not speak for the update: " + run.told());
        run.keeper->setActive(false);
        run.put("1.2.0", true);
        run.keeper->ready(run.open());
        run.keeper->setActive(true);
        std::this_thread::sleep_for(PAST_THE_LIMIT);
        expect(run.told() == "1.1.0, own, back 1.1.0, 1.2.0", "a page that said it is ready stays: " + run.told());
        expect(fs::exists(root / "1.1.0"), "files go at a start alone");
    }
    Run again(root, {"1.0.0", "a"}, true);
    expect(again.told() == "1.2.0" && !fs::exists(root / "1.1.0"), "the next start shows it, and drops the other's files: " + again.told());
    std::this_thread::sleep_for(PAST_THE_LIMIT);
    expect(again.told() == "1.2.0", "which needs no word again: " + again.told());
    again.put("1.3.0", true);
    expect(again.tells("1.2.0, 1.3.0, 1.2.0, back 1.3.0"), "a bad one gives way to the last good one: " + again.told());
    expect(!again.keeper->isOffered("1.3.0") && again.keeper->isOffered("1.3.1"), "and is not offered again");
}

void timeCountsInFront(const fs::path &root) {
    Run run(root);
    run.put("1.1.0", true);
    std::this_thread::sleep_for(PAST_THE_LIMIT);
    expect(run.told() == "1.1.0", "no time counts behind another app: " + run.told());
    run.keeper->setActive(true);
    expect(run.tells("1.1.0, own, back 1.1.0"), "it counts in front: " + run.told());
}

void threeStarts(const fs::path &root) {
    {
        Run run(root);
        run.put("1.1.0", false);
        expect(run.told().empty(), "an update for the next start waits for it");
    }
    for (int start = 1; start <= MAX_STARTS; start += 1) expect(Run(root).told() == "1.1.0", "start " + std::to_string(start) + " shows it");
    Run last(root);
    expect(last.told() == "back 1.1.0" && !fs::exists(root / "1.1.0"), "the app's own page follows three starts without a word: " + last.told());
    expect(Run(root).told().empty(), "which is told once");
}

void whatTheDiskLost(const fs::path &root) {
    const auto withGood = [&] {
        fs::remove_all(root);
        Run run(root);
        run.put("1.1.0", true);
        run.keeper->ready(run.open());
    };
    withGood();
    fs::remove_all(root / "1.1.0");
    expect(Run(root).told().empty(), "an update without its files is none");
    withGood();
    std::ofstream(root / "state") << "good 1.1.0";
    expect(Run(root).told().empty() && !fs::exists(root / "1.1.0"), "nor is one of a state cut short");
    withGood();
    expect(Run(root, {"1.0.1", "b"}).told().empty() && !fs::exists(root / "1.1.0"), "a new native part drops the updates of the last");
    withGood();
    expect(Run(root, {"1.1.0", "a"}).told().empty() && !fs::exists(root / "1.1.0"), "an app as new as its update shows its own page");
}

// A folder where the state's new file goes stops each write.
void aDiskThatTakesNothing(const fs::path &root) {
    {
        Run run(root);
        run.put("1.1.0", true);
        run.keeper->ready(run.open());
        run.put("1.2.0", true);
        fs::create_directories(root / "state.new");
        bool hasThrown = false;
        try {
            run.keeper->ready(run.open());
        } catch (const std::exception &) {
            hasThrown = true;
        }
        run.keeper->setActive(true);
        std::this_thread::sleep_for(PAST_THE_LIMIT);
        expect(hasThrown && run.told() == "1.1.0, 1.2.0", "a ready page stays for this run, and its app hears that it was not written: " + run.told());
    }
    Run again(root);
    expect(again.told() == "1.1.0", "a start that cannot be counted shows the good page: " + again.told());
}

void anUpdateWithoutAPage(const fs::path &root) {
    Run run(root);
    run.put("1.1.0", true);
    bool hasThrown = false;
    try {
        run.keeper->installed("1.2.0", true);
    } catch (const std::runtime_error &) {
        hasThrown = true;
    }
    run.keeper->setActive(true);
    expect(hasThrown && run.tells("1.1.0, own, back 1.1.0"), "the page of before stays under its watch: " + run.told());
}

void namesOnDisk(const fs::path &root) {
    const PageKeeper keeper(root, {"1.0.0", "a"}, {});
    expect(keeper.folderOf("1.1.0-RC.1") == root / "1.1.0-_r_c.1" && keeper.folderOf("1.1.0-rc.1") == root / "1.1.0-rc.1", "two versions of other cases are two folders");
}

}  // namespace

int main(int, char **argv) {
    const fs::path folder = argv[1];
    aReadyPageStays(folder / "ready");
    timeCountsInFront(folder / "time");
    threeStarts(folder / "starts");
    whatTheDiskLost(folder / "lost");
    aDiskThatTakesNothing(folder / "full");
    anUpdateWithoutAPage(folder / "no page");
    namesOnDisk(folder / "names");
    if (isFine) std::printf("ok\n");
    return isFine ? 0 : 1;
}
