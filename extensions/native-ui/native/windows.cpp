#ifndef NOMINMAX
#define NOMINMAX
#endif
#include "desktop-tree.h"
#include "desktop-list.h"
#include "desktop-form.h"
#include <cstdio>
#include <windows.h>
#include <commctrl.h>
#include "WebView2.h"

#include <algorithm>
#include <map>

namespace {
using nativeui::Call;
using nativeui::Value;

struct Button {
    HWND handle;
    bool tab;
    Value id;
};
struct Bar {
    Call owner;
    HWND parent;
    ICoreWebView2Controller *controller;
    HWND title = nullptr;
    std::vector<Button> buttons;
    ~Bar() { controller->Release(); }
};

// The WebView2 controller's parent receives sizing after the outer window.
// Its native children share client coordinates with the controller bounds.
std::map<HWND, std::shared_ptr<Bar>> bars;
constexpr UINT_PTR subclass = 0x43425549;
// The host's SDK baseline predates the per-monitor v2 child-window message.
constexpr UINT dpiChangedAfterParent = 0x02e3;

int windowDpi(HWND parent) {
    using ReadDpi = UINT(WINAPI *)(HWND);
    static const auto read = reinterpret_cast<ReadDpi>(GetProcAddress(GetModuleHandleW(L"user32.dll"), "GetDpiForWindow"));
    const auto dpi = read ? read(parent) : 0;
    return dpi ? int(dpi) : 96;
}

std::wstring label(const Value &value, bool button) {
    const auto &utf8 = value.asString();
    int n = MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS, utf8.c_str(), -1, nullptr, 0);
    if (!n) return {};
    std::wstring text(n, 0);
    MultiByteToWideChar(CP_UTF8, MB_ERR_INVALID_CHARS, utf8.c_str(), -1, text.data(), n);
    text.pop_back();
    if (button) for (size_t pos = 0; (pos = text.find(L'&', pos)) != std::wstring::npos; pos += 2)
        text.insert(pos, 1, L'&');
    return text;
}

void placeSlots(HWND parent);

bool layout(const Bar &bar) {
    RECT area{};
    if (!GetClientRect(bar.parent, &area)) return false;
    const int dpi = windowDpi(bar.parent);
    const int pad = MulDiv(4, dpi, 96);
    const int height = MulDiv(36, dpi, 96);
    const int width = (std::max)(0, int(area.right) - pad);
    const int columns = int(bar.buttons.size()) + 1;
    int buttonWidth = (std::min)(MulDiv(112, dpi, 96), width / columns);
    int left = width - buttonWidth * (columns - 1);
    MoveWindow(bar.title, pad, pad, (std::max)(0, left - 2 * pad), height - 2 * pad, TRUE);
    for (const auto &button : bar.buttons) {
        MoveWindow(button.handle, left, pad, (std::max)(0, buttonWidth - pad), height - 2 * pad, TRUE);
        left += buttonWidth;
    }
    area.top = (std::min)(area.bottom, LONG(height));
    if (FAILED(bar.controller->put_Bounds(area))) return false;
    placeSlots(bar.parent);
    return true;
}

LRESULT CALLBACK toolbar(HWND window, UINT msg, WPARAM w, LPARAM l, UINT_PTR, DWORD_PTR) {
    auto found = bars.find(window);
    if (found == bars.end()) return DefSubclassProc(window, msg, w, l);
    auto bar = found->second;
    if (msg == WM_NCDESTROY) {
        bars.erase(found);
        RemoveWindowSubclass(window, toolbar, subclass);
    } else if (msg == WM_COMMAND && HIWORD(w) == BN_CLICKED && l) {
        for (const auto &item : bar->buttons) {
            if (item.handle != reinterpret_cast<HWND>(l)) continue;
            if (item.tab) for (const auto &other : bar->buttons) if (other.tab)
                SendMessageW(other.handle, BM_SETCHECK, other.handle == item.handle ? BST_CHECKED : BST_UNCHECKED, 0);
            bar->owner.send(Value::Object{{"kind", item.tab ? "tab" : "action"}, {"id", item.id}});
            return 0;
        }
    }
    const auto result = DefSubclassProc(window, msg, w, l);
    if ((msg == WM_SIZE || msg == dpiChangedAfterParent || msg == WM_DPICHANGED)
        && bars.count(window) && !IsIconic(window)) layout(*bar);
    return result;
}

void closeBar(const std::shared_ptr<Bar> &bar) {
    auto found = bars.find(bar->parent);
    if (found == bars.end() || found->second != bar) return;
    bars.erase(found);
    RemoveWindowSubclass(bar->parent, toolbar, subclass);
    if (bar->title) DestroyWindow(bar->title);
    for (const auto &item : bar->buttons) DestroyWindow(item.handle);
    RECT bounds{};
    if (GetClientRect(bar->parent, &bounds)) bar->controller->put_Bounds(bounds);
    placeSlots(bar->parent);
}

void mount(Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    auto *controller = static_cast<ICoreWebView2Controller *>(window->webView());
    HWND parent = nullptr;
    if (!controller || FAILED(controller->get_ParentWindow(&parent)) || !parent)
        return call.reject("native-ui: missing WebView2 parent");
    if (bars.count(parent)) return call.reject("native-ui: controls already mounted");
    controller->AddRef();
    auto bar = std::shared_ptr<Bar>(new Bar{call, parent, controller});
    bars.emplace(parent, bar);
    auto fail = [&] {
        closeBar(bar);
        call.reject("native-ui: Windows toolbar unavailable");
    };
    auto create = [&](const Value &title, DWORD style, bool button) {
        HWND control = CreateWindowExW(0, button ? L"BUTTON" : L"STATIC", label(title, button).c_str(),
            WS_CHILD | WS_VISIBLE | style, 0, 0, 0, 0, parent, nullptr, GetModuleHandleW(nullptr), nullptr);
        if (control) SendMessageW(control, WM_SETFONT, reinterpret_cast<WPARAM>(GetStockObject(DEFAULT_GUI_FONT)), TRUE);
        return control;
    };
    const auto &opts = call.options();
    bar->title = create(opts["title"], SS_CENTERIMAGE | SS_NOPREFIX | SS_ENDELLIPSIS, false);
    if (!bar->title) return fail();
    for (bool tab : {true, false}) {
        for (const auto &row : opts[tab ? "tabs" : "actions"].asArray()) {
            HWND handle = create(row["title"], WS_TABSTOP | (tab ? BS_RADIOBUTTON | BS_PUSHLIKE : BS_PUSHBUTTON), true);
            if (!handle) return fail();
            if (tab && row["id"].asString() == opts["selected"].asString())
                SendMessageW(handle, BM_SETCHECK, BST_CHECKED, 0);
            bar->buttons.push_back({handle, tab, row["id"]});
        }
    }
    if (!SetWindowSubclass(parent, toolbar, subclass, 0) || !layout(*bar)) return fail();
    call.onCancel([weak = std::weak_ptr<Bar>(bar)] {
        crossbind::onMainThread([weak] { if (auto current = weak.lock()) closeBar(current); });
    });
    call.send(nullptr);
}
#include "win-anchors.h"
#include "win-sheet.h"
}  // namespace

void crossbind_extension_native_ui(crossbind::Registry &registry) {
    nativeui::install(registry, [](const std::string &method, Call call) {
        if (method == "controls") crossbind::onMainThread([call] { mount(call); });
        else if (method == "sheet" || method == "list" || method == "actions" || nativeui::isSheetUpdate(method, call.options()))
            crossbind::onMainThread([call] { showSheet(call); });
        else if (method == "mount" || method == "resize" || method == "update" || method == "dismiss")
            crossbind::onMainThread([method, call] { pageCommand(method, call); });
        else call.reject("native-ui: unsupported Windows control");
    });
}
