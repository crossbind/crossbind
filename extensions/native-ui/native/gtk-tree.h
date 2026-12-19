// Included inside linux.cpp's private namespace.
#include "gtk-image.h"

void accessible(GtkWidget *widget, const std::string &name) {
    g_object_set(gtk_widget_get_accessible(widget), "accessible-name", name.c_str(), nullptr);
}

struct GtkPageTree {
    struct Item {
        GtkWidget *widget = nullptr, *group = nullptr;
        nativeui::DesktopFrame natural;
        bool composing = false;
    };
    Call owner;
    GtkWidget *root;
    nativeui::DesktopTree model;
    nativeui::DesktopLayout layout;
    std::vector<Item> items;
    bool updating = false;

    void emit(GtkWidget *sender, const char *kind, Value value) {
        if (updating || !gtk_widget_get_mapped(sender) || !gtk_widget_is_sensitive(sender)) return;
        for (size_t i = 0; i < items.size(); ++i) {
            if (sender != items[i].widget) continue;
            owner.send(Value::Object{{"event", int(i + 1)}, {"revision", model.revision},
                {"kind", kind}, {"value", std::move(value)}});
            return;
        }
    }

    static void changed(GtkWidget *sender, gpointer data) {
        auto &tree = *static_cast<GtkPageTree *>(data);
        if (tree.updating) return;
        if (GTK_IS_TOGGLE_BUTTON(sender)) tree.emit(sender, "change", bool(gtk_toggle_button_get_active(GTK_TOGGLE_BUTTON(sender))));
        else if (GTK_IS_SPIN_BUTTON(sender)) tree.emit(sender, "change", gtk_spin_button_get_value(GTK_SPIN_BUTTON(sender)));
        else if (GTK_IS_ENTRY(sender)) tree.emit(sender, "change", gtk_entry_get_text(GTK_ENTRY(sender)));
        else if (GTK_IS_RANGE(sender)) tree.emit(sender, "change", gtk_range_get_value(GTK_RANGE(sender)));
        else if (GTK_IS_COMBO_BOX_TEXT(sender)) {
            char *value = gtk_combo_box_text_get_active_text(GTK_COMBO_BOX_TEXT(sender));
            if (value) {
                bool menu = g_object_get_data(G_OBJECT(sender), "cb-menu");
                if (!menu || gtk_combo_box_get_active(GTK_COMBO_BOX(sender)) > 0) tree.emit(sender, menu ? "select" : "change", value);
                if (menu) gtk_combo_box_set_active(GTK_COMBO_BOX(sender), 0);
                g_free(value);
            }
        } else tree.emit(sender, "press", nullptr);
    }

    void contextMenu(GtkWidget *button, const Value &options) {
        auto *menu = gtk_menu_new();
        // The button owns its popup. Replacing or removing the button closes the menu.
        g_object_set_data_full(G_OBJECT(button), "cb-context", g_object_ref_sink(menu), +[](gpointer data) {
            gtk_widget_destroy(GTK_WIDGET(data));
            g_object_unref(data);
        });
        for (const auto &option : options.asArray()) {
            auto *item = gtk_menu_item_new_with_label(option.asString().c_str());
            g_signal_connect_object(item, "activate", G_CALLBACK(+[](GtkMenuItem *choice, gpointer data) {
                auto *sender = GTK_WIDGET(data);
                auto *tree = static_cast<GtkPageTree *>(g_object_get_data(G_OBJECT(sender), "cb-tree"));
                if (tree && gtk_widget_get_parent(GTK_WIDGET(choice)) == g_object_get_data(G_OBJECT(sender), "cb-context"))
                    tree->emit(sender, "select", gtk_menu_item_get_label(choice));
            }), button, GConnectFlags(0));
            gtk_menu_shell_append(GTK_MENU_SHELL(menu), item);
        }
        gtk_widget_show_all(menu);
    }

    Item make(const std::string &kind) {
        Item item;
        auto &w = item.widget;
        const char *signal = nullptr;
        if (kind == "stack") w = item.group = gtk_layout_new(nullptr, nullptr);
        else if (kind == "scroll") {
            w = gtk_scrolled_window_new(nullptr, nullptr);
            item.group = gtk_layout_new(nullptr, nullptr);
            gtk_container_add(GTK_CONTAINER(w), item.group);
            gtk_scrolled_window_set_policy(GTK_SCROLLED_WINDOW(w), GTK_POLICY_NEVER, GTK_POLICY_AUTOMATIC);
        } else if (kind == "image") w = GtkPicture::make();
        else if (kind == "text") {
            w = gtk_label_new(nullptr);
            gtk_label_set_xalign(GTK_LABEL(w), 0);
            gtk_label_set_ellipsize(GTK_LABEL(w), PANGO_ELLIPSIZE_END);
        } else if (kind == "input" || kind == "search") {
            w = kind == "input" ? gtk_entry_new() : gtk_search_entry_new();
            signal = "changed";
            g_signal_connect(w, "preedit-changed", G_CALLBACK(+[](GtkEntry *entry, gchar *text, gpointer data) {
                auto &tree = *static_cast<GtkPageTree *>(data);
                for (auto &item : tree.items) if (item.widget == GTK_WIDGET(entry)) item.composing = *text;
            }), this);
            if (kind == "search") g_signal_connect(w, "activate", G_CALLBACK(+[](GtkEntry *entry, gpointer data) {
                static_cast<GtkPageTree *>(data)->emit(GTK_WIDGET(entry), "submit", gtk_entry_get_text(entry));
            }), this);
        } else if (kind == "switch") {
            w = gtk_check_button_new();
            signal = "toggled";
        } else if (kind == "progress") w = gtk_progress_bar_new();
        else if (kind == "activity") w = gtk_spinner_new();
        else if (kind == "slider") {
            w = gtk_scale_new_with_range(GTK_ORIENTATION_HORIZONTAL, 0, 1, 0.01);
            gtk_scale_set_draw_value(GTK_SCALE(w), FALSE);
            signal = "value-changed";
        } else if (kind == "stepper") {
            w = gtk_spin_button_new_with_range(0, 1, 1);
            gtk_spin_button_set_snap_to_ticks(GTK_SPIN_BUTTON(w), TRUE);
            signal = "value-changed";
        } else if (kind == "date") {
            w = gtk_menu_button_new();
            GtkWidget *popover = gtk_popover_new(w);
            GtkWidget *calendar = gtk_calendar_new();
            gtk_container_add(GTK_CONTAINER(popover), calendar);
            gtk_widget_show(calendar);
            gtk_menu_button_set_popover(GTK_MENU_BUTTON(w), popover);
            g_object_set_data(G_OBJECT(w), "cb-calendar", calendar);
            g_signal_connect_object(calendar, "day-selected", G_CALLBACK(+[](GtkCalendar *calendar, gpointer data) {
                auto *button = GTK_WIDGET(data);
                auto *tree = static_cast<GtkPageTree *>(g_object_get_data(G_OBJECT(button), "cb-tree"));
                if (!tree || tree->updating) return;
                guint year; guint month; guint day;
                gtk_calendar_get_date(calendar, &year, &month, &day);
                if (!day || year < 1900 || year > 2100) return;
                char date[11];
                g_snprintf(date, sizeof date, "%04u-%02u-%02u", year, month + 1, day);
                gtk_button_set_label(GTK_BUTTON(button), date);
                tree->emit(button, "change", date);
            }), w, GConnectFlags(0));
            g_object_set_data(G_OBJECT(w), "cb-tree", this);
        } else if (kind == "picker" || kind == "segments" || kind == "menu") {
            w = gtk_combo_box_text_new();
            signal = "changed";
        } else {
            w = gtk_button_new();
            signal = "clicked";
            if (kind == "contextMenu") {
                g_object_set_data(G_OBJECT(w), "cb-tree", this);
                g_signal_connect(w, "button-press-event", G_CALLBACK(+[](GtkWidget *button, GdkEventButton *event, gpointer) -> gboolean {
                    auto *trigger = reinterpret_cast<GdkEvent *>(event);
                    if (!gdk_event_triggers_context_menu(trigger)) return FALSE;
                    gtk_menu_popup_at_pointer(GTK_MENU(g_object_get_data(G_OBJECT(button), "cb-context")), trigger);
                    return TRUE;
                }), this);
                g_signal_connect(w, "popup-menu", G_CALLBACK(+[](GtkWidget *button, gpointer) -> gboolean {
                    gtk_menu_popup_at_widget(GTK_MENU(g_object_get_data(G_OBJECT(button), "cb-context")),
                        button, GDK_GRAVITY_SOUTH_WEST, GDK_GRAVITY_NORTH_WEST, nullptr);
                    return TRUE;
                }), this);
            }
        }
        if (signal) g_signal_connect(w, signal, G_CALLBACK(changed), this);
        // An accessibility client can retain a child past its containing tree.
        // Invalidate the calendar back-pointer and all tree callbacks on removal.
        g_signal_connect(w, "destroy", G_CALLBACK(+[](GtkWidget *sender, gpointer tree) {
            g_object_set_data(G_OBJECT(sender), "cb-tree", nullptr);
            g_signal_handlers_disconnect_by_data(sender, tree);
        }), this);
        return item;
    }

    void apply(size_t index, const Value &patch) {
        const auto &node = model.nodes[index];
        const auto &p = node.props;
        auto &item = items[index];
        auto *w = item.widget;
        const auto &kind = node.kind();
        const auto &v = p["value"];
        auto label = p["label"].asString("");
        const auto &ax = p["accessibility"];
        accessible(w, ax["label"].asString(kind == "text" ? p["text"].asString() : label));
        g_object_set(gtk_widget_get_accessible(w), "accessible-description", ax["hint"].asString("").c_str(), nullptr);
        gtk_widget_set_opacity(w, p["appearance"]["opacity"].asNumber(1));
        if (node.group()) return;
        if (nativeui::isTreeControl(kind)) gtk_widget_set_sensitive(w, !p["disabled"].asBool());
        if (kind == "image") {
            static_cast<GtkPicture *>(g_object_get_data(G_OBJECT(w), "cb-picture"))->set(w, p);
            item.natural = {0, 0, 48, 48};
            return;
        }
        if (kind == "text") {
            const auto &font = p["appearance"];
            int weight = font["fontWeight"].asNumber(p["bold"].asBool() ? 700 : 400);
            std::string attributes = "weight=\"" + std::to_string(weight) + "\"";
            if (!font["fontSize"].isNull())
                attributes += " size=\"" + std::to_string(int(font["fontSize"].asNumber() * 1024)) + "\"";
            char *markup = g_markup_printf_escaped("%s", p["text"].asString().c_str());
            gtk_label_set_markup(GTK_LABEL(w), ("<span " + attributes + ">" + markup + "</span>").c_str());
            g_free(markup);
        } else if (kind == "input" || kind == "search") {
            auto *field = GTK_ENTRY(w);
            gtk_entry_set_placeholder_text(field, p["placeholder"].asString().c_str());
            const std::string current = gtk_entry_get_text(field);
            if (!item.composing && (patch.isNull() || (!patch["value"].isNull() && patch["expected"].asString() == current))
                && current != v.asString()) {
                int start, end;
                gtk_editable_get_selection_bounds(GTK_EDITABLE(w), &start, &end);
                gtk_entry_set_text(field, v.asString().c_str());
                gtk_editable_select_region(GTK_EDITABLE(w), start, end);
            }
        } else if (kind == "button" || kind == "switch" || kind == "contextMenu") {
            gtk_button_set_label(GTK_BUTTON(w), label.c_str());
            if (kind == "contextMenu" && patch.isNull()) contextMenu(w, p["items"]);
            if (kind == "switch") gtk_toggle_button_set_active(GTK_TOGGLE_BUTTON(w), v.asBool());
        } else if (kind == "slider") gtk_range_set_value(GTK_RANGE(w), v.asNumber());
        else if (kind == "stepper") {
            auto *spin = GTK_SPIN_BUTTON(w);
            gtk_spin_button_set_range(spin, p["min"].asNumber(), p["max"].asNumber());
            gtk_spin_button_set_increments(spin, p["step"].asNumber(), p["step"].asNumber());
            gtk_spin_button_set_value(spin, v.asNumber());
        } else if (kind == "date") {
            const auto &s = v.asString();
            auto *calendar = GTK_CALENDAR(g_object_get_data(G_OBJECT(w), "cb-calendar"));
            gtk_calendar_select_month(calendar, std::stoi(s.substr(5, 2)) - 1, std::stoi(s.substr(0, 4)));
            gtk_calendar_select_day(calendar, std::stoi(s.substr(8)));
            gtk_button_set_label(GTK_BUTTON(w), s.c_str());
        } else if (kind == "progress") gtk_progress_bar_set_fraction(GTK_PROGRESS_BAR(w), v.asNumber());
        else if (kind == "activity") {
            if (v.asBool()) gtk_spinner_start(GTK_SPINNER(w));
            else gtk_spinner_stop(GTK_SPINNER(w));
        } else {
            auto *combo = GTK_COMBO_BOX_TEXT(w);
            gtk_combo_box_text_remove_all(combo);
            bool menu = kind == "menu";
            if (menu) gtk_combo_box_text_append_text(combo, label.c_str());
            for (const auto &option : p["items"].asArray())
                gtk_combo_box_text_append(combo, option.asString().c_str(), option.asString().c_str());
            if (menu) {
                gtk_combo_box_set_active(GTK_COMBO_BOX(w), 0);
                g_object_set_data(G_OBJECT(w), "cb-menu", w);
            } else gtk_combo_box_set_active_id(GTK_COMBO_BOX(w), v.asString().c_str());
        }
        gtk_widget_show(w);
        gtk_widget_set_size_request(w, -1, -1);
        GtkRequisition size;
        gtk_widget_get_preferred_size(w, nullptr, &size);
        item.natural = {0, 0, double(size.width), double(size.height)};
    }

    void arrange(int width, int height) {
        if (items.empty()) return;
        layout.update(model, width, height, gtk_widget_get_direction(root) == GTK_TEXT_DIR_RTL,
            [&](size_t i) { return items[i].natural; });
        for (size_t i = 1; i < items.size(); ++i) {
            auto &item = items[i];
            const auto &r = layout.frames[i];
            auto *parent = GTK_LAYOUT(gtk_widget_get_parent(item.widget));
            int x, y;
            gtk_container_child_get(GTK_CONTAINER(parent), item.widget, "x", &x, "y", &y, nullptr);
            int nextX = int(std::round(r.x)), nextY = int(std::round(r.y));
            if (x != nextX || y != nextY) gtk_layout_move(parent, item.widget, nextX, nextY);
            int w = std::max(1, int(std::round(r.width))), h = std::max(1, int(std::round(r.height)));
            gtk_widget_set_size_request(item.widget, w, h);
            // GtkLayout has already allocated its children when the root's
            // size-allocate handler runs. Apply both size and position here.
            if (gtk_widget_get_visible(item.widget)) {
                GtkRequisition minimum;
                gtk_widget_get_preferred_size(item.widget, &minimum, nullptr);
                GtkAllocation allocation{nextX, nextY, std::max(w, minimum.width), std::max(h, minimum.height)};
                gtk_widget_size_allocate(item.widget, &allocation);
            }
            if (model.nodes[i].kind() == "scroll") gtk_layout_set_size(GTK_LAYOUT(item.group),
                1, int(std::ceil(layout.documentHeight[i])));
        }
    }

    void bind(size_t index, size_t prior, GtkWidget *parent, const nativeui::DesktopTree &old, std::vector<Item> &previous) {
        const auto &node = model.nodes[index];
        auto &item = items[index];
        bool reuse = prior < previous.size() && old.nodes[prior].kind() == node.kind();
        if (!index) item.widget = item.group = root;
        else if (reuse) {
            item = previous[prior];
            previous[prior].widget = nullptr;
        } else {
            item = make(node.kind());
            gtk_layout_put(GTK_LAYOUT(parent), item.widget, 0, 0);
        }
        apply(index, Value{});
        std::map<std::string, size_t> byKey;
        if (reuse) for (size_t i : old.nodes[prior].children)
            byKey.emplace(old.nodes[i].props["key"].asString(), i);
        for (size_t child : node.children) {
            auto found = byKey.find(model.nodes[child].props["key"].asString());
            bind(child, found == byKey.end() ? previous.size() : found->second, item.group, old, previous);
        }
    }

    nativeui::DesktopTree::Result render(const Value &options, bool bounded) {
        using Result = nativeui::DesktopTree::Result;
        const bool full = options["changes"].isNull();
        nativeui::DesktopTree fresh;
        if (full) fresh.revision = model.revision;
        auto result = (full ? fresh : model).apply(options);
        if (result != Result::applied) return result;
        updating = true;
        if (full) {
            std::swap(fresh, model);
            std::vector<Item> previous;
            previous.swap(items);
            items.resize(model.nodes.size());
            bind(0, 0, nullptr, fresh, previous);
            for (size_t i = previous.size(); i > 1; --i)
                if (previous[i - 1].widget) gtk_widget_destroy(previous[i - 1].widget);
            gtk_widget_show_all(root);
        } else {
            for (const auto &change : options["changes"].asArray())
                apply(size_t(change["index"].asNumber()) - 1, change);
        }
        arrange(gtk_widget_get_allocated_width(root), gtk_widget_get_allocated_height(root));
        if (bounded) gtk_widget_set_size_request(root, -1, int(std::ceil(layout.natural[0].height)));
        updating = false;
        return result;
    }
};
