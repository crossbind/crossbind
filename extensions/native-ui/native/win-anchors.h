#pragma once

// Included in windows.cpp after the toolbar helpers. Each page owns a clipped
// sibling of WebView2, or a child of its own screen. A stale cancellation can
// never remove a replacement that happens to have the same id or HWND.
struct Slot;
std::map<HWND, std::shared_ptr<Slot>> slots;
constexpr UINT_PTR slotSubclass = 0x4342534c;
constexpr UINT_PTR hostSubclass = 0x43424853;
constexpr UINT_PTR keySubclass = 0x43424b59;
LRESULT CALLBACK slotProc(HWND, UINT, WPARAM, LPARAM, UINT_PTR, DWORD_PTR);
LRESULT CALLBACK hostProc(HWND, UINT, WPARAM, LPARAM, UINT_PTR, DWORD_PTR);
LRESULT CALLBACK keyProc(HWND, UINT, WPARAM, LPARAM, UINT_PTR, DWORD_PTR);

std::string contentOf(HWND field) {
    std::wstring text(GetWindowTextLengthW(field) + 1, 0);
    int n = GetWindowTextW(field, text.data(), int(text.size()));
    int size = WideCharToMultiByte(CP_UTF8, 0, text.data(), n, nullptr, 0, nullptr, nullptr);
    std::string value(size, 0);
    if (size) WideCharToMultiByte(CP_UTF8, 0, text.data(), n, value.data(), size, nullptr, nullptr);
    return value;
}

struct Slot {
    Call owner;
    HWND root, parent;
    ICoreWebView2Controller *web;
    bool inside, visible = true, changing = false, loading = false;
    HWND field = nullptr, composing = nullptr;
    Value frame;
    nativeui::DesktopList rows;
    nativeui::DesktopTree model;
    std::vector<HWND> views;
    std::vector<Button> buttons;
    int offset = 0;
    ~Slot() { web->Release(); }

    const std::string &type() const { return owner.options()["type"].asString(); }
    double pixelScale() const {
        const double ratio = frame["pixelRatio"].asNumber(0);
        return !inside && ratio > 0 && ratio <= 64 ? ratio : windowDpi(parent) / 96.;
    }
    int px(double value) const { return int(std::round(value * pixelScale())); }
    HWND make(const wchar_t *name, DWORD style, int id, const std::wstring &title = {}) {
        auto child = CreateWindowExW(0, name, title.c_str(), WS_CHILD | WS_VISIBLE | style, 0, 0, 0, 0,
            root, reinterpret_cast<HMENU>(INT_PTR(id)), GetModuleHandleW(nullptr), nullptr);
        if (!child) return nullptr;
        if ((style & WS_TABSTOP) && !SetWindowSubclass(child, keyProc, keySubclass, 0)) {
            DestroyWindow(child);
            return nullptr;
        }
        SendMessageW(child, WM_SETFONT, reinterpret_cast<WPARAM>(GetStockObject(DEFAULT_GUI_FONT)), TRUE);
        return child;
    }

    void focusWeb(bool back = false) {
        web->MoveFocus(back ? COREWEBVIEW2_MOVE_FOCUS_REASON_PREVIOUS : COREWEBVIEW2_MOVE_FOCUS_REASON_NEXT);
    }
    void submit() {
        if (composing || !field) return;
        const auto value = contentOf(field);
        if (value.find_first_not_of(" \r\n\t") == std::string::npos) return;
        owner.send(Value::Object{{"kind", "submit"}, {"value", value}});
        SetWindowTextW(field, L"");
    }
    void more() {
        if (loading || changing || !IsWindowVisible(root)) return;
        const int top = int(SendMessageW(field, LB_GETTOPINDEX, 0, 0));
        const int height = int(SendMessageW(field, LB_GETITEMHEIGHT, 0, 0));
        RECT area{};
        if (height <= 0 || !GetClientRect(field, &area)) return;
        bool older = rows.before && top < 8;
        if (!older && !(rows.after && top + area.bottom / height + 8 >= int(rows.rows.size()))) return;
        loading = true;
        owner.send(Value::Object{{"kind", older ? "older" : "newer"}, {"revision", double(rows.revision)}});
    }
    bool updateRows(const Value &opts, bool initial) {
        double pos = double(SendMessageW(field, LB_GETTOPINDEX, 0, 0));
        int selected = int(SendMessageW(field, LB_GETCURSEL, 0, 0));
        std::vector<size_t> changed;
        if (!rows.apply(opts, initial, pos, selected, changed)) return false;
        changing = true;
        const bool full = changed.empty();
        if (full) SendMessageW(field, LB_RESETCONTENT, 0, 0);
        bool ok = true;
        auto replace = [&](size_t i) {
            if (!full) SendMessageW(field, LB_DELETESTRING, i, 0);
            auto title = label(Value(rows.title(i)), false);
            if (SendMessageW(field, LB_INSERTSTRING, i, reinterpret_cast<LPARAM>(title.c_str())) < 0) ok = false;
        };
        if (full) for (size_t i = 0; i < rows.rows.size(); ++i) replace(i);
        else for (auto i : changed) replace(i);
        SendMessageW(field, LB_SETCURSEL, selected, 0);
        SendMessageW(field, LB_SETTOPINDEX, (std::max)(0, int(pos)), 0);
        if (full) loading = false;
        changing = false;
        return ok;
    }

    bool chrome(const Value &opts) {
        if (!opts["visible"].isNull()) {
            visible = opts["visible"].asBool();
            return true;
        }
        std::vector<Button> next;
        for (bool tab : {true, false}) for (const auto &row : opts[tab ? "tabs" : "actions"].asArray()) {
            auto button = make(L"BUTTON", WS_TABSTOP | (tab ? BS_RADIOBUTTON | BS_PUSHLIKE : BS_PUSHBUTTON),
                10 + int(next.size()), label(row["title"], true));
            if (!button) {
                for (auto &item : next) DestroyWindow(item.handle);
                return false;
            }
            if (tab && row["id"].asString() == opts["selected"].asString())
                SendMessageW(button, BM_SETCHECK, BST_CHECKED, 0);
            next.push_back({button, tab, row["id"]});
        }
        for (auto &item : buttons) DestroyWindow(item.handle);
        buttons.swap(next);
        SetWindowTextW(field, label(opts["title"], false).c_str());
        return true;
    }

    void emit(size_t i, const char *kind, Value value) {
        owner.send(Value::Object{{"event", int(i + 1)}, {"revision", model.revision},
            {"kind", kind}, {"value", std::move(value)}});
    }
    void command(HWND source, int code) {
        if (changing || !IsWindowVisible(root)) return;
        if (type() == "screen") {
            if (code == BN_CLICKED) for (auto &item : buttons) if (item.handle == source) {
                owner.send(Value::Object{{"kind", item.tab ? "tab" : "action"}, {"id", item.id}});
                return;
            }
        } else if (type() == "list") {
            if (source != field || code != LBN_SELCHANGE) return;
            const auto i = size_t(SendMessageW(field, LB_GETCURSEL, 0, 0));
            if (i < rows.rows.size()) owner.send(Value::Object{{"kind", "select"}, {"id", rows.rows[i]["id"]},
                {"index", double(rows.first + i)}, {"revision", double(rows.revision)}});
        } else if (type() == "text") {
            if (source != field) return;
            const char *kind = code == EN_CHANGE ? "change" : code == EN_SETFOCUS ? "focus" : code == EN_KILLFOCUS ? "blur" : nullptr;
            if (kind) owner.send(Value::Object{{"kind", kind}, {"value", contentOf(source)}});
        } else for (size_t i = 0; i < views.size(); ++i) if (source == views[i]) {
            const auto &node = model.nodes[i];
            const auto &kind = node.kind();
            if (kind == "button" && code == BN_CLICKED) emit(i, "press", nullptr);
            if (kind == "switch" && code == BN_CLICKED) emit(i, "change", SendMessageW(source, BM_GETCHECK, 0, 0) == BST_CHECKED);
            if ((kind == "input" || kind == "search") && code == EN_CHANGE) emit(i, "change", contentOf(source));
            if ((kind == "menu" || kind == "segments" || kind == "picker") && code == CBN_SELCHANGE) {
                int index = int(SendMessageW(source, CB_GETCURSEL, 0, 0)) - int(kind == "menu");
                const auto &items = node.props["items"].asArray();
                if (index >= 0 && size_t(index) < items.size()) emit(i, kind == "menu" ? "select" : "change", items[index]);
            }
            return;
        }
    }

    HWND createNode(const std::string &kind, int id) {
        if (kind == "text") return make(L"STATIC", SS_CENTERIMAGE | SS_NOPREFIX | SS_ENDELLIPSIS, id);
        if (kind == "button" || kind == "switch")
            return make(L"BUTTON", WS_TABSTOP | (kind == "switch" ? BS_AUTOCHECKBOX : BS_PUSHBUTTON), id);
        if (kind == "input" || kind == "search") return make(L"EDIT", WS_TABSTOP | WS_BORDER | ES_AUTOHSCROLL, id);
        if (kind == "picker" || kind == "segments" || kind == "menu")
            return make(L"COMBOBOX", WS_TABSTOP | WS_VSCROLL | CBS_DROPDOWNLIST, id);
        if (kind == "progress") return make(PROGRESS_CLASSW, PBS_SMOOTH, id);
        if (kind == "date") return make(DATETIMEPICK_CLASSW, WS_TABSTOP | DTS_SHORTDATEFORMAT, id);
        return nullptr;
    }

    void configure(size_t i, const Value &patch) {
        auto w = views[i];
        if (!w) return;
        const auto &node = model.nodes[i];
        const auto &kind = node.kind();
        const auto &p = node.props;
        const auto &v = p["value"];
        if (nativeui::isTreeControl(kind)) EnableWindow(w, !p["disabled"].asBool());
        if (kind == "input" || kind == "search") {
            const auto current = contentOf(w);
            if (composing != w && current != v.asString() &&
                (patch.isNull() || (!patch["value"].isNull() && patch["expected"].asString() == current))) {
                DWORD start = 0, end = 0;
                SendMessageW(w, EM_GETSEL, WPARAM(&start), LPARAM(&end));
                SetWindowTextW(w, label(v, false).c_str());
                SendMessageW(w, EM_SETSEL, start, end);
            }
            SendMessageW(w, EM_SETCUEBANNER, TRUE, LPARAM(label(p["placeholder"], false).c_str()));
        } else if (kind == "date") {
            auto &s = v.asString();
            SYSTEMTIME date{};
            date.wYear = WORD(std::stoi(s.substr(0, 4)));
            date.wMonth = WORD(std::stoi(s.substr(5, 2)));
            date.wDay = WORD(std::stoi(s.substr(8)));
            SendMessageW(w, DTM_SETSYSTEMTIME, GDT_VALID, LPARAM(&date));
        } else if (kind == "progress") SendMessageW(w, PBM_SETPOS, WPARAM(std::round(v.asNumber() * 100)), 0);
        else if (kind == "picker" || kind == "segments" || kind == "menu") {
            SendMessageW(w, CB_RESETCONTENT, 0, 0);
            auto add = [&](const Value &item) { return SendMessageW(w, CB_ADDSTRING, 0, LPARAM(label(item, false).c_str())); };
            int selected = 0;
            if (kind == "menu") add(p["label"]);
            for (const auto &item : p["items"].asArray()) {
                const int index = int(add(item));
                if (kind != "menu" && item.asString() == v.asString()) selected = index;
            }
            SendMessageW(w, CB_SETCURSEL, selected, 0);
        } else {
            SetWindowTextW(w, label(p[kind == "text" ? "text" : "label"], kind != "text").c_str());
            if (kind == "switch") SendMessageW(w, BM_SETCHECK, v.asBool() ? BST_CHECKED : BST_UNCHECKED, 0);
        }
    }
    nativeui::DesktopTree::Result render(const Value &opts) {
        using Result = nativeui::DesktopTree::Result;
        auto next = model;
        auto result = next.apply(opts);
        if (result != Result::applied) return result;
        changing = true;
        if (!opts["changes"].isNull()) {
            model = std::move(next);
            for (const auto &patch : opts["changes"].asArray()) configure(size_t(patch["index"].asNumber()) - 1, patch);
        } else {
            // Key paths include every ancestor. Retain the active HWND and its
            // selection across a sibling reorder, never across a different form.
            auto paths = [](const auto &tree) {
                std::vector<std::string> keys(tree.nodes.size());
                for (size_t i = 0; i < keys.size(); ++i) {
                    const auto &n = tree.nodes[i];
                    const auto key = n.props["key"].asString("");
                    keys[i] += n.kind() + ":" + std::to_string(key.size()) + ":" + key;
                    for (auto child : n.children) keys[child] = keys[i];
                }
                return keys;
            };
            auto old = paths(model), keys = paths(next);
            std::map<std::string, HWND> pool;
            for (size_t i = 0; i < old.size(); ++i) if (views[i]) pool.emplace(old[i], views[i]);
            std::vector<HWND> handles(keys.size()), created;
            for (size_t i = 0; i < keys.size(); ++i) {
                if (next.nodes[i].group()) continue;
                auto found = pool.find(keys[i]);
                if (found != pool.end()) {
                    handles[i] = found->second;
                    pool.erase(found);
                } else {
                    handles[i] = createNode(next.nodes[i].kind(), 100 + int(i));
                    if (!handles[i]) {
                        for (auto w : created) DestroyWindow(w);
                        changing = false;
                        return Result::invalid;
                    }
                    created.push_back(handles[i]);
                }
            }
            for (const auto &entry : pool) DestroyWindow(entry.second);
            views.swap(handles);
            model = std::move(next);
            for (size_t i = 0; i < views.size(); ++i) configure(i, {});
        }
        changing = false;
        return result;
    }

    int arrange(int width, int height, bool measure = false) {
        const auto scale = pixelScale();
        nativeui::DesktopLayout layout;
        layout.update(model, width / scale, height / scale, false, [&](size_t i) {
            const auto &kind = model.nodes[i].kind();
            return nativeui::DesktopFrame{0, 0, 100, kind == "progress" ? 12. : kind == "text" ? 22. : 32.};
        });
        if (measure) return px(layout.natural[0].height);
        std::vector<RECT> clips(views.size(), RECT{0, 0, width, height});
        for (size_t i = 0; i < views.size(); ++i) {
            auto &r = layout.frames[i];
            bool scroll = model.nodes[i].kind() == "scroll";
            RECT box{px(r.x), px(r.y), px(r.x + r.width), px(r.y + r.height)};
            if (scroll) {
                offset = std::clamp(offset, 0, (std::max)(0, px(layout.documentHeight[i] - r.height)));
                IntersectRect(&clips[i], &clips[i], &box);
            }
            for (size_t child : model.nodes[i].children) {
                layout.frames[child].x += r.x;
                layout.frames[child].y += r.y - (scroll ? offset / scale : 0.);
                clips[child] = clips[i];
            }
            if (auto w = views[i]) {
                int h = box.bottom - box.top;
                const auto &kind = model.nodes[i].kind();
                const bool combo = kind == "picker" || kind == "menu" || kind == "segments";
                MoveWindow(w, box.left, box.top, box.right - box.left, h + (combo ? px(180) : 0), TRUE);
                RECT clipped{};
                if (!IntersectRect(&clipped, &box, &clips[i])) ShowWindow(w, SW_HIDE);
                else {
                    OffsetRect(&clipped, -box.left, -box.top);
                    HRGN region = CreateRectRgnIndirect(&clipped);
                    if (region && !SetWindowRgn(w, region, TRUE)) DeleteObject(region);
                    ShowWindow(w, SW_SHOWNA);
                }
            }
        }
        return height;
    }
    void layoutChildren() {
        RECT area{};
        if (!GetClientRect(root, &area) || area.right <= 0 || area.bottom <= 0) return;
        int w = area.right, h = area.bottom;
        if (type() == "screen") {
            int bar = px(42), top = bar;
            int column = (std::min)(px(116), w / (1 + int(buttons.size())));
            int left = w - column * int(buttons.size());
            MoveWindow(field, px(4), 0, (std::max)(0, left - px(4)), bar, TRUE);
            for (auto &button : buttons) {
                MoveWindow(button.handle, left, px(4), column, bar - px(8), TRUE);
                left += column;
            }
            for (const auto &[hwnd, slot] : slots) if (slot->parent == root && slot->type() == "tree" && !slot->model.nodes.empty()) {
                int body = (std::max)(0, h - bar);
                if (owner.options()["hasList"].asBool()) body = (std::min)(body, slot->arrange(w, body, true));
                MoveWindow(hwnd, 0, bar, w, body, TRUE);
                top += body;
            }
            for (const auto &[hwnd, slot] : slots) if (slot->parent == root && slot->type() == "list")
                MoveWindow(hwnd, 0, top, w, (std::max)(0, h - top), TRUE);
        } else if (type() == "tree") {
            if (!model.nodes.empty()) arrange(w, h);
        } else if (field) MoveWindow(field, 0, 0, w, h, TRUE);
    }
    void place() {
        if (inside) {
            auto screen = slots.find(parent);
            if (screen != slots.end()) screen->second->layoutChildren();
            return;
        }
        RECT page{};
        if (!visible || FAILED(web->get_Bounds(&page))) { ShowWindow(root, SW_HIDE); return; }
        RECT rect = page, clip{};
        if (type() != "screen") {
            rect.left += px(frame["x"].asNumber());
            rect.top += px(frame["y"].asNumber());
            rect.right = rect.left + px(frame["width"].asNumber());
            rect.bottom = rect.top + px(frame["height"].asNumber());
        }
        if (!IntersectRect(&clip, &page, &rect)) { ShowWindow(root, SW_HIDE); return; }
        OffsetRect(&clip, -rect.left, -rect.top);
        auto region = CreateRectRgnIndirect(&clip);
        if (region && !SetWindowRgn(root, region, TRUE)) DeleteObject(region);
        SetWindowPos(root, HWND_TOP, rect.left, rect.top, rect.right - rect.left, rect.bottom - rect.top,
            SWP_NOACTIVATE | SWP_SHOWWINDOW);
        layoutChildren();
    }
};

LRESULT CALLBACK keyProc(HWND child, UINT msg, WPARAM w, LPARAM l, UINT_PTR, DWORD_PTR) {
    auto found = slots.find(GetParent(child));
    if (found == slots.end()) return DefSubclassProc(child, msg, w, l);
    auto slot = found->second;
    if (msg == WM_IME_STARTCOMPOSITION) slot->composing = child;
    if ((msg == WM_IME_ENDCOMPOSITION || msg == WM_NCDESTROY) && slot->composing == child) slot->composing = nullptr;
    if (msg == WM_NCDESTROY) RemoveWindowSubclass(child, keyProc, keySubclass);
    if (msg == WM_GETDLGCODE && w == VK_TAB) return DLGC_WANTTAB;
    if (msg == WM_KEYDOWN && !slot->composing) {
        if (w == VK_TAB) {
            auto back = GetKeyState(VK_SHIFT) < 0;
            auto next = GetNextDlgTabItem(slot->root, child, back);
            if (next && next != child && GetDlgCtrlID(next) * (back ? -1 : 1) > GetDlgCtrlID(child) * (back ? -1 : 1))
                SetFocus(next);
            else slot->focusWeb(back);
            return 0;
        }
        wchar_t cls[32]{};
        GetClassNameW(child, cls, 32);
        if (lstrcmpiW(cls, L"Edit") == 0) {
            if (w == 'A' && GetKeyState(VK_CONTROL) < 0) return SendMessageW(child, EM_SETSEL, 0, -1);
            if (w == VK_RETURN) {
                if (slot->type() == "text") slot->submit();
                else for (size_t i = 0; i < slot->views.size(); ++i) if (slot->views[i] == child)
                    slot->emit(i, "submit", contentOf(child));
                return 0;
            }
        }
    }
    const auto result = DefSubclassProc(child, msg, w, l);
    if (slot->type() == "list" && (msg == WM_MOUSEWHEEL || msg == WM_VSCROLL || msg == WM_KEYDOWN)) slot->more();
    return result;
}

LRESULT CALLBACK slotProc(HWND root, UINT msg, WPARAM w, LPARAM l, UINT_PTR, DWORD_PTR) {
    auto found = slots.find(root);
    if (found == slots.end()) return DefSubclassProc(root, msg, w, l);
    auto slot = found->second;
    if (msg == WM_NCDESTROY) {
        slots.erase(found);
        RemoveWindowSubclass(root, slotProc, slotSubclass);
    } else if (msg == WM_SIZE) slot->layoutChildren();
    else if (msg == WM_MOUSEWHEEL && slot->type() == "tree") {
        slot->offset -= MulDiv(GET_WHEEL_DELTA_WPARAM(w), slot->px(48), WHEEL_DELTA);
        slot->layoutChildren();
        return 0;
    } else if (msg == WM_COMMAND && l) {
        slot->command(reinterpret_cast<HWND>(l), HIWORD(w));
        return 0;
    } else if (msg == WM_NOTIFY && l && !slot->changing && IsWindowVisible(root)) {
        auto *note = reinterpret_cast<NMHDR *>(l);
        if (note->code == DTN_DATETIMECHANGE) {
            auto *change = reinterpret_cast<NMDATETIMECHANGE *>(l);
            auto &t = change->st;
            char date[16]{};
            std::snprintf(date, sizeof(date), "%04d-%02d-%02d", t.wYear, t.wMonth, t.wDay);
            for (size_t i = 0; i < slot->views.size(); ++i) if (slot->views[i] == note->hwndFrom)
                slot->emit(i, "change", date);
            return 0;
        }
    }
    return DefSubclassProc(root, msg, w, l);
}

void placeSlots(HWND parent) {
    std::vector<std::shared_ptr<Slot>> snapshot;
    for (auto &[hwnd, slot] : slots) if (slot->parent == parent) snapshot.push_back(slot);
    for (auto &slot : snapshot) if (IsWindow(slot->root)) slot->place();
}

LRESULT CALLBACK hostProc(HWND parent, UINT msg, WPARAM w, LPARAM l, UINT_PTR, DWORD_PTR) {
    if (msg == WM_NCDESTROY) RemoveWindowSubclass(parent, hostProc, hostSubclass);
    auto result = DefSubclassProc(parent, msg, w, l);
    if ((msg == WM_SIZE || msg == dpiChangedAfterParent || msg == WM_DPICHANGED) && !IsIconic(parent))
        placeSlots(parent);
    return result;
}

void pageCommand(const std::string &method, Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    auto *web = static_cast<ICoreWebView2Controller *>(window->webView());
    HWND parent = nullptr;
    if (!web || FAILED(web->get_ParentWindow(&parent)) || !parent) return call.reject("native-ui: missing WebView2 parent");
    if (method == "dismiss") {
        web->MoveFocus(COREWEBVIEW2_MOVE_FOCUS_REASON_PROGRAMMATIC);
        return call.resolve();
    }
    const auto &opts = call.options();
    const auto type = opts["type"].asString("");
    if (type != "text" && type != "list" && type != "tree" && type != "screen")
        return call.reject("native-ui: unsupported Windows view");
    auto find = [&](const std::string &id, bool byType = false) -> std::shared_ptr<Slot> {
        for (auto &[hwnd, slot] : slots) if (slot->parent == parent && slot->owner.page().id() == call.page().id()
            && slot->owner.options()[byType ? "type" : "id"].asString() == id) return slot;
        return {};
    };
    const bool inside = !opts["screenId"].isNull();
    if (inside) {
        auto screen = find(opts["screenId"].asString());
        if (!screen || screen->type() != "screen" || (type == "list" && !screen->owner.options()["hasList"].asBool()))
            return call.reject("native-ui: missing screen slot");
        parent = screen->root;
    }
    const auto existing = find(opts["id"].asString());
    using Result = nativeui::DesktopTree::Result;
    if (method != "mount") {
        if (!existing || existing->type() != type) return call.reject("native-ui: missing view");
        if (method == "resize") existing->frame = opts;
        else if (type == "screen") {
            if (!existing->chrome(opts)) return call.reject("native-ui: invalid bar");
        } else if (type == "tree") {
            auto result = existing->render(opts);
            if (result == Result::resync) return call.resolve("resync");
            if (result != Result::applied) return call.reject("native-ui: invalid tree update");
        } else if (type == "list") {
            if (!existing->updateRows(opts, false)) return call.reject("native-ui: invalid list update");
        } else {
            auto &action = opts["action"].asString();
            if (action == "focus" && IsWindowVisible(existing->field)) SetFocus(existing->field);
            if (action == "blur" && GetFocus() == existing->field) existing->focusWeb();
            if (action == "submit") existing->submit();
            if (action == "set") SetWindowTextW(existing->field, label(opts["text"], false).c_str());
        }
        existing->place();
        return call.resolve();
    }
    if (existing || (inside && find(type, true))) return call.reject("native-ui: duplicate view");
    INITCOMMONCONTROLSEX init{sizeof(init), ICC_DATE_CLASSES | ICC_PROGRESS_CLASS};
    InitCommonControlsEx(&init);
    auto root = CreateWindowExW(WS_EX_CONTROLPARENT, L"STATIC", L"", WS_CHILD | WS_CLIPCHILDREN | WS_CLIPSIBLINGS
        | (inside ? WS_VISIBLE : 0), 0, 0, 0, 0, parent, nullptr, GetModuleHandleW(nullptr), nullptr);
    if (!root || !SetWindowSubclass(root, slotProc, slotSubclass, 0) ||
        (!inside && !SetWindowSubclass(parent, hostProc, hostSubclass, 0))) {
        if (root) DestroyWindow(root);
        return call.reject("native-ui: Windows anchor unavailable");
    }
    web->AddRef();
    auto slot = std::shared_ptr<Slot>(new Slot{call, root, parent, web, inside});
    slots.emplace(root, slot);
    slot->frame = opts;
    bool valid = false;
    if (type == "text") {
        slot->field = slot->make(L"EDIT", WS_TABSTOP | WS_BORDER | ES_AUTOHSCROLL, 1, label(opts["value"], false));
        valid = slot->field != nullptr;
        if (valid) SendMessageW(slot->field, EM_SETCUEBANNER, TRUE, LPARAM(label(opts["placeholder"], false).c_str()));
    } else if (type == "list") {
        slot->field = slot->make(L"LISTBOX", WS_TABSTOP | WS_VSCROLL | LBS_NOTIFY | LBS_NOINTEGRALHEIGHT, 2);
        valid = slot->field && slot->updateRows(opts, true);
    } else if (type == "screen") {
        slot->visible = false;
        slot->field = slot->make(L"STATIC", SS_CENTERIMAGE | SS_NOPREFIX, 3);
        valid = slot->field && slot->chrome(opts);
    } else valid = slot->render(opts) == Result::applied;
    if (!valid) {
        DestroyWindow(root);
        return call.reject("native-ui: invalid or unsupported Windows content");
    }
    slot->place();
    call.onCancel([weak = std::weak_ptr<Slot>(slot)] {
        crossbind::onMainThread([weak] {
            if (auto current = weak.lock()) {
                auto found = slots.find(current->root);
                if (found != slots.end() && found->second == current) DestroyWindow(current->root);
            }
        });
    });
    call.send("ready");
}
