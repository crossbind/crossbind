#include "gtk-tree.h"
#include "gtk-list.h"

struct GtkPageSlot {
    Call owner;
    GtkWidget *widget;
    GtkWidget *content;
    GtkWidget *bar = nullptr;
    std::unique_ptr<GtkPageTree> tree;
    std::unique_ptr<GtkPageList> list;
    GdkRectangle frame{};
    bool bounded = false;

    const std::string &type() const { return owner.options()["type"].asString(); }

    void place(const Value &opts) {
        frame = {int(std::round(opts["x"].asNumber())), int(std::round(opts["y"].asNumber())),
                 int(std::round(opts["width"].asNumber())), int(std::round(opts["height"].asNumber()))};
        if (frame.width <= 0 || frame.height <= 0) {
            gtk_widget_hide(widget);
            return;
        }
        gtk_widget_set_size_request(content, frame.width, frame.height);
        gtk_layout_move(GTK_LAYOUT(widget), content, std::min(0, frame.x), std::min(0, frame.y));
        gtk_widget_show_all(widget);
        gtk_widget_queue_resize(widget);
    }

    void chrome(const Value &options) {
        if (!options["visible"].isNull()) {
            gtk_widget_set_visible(widget, options["visible"].asBool());
            return;
        }
        if (bar) gtk_widget_destroy(bar);
        bar = makeBar(owner, options);
        gtk_box_pack_start(GTK_BOX(content), bar, FALSE, FALSE, 0);
        gtk_box_reorder_child(GTK_BOX(content), bar, 0);
        gtk_widget_show_all(bar);
    }

    void emit(const char *kind) {
        owner.send(Value::Object{{"kind", kind}, {"value", gtk_entry_get_text(GTK_ENTRY(content))}});
    }
    void submit() {
        auto *entry = GTK_ENTRY(content);
        const char *text = gtk_entry_get_text(entry);
        while (*text && g_unichar_isspace(g_utf8_get_char(text))) text = g_utf8_next_char(text);
        if (!*text) return;
        emit("submit");
        gtk_entry_set_text(entry, "");
    }
    void entry(const Value &opts) {
        accessible(content, opts["label"].asString());
        gtk_entry_set_text(GTK_ENTRY(content), opts["value"].asString().c_str());
        gtk_entry_set_placeholder_text(GTK_ENTRY(content), opts["placeholder"].asString().c_str());
        g_signal_connect(content, "changed", G_CALLBACK(+[](GtkEditable *, gpointer data) {
            static_cast<GtkPageSlot *>(data)->emit("change");
        }), this);
        g_signal_connect(content, "activate", G_CALLBACK(+[](GtkEntry *, gpointer data) {
            static_cast<GtkPageSlot *>(data)->submit();
        }), this);
        g_signal_connect(content, "notify::has-focus", G_CALLBACK(+[](GtkWidget *field, GParamSpec *, gpointer data) {
            static_cast<GtkPageSlot *>(data)->emit(gtk_widget_has_focus(field) ? "focus" : "blur");
        }), this);
    }

    void update(const std::string &method, Call call) {
        const auto &opts = call.options();
        if (method == "resize") place(opts);
        else if (tree) {
            using Result = nativeui::DesktopTree::Result;
            auto result = tree->render(opts, bounded);
            if (result == Result::resync) return call.resolve("resync");
            if (result == Result::stale) return call.reject("native-ui: stale tree");
            if (result != Result::applied) return call.reject("native-ui: invalid or unsupported tree");
        } else if (list) {
            if (!list->apply(opts, false)) return call.reject("native-ui: invalid or unsupported list update");
        } else if (type() == "screen") chrome(opts);
        else {
            const auto &action = opts["action"].asString();
            if (action == "focus" && gtk_widget_get_mapped(content)) gtk_widget_grab_focus(content);
            if (action == "blur" && gtk_widget_is_focus(content))
                gtk_window_set_focus(GTK_WINDOW(gtk_widget_get_toplevel(content)), nullptr);
            if (action == "submit") submit();
            if (action == "set") gtk_entry_set_text(GTK_ENTRY(content), opts["text"].asString().c_str());
        }
        call.resolve();
    }
};

GtkPageSlot *slotOf(GtkWidget *widget) {
    return static_cast<GtkPageSlot *>(g_object_get_data(G_OBJECT(widget), "cb-page-slot"));
}

GtkPageSlot *findSlot(GtkWidget *parent, Call call, const std::string &id, bool byType = false) {
    GList *children = gtk_container_get_children(GTK_CONTAINER(parent));
    GtkPageSlot *found = nullptr;
    for (auto *item = children; item; item = item->next) {
        auto *slot = slotOf(GTK_WIDGET(item->data));
        if (slot && slot->owner.page().id() == call.page().id() &&
            slot->owner.options()[byType ? "type" : "id"].asString() == id) {
            found = slot;
            break;
        }
    }
    g_list_free(children);
    return found;
}

// GtkOverlay's child window clips inline controls to WebKit. Reserve no space
// for a hidden (zero-size) control and leave the toolbar above the page usable.
gboolean positionSlot(GtkOverlay *overlay, GtkWidget *child, GdkRectangle *out, gpointer data) {
    auto *slot = slotOf(child);
    if (!slot) return FALSE;
    auto *page = GTK_WIDGET(data);
    GdkRectangle bounds{0, 0, gtk_widget_get_allocated_width(page), gtk_widget_get_allocated_height(page)};
    *out = bounds;
    if (slot->type() != "screen" && !gdk_rectangle_intersect(&bounds, &slot->frame, out))
        *out = {-2, -2, 1, 1};
    int x = 0, y = 0;
    gtk_widget_translate_coordinates(page, GTK_WIDGET(overlay), 0, 0, &x, &y);
    out->x += x;
    out->y += y;
    return TRUE;
}

void pageCommand(const std::string &method, Call call) {
    auto window = crossbind::windowOf(call.page().windowId());
    if (!window || window->page().id() != call.page().id()) return call.reject("native-ui: page closed");
    auto *page = GTK_WIDGET(window->webView());
    auto *overlay = page ? gtk_widget_get_ancestor(page, GTK_TYPE_OVERLAY) : nullptr;
    if (!overlay) return call.reject("native-ui: missing GTK overlay");
    if (method == "dismiss") {
        gtk_widget_grab_focus(page);
        return call.resolve();
    }
    const auto &opts = call.options();
    const auto type = opts["type"].asString("");
    if (type != "tree" && type != "screen" && type != "text" && type != "list")
        return call.reject("native-ui: unsupported GTK view");
    GtkPageSlot *screen = nullptr;
    if (!opts["screenId"].isNull()) {
        screen = findSlot(overlay, call, opts["screenId"].asString());
        if (!screen || screen->type() != "screen") return call.reject("native-ui: missing screen");
    }
    auto *parent = screen ? screen->content : overlay;
    auto *existing = findSlot(parent, call, opts["id"].asString());
    if (method != "mount") {
        if (!existing || existing->type() != type) return call.reject("native-ui: missing view");
        return existing->update(method, call);
    }
    if (existing) return call.reject("native-ui: duplicate view");
    const bool hasList = screen && screen->owner.options()["hasList"].asBool();
    if (screen && (findSlot(parent, call, type, true) || (!hasList && type == "list")))
        return call.reject("native-ui: invalid screen slot");

    GtkWidget *content = type == "screen" ? gtk_box_new(GTK_ORIENTATION_VERTICAL, 0)
        : type == "tree" ? gtk_layout_new(nullptr, nullptr)
        : type == "list" ? gtk_scrolled_window_new(nullptr, nullptr) : gtk_entry_new();
    GtkWidget *widget = screen ? content : type == "screen" ? gtk_event_box_new() : gtk_layout_new(nullptr, nullptr);
    g_object_ref_sink(widget);
    auto *slot = new GtkPageSlot{call, widget, content};
    g_object_set_data_full(G_OBJECT(widget), "cb-page-slot", slot, [](gpointer data) { delete static_cast<GtkPageSlot *>(data); });
    if (!screen) {
        if (type == "screen") gtk_container_add(GTK_CONTAINER(widget), content);
        else gtk_layout_put(GTK_LAYOUT(widget), content, 0, 0);
    }
    // Disconnect while the slot still owns its content, even if the focused
    // widget is retained by a different GTK object during window teardown.
    g_signal_connect(content, "destroy", G_CALLBACK(+[](GtkWidget *view, gpointer data) {
        auto *slot = static_cast<GtkPageSlot *>(data);
        g_signal_handlers_disconnect_by_data(view, slot);
        if (slot->tree) g_signal_handlers_disconnect_by_data(view, slot->tree.get());
        if (GTK_IS_ENTRY(view)) gtk_entry_set_text(GTK_ENTRY(view), "");
    }), slot);
    bool valid = true;
    if (type == "screen") slot->chrome(opts);
    if (type == "text") slot->entry(opts);
    if (type == "tree") {
        slot->bounded = hasList;
        slot->tree.reset(new GtkPageTree{call, content});
        valid = slot->tree->render(opts, hasList) == nativeui::DesktopTree::Result::applied;
        g_signal_connect(content, "size-allocate", G_CALLBACK(+[](GtkWidget *, GtkAllocation *a, gpointer data) {
            static_cast<GtkPageTree *>(data)->arrange(a->width, a->height);
        }), slot->tree.get());
    }
    if (type == "list") {
        slot->list.reset(new GtkPageList{call, content});
        slot->list->create();
        valid = slot->list->apply(opts, true);
    }
    if (!valid) {
        gtk_widget_destroy(widget);
        g_object_unref(widget);
        return call.reject("native-ui: invalid or unsupported GTK content");
    }
    if (screen) {
        gtk_box_pack_start(GTK_BOX(parent), widget, type == "list" || !hasList, TRUE, 0);
        if (type == "tree") gtk_box_reorder_child(GTK_BOX(parent), widget, 1);
        gtk_widget_show_all(widget);
    } else {
        if (!g_object_get_data(G_OBJECT(overlay), "cb-position")) {
            g_signal_connect_object(overlay, "get-child-position", G_CALLBACK(positionSlot), page, GConnectFlags(0));
            g_object_set_data(G_OBJECT(overlay), "cb-position", overlay);
        }
        gtk_overlay_add_overlay(GTK_OVERLAY(overlay), widget);
        if (type == "screen") gtk_widget_show_all(content);
        else slot->place(opts);
    }
    releaseOnCancel(call, widget);
    g_object_unref(widget);
    call.send("ready");
}
