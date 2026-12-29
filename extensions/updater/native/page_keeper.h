#pragma once

// Keeps the app's page updates in a folder, shows the one page_rules picks, and takes it back when its page does not say
// in time that it is ready.
#include "page_rules.h"

#include <chrono>
#include <condition_variable>
#include <cstdint>
#include <filesystem>
#include <functional>
#include <memory>
#include <mutex>
#include <set>
#include <string>

namespace crossbind::updater {

class PageKeeper : public std::enable_shared_from_this<PageKeeper> {
public:
    struct Host {
        // Shows the page of this folder, or the one inside the app for an empty one.
        std::function<void(const std::filesystem::path &folder)> show;
        // Tells the app's developer of an update that was taken back.
        std::function<void(const std::string &version)> tellTakenBack;
    };
    // A page has 40 ticks with the app in front to say it is ready.
    static constexpr int TICKS = 40;

    PageKeeper(std::filesystem::path root, App app, Host host, std::chrono::milliseconds tick = std::chrono::milliseconds(250))
        : root_(std::move(root)), app_(std::move(app)), host_(std::move(host)), tick_(tick) {}

    // As the app starts, before its first window opens.
    void start();
    // Time counts while the app is in front alone, as a page may stand still behind another app.
    void setActive(bool isActive);
    void pageStarted(uint64_t page);
    // This page says it is ready. Throws when that cannot be kept.
    void ready(uint64_t page);
    void quit();

    bool isOffered(const std::string &version);
    // Where the files of an update are put together, which one that broke off leaves behind, and where they go before
    // installed().
    std::filesystem::path freshFolder() const { return root_ / "new"; }
    std::filesystem::path folderOf(const std::string &version) const;
    // The update's files are there: it shows at once, or from the app's next start on. Throws, and changes nothing, when
    // they are not or that cannot be written.
    void installed(const std::string &version, bool isShownNow);

private:
    void show(const Shown &shown);
    void watch(uint64_t turn);
    void save(const State &state);
    State saved() const;
    bool hasPage(const std::string &version) const;

    const std::filesystem::path root_;
    const App app_;
    const Host host_;
    const std::chrono::milliseconds tick_;
    std::mutex mutex_;
    std::condition_variable changed_;
    State state_;
    std::string shown_;
    // The pages that started since the shown one took its place: one of before that says it is ready speaks for itself.
    std::set<uint64_t> pages_;
    bool isActive_ = false;
    // Raised as another page is shown or the shown one is ready, which ends the watch over it.
    uint64_t turn_ = 0;
};

}  // namespace crossbind::updater
