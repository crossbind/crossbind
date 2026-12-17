#include "crossbind/extension.h"
#include <windows.h>
#include "WebView2.h"

#include <map>
#include <string>

namespace {
std::string utf8(const std::wstring &s) {
    int size = WideCharToMultiByte(CP_UTF8, 0, s.data(), int(s.size()), nullptr, 0, nullptr, nullptr);
    std::string out(size, 0);
    if (size) WideCharToMultiByte(CP_UTF8, 0, s.data(), int(s.size()), out.data(), size, nullptr, nullptr);
    return out;
}
std::wstring readText(HWND view) {
    if (!view) return {};
    std::wstring s(GetWindowTextLengthW(view) + 1, 0);
    s.resize(GetWindowTextW(view, s.data(), int(s.size())));
    return s;
}
std::wstring readRow(HWND list, int i) {
    if (!list) return {};
    int size = int(SendMessageW(list, LB_GETTEXTLEN, i, 0));
    if (size <= 0 || size > 65536) return {};
    std::wstring s(size + 1, 0);
    SendMessageW(list, LB_GETTEXT, i, LPARAM(s.data()));
    s.resize(size);
    return s;
}
struct Controls {
    HWND edit = nullptr, list = nullptr, sort = nullptr;
    std::map<std::wstring, HWND> byTitle;
};
BOOL CALLBACK collect(HWND child, LPARAM data) {
    if (!IsWindowVisible(child)) return TRUE;
    auto &c = *reinterpret_cast<Controls *>(data);
    wchar_t name[64]{};
    GetClassNameW(child, name, 64);
    if (!lstrcmpiW(name, L"Edit")) c.edit = child;
    if (!lstrcmpiW(name, L"ListBox")) c.list = child;
    if (!lstrcmpiW(name, L"ComboBox")) c.sort = child;
    if (!lstrcmpiW(name, L"Button") || !lstrcmpiW(name, L"Static")) c.byTitle[readText(child)] = child;
    return TRUE;
}
void inspect(crossbind::Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("Page closed");
    auto *controller = static_cast<ICoreWebView2Controller *>(window->webView());
    HWND parent = nullptr;
    RECT web{};
    if (!controller || FAILED(controller->get_ParentWindow(&parent)) || !parent || FAILED(controller->get_Bounds(&web)))
        return call.reject("No WebView2 parent");
    Controls c;
    EnumChildWindows(parent, collect, LPARAM(&c));
    auto &b = c.byTitle;
    const auto &action = call.options()["action"].asString();
    auto click = [&](const wchar_t *key) { if (b[key]) SendMessageW(b[key], BM_CLICK, 0, 0); };
    auto choose = [](HWND control, int msg, int code, int index) {
        if (!control) return;
        SendMessageW(control, msg, index, 0);
        SendMessageW(GetParent(control), WM_COMMAND, MAKEWPARAM(GetDlgCtrlID(control), code), LPARAM(control));
    };
    if (action == "tasks:new") click(L"+ New task");
    if (action == "tasks:save") click(L"Save task");
    if (action == "tasks:done") click(L"Done");
    if (action == "tasks:all") click(L"All");
    if (action == "tasks:confirm") click(L"Confirm deletion");
    if (action == "tasks:delete") click(L"Delete task");
    if (action == "tasks:sort") choose(c.sort, CB_SETCURSEL, CBN_SELCHANGE, 3);
    if (action == "tasks:open") choose(c.list, LB_SETCURSEL, LBN_SELCHANGE, 0);
    if (c.edit) {
        if (action == "tasks:write") SetWindowTextW(c.edit, L"Desktop plan");
        if (action == "tasks:find") SetWindowTextW(c.edit, L"Plan");
        if (action == "tasks:rename") SetWindowTextW(c.edit, L"Plan \U0001f9e9");
        if (action == "compose") {
            SendMessageW(c.edit, WM_IME_STARTCOMPOSITION, 0, 0);
            SetWindowTextW(c.edit, L"Plan \U0001f9e9");
            SendMessageW(c.edit, WM_KEYDOWN, VK_RETURN, 0);
        }
        if (action == "submit") {
            SendMessageW(c.edit, WM_IME_ENDCOMPOSITION, 0, 0);
            SendMessageW(c.edit, WM_KEYDOWN, VK_RETURN, 0);
        }
        if (action == "tab") SendMessageW(c.edit, WM_KEYDOWN, VK_TAB, 0);
    }
    RECT list{}, field{}, region{};
    if (c.list) GetClientRect(c.list, &list);
    if (c.edit) GetClientRect(c.edit, &field);
    auto checked = [&](const wchar_t *key) { return b[key] && SendMessageW(b[key], BM_GETCHECK, 0, 0) == BST_CHECKED; };
    int count = c.list ? int(SendMessageW(c.list, LB_GETCOUNT, 0, 0)) : 0;
    int top = c.list ? int(SendMessageW(c.list, LB_GETTOPINDEX, 0, 0)) : -1;
    if (action == "select" && top >= 0) choose(c.list, LB_SETCURSEL, LBN_SELCHANGE, top);
    bool clipped = false, hit = false;
    if (c.edit) {
        auto root = GetParent(c.edit);
        RECT bounds{};
        GetWindowRect(root, &bounds);
        MapWindowPoints(nullptr, parent, reinterpret_cast<POINT *>(&bounds), 2);
        HRGN r = CreateRectRgn(0, 0, 0, 0);
        if (GetWindowRgn(root, r) != ERROR && GetRgnBox(r, &region) == SIMPLEREGION) {
            clipped = region.left > 0 && region.left + bounds.left == web.left;
            POINT center{bounds.left + (region.left + region.right) / 2, bounds.top + (region.top + region.bottom) / 2};
            hit = ChildWindowFromPointEx(parent, center, CWP_SKIPINVISIBLE) == root;
        }
        DeleteObject(r);
    }
    call.resolve(crossbind::Value::Object{
        {"board", bool(b[L"+ New task"])}, {"editor", bool(b[L"Save task"])},
        {"valid", b[L"Save task"] && IsWindowEnabled(b[L"Save task"])}, {"rows", count},
        {"first", utf8(readRow(c.list, 0))}, {"title", utf8(readText(c.edit))},
        {"all", checked(L"All")}, {"done", checked(L"Done")}, {"confirm", bool(b[L"Confirm deletion"])},
        {"sorted", bool(b[L"Sort by priority"])}, {"height", int(list.bottom)}, {"fieldWidth", int(field.right)},
        {"current", utf8(readRow(c.list, top))}, {"focus", c.edit && GetFocus() == c.edit},
        {"hit", hit}, {"clipped", clipped},
    });
}
}

void crossbind_extension_a11yprobe(crossbind::Registry &registry) {
    registry.function("a11yprobe.desktop", [](crossbind::Call call) {
        crossbind::onMainThread([call] { inspect(call); });
    });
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
            if (call.options()["automation"].asBool(false))
                return call.resolve(double(reinterpret_cast<UINT_PTR>(action)));
            if (call.options()["click"].asBool(false)) {
                SendMessageW(tab, BM_CLICK, 0, 0);
                SendMessageW(action, BM_CLICK, 0, 0);
            }
            call.resolve("mapped");
        });
    });
}
