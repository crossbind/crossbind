// Updates of the app's page, for an app a store installed, whose native part stays as the store has it. The list at
// updater's pageUrl names the page's files, which lie beside it and which `crossbind updater build` signs with the key in
// CROSSBIND_UPDATER_PRIVATE_KEY. The files the app lacks are fetched, the page put together beside the last one, and
// shown at once or from the next start on; page_keeper takes it back unless it says in time that it is ready.
#include "crossbind/app.h"
#include "crossbind/extension.h"
#include "page_keeper.h"
#include "page_list.h"
#include "pages.h"
#include "version.h"

#ifdef __APPLE__
#include <TargetConditionals.h>
#endif

#include <fstream>
#include <future>
#include <memory>
#include <mutex>
#include <optional>
#include <set>
#include <stdexcept>
#include <string>
#include <vector>

namespace crossbind::updater {
namespace {

namespace fs = std::filesystem;

#if defined(__ANDROID__)
constexpr const char *PLATFORM = "android";
#elif defined(__APPLE__) && TARGET_OS_IPHONE
constexpr const char *PLATFORM = "ios";
#elif defined(__APPLE__)
constexpr const char *PLATFORM = "darwin";
#elif defined(_WIN32)
constexpr const char *PLATFORM = "win32";
#else
constexpr const char *PLATFORM = "linux";
#endif
constexpr int MAX_REDIRECTS = 5;
constexpr int OK = 200;

fs::path pathOf(const std::string &text) { return fs::path(std::u8string(text.begin(), text.end())); }

std::string textOf(const fs::path &path) {
    const std::u8string text = path.u8string();
    return std::string(text.begin(), text.end());
}

std::string replaced(std::string text, const std::string &from, const std::string &to) {
    for (size_t at = text.find(from); at != std::string::npos; at = text.find(from, at + to.size())) text.replace(at, from.size(), to);
    return text;
}

// The page inside the app, beside the files it carries.
fs::path ownPage() { return pathOf(app::paths().resources).parent_path() / "page"; }

// Android backs up the app's data folder, but not the one its files lie in.
fs::path updatesFolder() {
#ifdef __ANDROID__
    const fs::path data = pathOf(app::paths().resources).parent_path().parent_path();
#else
    const fs::path data = pathOf(app::paths().data);
#endif
    return data / "updates" / "page";
}

FetchResponse answerOf(const std::string &url) {
    // Shared, as the answer may come once this has thrown.
    const auto answer = std::make_shared<std::promise<FetchResponse>>();
    fetch("GET", url, {}, [answer, url](std::optional<std::string> failure, FetchResponse response) {
        if (failure) answer->set_exception(std::make_exception_ptr(std::runtime_error("crossbind: cannot download " + url + ": " + *failure)));
        else answer->set_value(std::move(response));
    });
    return answer->get_future().get();
}

// A redirect to another server, as a store of files answers with, is followed over https alone.
std::string download(const std::string &address, std::uintmax_t maxBytes) {
    std::string url = address;
    for (int redirects = 0; redirects <= MAX_REDIRECTS; redirects += 1) {
        FetchResponse response = answerOf(url);
        if (response.status == OK) {
            if (response.body.size() > maxBytes) throw std::runtime_error("crossbind: " + address + " answered more than " + std::to_string(maxBytes) + " bytes");
            return std::move(response.body);
        }
        std::string next;
        for (const auto &[name, value] : response.headers) {
            if (name == "location") next = value;
        }
        if (response.status < 300 || response.status > 399 || !next.starts_with("https://")) {
            throw std::runtime_error("crossbind: " + address + " answered " + std::to_string(response.status));
        }
        url = next;
    }
    throw std::runtime_error("crossbind: " + address + " redirects without an end");
}

class Pages : public std::enable_shared_from_this<Pages> {
public:
    explicit Pages(const Value &options, Events events)
        : app_{options["version"].asString(), nativePart()}, id_(options["id"].asString()), key_(keyOf(options["publicKey"].asString())),
          target_(std::string(PLATFORM) + "-" + app_.native),
          address_(replaced(replaced(options["pageUrl"].asString(), "{platform}", PLATFORM), "{native}", app_.native)), events_(std::move(events)) {
        if (!isVersion(app_.version)) throw std::runtime_error("crossbind: the updater's options are not those crossbind's build gives it");
    }

    void start() {
        root_ = updatesFolder();
        keeper_ = std::make_shared<PageKeeper>(root_, app_, PageKeeper::Host{
            [](const fs::path &folder) { usePage(textOf(folder)); },
            [self = weak_from_this()](const std::string &version) {
                if (const auto pages = self.lock()) pages->noteTakenBack(version);
            }});
        keeper_->start();
    }
    void setActive(bool isActive) { keeper_->setActive(isActive); }
    void quit() {
        if (keeper_) keeper_->quit();
    }
    void pageStarted(const Page &page) {
        if (page.role() != "app") return;
        keeper_->pageStarted(page.id());
        const std::lock_guard<std::mutex> lock(mutex_);
        if (!takenBack_.empty()) events_.hold("taken-back", Value(Value::Object{{"version", takenBack_}}));
        takenBack_.clear();
    }
    void ready(uint64_t page) { keeper_->ready(page); }

    std::optional<std::string> check() {
        const std::unique_lock<std::mutex> lock = lockUpdates();
        const PageList list = newestList();
        return keeper_->isOffered(list.version) ? std::optional<std::string>(list.version) : std::nullopt;
    }

    void install(bool isShownNow) {
        const std::unique_lock<std::mutex> lock = lockUpdates();
        const PageList list = newestList();
        if (!keeper_->isOffered(list.version)) {
            throw std::runtime_error("crossbind: the app's page is up to date: " + address_ + " offers no version newer than what the app had");
        }
        fs::create_directories(root_);
#ifdef __APPLE__
        keepOutOfBackups(root_);
#endif
        const fs::path fresh = keeper_->freshFolder();
        dropOthers(fresh, list);
        for (const PageFile &file : list.files) put(file, fresh / pathOf(file.path));
        const fs::path folder = keeper_->folderOf(list.version);
        fs::remove_all(folder);
        fs::rename(fresh, folder);
        keeper_->installed(list.version, isShownNow);
    }

private:
    std::unique_lock<std::mutex> lockUpdates() {
        std::unique_lock<std::mutex> lock(updating_, std::try_to_lock);
        if (!lock.owns_lock()) throw std::runtime_error("crossbind: the app is checking for or installing an update already");
        return lock;
    }

    PageList newestList() const { return pageListOf(download(address_, MAX_LIST_SIZE), key_, id_, target_); }

    // Told once the page that takes its place starts, as the one on its way out may ask for events as well.
    void noteTakenBack(const std::string &version) {
        const std::lock_guard<std::mutex> lock(mutex_);
        takenBack_ = version;
    }

    static bool isThere(const PageFile &file, const fs::path &place) {
        std::error_code error;
        return fs::is_regular_file(place, error) && fs::file_size(place, error) == file.size && !error && hasHash(file, sha512OfFile(place));
    }

    // An install that broke off leaves its files for the next, which may be of another version.
    static void dropOthers(const fs::path &fresh, const PageList &list) {
        std::set<fs::path> wanted;
        for (const PageFile &file : list.files) wanted.insert((fresh / pathOf(file.path)).lexically_normal());
        std::vector<fs::path> others;
        std::error_code none;
        for (const auto &entry : fs::recursive_directory_iterator(fresh, none)) {
            if (!entry.is_directory() && !wanted.contains(entry.path().lexically_normal())) others.push_back(entry.path());
        }
        for (const fs::path &path : others) fs::remove(path);
    }

    // From the app's own page or an earlier update, else from the server.
    void put(const PageFile &file, const fs::path &place) const {
        if (isThere(file, place)) return;
        fs::remove_all(place);
        fs::create_directories(place.parent_path());
        std::vector<fs::path> pages = {ownPage()};
        for (const auto &entry : fs::directory_iterator(root_)) {
            if (entry.is_directory()) pages.push_back(entry.path());
        }
        for (const fs::path &page : pages) {
            const fs::path had = page / pathOf(file.path);
            if (!isThere(file, had)) continue;
            fs::copy_file(had, place);
            return;
        }
        const std::string url = address_.substr(0, address_.substr(0, address_.find_first_of("?#")).rfind('/') + 1) + file.hash;
        const std::string bytes = download(url, file.size);
        if (bytes.size() != file.size || !hasHash(file, sha512Of(bytes))) {
            throw std::runtime_error("crossbind: " + url + " is not the file the update's list names, so the app does not install it");
        }
        std::ofstream out(place, std::ios::binary | std::ios::trunc);
        out << bytes;
        out.close();
        if (out.fail()) throw std::runtime_error("crossbind: the app cannot keep the update of its page: " + textOf(place) + " cannot be written");
    }

    const App app_;
    const std::string id_;
    const Key key_;
    const std::string target_;
    const std::string address_;
    const Events events_;
    fs::path root_;
    std::shared_ptr<PageKeeper> keeper_;
    // One check or install runs at a time.
    std::mutex updating_;
    std::mutex mutex_;
    std::string takenBack_;
};

// A development build, whose native part has no id, has no update made for it.
void addNone(Registry &registry) {
    registry.function("updater.ready", [](Call call) { call.resolve(); });
    registry.function("updater.check", [](Call call) { call.resolve(); });
    registry.function("updater.install", [](Call call) {
        call.reject("crossbind: a development build installs no update of its page: the release build does");
    });
}

}  // namespace
}  // namespace crossbind::updater

void crossbind_extension_updater(crossbind::Registry &registry) {
    using namespace crossbind::updater;
    using crossbind::Call;
    using crossbind::Value;
    if (crossbind::nativePart().empty()) return addNone(registry);
    const auto pages = std::make_shared<Pages>(registry.options(), registry.events());
    registry.onStart([pages] { pages->start(); });
    registry.onActive([pages](bool isActive) { pages->setActive(isActive); });
    registry.onPage([pages](const crossbind::Page &page) { pages->pageStarted(page); });
    registry.onQuit([pages] { pages->quit(); });
    registry.function("updater.ready", [pages](Call call) {
        pages->ready(call.page().id());
        call.resolve();
    });
    registry.function("updater.check", [pages](Call call) {
        crossbind::inBackground(std::move(call), [pages] {
            const std::optional<std::string> version = pages->check();
            return version ? Value(Value::Object{{"version", *version}}) : Value();
        });
    });
    registry.function("updater.install", [pages](Call call) {
        const bool isShownNow = call.options()["restart"].asBool(true);
        crossbind::inBackground(std::move(call), [pages, isShownNow] {
            pages->install(isShownNow);
            return Value();
        });
    });
}
