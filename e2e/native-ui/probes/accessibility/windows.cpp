#include "crossbind/extension.h"
#include <windows.h>
#include "WebView2.h"

void crossbind_extension_a11yprobe(crossbind::Registry &registry) {
    registry.function("a11yprobe.toolbar", [](crossbind::Call call) {
        crossbind::onMainThread([call] {
            auto window = crossbind::windowOf(call.page().windowId());
            if (!window || window->page().id() != call.page().id()) return call.reject("Page closed");
            auto *controller = static_cast<ICoreWebView2Controller *>(window->webView());
            HWND parent = nullptr;
            RECT web{};
            if (!controller || FAILED(controller->get_ParentWindow(&parent)) || !parent || FAILED(controller->get_Bounds(&web)))
                return call.reject("No WebView2 parent");
            auto tab = FindWindowExW(parent, nullptr, L"Button", L"Saved");
            auto action = FindWindowExW(parent, nullptr, L"Button", L"Edit");
            if (!tab && !action && web.top == 0) return call.resolve("absent");
            RECT bounds{};
            if (!tab || !action || !GetWindowRect(tab, &bounds)) return call.resolve("pending");
            MapWindowPoints(nullptr, parent, reinterpret_cast<POINT *>(&bounds), 2);
            if (bounds.bottom > web.top || bounds.bottom <= bounds.top) return call.resolve("pending");
            if (call.options()["click"].asBool(false)) {
                SendMessageW(tab, BM_CLICK, 0, 0);
                SendMessageW(action, BM_CLICK, 0, 0);
            }
            call.resolve("mapped");
        });
    });
}
