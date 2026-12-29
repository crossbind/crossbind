// The file and message dialogs the page calls through crossbind/app and the app's own code by their names, one at a time,
// which each platform shows; the page may reach what a file dialog's user picked.
#include "dialog.h"

#include <algorithm>
#include <mutex>
#include <stdexcept>
#include <type_traits>
#include <utility>

namespace crossbind::dialog {
namespace {

// A dialog asked: what shows it, and whether it goes as its call is cancelled, as a message dialog does.
struct Turn {
    std::function<void()> show;
    bool isClosedByCancel = false;
    bool isCancelled = false;
};

// One dialog at a time: another would open inside the first one's modal loop. One asked while the open one is a message
// dialog whose call was cancelled waits for it to go, which its page cannot see; one waits at most.
std::mutex turnMutex;
std::shared_ptr<Turn> openTurn;
std::shared_ptr<Turn> waitingTurn;
// Android's dialogs take three buttons at most.
constexpr size_t MAX_BUTTONS = 3;

std::vector<std::string> texts(const Value &list) {
    std::vector<std::string> out;
    if (list.isNull()) return out;
    for (const Value &item : list.asArray()) out.push_back(item.asString());
    return out;
}

std::vector<FileFilter> filters(const Value &options) {
    std::vector<FileFilter> out;
    if (options["filters"].isNull()) return out;
    for (const Value &filter : options["filters"].asArray()) out.push_back({filter["name"].asString(""), texts(filter["extensions"])});
    return out;
}

MessageKind kindOf(const std::string &kind) {
    if (kind.empty() || kind == "info") return MessageKind::info;
    if (kind == "warning") return MessageKind::warning;
    if (kind == "error") return MessageKind::error;
    throw std::invalid_argument("crossbind: no message dialog has the kind " + kind);
}

// An extension goes without its dot, whoever gave it.
template <typename Options>
Options withoutDots(Options options) {
    for (auto &filter : options.filters) {
        for (auto &extension : filter.extensions) {
            if (!extension.empty() && extension[0] == '.') extension.erase(0, 1);
            if (extension.empty()) throw std::invalid_argument("crossbind: the filter " + filter.name + " has an empty extension");
        }
    }
    return options;
}

// The open dialog answered: the one waiting shows. Each platform's show goes to the main thread, so it shows once the
// task that held the open one's modal loop has returned.
void next() {
    std::shared_ptr<Turn> turn;
    {
        std::lock_guard<std::mutex> lock(turnMutex);
        turn = std::exchange(waitingTurn, nullptr);
        openTurn = turn;
    }
    if (turn) turn->show();
}

void take(const std::shared_ptr<Turn> &turn) {
    {
        std::lock_guard<std::mutex> lock(turnMutex);
        if (openTurn) {
            const bool isGoing = openTurn->isClosedByCancel && openTurn->isCancelled;
            if (!isGoing || waitingTurn) throw std::runtime_error("crossbind: another dialog is open");
            waitingTurn = turn;
            return;
        }
        openTurn = turn;
    }
    turn->show();
}

void cancel(const std::shared_ptr<Turn> &turn) {
    std::lock_guard<std::mutex> lock(turnMutex);
    turn->isCancelled = true;
    if (waitingTurn == turn) waitingTurn = nullptr;
}

// Shows a dialog for the call unless one is open, or once the one that is goes, as above. A message dialog's closer
// closes it as its call is cancelled; one cancelled as it waits never shows.
template <typename Options, typename T>
void showDialog(const Call &call, void (*show)(uint64_t, Options, std::function<void(T)>), uint64_t window,
                std::type_identity_t<Options> options, const std::shared_ptr<Closer> &closer, std::type_identity_t<std::function<void(T)>> done) {
    auto turn = std::make_shared<Turn>();
    turn->isClosedByCancel = closer != nullptr;
    turn->show = [call, show, window, options = std::move(options), done = std::move(done)] {
        try {
            show(window, options, [done](T result) {
                next();
                done(std::move(result));
            });
        } catch (const std::exception &error) {
            next();
            call.reject(error.what());
        }
    };
    take(turn);
    call.onCancel([weak = std::weak_ptr<Turn>(turn), closer] {
        if (const std::shared_ptr<Turn> cancelled = weak.lock()) cancel(cancelled);
        if (closer) closer->close();
    });
}

void allow(const std::string &path) { allowPath(path); }

void allow(const std::vector<std::string> &paths) {
    for (const auto &path : paths) allowPath(path);
}

// A file dialog, whose user's picks the page may reach then.
template <typename Options, typename T>
void showFileDialog(const Call &call, void (*show)(uint64_t, Options, std::function<void(T)>), uint64_t window,
                    std::type_identity_t<Options> options, std::type_identity_t<std::function<void(T)>> done) {
    showDialog(call, show, window, withoutDots(std::move(options)), nullptr, [done = std::move(done)](T result) {
        if (result) allow(*result);
        done(std::move(result));
    });
}

// A message dialog, which a page that went around crossbind/app is held to as well; closing it clicks its last button.
void showMessage(const Call &call, uint64_t window, MessageOptions options, std::function<void(int)> done) {
    if (options.message.empty()) throw std::invalid_argument("crossbind: a message dialog takes a message");
    const bool hasEmptyLabel = std::any_of(options.buttons.begin(), options.buttons.end(), [](const std::string &label) { return label.empty(); });
    if (options.buttons.size() > MAX_BUTTONS || hasEmptyLabel) {
        throw std::invalid_argument("crossbind: a message dialog takes three buttons at most, each with a label");
    }
    const int last = std::max(static_cast<int>(options.buttons.size()) - 1, 0);
    const std::shared_ptr<Closer> closer = options.closer;
    showDialog(call, showMessageDialog, window, std::move(options), closer, [last, closer, done = std::move(done)](int button) {
        if (closer) closer->answered();
        done(button < 0 ? last : button);
    });
}

}  // namespace
}  // namespace crossbind::dialog

void crossbind_extension_dialog(crossbind::Registry &registry) {
    using namespace crossbind::dialog;
    using crossbind::Call;
    using crossbind::Value;
    registry.function("dialog.open", [](Call call) {
        const Value &options = call.options();
        crossbind::dialog::OpenOptions open{options["title"].asString(""), options["defaultPath"].asString(""), filters(options),
                                         options["directory"].asBool(false), options["multiple"].asBool(false)};
        showFileDialog(call, showOpenDialog, call.page().windowId(), std::move(open), [call](Picked picked) { call.resolve(picked ? Value(*picked) : Value()); });
    });
    registry.function("dialog.save", [](Call call) {
        const Value &options = call.options();
        crossbind::dialog::SaveOptions save{options["title"].asString(""), options["defaultPath"].asString(""), options["defaultName"].asString(""),
                                         filters(options)};
        showFileDialog(call, showSaveDialog, call.page().windowId(), std::move(save), [call](std::optional<std::string> file) { call.resolve(file ? Value(*file) : Value()); });
    });
    // A page of a served origin's of the role project shows a message too, which reaches no path of the app's and holds
    // its own window alone. A dialog whose call is cancelled, as when its page goes, closes.
    registry.function("dialog.message", {"app", "project", "project-xr"}, [](Call call) {
        const Value &options = call.options();
        const crossbind::Page page = call.page();
        showMessage(call, page.windowId(),
            {page.label(), options["message"].asString(""), options["detail"].asString(""), kindOf(options["kind"].asString("")), texts(options["buttons"]),
                !call.isFromPage() || page.role() == "app", std::make_shared<Closer>()},
            [call](int button) { call.resolve(button); });
    });
}
