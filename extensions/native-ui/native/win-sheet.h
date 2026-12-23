// A modeless owned window keeps the host dispatching page replies and cancels.
// One live presentation per owner, including the searchable list and actions.
struct WinSheet;
std::map<HWND, std::shared_ptr<WinSheet>> sheets;
LRESULT CALLBACK sheetProc(HWND, UINT, WPARAM, LPARAM);
LRESULT CALLBACK sheetKey(HWND, UINT, WPARAM, LPARAM, UINT_PTR, DWORD_PTR);

struct WinSheet {
    Call owner;
    HWND parent, dialog = nullptr, cancel = nullptr, accept = nullptr, search = nullptr, list = nullptr, message = nullptr;
    HWND composing = nullptr;
    std::unique_ptr<nativeui::DesktopForm> form;
    struct Row {
        HWND control;
        Value part;
        HWND caption;
        int top = 0;
    };
    std::vector<Row> rows;
    std::vector<std::wstring> titles;
    bool writing = true, closing = false;
    int offset = 0;
    HFONT bold = nullptr;

    WinSheet(Call call, HWND window) : owner(call), parent(window) {}
    ~WinSheet() { if (bold) DeleteObject(bold); }

    int px(int n) const { return MulDiv(n, windowDpi(dialog), 96); }
    HWND make(const wchar_t *name, DWORD style, const std::wstring &title) {
        auto child = CreateWindowExW(0, name, title.c_str(), WS_CHILD | WS_VISIBLE | style, 0, 0, 0, 0,
            dialog, nullptr, GetModuleHandleW(nullptr), nullptr);
        if (!child) return nullptr;
        if ((style & WS_TABSTOP) && !SetWindowSubclass(child, sheetKey, 1, 0)) return nullptr;
        SendMessageW(child, WM_SETFONT, WPARAM(GetStockObject(DEFAULT_GUI_FONT)), FALSE);
        return child;
    }

    void finish(Value result, bool failed = false) {
        if (closing) return;
        closing = true;
        EnableWindow(parent, TRUE);
        DestroyWindow(dialog);
        if (failed) owner.reject("native-ui: Windows dialog unavailable");
        else owner.resolve(result);
    }

    void layout() {
        RECT area{};
        GetClientRect(dialog, &area);
        const int pad = px(12), step = px(40), h = px(30);
        const int width = int(area.right) - 2 * pad, foot = int(area.bottom) - h - pad;
        if (!form) {
            MoveWindow(search, pad, pad, width, h, TRUE);
            MoveWindow(list, pad, pad + step, width, foot - step - 2 * pad, TRUE);
            MoveWindow(accept, int(area.right) - pad - px(100), foot, px(100), h, TRUE);
            MoveWindow(cancel, pad, foot, px(100), h, TRUE);
            return;
        }
        int y = pad;
        for (auto &row : rows) {
            const auto &kind = row.part["type"].asString();
            const bool hidden = (kind == "input" || kind == "toggle") && form->fields.at(row.part["id"].asString()).hidden;
            ShowWindow(row.control, hidden ? SW_HIDE : SW_SHOWNA);
            if (row.caption) ShowWindow(row.caption, hidden ? SW_HIDE : SW_SHOWNA);
            if (hidden) continue;
            row.top = y;
            y += step;
        }
        SCROLLINFO scroll{sizeof(SCROLLINFO), SIF_RANGE | SIF_PAGE | SIF_POS, 0, y + step + pad - 1, UINT(area.bottom), offset};
        SetScrollInfo(dialog, SB_VERT, &scroll, TRUE);
        offset = GetScrollPos(dialog, SB_VERT);
        for (const auto &row : rows) {
            const int left = row.caption ? width / 3 : 0;
            if (row.caption) MoveWindow(row.caption, pad, row.top - offset, left, h, TRUE);
            MoveWindow(row.control, pad + left, row.top - offset, width - left, h, TRUE);
        }
        MoveWindow(cancel, pad, y - offset, px(92), h, TRUE);
        MoveWindow(message, pad + px(100), y - offset, width - px(100), step, TRUE);
    }

    void reveal(HWND control) {
        if (!form || writing) return;
        RECT bounds{}, area{};
        GetWindowRect(control, &bounds);
        MapWindowPoints(nullptr, dialog, reinterpret_cast<POINT *>(&bounds), 2);
        GetClientRect(dialog, &area);
        if (bounds.top < 0) offset += int(bounds.top) - px(8);
        else if (bounds.bottom > area.bottom) offset += int(bounds.bottom - area.bottom) + px(8);
        else return;
        layout();
    }

    void refresh() {
        writing = true;
        auto focused = GetFocus();
        bool ready = form->ready();
        for (auto &row : rows) {
            const auto &kind = row.part["type"].asString();
            if (kind == "button") EnableWindow(row.control, ready);
            if (kind != "input" && kind != "toggle") continue;
            const auto &value = form->fields.at(row.part["id"].asString()).value;
            EnableWindow(row.control, form->submission.isNull());
            if (value.isBool()) SendMessageW(row.control, BM_SETCHECK, value.asBool() ? BST_CHECKED : BST_UNCHECKED, 0);
            else if (row.control != composing && contentOf(row.control) != value.asString())
                SetWindowTextW(row.control, label(value, false).c_str());
        }
        SetWindowTextW(message, label(form->error, false).c_str());
        layout();
        writing = false;
        if (!form->error.empty()) reveal(message);
        else if (focused && GetParent(focused) == dialog && !IsWindowVisible(focused)) SetFocus(GetNextDlgTabItem(dialog, focused, FALSE));
    }

    void filter() {
        auto query = label(contentOf(search), false);
        CharLowerBuffW(query.data(), DWORD(query.size()));
        SendMessageW(list, WM_SETREDRAW, FALSE, 0);
        SendMessageW(list, LB_RESETCONTENT, 0, 0);
        const auto &items = owner.options()["items"].asArray();
        for (size_t i = 0; i < titles.size(); ++i) {
            if (titles[i].find(query) == std::wstring::npos) continue;
            // The rows of a list box have one line.
            auto row = label(items[i]["title"], false);
            if (!items[i]["subtitle"].isNull()) row += L"   " + label(items[i]["subtitle"], false);
            auto at = SendMessageW(list, LB_ADDSTRING, 0, LPARAM(row.c_str()));
            if (at < 0 || SendMessageW(list, LB_SETITEMDATA, at, i) == LB_ERR) return finish({}, true);
        }
        if (SendMessageW(list, LB_GETCOUNT, 0, 0) == 1) SendMessageW(list, LB_SETCURSEL, 0, 0);
        SendMessageW(list, WM_SETREDRAW, TRUE, 0);
        InvalidateRect(list, nullptr, TRUE);
        EnableWindow(accept, SendMessageW(list, LB_GETCURSEL, 0, 0) != LB_ERR);
    }

    void command(HWND source, int code) {
        if (writing || closing || !source || (source == composing && code == EN_CHANGE)) return;
        if (source == cancel && code == BN_CLICKED) return finish({});
        if (!form) {
            if (source == search && code == EN_CHANGE) return filter();
            auto at = SendMessageW(list, LB_GETCURSEL, 0, 0);
            EnableWindow(accept, at != LB_ERR);
            if (at != LB_ERR && ((source == accept && code == BN_CLICKED) || (source == list && code == LBN_DBLCLK))) {
                auto index = SendMessageW(list, LB_GETITEMDATA, at, 0);
                const auto &items = owner.options()["items"].asArray();
                if (size_t(index) < items.size()) finish(items[index]["id"]);
            }
            return;
        }
        for (const auto &row : rows) if (row.control == source) {
            const auto &kind = row.part["type"].asString();
            const auto &id = row.part["id"];
            Value event;
            if (kind == "button" && code == BN_CLICKED && form->ready()) {
                event = form->submit(id);
                if (event.isNull()) return finish(form->submission);
            } else if (kind == "input" && code == EN_CHANGE) event = form->change(id, contentOf(source));
            else if (kind == "toggle" && code == BN_CLICKED)
                event = form->change(id, SendMessageW(source, BM_GETCHECK, 0, 0) == BST_CHECKED);
            else return;
            refresh();
            if (!event.isNull()) owner.send(event);
            return;
        }
    }

    bool build() {
        const auto &opts = owner.options();
        const bool sheet = owner.name() == "native-ui.sheet";
        if (sheet && !opts["content"].isNull()) {
            form = std::make_unique<nativeui::DesktopForm>(opts);
            for (const auto &part : opts["content"].asArray()) {
                const auto &kind = part["type"].asString();
                HWND control, caption = nullptr;
                if (kind == "input") {
                    caption = make(L"STATIC", SS_CENTERIMAGE | SS_NOPREFIX | SS_ENDELLIPSIS, label(part["label"], false));
                    if (!caption) return false;
                    control = make(L"EDIT", WS_TABSTOP | WS_BORDER | ES_AUTOHSCROLL, label(part["value"], false));
                } else if (kind == "button" || kind == "toggle") {
                    control = make(L"BUTTON", WS_TABSTOP | (kind == "button" ? BS_PUSHBUTTON : BS_AUTOCHECKBOX),
                        label(part["label"], true));
                } else {
                    control = make(L"STATIC", SS_CENTERIMAGE | SS_NOPREFIX | SS_ENDELLIPSIS, label(nativeui::sheetLabel(part), false));
                    if (control && kind == "text" && part["bold"].asBool()) {
                        LOGFONTW font{};
                        if (!bold && GetObjectW(GetStockObject(DEFAULT_GUI_FONT), sizeof(font), &font)) {
                            font.lfWeight = FW_BOLD;
                            bold = CreateFontIndirectW(&font);
                        }
                        if (bold) SendMessageW(control, WM_SETFONT, WPARAM(bold), FALSE);
                    }
                }
                if (!control) return false;
                rows.push_back({control, part, caption});
            }
            message = make(L"STATIC", SS_NOPREFIX, L"");
            if (!message) return false;
        } else {
            search = make(L"EDIT", WS_TABSTOP | WS_BORDER | ES_AUTOHSCROLL, L"");
            list = make(L"LISTBOX", WS_TABSTOP | WS_BORDER | WS_VSCROLL | LBS_NOTIFY | LBS_NOINTEGRALHEIGHT, L"");
            accept = make(L"BUTTON", BS_DEFPUSHBUTTON | WS_TABSTOP, L"Select");
            if (!search || !list || !accept) return false;
            auto hint = sheet ? opts["searchPlaceholder"].asString("Search") : "Search";
            SendMessageW(search, EM_SETCUEBANNER, TRUE, LPARAM(label(hint, false).c_str()));
            for (const auto &item : opts["items"].asArray()) {
                auto lines = label(nativeui::bothLines(item), false);
                CharLowerBuffW(lines.data(), DWORD(lines.size()));
                titles.push_back(std::move(lines));
            }
        }
        cancel = make(L"BUTTON", BS_PUSHBUTTON | WS_TABSTOP, L"Cancel");
        return cancel != nullptr;
    }

    void present() {
        static const auto registered = [] {
            WNDCLASSW type{};
            type.hInstance = GetModuleHandleW(nullptr);
            type.lpszClassName = L"CrossbindNativeSheet";
            type.lpfnWndProc = sheetProc;
            type.hCursor = LoadCursorW(nullptr, MAKEINTRESOURCEW(32512));
            type.hbrBackground = GetSysColorBrush(COLOR_BTNFACE);
            return RegisterClassW(&type);
        }();
        const auto &opts = owner.options();
        const bool large = owner.name() == "native-ui.sheet" && nativeui::SheetOptions(opts).startLarge;
        RECT area{};
        GetWindowRect(parent, &area);
        MONITORINFO monitor{sizeof(MONITORINFO)};
        GetMonitorInfoW(MonitorFromWindow(parent, MONITOR_DEFAULTTONEAREST), &monitor);
        const auto &work = monitor.rcWork;
        int width = std::min(MulDiv(470, windowDpi(parent), 96), int(work.right - work.left));
        int height = std::min(MulDiv(large ? 600 : 420, windowDpi(parent), 96), int(work.bottom - work.top));
        int x = std::clamp(int(area.left + area.right - width) / 2, int(work.left), int(work.right) - width);
        int y = std::clamp(int(area.top + area.bottom - height) / 2, int(work.top), int(work.bottom) - height);
        if (registered) dialog = CreateWindowExW(WS_EX_DLGMODALFRAME, L"CrossbindNativeSheet", label(opts["title"], false).c_str(),
            WS_POPUP | WS_CAPTION | WS_SYSMENU | WS_CLIPCHILDREN | WS_VSCROLL, x, y, width, height,
            parent, nullptr, GetModuleHandleW(nullptr), nullptr);
        if (!dialog) {
            sheets.erase(parent);
            return owner.reject("native-ui: cannot create Windows dialog");
        }
        if (!build()) return finish({}, true);
        EnableWindow(parent, FALSE);
        if (form) {
            auto event = form->change();
            refresh();
            if (!event.isNull()) owner.send(event);
        } else {
            ShowScrollBar(dialog, SB_VERT, FALSE);
            layout();
            filter();
            if (closing) return;
            writing = false;
        }
        owner.onCancel([weak = std::weak_ptr<WinSheet>(sheets.at(parent))] {
            crossbind::onMainThread([weak] { if (auto current = weak.lock()) current->finish({}); });
        });
        if (!closing) ShowWindow(dialog, SW_SHOW);
        if (!closing) SetFocus(GetNextDlgTabItem(dialog, nullptr, FALSE));
    }
};

std::shared_ptr<WinSheet> sheetFor(HWND dialog) {
    if (!dialog) return nullptr;
    auto found = sheets.find(GetWindow(dialog, GW_OWNER));
    return found != sheets.end() && found->second->dialog == dialog ? found->second : nullptr;
}

LRESULT CALLBACK sheetKey(HWND child, UINT msg, WPARAM key, LPARAM l, UINT_PTR, DWORD_PTR) {
    if (msg == WM_NCDESTROY) RemoveWindowSubclass(child, sheetKey, 1);
    auto dialog = GetParent(child);
    auto sheet = sheetFor(dialog);
    if (sheet && !sheet->closing) {
        // Let the input method use Enter and Escape to commit or cancel a candidate.
        if (msg == WM_IME_STARTCOMPOSITION) sheet->composing = child;
        if (sheet->composing == child) {
            auto result = DefSubclassProc(child, msg, key, l);
            if (msg == WM_IME_ENDCOMPOSITION) {
                sheet->composing = nullptr;
                sheet->command(child, EN_CHANGE);
            }
            return result;
        }
        if (msg == WM_SETFOCUS) sheet->reveal(child);
        if (msg == WM_KEYDOWN) {
            if (key == VK_TAB) {
                SetFocus(GetNextDlgTabItem(dialog, child, GetKeyState(VK_SHIFT) < 0));
                return 0;
            }
            if (key == VK_ESCAPE) {
                sheet->finish({});
                return 0;
            }
            if (key == VK_RETURN) {
                HWND action = child == sheet->cancel ? child : sheet->accept;
                for (const auto &row : sheet->rows) {
                    if (row.part["type"].asString() == "button" && (!action || child == row.control)) action = row.control;
                }
                if (action && IsWindowEnabled(action)) sheet->command(action, BN_CLICKED);
                return 0;
            }
        }
        if (msg == WM_CHAR && (key == VK_ESCAPE || key == VK_RETURN || key == VK_TAB)) return 0;
    }
    return DefSubclassProc(child, msg, key, l);
}

LRESULT CALLBACK sheetProc(HWND dialog, UINT msg, WPARAM w, LPARAM l) {
    auto sheet = sheetFor(dialog);
    // Windows may already have severed the owner link during shutdown.
    if (!sheet && msg == WM_NCDESTROY) {
        for (const auto &[parent, current] : sheets) if (current->dialog == dialog) {
            sheet = current;
            break;
        }
    }
    if (!sheet) return DefWindowProcW(dialog, msg, w, l);
    if (msg == WM_NCDESTROY) {
        sheets.erase(sheet->parent);
        if (!sheet->closing) {
            sheet->closing = true;
            EnableWindow(sheet->parent, TRUE);
            sheet->owner.resolve();
        }
    } else if (!sheet->closing) {
        if (msg == WM_CLOSE) {
            sheet->finish({});
            return 0;
        }
        if (msg == WM_COMMAND) {
            sheet->command(reinterpret_cast<HWND>(l), HIWORD(w));
            return 0;
        }
        if (msg == WM_DPICHANGED && sheet->cancel) {
            auto rect = reinterpret_cast<RECT *>(l);
            MoveWindow(dialog, rect->left, rect->top, rect->right - rect->left, rect->bottom - rect->top, TRUE);
            sheet->layout();
            return 0;
        }
        if (sheet->form && sheet->cancel && (msg == WM_VSCROLL || msg == WM_MOUSEWHEEL)) {
            SCROLLINFO info{sizeof(SCROLLINFO), SIF_ALL};
            GetScrollInfo(dialog, SB_VERT, &info);
            if (msg == WM_MOUSEWHEEL) sheet->offset -= MulDiv(GET_WHEEL_DELTA_WPARAM(w), sheet->px(80), WHEEL_DELTA);
            else switch (LOWORD(w)) {
                case SB_LINEUP: sheet->offset -= sheet->px(40); break;
                case SB_LINEDOWN: sheet->offset += sheet->px(40); break;
                case SB_PAGEUP: sheet->offset -= int(info.nPage); break;
                case SB_PAGEDOWN: sheet->offset += int(info.nPage); break;
                case SB_THUMBTRACK: case SB_THUMBPOSITION: sheet->offset = info.nTrackPos; break;
                default: return 0;
            }
            sheet->layout();
            return 0;
        }
    }
    return DefWindowProcW(dialog, msg, w, l);
}

void showSheet(Call call) {
    auto host = crossbind::windowOf(call.page().windowId());
    if (!host || host->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    auto parent = static_cast<HWND>(host->native());
    auto found = sheets.find(parent);
    if (call.name() == "native-ui.update") {
        if (found == sheets.end()) return call.resolve(false);
        auto sheet = found->second;
        if (!sheet->form || sheet->closing || sheet->owner.page().id() != call.page().id()) return call.resolve(false);
        using Reply = nativeui::DesktopForm::Reply;
        auto reply = sheet->form->reply(call.options());
        if (reply == Reply::stale) return call.resolve(false);
        if (reply == Reply::invalid) return call.reject("native-ui: invalid form field");
        call.resolve(true);
        if (reply == Reply::finish) return sheet->finish(sheet->form->submission);
        return sheet->refresh();
    }
    if (found != sheets.end() || !IsWindowEnabled(parent)) return call.reject("native-ui: window unavailable for sheet");
    if (call.name() == "native-ui.sheet" && !call.options()["content"].isNull() && nativeui::hasSheetImage(call.options()))
        return call.reject("native-ui: unsupported row image");
    auto sheet = std::make_shared<WinSheet>(call, parent);
    sheets.emplace(parent, sheet);
    sheet->present();
}
