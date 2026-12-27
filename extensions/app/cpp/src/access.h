#pragma once

// How the host makes what it hands an extension, whose states and constructors <crossbind/extension.h> keeps to the
// host: StateOf<Call> names a call's state, and make<Call>(state) makes the call.
#include "crossbind/extension.h"

#include <string>
#include <utility>
#include <vector>

namespace crossbind::app {

struct RegistryAccess {
    // Keep the private name inside the friend. Older Clang and GCC expand a direct
    // alias to T::State in the caller's context when substituting stateOf<T>.
    template <typename T>
    struct StateType {
        using type = typename T::State;
    };

    template <typename T>
    using State = typename StateType<T>::type;

    template <typename T, typename... Args>
    static T make(Args &&...args) {
        return T(std::forward<Args>(args)...);
    }

    template <typename T>
    static const std::shared_ptr<State<T>> &stateOf(const T &object) {
        return object.state_;
    }

    // Only consume a top-level byte reply the host owns outright. Extensions
    // may keep immutable copies, including inside arrays and objects.
    static Value::Bytes takeBytes(Value value) {
        auto &bytes = std::get<std::shared_ptr<Value::Bytes>>(value.data_);
        if (bytes.use_count() == 1) return std::move(*bytes);
        return *bytes;
    }

    // The host's registry of its own functions, and that of one extension's entry.
    static Registry host() { return Registry(); }
    static Registry of(std::string extension, Value options, std::vector<std::string> roles, std::vector<std::string> given) {
        return Registry(std::move(extension), std::move(options), std::move(roles), std::move(given));
    }
};

template <typename T>
using StateOf = RegistryAccess::State<T>;

template <typename T, typename... Args>
T make(Args &&...args) {
    return RegistryAccess::make<T>(std::forward<Args>(args)...);
}

template <typename T>
const std::shared_ptr<StateOf<T>> &stateOf(const T &object) {
    return RegistryAccess::stateOf(object);
}

// The extension that holds this role of the host's, or "" for none.
std::string holderOf(const std::string &role);

// The page a window of the app's shows, by its webview as windowOpened() was given it, whose requests the webview hands
// over, from any thread: none, 0 for its id and its window's, before the first or once the window closed. An Android
// page is of no window, and null names it.
Page pageOf(const void *webView);
// The page of this URL's origin that no window names, as one an extension asks for by its origin: of id 0 for it and
// its window, and of the origin's role and label, "app" for the app's own, a served origin's own two, and none for
// another.
Page pageOfOrigin(const std::string &url);
// The Android page of this URL, the page that asks as the activity reads it: the one the host heard of last, at heard,
// where the two are of one origin, else one the host has yet to hear of, pageOfOrigin()'s, as the WebView tells the
// host of a page once its first scripts may have asked.
Page pageAt(const std::string &page, const std::string &heard);
// The page of the window of this id, 0 for an Android page's, from any thread: none before the first.
Page pageOfWindow(uint64_t window);
// The next page of the window of this id, 0 for an Android page's, which it shows from now on, as the webview commits
// it: of this role, of the origin it names, "app" for the app's own, a served origin's name, or "" for another, and of
// the label serveOrigin() gave a served one.
Page newPage(uint64_t window, std::string role, std::string origin, std::string label);
// The origin the page a window shows is of, as newPage() named it, by the window's webview, null for an Android page's;
// "app" before its first page, which is the host's own load.
std::string originOfPage(const void *webView);
// The webviews of the windows that show a page of this origin, as newPage() named it, null for an Android page's.
std::vector<const void *> webViewsShowing(const std::string &origin);
// The pages the app's windows show, from the one in front, of the window its user used last, to the one used longest
// ago, from any thread.
std::vector<uint64_t> frontPages();

}  // namespace crossbind::app
