#include "crossbind/extension.h"
#include <windows.h>
#include <imm.h>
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
void inspectSheet(HWND parent, const std::string &action, crossbind::Call call) {
    using crossbind::Value;
    HWND dialog = GetWindow(parent, GW_ENABLEDPOPUP);
    if (!dialog || dialog == parent || GetWindow(dialog, GW_OWNER) != parent)
        return call.resolve(Value::Object{{"open", false}, {"alive", !IsWindowEnabled(parent)}});
    Controls controls;
    EnumChildWindows(dialog, collect, LPARAM(&controls));
    auto &buttons = controls.byTitle;
    auto field = [&](const wchar_t *name) -> HWND {
        return buttons[name] ? GetWindow(buttons[name], GW_HWNDNEXT) : nullptr;
    };
    auto name = field(L"Folder name"), alias = field(L"Alias"), save = buttons[L"Save"];
    bool edit = action == "sheet:edit" || action == "sheet:taken" || action == "sheet:filter";
    if (edit) {
        auto input = action == "sheet:filter" ? controls.edit : name;
        if (!input) return call.reject("Missing sheet input");
        SetWindowTextW(input, action == "sheet:filter" ? L"10000" : action == "sheet:taken" ? L"Taken" : L"Folder 🧩");
    }
    Value result = Value::Object{
        {"open", true}, {"alive", true}, {"visible", bool(IsWindowVisible(dialog))}, {"edited", edit},
        {"rows", controls.list ? int(SendMessageW(controls.list, LB_GETCOUNT, 0, 0)) : 0},
        {"input", bool(name)}, {"enabled", save && IsWindowEnabled(save)}, {"aliasHidden", !alias},
        {"alias", utf8(readText(alias))}, {"message", buttons[L"Already taken"] ? "Already taken" : ""},
    };
    const auto *button = action == "sheet:choose" ? L"Select" : action == "sheet:cancel" ? L"Cancel" :
        action == "sheet:toggle" ? L"Shared" : action == "sheet:save" ? L"Save" : nullptr;
    if (button) {
        if (!buttons[button] || !IsWindowEnabled(buttons[button])) return call.reject("Missing sheet button");
        SendMessageW(buttons[button], BM_CLICK, 0, 0);
    }
    call.resolve(result);
}

void inspect(crossbind::Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("Page closed");
    if (call.options()["action"].asString("").rfind("sheet:", 0) == 0)
        return inspectSheet(static_cast<HWND>(window->native()), call.options()["action"].asString(), call);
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
    if (action == "scale" || action == "restoreScale") {
        ICoreWebView2Controller3 *scaled = nullptr;
        if (FAILED(controller->QueryInterface(IID_ICoreWebView2Controller3, reinterpret_cast<void **>(&scaled))))
            return call.reject("No WebView2 raster scale support");
        const bool restore = action == "restoreScale";
        HRESULT hr = scaled->put_ShouldDetectMonitorScaleChanges(FALSE);
        if (SUCCEEDED(hr)) hr = scaled->put_RasterizationScale(call.options()["ratio"].asNumber());
        if (restore) {
            HRESULT restored = scaled->put_ShouldDetectMonitorScaleChanges(TRUE);
            if (SUCCEEDED(hr)) hr = restored;
        }
        scaled->Release();
        if (FAILED(hr)) return call.reject("Cannot change test rasterization scale");
    }
    if (action == "keyboard" && c.edit && GetFocus() == c.edit) {
        // Direct the test at this EDIT on its owning thread. Never send
        // keystrokes to whichever process happens to own the desktop.
        SetWindowTextW(c.edit, L"First");
        BYTE original[256], keys[256];
        if (!GetKeyboardState(original)) return call.reject("Missing keyboard state");
        CopyMemory(keys, original, sizeof(keys));
        keys[VK_CONTROL] |= 0x80;
        if (!SetKeyboardState(keys)) return call.reject("Cannot set test modifier");
        SendMessageW(c.edit, WM_KEYDOWN, 'A', 0);
        if (!SetKeyboardState(original)) return call.reject("Cannot restore modifier");
        DWORD start = 0, end = 0;
        SendMessageW(c.edit, EM_GETSEL, WPARAM(&start), LPARAM(&end));
        if (start || end != 5) return call.reject("Select all failed");
        SendMessageW(c.edit, WM_CHAR, 0x0130, 0);
        if (readText(c.edit) != L"\u0130") return call.reject("Unicode replacement failed");
        SendMessageW(c.edit, WM_UNDO, 0, 0);
        if (readText(c.edit) != L"First") return call.reject("Undo failed");
        SetWindowTextW(c.edit, L"");
    }
    if (action == "ime") {
        if (!c.edit || GetFocus() != c.edit) return call.reject("No focused edit");
        HKL layouts[64]{};
        int count = GetKeyboardLayoutList(64, layouts);
        HKL initial = GetKeyboardLayout(0);
        const char *result = "no installed IMM input method";
        for (int i = 0; i < count; ++i) {
            if (!ImmIsIME(layouts[i]) || !ActivateKeyboardLayout(layouts[i], 0)) continue;
            result = "no input context";
            HIMC context = ImmGetContext(c.edit);
            if (context) {
                const BOOL previous = ImmGetOpenStatus(context);
                ImmSetOpenStatus(context, TRUE);
                wchar_t input[] = L"\u3042";
                const bool composed = ImmSetCompositionStringW(context, SCS_SETSTR, input, sizeof(wchar_t), nullptr, 0)
                    && ImmGetCompositionStringW(context, GCS_COMPSTR, nullptr, 0) > 0;
                result = composed ? "composition observed" : "composition not accepted";
                ImmNotifyIME(context, NI_COMPOSITIONSTR, CPS_CANCEL, 0);
                ImmSetOpenStatus(context, previous);
                ImmReleaseContext(c.edit, context);
            }
            ActivateKeyboardLayout(initial, 0);
            if (std::string(result) == "composition observed") break;
        }
        return call.resolve(crossbind::Value::Object{{"layouts", count}, {"ime", result}});
    }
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
    int left = 0, width = 0;
    if (c.edit) {
        auto root = GetParent(c.edit);
        RECT bounds{};
        GetWindowRect(root, &bounds);
        MapWindowPoints(nullptr, parent, reinterpret_cast<POINT *>(&bounds), 2);
        left = bounds.left - web.left;
        width = bounds.right - bounds.left;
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
        {"left", left}, {"anchorWidth", width}, {"hit", hit}, {"clipped", clipped},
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
